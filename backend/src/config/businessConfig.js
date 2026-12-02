export const businessConfig = {
  businessName: process.env.BUSINESS_NAME || 'RYVOJEX',
  tagline: process.env.BUSINESS_TAGLINE || 'Your Vision, Our Creation.',
  email: process.env.BUSINESS_EMAIL || 'hello@ryvojex.com',
  whatsapp: process.env.BUSINESS_WHATSAPP || '919999999999',
  instagram: process.env.BUSINESS_INSTAGRAM || 'https://instagram.com/ryvojex',
  socialLinks: {
    linkedin: process.env.SOCIAL_LINKEDIN || 'https://linkedin.com/company/ryvojex',
    behance: process.env.SOCIAL_BEHANCE || 'https://behance.net/ryvojex',
    dribbble: process.env.SOCIAL_DRIBBBLE || 'https://dribbble.com/ryvojex',
    youtube: process.env.SOCIAL_YOUTUBE || 'https://youtube.com/@ryvojex',
    twitter: process.env.SOCIAL_TWITTER || 'https://x.com/ryvojex',
  },
};

export default businessConfig;
