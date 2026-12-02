import express from 'express';
import { body } from 'express-validator';
import rateLimit from 'express-rate-limit';
import { login, getMe, logout } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: {
    success: false,
    message: 'Too many login attempts. Please try again in 15 minutes.',
  },
});

router.post(
  '/login',
  loginLimiter,
  [
    body('password').notEmpty().withMessage('Password is required'),
    body().custom((value) => {
      if (!value.identifier && !value.email && !value.username) {
        throw new Error('Email or username is required');
      }
      return true;
    }),
  ],
  validateRequest,
  login
);

router.get('/me', protect, getMe);
router.post('/logout', logout);

export default router;
