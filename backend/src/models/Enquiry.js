import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: [120, 'Name cannot exceed 120 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    phone: {
      type: String,
      required: [true, 'WhatsApp / phone number is required'],
      trim: true,
      maxlength: [30, 'Phone number cannot exceed 30 characters'],
    },
    service: {
      type: String,
      required: [true, 'Service selection is required'],
      trim: true,
    },
    budget: {
      type: String,
      default: '',
      trim: true,
      maxlength: [80, 'Budget cannot exceed 80 characters'],
    },
    message: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      maxlength: [5000, 'Project description cannot exceed 5000 characters'],
    },
    source: {
      type: String,
      enum: ['contact', 'quotation', 'service', 'portfolio'],
      default: 'contact',
    },
    quotationDetails: {
      complexity: { type: String, default: '' },
      features: { type: [String], default: [] },
      timeline: { type: String, default: '' },
      additionalRequirements: { type: String, default: '' },
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'In Progress', 'Completed', 'Cancelled'],
      default: 'New',
    },
    adminNotes: {
      type: String,
      default: '',
      maxlength: [3000, 'Admin notes cannot exceed 3000 characters'],
    },
  },
  { timestamps: true }
);

enquirySchema.index({ status: 1, createdAt: -1 });
enquirySchema.index({ service: 1 });
enquirySchema.index({ name: 'text', email: 'text', message: 'text' });

export default mongoose.model('Enquiry', enquirySchema);
