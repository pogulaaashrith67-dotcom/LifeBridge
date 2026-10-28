import { Router } from 'express';
import {
  getStudyPlans,
  createStudyPlan,
  getStudyPlanById,
  updateStudyPlan,
  deleteStudyPlan,
  getResumes,
  createResume,
  getResumeById,
  updateResume,
  deleteResume,
  getSavedOpportunities,
  saveOpportunity,
  deleteSavedOpportunity,
  getScholarships,
  getInternships,
  getProjects,
  getCareerGuidance
} from '../controllers/studentController';
import { requireAuth } from '../middleware/auth';

const router = Router();

// Public / Catalog endpoints
router.get('/scholarships', getScholarships);
router.get('/internships', getInternships);
router.get('/projects', getProjects);
router.post('/career-guidance', getCareerGuidance);

// Protected endpoints (requires user login)
router.get('/study-plans', requireAuth, getStudyPlans);
router.post('/study-plans', requireAuth, createStudyPlan);
router.get('/study-plans/:id', requireAuth, getStudyPlanById);
router.patch('/study-plans/:id', requireAuth, updateStudyPlan);
router.delete('/study-plans/:id', requireAuth, deleteStudyPlan);

router.get('/resumes', requireAuth, getResumes);
router.post('/resumes', requireAuth, createResume);
router.get('/resumes/:id', requireAuth, getResumeById);
router.patch('/resumes/:id', requireAuth, updateResume);
router.delete('/resumes/:id', requireAuth, deleteResume);

router.get('/saved-opportunities', requireAuth, getSavedOpportunities);
router.post('/saved-opportunities', requireAuth, saveOpportunity);
router.delete('/saved-opportunities/:id', requireAuth, deleteSavedOpportunity);

export default router;
