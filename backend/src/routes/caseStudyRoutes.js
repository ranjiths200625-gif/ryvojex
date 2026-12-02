import express from 'express';
import { body } from 'express-validator';
import {
  getCaseStudies,
  getCaseStudyBySlug,
  createCaseStudy,
  updateCaseStudy,
  deleteCaseStudy,
} from '../controllers/caseStudyController.js';
import { protect, optionalAuth, authorize } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = express.Router();

router.get('/', optionalAuth, getCaseStudies);
router.get('/:slug', optionalAuth, getCaseStudyBySlug);

router.post(
  '/',
  protect,
  authorize('superadmin', 'admin', 'editor'),
  [
    body('title').trim().notEmpty().withMessage('Case study title is required'),
    body('overview').trim().notEmpty().withMessage('Overview is required'),
    body('requirements').trim().notEmpty().withMessage('Client requirements are required'),
    body('approach').trim().notEmpty().withMessage('Creative approach is required'),
    body('outcome').trim().notEmpty().withMessage('Final outcome is required'),
  ],
  validateRequest,
  createCaseStudy
);

router.put(
  '/:id',
  protect,
  authorize('superadmin', 'admin', 'editor'),
  updateCaseStudy
);

router.delete(
  '/:id',
  protect,
  authorize('superadmin', 'admin'),
  deleteCaseStudy
);

export default router;
