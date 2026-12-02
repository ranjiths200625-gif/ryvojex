import mongoose from 'mongoose';

/**
 * Future Client Dashboard Foundation Model
 * Prepared for future client login, project status tracking, file sharing, and feedback.
 */
const clientProjectSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: true,
      trim: true,
    },
    clientEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    projectTitle: {
      type: String,
      required: true,
      trim: true,
    },
    service: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['Discovery', 'Planning', 'Design', 'Development', 'Review', 'Delivered'],
      default: 'Discovery',
    },
    details: {
      type: String,
      default: '',
    },
    sharedFiles: [
      {
        label: String,
        url: String,
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    feedback: [
      {
        author: String,
        comment: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

clientProjectSchema.index({ clientEmail: 1 });

export default mongoose.model('ClientProject', clientProjectSchema);
