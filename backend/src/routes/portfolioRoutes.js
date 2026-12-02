import express from 'express';
import { body } from 'express-validator';
import {
  getPortfolios,
  getPortfolioBySlug,
  createPortfolio,
  updatePortfolio,
  deletePortfolio,
} from '../controllers/portfolioController.js';
import { protect, optionalAuth, authorize } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = express.Router();

const portfolioValidators = [
  body('title').trim().notEmpty().withMessage('Project title is required'),
  body('category')
    .isIn(['Websites', 'Posters', 'Logos', 'Photo Editing', 'Video Editing'])
    .withMessage('Invalid portfolio category'),
  body('description').trim().notEmpty().withMessage('Project description is required'),
  body('thumbnail.url').trim().notEmpty().withMessage('Thumbnail image URL is required'),
];

router.get('/', optionalAuth, getPortfolios);
router.get('/:slug', optionalAuth, getPortfolioBySlug);

router.post(
  '/',
  protect,
  authorize('superadmin', 'admin', 'editor'),
  portfolioValidators,
  validateRequest,
  createPortfolio
);

router.put(
  '/:id',
  protect,
  authorize('superadmin', 'admin', 'editor'),
  updatePortfolio
);

router.delete(
  '/:id',
  protect,
  authorize('superadmin', 'admin'),
  deletePortfolio
);

export default router;
