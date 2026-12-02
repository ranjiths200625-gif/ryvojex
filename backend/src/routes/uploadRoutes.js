import express from 'express';
import {
  uploadSingleImage,
  uploadMultipleImages,
  removeUploadedImage,
} from '../controllers/uploadController.js';
import { protect, authorize } from '../middleware/auth.js';
import { uploadSingle, uploadMultiple } from '../middleware/upload.js';

const router = express.Router();

router.post(
  '/single',
  protect,
  authorize('superadmin', 'admin', 'editor'),
  uploadSingle,
  uploadSingleImage
);

router.post(
  '/multiple',
  protect,
  authorize('superadmin', 'admin', 'editor'),
  uploadMultiple,
  uploadMultipleImages
);

router.delete(
  '/',
  protect,
  authorize('superadmin', 'admin'),
  removeUploadedImage
);

export default router;
