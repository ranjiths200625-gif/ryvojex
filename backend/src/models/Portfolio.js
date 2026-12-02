import mongoose from 'mongoose';

const imageAssetSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
      trim: true,
    },
    publicId: {
      type: String,
      default: '',
      trim: true,
    },
  },
  { _id: false }
);

const portfolioSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [140, 'Title cannot exceed 140 characters'],
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Websites', 'Posters', 'Logos', 'Photo Editing', 'Video Editing'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [3000, 'Description cannot exceed 3000 characters'],
    },
    thumbnail: {
      type: imageAssetSchema,
      required: [true, 'Thumbnail image is required'],
    },
    gallery: {
      type: [imageAssetSchema],
      default: [],
    },
    tools: {
      type: [String],
      default: [],
    },
    featured: {
      type: Boolean,
      default: false,
    },
    published: {
      type: Boolean,
      default: true,
    },
    isSample: {
      type: Boolean,
      default: false,
    },
    liveUrl: {
      type: String,
      default: '',
      trim: true,
    },
  },
  { timestamps: true }
);

portfolioSchema.index({ category: 1, published: 1 });
portfolioSchema.index({ featured: 1, published: 1 });

export default mongoose.model('Portfolio', portfolioSchema);
