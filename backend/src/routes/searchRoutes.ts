import { Router, Request, Response } from 'express';
import { SAMPLE_SCHOLARSHIPS, SAMPLE_INTERNSHIPS, SAMPLE_PROJECTS, SAMPLE_PUBLIC_REPORTS } from '../data/sampleData';

const router = Router();

const RESOURCE_ARTICLES = [
  {
    id: 'res-01',
    title: 'National Scholarship Portal (NSP) Application Checklist',
    category: 'Education',
    summary: 'A step-by-step documentation guide for undergraduate and postgraduate financial aid schemes in India.',
    url: 'https://scholarships.gov.in/',
    type: 'Official Portal'
  },
  {
    id: 'res-02',
    title: 'Understanding Consumer Rights & National Consumer Helpline (NCH)',
    category: 'Legal information',
    summary: 'Know your rights against unfair trade practices, misleading advertisements, and deficiency in services.',
    url: 'https://consumerhelpline.gov.in/',
    type: 'Official Helpline'
  },
  {
    id: 'res-03',
    title: 'Golden Hour Protocol for Cyber Financial Fraud (Helpline 1930)',
    category: 'Legal information',
    summary: 'Crucial steps to take within 2 hours of unauthorized UPI, net banking, or debit card debits.',
    url: 'https://cybercrime.gov.in/',
    type: 'Official Advisory'
  },
  {
    id: 'res-04',
    title: 'Municipal Citizen Charters and Pothole Redressal Standards',
    category: 'Public reporting',
    summary: 'How municipal corporations log civic complaints and typical standard response timelines for road repairs.',
    url: 'https://mohua.gov.in/',
    type: 'Citizen Guide'
  },
  {
    id: 'res-05',
    title: 'National Legal Services Authority (NALSA) Free Legal Aid Guidelines',
    category: 'Legal information',
    summary: 'Criteria and process for appointing legal aid defense counsel for marginalized citizens.',
    url: 'https://nalsa.gov.in/',
    type: 'Official Service'
  },
  {
    id: 'res-06',
    title: 'Internship Preparation & Open Source Contribution Guide',
    category: 'Career development',
    summary: 'How to structure your technical resume, document GitHub repositories, and prepare for interviews.',
    url: 'https://internshala.com/',
    type: 'Career Guide'
  }
];

// Unified global search
router.get('/', (req: Request, res: Response) => {
  const query = String(req.query.q || '').trim().toLowerCase();

  if (!query) {
    return res.json({
      success: true,
      query: '',
      results: {
        scholarships: [],
        internships: [],
        projects: [],
        publicReports: [],
        resources: [],
        legalTopics: []
      }
    });
  }

  const scholarships = SAMPLE_SCHOLARSHIPS.filter(
    s => s.title.toLowerCase().includes(query) || s.category.toLowerCase().includes(query) || s.description.toLowerCase().includes(query) || s.applicationUrl.toLowerCase().includes(query)
  ).map(s => ({ ...s, targetUrl: '/student-support' }));

  const internships = SAMPLE_INTERNSHIPS.filter(
    i => i.title.toLowerCase().includes(query) || i.field.toLowerCase().includes(query) || i.requiredSkills.some(k => k.toLowerCase().includes(query))
  ).map(i => ({ ...i, targetUrl: '/student-support/opportunities' }));

  const projects = SAMPLE_PROJECTS.filter(
    p => p.title.toLowerCase().includes(query) || p.skillsRequired.some(s => s.toLowerCase().includes(query))
  ).map(p => ({ ...p, targetUrl: '/student-support' }));

  const publicReports = SAMPLE_PUBLIC_REPORTS.filter(
    r => r.title.toLowerCase().includes(query) || r.category.toLowerCase().includes(query) || r.area.toLowerCase().includes(query)
  ).map(r => ({ ...r, targetUrl: `/public-problems/${r.referenceNumber}` }));

  const resources = RESOURCE_ARTICLES.filter(
    a => a.title.toLowerCase().includes(query) || a.category.toLowerCase().includes(query) || a.summary.toLowerCase().includes(query)
  ).map(a => ({ ...a, targetUrl: '/resources' }));

  const legalTopics = [
    { title: 'Consumer Complaints & National Helpline', category: 'Legal Help', targetUrl: '/legal-help' },
    { title: 'Cybercrime, Phishing & UPI Fraud Reporting', category: 'Legal Help', targetUrl: '/legal-help' },
    { title: 'Salary & Workplace Non-Payment Disputes', category: 'Legal Help', targetUrl: '/legal-help' },
    { title: 'Rental Security Deposit & Eviction Disputes', category: 'Legal Help', targetUrl: '/legal-help' },
    { title: 'Free Legal Aid Finder (NALSA)', category: 'Legal Help', targetUrl: '/legal-help' },
    { title: 'Official Complaint Letter Generator', category: 'Legal Help', targetUrl: '/legal-help/letter-generator' }
  ].filter(l => l.title.toLowerCase().includes(query) || l.category.toLowerCase().includes(query));

  return res.json({
    success: true,
    query,
    results: {
      scholarships,
      internships,
      projects,
      publicReports,
      resources,
      legalTopics
    }
  });
});

