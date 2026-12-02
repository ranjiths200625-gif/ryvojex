export const defaultBusinessConfig = {
  businessName: import.meta.env.VITE_BUSINESS_NAME || 'RYVOJEX',
  tagline: import.meta.env.VITE_BUSINESS_TAGLINE || 'Your Vision, Our Creation.',
  email: import.meta.env.VITE_BUSINESS_EMAIL || 'hello@ryvojex.com',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '919999999999',
  instagram: import.meta.env.VITE_INSTAGRAM_URL || 'https://instagram.com/ryvojex',
  socialLinks: {
    linkedin: '',
    behance: '',
    dribbble: '',
    youtube: '',
    twitter: '',
  },
};

export default defaultBusinessConfig;
