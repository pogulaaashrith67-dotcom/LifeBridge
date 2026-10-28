import { Router } from 'express';
import {
  createReport,
  getMyReports,
  getPublicReports,
  getReportById,
  updateReportStatus
} from '../controllers/reportController';
import { requireAuth, optionalAuth } from '../middleware/auth';

const router = Router();

// Publicly viewable reports
router.get('/public', getPublicReports);

// User reports
router.get('/mine', requireAuth, getMyReports);

// Create report (supports anonymous reporting or authenticated attachment)
router.post('/', optionalAuth, createReport);

// View single report
router.get('/:id', optionalAuth, getReportById);

// Update status (for demo verification or admin)
router.patch('/:id/status', requireAuth, updateReportStatus);

export default router;
