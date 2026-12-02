import express from 'express';
import {
  getClientPortalStatus,
  getClientProjectsAdmin,
} from '../controllers/clientPortalController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/status', getClientPortalStatus);
router.get(
  '/projects',
  protect,
  authorize('superadmin', 'admin'),
  getClientProjectsAdmin
);

export default router;
