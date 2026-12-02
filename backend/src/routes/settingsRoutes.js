import express from 'express';
import { body } from 'express-validator';
import { getSettings, updateSettings } from '../controllers/settingsController.js';
import { protect, authorize } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = express.Router();

router.get('/', getSettings);

router.put(
  '/',
  protect,
  authorize('superadmin', 'admin'),
  [
    body('businessName').trim().notEmpty().withMessage('Business name is required'),
    body('tagline').trim().notEmpty().withMessage('Tagline is required'),
    body('email').trim().isEmail().withMessage('Valid email is required'),
    body('whatsapp').trim().notEmpty().withMessage('WhatsApp number is required'),
  ],
  validateRequest,
  updateSettings
);

export default router;
