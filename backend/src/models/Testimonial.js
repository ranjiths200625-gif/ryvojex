import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
      maxlength: [100, 'Client name cannot exceed 100 characters'],
    },
    clientRole: {
      type: String,
      required: [true, 'Client role / company is required'],
      trim: true,
      maxlength: [120, 'Client role cannot exceed 120 characters'],
    },
    content: {
      type: String,
      required: [true, 'Testimonial content is required'],
      trim: true,
      maxlength: [1500, 'Testimonial cannot exceed 1500 characters'],
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 5,
    },
    published: {
      type: Boolean,
      default: true,
    },
    isSample: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

testimonialSchema.index({ published: 1, createdAt: -1 });

export default mongoose.model('Testimonial', testimonialSchema);
