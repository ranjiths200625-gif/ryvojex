import mongoose from 'mongoose';

const caseStudyImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, default: '', trim: true },
    caption: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const caseStudySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Case study title is required'],
      trim: true,
      maxlength: [160, 'Title cannot exceed 160 characters'],
    },
    slug: {
      type: String,
      required: [true, 'Case study slug is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    category: {
      type: String,
      default: 'Websites',
      trim: true,
    },
    overview: {
      type: String,
      required: [true, 'Overview is required'],
      trim: true,
    },
    requirements: {
      type: String,
      required: [true, 'Client requirements are required'],
      trim: true,
    },
    approach: {
      type: String,
      required: [true, 'Creative approach is required'],
      trim: true,
    },
    designProcess: {
      type: String,
      default: '',
      trim: true,
    },
    outcome: {
      type: String,
      required: [true, 'Final outcome is required'],
      trim: true,
    },
    images: {
      type: [caseStudyImageSchema],
      default: [],
    },
    tools: {
      type: [String],
      default: [],
    },
    isSample: {
      type: Boolean,
      default: false,
    },
    published: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

caseStudySchema.index({ published: 1, createdAt: -1 });

export default mongoose.model('CaseStudy', caseStudySchema);
