import express from 'express';
import { body } from 'express-validator';
import {
  getServices,
  createService,
  updateService,
  deleteService,
} from '../controllers/serviceController.js';
import { protect, optionalAuth, authorize } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = express.Router();

router.get('/', optionalAuth, getServices);

router.post(
  '/',
  protect,
  authorize('superadmin', 'admin', 'editor'),
  [
    body('title').trim().notEmpty().withMessage('Service title is required'),
    body('description').trim().notEmpty().withMessage('Service description is required'),
  ],
  validateRequest,
  createService
);

router.put(
  '/:id',
  protect,
  authorize('superadmin', 'admin', 'editor'),
  updateService
);

router.delete(
  '/:id',
  protect,
  authorize('superadmin', 'admin'),
  deleteService
);

export default router;
