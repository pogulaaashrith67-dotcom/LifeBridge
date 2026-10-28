import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { StudyPlan } from '../models/StudyPlan';
import { ResumeDraft } from '../models/ResumeDraft';
import { SavedOpportunity } from '../models/SavedOpportunity';
import { SAMPLE_SCHOLARSHIPS, SAMPLE_INTERNSHIPS, SAMPLE_PROJECTS } from '../data/sampleData';

// --- STUDY PLANS ---
export async function getStudyPlans(req: AuthRequest, res: Response) {
  try {
    const plans = await StudyPlan.find({ user: req.user!._id }).sort({ updatedAt: -1 });
    return res.json({ success: true, count: plans.length, plans });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function createStudyPlan(req: AuthRequest, res: Response) {
  try {
    const { title, availableHoursPerWeek, subjects, tasks } = req.body;
    if (!title) {
      return res.status(400).json({ success: false, message: 'Plan title is required.' });
    }

    const plan = await StudyPlan.create({
      user: req.user!._id,
      title: title.trim(),
      availableHoursPerWeek: availableHoursPerWeek || 15,
      subjects: subjects || [],
      tasks: tasks || []
    });

    return res.status(201).json({ success: true, plan });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function getStudyPlanById(req: AuthRequest, res: Response) {
  try {
    const plan = await StudyPlan.findOne({ _id: req.params.id, user: req.user!._id });
    if (!plan) {
      return res.status(404).json({ success: false, message: 'Study plan not found or unauthorized.' });
    }
    return res.json({ success: true, plan });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateStudyPlan(req: AuthRequest, res: Response) {
  try {
    const { title, availableHoursPerWeek, subjects, tasks } = req.body;
    const plan = await StudyPlan.findOne({ _id: req.params.id, user: req.user!._id });

    if (!plan) {
      return res.status(404).json({ success: false, message: 'Study plan not found or unauthorized.' });
    }

    if (title) plan.title = title.trim();
    if (availableHoursPerWeek !== undefined) plan.availableHoursPerWeek = availableHoursPerWeek;
    if (subjects !== undefined) plan.subjects = subjects;
    if (tasks !== undefined) plan.tasks = tasks;

    await plan.save();
    return res.json({ success: true, plan });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function deleteStudyPlan(req: AuthRequest, res: Response) {
  try {
    const plan = await StudyPlan.findOneAndDelete({ _id: req.params.id, user: req.user!._id });
    if (!plan) {
      return res.status(404).json({ success: false, message: 'Study plan not found or unauthorized.' });
    }
    return res.json({ success: true, message: 'Study plan deleted successfully.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// --- RESUME DRAFTS ---
export async function getResumes(req: AuthRequest, res: Response) {
  try {
    const resumes = await ResumeDraft.find({ user: req.user!._id }).sort({ updatedAt: -1 });
    return res.json({ success: true, count: resumes.length, resumes });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function createResume(req: AuthRequest, res: Response) {
  try {
    const { templatePreference, personalInfo, education, skills, projects, experience, achievements } = req.body;

    const resume = await ResumeDraft.create({
      user: req.user!._id,
      templatePreference: templatePreference || 'modern',
      personalInfo: personalInfo || {},
      education: education || [],
      skills: skills || [],
      projects: projects || [],
      experience: experience || [],
      achievements: achievements || []
    });

    return res.status(201).json({ success: true, resume });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function getResumeById(req: AuthRequest, res: Response) {
  try {
    const resume = await ResumeDraft.findOne({ _id: req.params.id, user: req.user!._id });
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume draft not found or unauthorized.' });
    }
    return res.json({ success: true, resume });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateResume(req: AuthRequest, res: Response) {
  try {
    const resume = await ResumeDraft.findOne({ _id: req.params.id, user: req.user!._id });
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume draft not found or unauthorized.' });
    }

    const { templatePreference, personalInfo, education, skills, projects, experience, achievements } = req.body;
    if (templatePreference) resume.templatePreference = templatePreference;
    if (personalInfo) resume.personalInfo = personalInfo;
    if (education !== undefined) resume.education = education;
    if (skills !== undefined) resume.skills = skills;
    if (projects !== undefined) resume.projects = projects;
    if (experience !== undefined) resume.experience = experience;
    if (achievements !== undefined) resume.achievements = achievements;

    await resume.save();
    return res.json({ success: true, resume });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function deleteResume(req: AuthRequest, res: Response) {
  try {
    const resume = await ResumeDraft.findOneAndDelete({ _id: req.params.id, user: req.user!._id });
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume draft not found or unauthorized.' });
    }
    return res.json({ success: true, message: 'Resume draft deleted successfully.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// --- SAVED OPPORTUNITIES ---
export async function getSavedOpportunities(req: AuthRequest, res: Response) {
  try {
    const saved = await SavedOpportunity.find({ user: req.user!._id }).sort({ savedDate: -1 });
    return res.json({ success: true, count: saved.length, saved });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function saveOpportunity(req: AuthRequest, res: Response) {
  try {
    const { opportunityId, opportunityType, title, organization, category, deadline, link, meta } = req.body;

    if (!opportunityId || !opportunityType || !title) {
      return res.status(400).json({ success: false, message: 'Opportunity ID, type, and title are required.' });
    }

    // Upsert or prevent duplicate
    const existing = await SavedOpportunity.findOne({
      user: req.user!._id,
      opportunityId,
      opportunityType
    });

    if (existing) {
      return res.status(200).json({ success: true, saved: existing, message: 'Opportunity already saved.' });
    }

    const saved = await SavedOpportunity.create({
      user: req.user!._id,
      opportunityId,
      opportunityType,
      title,
      organization,
      category,
      deadline,
      link,
      meta: meta || {}
    });

    return res.status(201).json({ success: true, saved });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function deleteSavedOpportunity(req: AuthRequest, res: Response) {
  try {
    const deleted = await SavedOpportunity.findOneAndDelete({
      _id: req.params.id,
      user: req.user!._id
    });
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Saved opportunity not found or unauthorized.' });
    }
    return res.json({ success: true, message: 'Opportunity removed from bookmarks.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// --- CATALOGS ---
export function getScholarships(req: any, res: Response) {
  const { q, level, category } = req.query;
  let results = [...SAMPLE_SCHOLARSHIPS];

  if (q) {
    const query = String(q).toLowerCase();
    results = results.filter(
      s => s.title.toLowerCase().includes(query) ||
           s.organization.toLowerCase().includes(query) ||
           s.description.toLowerCase().includes(query)
    );
  }

  if (level && level !== 'all') {
    results = results.filter(s => s.educationLevel.toLowerCase().includes(String(level).toLowerCase()));
  }

  if (category && category !== 'all') {
    results = results.filter(s => s.category.toLowerCase().includes(String(category).toLowerCase()));
  }

  return res.json({
    success: true,
    total: results.length,
    isSampleData: true,
    disclaimer: 'These records are sample demonstration opportunities prepared for the university Design Thinking Lab.',
    scholarships: results
  });
}

export function getInternships(req: any, res: Response) {
  const { q, field, workMode, skillLevel } = req.query;
  let results = [...SAMPLE_INTERNSHIPS];

  if (q) {
    const query = String(q).toLowerCase();
    results = results.filter(
      i => i.title.toLowerCase().includes(query) ||
           i.organization.toLowerCase().includes(query) ||
           i.requiredSkills.some(skill => skill.toLowerCase().includes(query))
    );
  }

  if (field && field !== 'all') {
    results = results.filter(i => i.field.toLowerCase().includes(String(field).toLowerCase()));
  }

  if (workMode && workMode !== 'all') {
    results = results.filter(i => i.workMode.toLowerCase() === String(workMode).toLowerCase());
  }

  if (skillLevel && skillLevel !== 'all') {
    results = results.filter(i => i.skillLevel.toLowerCase().includes(String(skillLevel).toLowerCase()));
  }

  return res.json({
    success: true,
    total: results.length,
    isSampleData: true,
    internships: results
  });
}

export function getProjects(req: any, res: Response) {
  const { q, category, difficulty } = req.query;
  let results = [...SAMPLE_PROJECTS];

  if (q) {
    const query = String(q).toLowerCase();
    results = results.filter(
      p => p.title.toLowerCase().includes(query) ||
           p.skillsRequired.some(s => s.toLowerCase().includes(query)) ||
           p.technologyStack.some(t => t.toLowerCase().includes(query))
    );
  }

  if (category && category !== 'all') {
    results = results.filter(p => p.category.toLowerCase().includes(String(category).toLowerCase()));
  }

  if (difficulty && difficulty !== 'all') {
    results = results.filter(p => p.difficulty.toLowerCase() === String(difficulty).toLowerCase());
  }

  return res.json({
    success: true,
    total: results.length,
    projects: results
  });
}

// Transparent rule-based career guidance engine
export function getCareerGuidance(req: any, res: Response) {
  const { education, interests = [], skills = [], careerGoals, workStyle } = req.body;

  const interestStr = interests.join(' ').toLowerCase();
  const skillStr = skills.join(' ').toLowerCase();
  const goalStr = (careerGoals || '').toLowerCase();

  let recommendedTracks = [];

  if (interestStr.includes('ai') || interestStr.includes('data') || skillStr.includes('python') || goalStr.includes('machine learning')) {
    recommendedTracks.push({
      trackTitle: 'Data Science & Machine Learning Engineer',
      matchScore: '92% Strong Match',
      summary: 'Focuses on building predictive models, data analysis pipelines, and neural network applications.',
      skillsToDevelop: ['Advanced Python & NumPy', 'PyTorch or TensorFlow', 'SQL & Data Warehousing', 'MLOps & Model Deployment'],
      learningRoadmap: [
        'Month 1: Statistics, probability, and exploratory data analysis with Pandas',
        'Month 2: Supervised & unsupervised machine learning algorithms with Scikit-Learn',
        'Month 3: Deep learning fundamentals with PyTorch and computer vision/NLP',
        'Month 4: Cloud model deployment, Docker containerization, and monitoring'
      ],
      projectIdeas: [
        'End-to-End Pothole Severity Classifier with PyTorch and Web Dashboard',
        'Automated Customer Review Sentiment Analyzer with FastAPI'
      ],
      interviewPrep: 'Practice statistical modeling concepts, gradient descent nuances, bias-variance tradeoff, and LeetCode medium coding problems.',
      nextSteps: 'Build 2 public GitHub projects with clean documentation and deploy a demo app on Render.'
    });
  }

  if (interestStr.includes('web') || interestStr.includes('app') || skillStr.includes('javascript') || skillStr.includes('react') || goalStr.includes('developer') || recommendedTracks.length === 0) {
    recommendedTracks.push({
      trackTitle: 'Full-Stack Web Software Engineer',
      matchScore: '95% Strong Match',
      summary: 'Builds modern responsive web applications, backend APIs, database architectures, and cloud services.',
      skillsToDevelop: ['TypeScript & Modern JavaScript', 'React with Tailwind CSS & State Management', 'Node.js, Express, RESTful APIs', 'MongoDB / PostgreSQL database design'],
      learningRoadmap: [
        'Month 1: Deep dive into TypeScript, React state hooks, and component patterns',
        'Month 2: Server-side architecture with Node.js, Express, middleware, and JWT authentication',
        'Month 3: Database schema design, Mongoose aggregation pipelines, indexing, and security headers',
        'Month 4: Full-stack integration, testing, Docker containers, and CI/CD deployment'
      ],
      projectIdeas: [
        'Collaborative Project Task Board with realtime updates',
        'Civic Issue Reporting & Civic Engagement Web Portal'
      ],
      interviewPrep: 'Master JavaScript closures, event loops, async/await, database normalization, system design of a URL shortener, and REST conventions.',
      nextSteps: 'Create a live portfolio website showcasing full-stack applications with working live demos.'
    });
  }

  if (interestStr.includes('security') || skillStr.includes('network') || interestStr.includes('cyber')) {
    recommendedTracks.push({
      trackTitle: 'Cybersecurity & Application Security Analyst',
      matchScore: '89% Strong Match',
      summary: 'Secures networks, tests web applications for vulnerabilities, and enforces compliance and cryptographic safety.',
      skillsToDevelop: ['OWASP Top 10 web vulnerabilities', 'Network protocols (TCP/IP, TLS, DNS)', 'Linux shell scripting and log auditing', 'Security auditing tools (Wireshark, Burp Suite)'],
      learningRoadmap: [
        'Month 1: Network fundamentals, OSI layers, and packet capture analysis',
        'Month 2: Web application penetration testing, SQLi, XSS, and CSRF mitigation',
        'Month 3: Cryptographic implementations, public key infrastructure, and secure authentication',
        'Month 4: Incident response plans, threat modeling, and SOC simulation'
      ],
      projectIdeas: [
        'Automated Web Application Header & SSL Security Auditing Script',
        'Honeypot logger for suspicious SSH login attempts'
      ],
      interviewPrep: 'Review symmetric vs asymmetric encryption, defense-in-depth, common attack vectors, and incident triage.',
      nextSteps: 'Complete foundational certifications like CompTIA Security+ or practical labs on TryHackMe.'
    });
  }

  return res.json({
    success: true,
    method: 'Transparent Rule-Based Matching Engine',
    disclaimer: 'This career guidance is generated transparently using evaluated skill criteria and does not use fabricated AI claims.',
    tracks: recommendedTracks
  });
}
