import express from 'express';
import { body } from 'express-validator';
import {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../controllers/testimonialController.js';
import { protect, optionalAuth, authorize } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = express.Router();

router.get('/', optionalAuth, getTestimonials);

router.post(
  '/',
  protect,
  authorize('superadmin', 'admin', 'editor'),
  [
    body('clientName').trim().notEmpty().withMessage('Client name is required'),
    body('clientRole').trim().notEmpty().withMessage('Client role is required'),
    body('content').trim().notEmpty().withMessage('Testimonial content is required'),
    body('rating').optional().isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  ],
  validateRequest,
  createTestimonial
);

router.put(
  '/:id',
  protect,
  authorize('superadmin', 'admin', 'editor'),
  updateTestimonial
);

router.delete(
  '/:id',
  protect,
  authorize('superadmin', 'admin'),
  deleteTestimonial
);

export default router;