// Universal problem selector rule engine
router.post('/classify-problem', (req: Request, res: Response) => {
  const { description = '', selectedCategory } = req.body;
  const text = String(description).toLowerCase();

  let category = 'Unknown';
  let subcategory = 'General Inquiries';
  let reasoning = 'Please select a problem category directly.';
  let destination = '/resources';

  // Rule 1: Public Infrastructure keywords
  if (
    text.includes('pothole') ||
    text.includes('road') ||
    text.includes('street light') ||
    text.includes('streetlight') ||
    text.includes('garbage') ||
    text.includes('trash') ||
    text.includes('drainage') ||
    text.includes('sewage') ||
    text.includes('water leak') ||
    text.includes('footpath') ||
    text.includes('sidewalk') ||
    text.includes('municipality') ||
    selectedCategory === 'public'
  ) {
    category = 'Public Problem Reporter';
    destination = '/public-problems/new';

    if (text.includes('pothole') || text.includes('road')) {
      subcategory = 'Pothole or Damaged Road';
      reasoning = 'Detected damaged road / pothole concerns. You can lodge an indexed civic report with photographic evidence.';
    } else if (text.includes('street light') || text.includes('streetlight') || text.includes('dark')) {
      subcategory = 'Broken Streetlight';
      reasoning = 'Detected lighting hazards. Record the pole location for community tracking.';
    } else if (text.includes('garbage') || text.includes('waste') || text.includes('trash')) {
      subcategory = 'Garbage Accumulation';
      reasoning = 'Detected sanitation / uncollected garbage accumulation.';
    } else if (text.includes('drainage') || text.includes('sewage') || text.includes('overflow')) {
      subcategory = 'Drainage or Sewage Problem';
      reasoning = 'Detected drainage / wastewater overflow hazard.';
    } else if (text.includes('water') || text.includes('leak')) {
      subcategory = 'Water Leakage';
      reasoning = 'Detected civic water pipeline burst or leakage.';
    } else {
      subcategory = 'Other Public Problem';
      reasoning = 'Identified civic infrastructure issue in your local municipal area.';
    }
  }

  // Rule 2: Legal Help keywords
  else if (
    text.includes('fraud') ||
    text.includes('scam') ||
    text.includes('cyber') ||
    text.includes('upi') ||
    text.includes('bank') ||
    text.includes('stolen') ||
    text.includes('hacked') ||
    text.includes('salary') ||
    text.includes('unpaid') ||
    text.includes('rent') ||
    text.includes('deposit') ||
    text.includes('landlord') ||
    text.includes('consumer') ||
    text.includes('defective') ||
    text.includes('refund') ||
    text.includes('court') ||
    text.includes('lawyer') ||
    text.includes('legal aid') ||
    selectedCategory === 'legal'
  ) {
    category = 'Legal Help and Guidance';

    if (text.includes('fraud') || text.includes('scam') || text.includes('cyber') || text.includes('upi') || text.includes('phishing')) {
      subcategory = 'Cybercrime and Online Fraud';
      destination = '/legal-help';
      reasoning = 'Detected cyber financial fraud or digital harassment. Requires immediate 1930 reporting and bank account freeze.';
    } else if (text.includes('salary') || text.includes('wage') || text.includes('workplace') || text.includes('boss')) {
      subcategory = 'Salary and Workplace Disputes';
      destination = '/legal-help';
      reasoning = 'Detected employment remuneration or workplace dispute. View statutory remedies and evidence checklists.';
    } else if (text.includes('deposit') || text.includes('rent') || text.includes('landlord') || text.includes('evict')) {
      subcategory = 'Rental and Housing Issues';
      destination = '/legal-help';
      reasoning = 'Detected tenancy or security deposit withholding issue.';
    } else if (text.includes('letter') || text.includes('notice') || text.includes('draft')) {
      subcategory = 'Complaint Letter Generator';
      destination = '/legal-help/letter-generator';
      reasoning = 'Draft a formal, structured notice to present your grievance with clear timelines.';
    } else {
      subcategory = 'Consumer Complaints';
      destination = '/legal-help';
      reasoning = 'Detected product/service grievance. National Consumer Helpline (1915) pathways available.';
    }
  }

  // Rule 3: Student Support keywords
  else if (
    text.includes('scholarship') ||
    text.includes('internship') ||
    text.includes('study') ||
    text.includes('exam') ||
    text.includes('resume') ||
    text.includes('career') ||
    text.includes('college') ||
    text.includes('syllabus') ||
    text.includes('course') ||
    text.includes('marks') ||
    text.includes('tuition') ||
    selectedCategory === 'student'
  ) {
    category = 'Student Support';

    if (text.includes('scholarship') || text.includes('fee') || text.includes('financial') || text.includes('tuition')) {
      subcategory = 'Scholarships and Financial Assistance';
      destination = '/student-support';
      reasoning = 'Matched scholarship exploration criteria based on academic marks and financial need.';
    } else if (text.includes('internship') || text.includes('job') || text.includes('hiring')) {
      subcategory = 'Internship Finder';
      destination = '/student-support/opportunities';
      reasoning = 'Matched student technical & research internships.';
    } else if (text.includes('resume') || text.includes('cv')) {
      subcategory = 'Resume Builder';
      destination = '/student-support/resume-builder';
      reasoning = 'Structured multi-step resume generator with live preview and download.';
    } else if (text.includes('study') || text.includes('plan') || text.includes('schedule') || text.includes('exam')) {
      subcategory = 'Study Planner';
      destination = '/student-support/study-planner';
      reasoning = 'Personalized academic task scheduling and completion tracker.';
    } else {
      subcategory = 'Career Guidance';
      destination = '/student-support/career-guidance';
      reasoning = 'Rule-based career path exploration based on your technical skills and goals.';
    }
  } else {
    category = 'General Resource Directory';
    subcategory = 'Explore Topics';
    reasoning = 'Could not classify automatically with high confidence. Please browse the main solutions below.';
    destination = '/resources';
  }

  return res.json({
    success: true,
    engine: 'Transparent Rule-Based Matching System',
    category,
    subcategory,
    reasoning,
    destination
  });
});

// Resource directory list
router.get('/resources', (req: Request, res: Response) => {
  const { category, search } = req.query;
  let results = [...RESOURCE_ARTICLES];

  if (category && category !== 'all') {
    results = results.filter(r => r.category.toLowerCase() === String(category).toLowerCase());
  }

  if (search) {
    const q = String(search).toLowerCase();
    results = results.filter(r => r.title.toLowerCase().includes(q) || r.summary.toLowerCase().includes(q));
  }

  return res.json({
    success: true,
    count: results.length,
    resources: results
  });
});

export default router;
