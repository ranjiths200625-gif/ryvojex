import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'default',
      unique: true,
    },
    businessName: {
      type: String,
      required: true,
      trim: true,
      default: 'RYVOJEX',
    },
    tagline: {
      type: String,
      required: true,
      trim: true,
      default: 'Your Vision, Our Creation.',
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      default: 'hello@ryvojex.com',
    },
    whatsapp: {
      type: String,
      required: true,
      trim: true,
      default: '919999999999',
    },
    instagram: {
      type: String,
      default: 'https://instagram.com/ryvojex',
      trim: true,
    },
    socialLinks: {
      linkedin: { type: String, default: '', trim: true },
      behance: { type: String, default: '', trim: true },
      dribbble: { type: String, default: '', trim: true },
      youtube: { type: String, default: '', trim: true },
      twitter: { type: String, default: '', trim: true },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Settings', settingsSchema);
