import Settings from '../models/Settings.js';
import businessConfig from '../config/businessConfig.js';

export const getSettings = async (req, res, next) => {
  try {
    let settings = await Settings.findOne({ singletonKey: 'default' });
    if (!settings) {
      settings = await Settings.create({
        singletonKey: 'default',
        businessName: businessConfig.businessName,
        tagline: businessConfig.tagline,
        email: businessConfig.email,
        whatsapp: businessConfig.whatsapp,
        instagram: businessConfig.instagram,
        socialLinks: businessConfig.socialLinks,
      });
    }

    res.json({
      success: true,
      data: settings,
    });
  } catch (error) {
    next(error);
  }
};

export const updateSettings = async (req, res, next) => {
  try {
    const { businessName, tagline, email, whatsapp, instagram, socialLinks } = req.body;

    const settings = await Settings.findOneAndUpdate(
      { singletonKey: 'default' },
      {
        $set: {
          businessName,
          tagline,
          email,
          whatsapp,
          instagram,
          socialLinks: socialLinks || {},
        },
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.json({
      success: true,
      data: settings,
    });
  } catch (error) {
    next(error);
  }
};
