import Portfolio from '../models/Portfolio.js';
import { generateUniqueSlug } from '../utils/slugify.js';
import { deleteFromCloudinary } from '../config/cloudinary.js';

export const getPortfolios = async (req, res, next) => {
  try {
    const { category, featured, includeDrafts } = req.query;
    const filter = {};

    const canViewDrafts = Boolean(req.admin) && includeDrafts === 'true';
    if (!canViewDrafts) {
      filter.published = true;
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (featured === 'true') {
      filter.featured = true;
    }

    const items = await Portfolio.find(filter).sort({ featured: -1, createdAt: -1 });
    res.json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    next(error);
  }
};

export const getPortfolioBySlug = async (req, res, next) => {
  try {
    const filter = { slug: req.params.slug };
    if (!req.admin) {
      filter.published = true;
    }

    const item = await Portfolio.findOne(filter);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio project not found.',
      });
    }

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

export const createPortfolio = async (req, res, next) => {
  try {
    const {
      title,
      slug: customSlug,
      category,
      description,
      thumbnail,
      gallery,
      tools,
      featured,
      published,
      isSample,
      liveUrl,
    } = req.body;

    const slug = customSlug
      ? await generateUniqueSlug(Portfolio, customSlug)
      : await generateUniqueSlug(Portfolio, title);

    const parsedTools = Array.isArray(tools)
      ? tools.map((t) => t.trim()).filter(Boolean)
      : typeof tools === 'string'
        ? tools.split(',').map((t) => t.trim()).filter(Boolean)
        : [];

    const project = await Portfolio.create({
      title,
      slug,
      category,
      description,
      thumbnail,
      gallery: Array.isArray(gallery) ? gallery : [],
      tools: parsedTools,
      featured: Boolean(featured),
      published: published !== undefined ? Boolean(published) : true,
      isSample: Boolean(isSample),
      liveUrl: liveUrl || '',
    });

    res.status(201).json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

export const updatePortfolio = async (req, res, next) => {
  try {
    const existing = await Portfolio.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio project not found.',
      });
    }

    const updates = { ...req.body };

    if (updates.title && !updates.slug && updates.title !== existing.title) {
      updates.slug = await generateUniqueSlug(Portfolio, updates.title, existing._id);
    } else if (updates.slug && updates.slug !== existing.slug) {
      updates.slug = await generateUniqueSlug(Portfolio, updates.slug, existing._id);
    }

    if (updates.tools !== undefined) {
      updates.tools = Array.isArray(updates.tools)
        ? updates.tools.map((t) => t.trim()).filter(Boolean)
        : typeof updates.tools === 'string'
          ? updates.tools.split(',').map((t) => t.trim()).filter(Boolean)
          : [];
    }

    // Delete replaced thumbnail from Cloudinary if publicId changed
    if (
      updates.thumbnail?.publicId !== undefined &&
      existing.thumbnail?.publicId &&
      updates.thumbnail.publicId !== existing.thumbnail.publicId
    ) {
      await deleteFromCloudinary(existing.thumbnail.publicId);
    }

    // Delete removed gallery images from Cloudinary
    if (Array.isArray(updates.gallery)) {
      const nextPublicIds = new Set(
        updates.gallery.map((img) => img.publicId).filter(Boolean)
      );
      for (const oldImg of existing.gallery || []) {
        if (oldImg.publicId && !nextPublicIds.has(oldImg.publicId)) {
          await deleteFromCloudinary(oldImg.publicId);
        }
      }
    }

    const updated = await Portfolio.findByIdAndUpdate(req.params.id, updates, {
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

export const deletePortfolio = async (req, res, next) => {
  try {
    const project = await Portfolio.findById(req.params.id);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio project not found.',
      });
    }

    if (project.thumbnail?.publicId) {
      await deleteFromCloudinary(project.thumbnail.publicId);
    }
    for (const img of project.gallery || []) {
      if (img.publicId) {
        await deleteFromCloudinary(img.publicId);
      }
    }

    await project.deleteOne();

    res.json({
      success: true,
      message: 'Portfolio project deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
