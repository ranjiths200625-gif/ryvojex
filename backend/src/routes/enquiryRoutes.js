import express from 'express';
import { body } from 'express-validator';
import rateLimit from 'express-rate-limit';
import {
  createEnquiry,
  getEnquiries,
  getEnquiryById,
  updateEnquiry,
  deleteEnquiry,
  getDashboardStats,
} from '../controllers/enquiryController.js';
import { protect, authorize } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = express.Router();

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: {
    success: false,
    message: 'Too many enquiries submitted recently. Please wait a few minutes.',
  },
});

router.post(
  '/',
  enquiryLimiter,
  [
    body('name').trim().notEmpty().withMessage('Full name is required'),
    body('email').trim().isEmail().withMessage('Please provide a valid email address'),
    body('phone').trim().notEmpty().withMessage('WhatsApp / phone number is required'),
    body('service').trim().notEmpty().withMessage('Service selection is required'),
    body('message').trim().notEmpty().withMessage('Project description is required'),
  ],
  validateRequest,
  createEnquiry
);

router.get('/stats', protect, authorize('superadmin', 'admin', 'editor'), getDashboardStats);
router.get('/', protect, authorize('superadmin', 'admin', 'editor'), getEnquiries);
router.get('/:id', protect, authorize('superadmin', 'admin', 'editor'), getEnquiryById);

router.put(
  '/:id',
  protect,
  authorize('superadmin', 'admin', 'editor'),
  [
    body('status')
      .optional()
      .isIn(['New', 'Contacted', 'In Progress', 'Completed', 'Cancelled'])
      .withMessage('Invalid enquiry status'),
  ],
  validateRequest,
  updateEnquiry
);

router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteEnquiry);

export default router;
