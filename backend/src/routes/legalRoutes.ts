import { Router } from 'express';
import {
  getLegalDrafts,
  createLegalDraft,
  getLegalDraftById,
  updateLegalDraft,
  deleteLegalDraft,
  generateLetter,
  getLegalGuidance
} from '../controllers/legalController';
import { requireAuth } from '../middleware/auth';

const router = Router();

// Public guidance endpoints
router.get('/guidance', getLegalGuidance);
router.post('/generate-letter', generateLetter);

// Protected draft endpoints
router.get('/drafts', requireAuth, getLegalDrafts);
router.post('/drafts', requireAuth, createLegalDraft);
router.get('/drafts/:id', requireAuth, getLegalDraftById);
router.patch('/drafts/:id', requireAuth, updateLegalDraft);
router.delete('/drafts/:id', requireAuth, deleteLegalDraft);

export default router;
