const http = require('http');

const PORT = 5001;
const BASE_URL = `http://localhost:${PORT}/api`;

function request(options, body = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(data); } catch(e) { json = data; }
        resolve({
          status: res.statusCode,
          headers: res.headers,
          data: json
        });
      });
    });
    req.on('error', reject);
    if (body) {
      req.write(typeof body === 'string' ? body : JSON.stringify(body));
    }
    req.end();
  });
}

function extractCookie(headers) {
  const setCookie = headers['set-cookie'];
  if (!setCookie) return null;
  return setCookie[0].split(';')[0];
}

async function runTests() {
  console.log('====================================================');
  console.log('   STARTING LIFEBRIDGE COMPREHENSIVE TEST SUITE     ');
  console.log('====================================================');
  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  [PASS] ${message}`);
      passed++;
    } else {
      console.error(`  [FAIL] ${message}`);
      failed++;
    }
  }

  try {
    // 1. Health check
    const health = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/health',
      method: 'GET'
    });
    assert(health.status === 200 && health.data.status === 'healthy', 'Health check endpoint returns status healthy');
    assert(health.data.database.connected === true, 'Database connection is live and active');

    // 2. Authentication: Register User A
    const userAEmail = `student_a_${Date.now()}@lifebridge.edu`;
    const regRes = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/auth/register',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      name: 'Alice Sharma',
      email: userAEmail,
      password: 'SecurePassword123!',
      confirmPassword: 'SecurePassword123!',
      phone: '+91 98765 00001'
    });
    assert(regRes.status === 201 && regRes.data.success, 'Register User A succeeds with 201 Created');
    assert(regRes.data.user.email === userAEmail, 'User A email is normalized and persisted');
    assert(regRes.data.user.passwordHash === undefined, 'Password hash is strictly excluded from response');

    const cookieA = extractCookie(regRes.headers);
    assert(cookieA && cookieA.startsWith('token='), 'HTTP-only auth cookie generated on registration');

    // 3. Register Duplicate Email (should reject)
    const dupRes = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/auth/register',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      name: 'Alice Duplicate',
      email: userAEmail,
      password: 'SecurePassword123!',
      confirmPassword: 'SecurePassword123!'
    });
    assert(dupRes.status === 409, 'Duplicate email registration rejected with 409 Conflict');

    // 4. Invalid Login (wrong password)
    const badLogin = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      email: userAEmail,
      password: 'WrongPassword999'
    });
    assert(badLogin.status === 401, 'Invalid password rejected with 401 Unauthorized');

    // 5. Valid Login User A
    const goodLogin = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      email: userAEmail,
      password: 'SecurePassword123!'
    });
    assert(goodLogin.status === 200 && goodLogin.data.success, 'Valid login establishes authenticated session');

    // 6. Session restoration (/api/auth/me)
    const meRes = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/auth/me',
      method: 'GET',
      headers: { 'Cookie': cookieA }
    });
    assert(meRes.status === 200 && meRes.data.user.name === 'Alice Sharma', 'Session restored via HTTP-only cookie');

    // 7. Unauthenticated request to protected route
    const unauthRes = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/students/study-plans',
      method: 'GET'
    });
    assert(unauthRes.status === 401, 'Protected route rejects unauthenticated request');

    // 8. Register User B (for Data Isolation test)
    const userBEmail = `student_b_${Date.now()}@lifebridge.edu`;
    const regBRes = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/auth/register',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      name: 'Bob Verma',
      email: userBEmail,
      password: 'SecurePassword456!',
      confirmPassword: 'SecurePassword456!'
    });
    const cookieB = extractCookie(regBRes.headers);
    assert(regBRes.status === 201, 'User B registered for user-isolation test');

    // 9. User A creates a Study Plan
    const planRes = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/students/study-plans',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Cookie': cookieA }
    }, {
      title: 'Fall Semester Prep',
      availableHoursPerWeek: 20,
      tasks: [
        { title: 'Algorithms Review', subject: 'CS201', priority: 'High', completed: false }
      ]
    });
    assert(planRes.status === 201 && planRes.data.plan._id, 'User A creates private study plan in database');
    const planId = planRes.data.plan._id;

    // 10. User Isolation: User B attempts to access User A's study plan
    const hackPlanRes = await request({
      hostname: 'localhost',
      port: PORT,
      path: `/api/students/study-plans/${planId}`,
      method: 'GET',
      headers: { 'Cookie': cookieB }
    });
    assert(hackPlanRes.status === 404, 'User B CANNOT access User A study plan (IDOR Protection verified)');

    // 11. User A creates a Resume Draft
    const resumeRes = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/students/resumes',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Cookie': cookieA }
    }, {
      templatePreference: 'modern',
      personalInfo: { fullName: 'Alice Sharma', email: userAEmail, location: 'Bengaluru' },
      skills: ['React', 'TypeScript', 'Node.js']
    });
    assert(resumeRes.status === 201 && resumeRes.data.resume._id, 'User A creates resume draft in database');
    const resumeId = resumeRes.data.resume._id;

    // 12. User Isolation: User B attempts to delete User A's resume
    const hackResumeRes = await request({
      hostname: 'localhost',
      port: PORT,
      path: `/api/students/resumes/${resumeId}`,
      method: 'DELETE',
      headers: { 'Cookie': cookieB }
    });
    assert(hackResumeRes.status === 404, 'User B CANNOT delete User A resume draft (IDOR Protection verified)');

    // 13. User A creates Legal Draft
    const legalRes = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/legal/drafts',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Cookie': cookieA }
    }, {
      draftTitle: 'Notice to E-Commerce Vendor',
      issueCategory: 'Defective Goods',
      recipient: 'Vendor Support Desk',
      description: 'Ordered item was received damaged.',
      draftContent: 'FORMAL NOTICE CONCERNING DEFECTIVE ORDER...'
    });
    assert(legalRes.status === 201 && legalRes.data.draft._id, 'User A saves legal draft notice');
    const legalId = legalRes.data.draft._id;

    // 14. User Isolation: User B attempts to access User A's legal notice
    const hackLegalRes = await request({
      hostname: 'localhost',
      port: PORT,
      path: `/api/legal/drafts/${legalId}`,
      method: 'GET',
      headers: { 'Cookie': cookieB }
    });
    assert(hackLegalRes.status === 404, 'User B CANNOT read User A legal draft (IDOR Protection verified)');

    // 15. Submit Public Problem Report
    const reportRes = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/reports',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Cookie': cookieA }
    }, {
      category: 'Pothole or Damaged Road',
      title: 'Monsoon crater on 12th Main',
      description: 'Severe road depression obstructing two-wheeler traffic.',
      area: '12th Main Indiranagar',
      cityDistrict: 'Bengaluru East',
      contactPhone: '+91 99999 88888',
      contactEmail: 'private_citizen@example.com'
    });
    assert(reportRes.status === 201 && reportRes.data.report.referenceNumber, 'Public problem report created with unique reference number');
    assert(reportRes.data.report.referenceNumber.startsWith('LB-2026-'), 'Reference number follows required LB-2026- format');

    // 16. Verify Public Reports Feed DOES NOT expose private phone/email
    const publicFeed = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/reports/public',
      method: 'GET'
    });
    assert(publicFeed.status === 200 && publicFeed.data.reports.length > 0, 'Public reports feed returns active incidents');
    const leakedContact = publicFeed.data.reports.some(r => r.contactPhone || r.contactEmail);
    assert(!leakedContact, 'Public reports feed strictly sanitizes private phone numbers and email addresses');

    // 17. Universal Problem Classifier rule engine
    const classifierRes = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/search/classify-problem',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      description: 'Deep road potholes causing traffic near my college'
    });
    assert(classifierRes.status === 200 && classifierRes.data.category === 'Public Problem Reporter', 'Universal problem classifier accurately routes pothole query');
    assert(classifierRes.data.subcategory === 'Pothole or Damaged Road', 'Subcategory accurately matched to Pothole or Damaged Road');

    // 18. Unified Search
    const searchRes = await request({
      hostname: 'localhost',
      port: PORT,
      path: '/api/search?q=scholarship',
      method: 'GET'
    });
    assert(searchRes.status === 200 && searchRes.data.results.scholarships.length > 0, 'Unified search returns indexed scholarship records');

    console.log('====================================================');
    console.log(` TEST RUN COMPLETE: ${passed} PASSED, ${failed} FAILED `);
    console.log('====================================================');

    if (failed > 0) process.exit(1);
  } catch (err) {
    console.error('Test execution error:', err);
    process.exit(1);
  }
}

runTests();
