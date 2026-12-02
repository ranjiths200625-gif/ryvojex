import { uploadBufferToCloudinary, deleteFromCloudinary } from '../config/cloudinary.js';

export const uploadSingleImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided.',
      });
    }

    const folder = req.body.folder || 'ryvojex/uploads';
    const result = await uploadBufferToCloudinary(req.file.buffer, folder);

    res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const uploadMultipleImages = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No image files provided.',
      });
    }

    const folder = req.body.folder || 'ryvojex/uploads';
    const uploads = await Promise.all(
      req.files.map((file) => uploadBufferToCloudinary(file.buffer, folder))
    );

    res.status(201).json({
      success: true,
      data: uploads,
    });
  } catch (error) {
    next(error);
  }
};

export const removeUploadedImage = async (req, res, next) => {
  try {
    const { publicId } = req.body;
    if (!publicId) {
      return res.status(400).json({
        success: false,
        message: 'publicId is required.',
      });
    }

    const result = await deleteFromCloudinary(publicId);
    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
