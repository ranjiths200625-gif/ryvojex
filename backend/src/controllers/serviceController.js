import Service from '../models/Service.js';
import { generateUniqueSlug } from '../utils/slugify.js';

export const getServices = async (req, res, next) => {
  try {
    const { includeDrafts } = req.query;
    const filter = {};
    if (!(req.admin && includeDrafts === 'true')) {
      filter.published = true;
    }

    const services = await Service.find(filter).sort({ order: 1, createdAt: 1 });
    res.json({
      success: true,
      count: services.length,
      data: services,
    });
  } catch (error) {
    next(error);
  }
};

export const createService = async (req, res, next) => {
  try {
    const { title, slug: customSlug, description, icon, features, published, order } = req.body;
    const slug = customSlug
      ? await generateUniqueSlug(Service, customSlug)
      : await generateUniqueSlug(Service, title);

    const parsedFeatures = Array.isArray(features)
      ? features.map((f) => f.trim()).filter(Boolean)
      : typeof features === 'string'
        ? features.split('\n').map((f) => f.trim()).filter(Boolean)
        : [];

    const service = await Service.create({
      title,
      slug,
      description,
      icon: icon || 'Sparkles',
      features: parsedFeatures,
      published: published !== undefined ? Boolean(published) : true,
      order: Number(order) || 0,
    });

    res.status(201).json({
      success: true,
      data: service,
    });
  } catch (error) {
    next(error);
  }
};

export const updateService = async (req, res, next) => {
  try {
    const existing = await Service.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Service not found.',
      });
    }

    const updates = { ...req.body };
    if (updates.title && !updates.slug && updates.title !== existing.title) {
      updates.slug = await generateUniqueSlug(Service, updates.title, existing._id);
    }

    if (updates.features !== undefined) {
      updates.features = Array.isArray(updates.features)
        ? updates.features.map((f) => f.trim()).filter(Boolean)
        : typeof updates.features === 'string'
          ? updates.features.split('\n').map((f) => f.trim()).filter(Boolean)
          : [];
    }

    const updated = await Service.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteService = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found.',
      });
    }

    await service.deleteOne();
    res.json({
      success: true,
      message: 'Service deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
