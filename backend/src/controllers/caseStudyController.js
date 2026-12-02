import CaseStudy from '../models/CaseStudy.js';
import { generateUniqueSlug } from '../utils/slugify.js';
import { deleteFromCloudinary } from '../config/cloudinary.js';

export const getCaseStudies = async (req, res, next) => {
  try {
    const { includeDrafts } = req.query;
    const filter = {};
    if (!(req.admin && includeDrafts === 'true')) {
      filter.published = true;
    }

    const items = await CaseStudy.find(filter).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    next(error);
  }
};

export const getCaseStudyBySlug = async (req, res, next) => {
  try {
    const filter = { slug: req.params.slug };
    if (!req.admin) {
      filter.published = true;
    }

    const item = await CaseStudy.findOne(filter);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Case study not found.',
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

export const createCaseStudy = async (req, res, next) => {
  try {
    const {
      title,
      slug: customSlug,
      category,
      overview,
      requirements,
      approach,
      designProcess,
      outcome,
      images,
      tools,
      isSample,
      published,
    } = req.body;

    const slug = customSlug
      ? await generateUniqueSlug(CaseStudy, customSlug)
      : await generateUniqueSlug(CaseStudy, title);

    const parsedTools = Array.isArray(tools)
      ? tools.map((t) => t.trim()).filter(Boolean)
      : typeof tools === 'string'
        ? tools.split(',').map((t) => t.trim()).filter(Boolean)
        : [];

    const item = await CaseStudy.create({
      title,
      slug,
      category: category || 'Websites',
      overview,
      requirements,
      approach,
      designProcess: designProcess || '',
      outcome,
      images: Array.isArray(images) ? images : [],
      tools: parsedTools,
      isSample: Boolean(isSample),
      published: published !== undefined ? Boolean(published) : true,
    });

    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCaseStudy = async (req, res, next) => {
  try {
    const existing = await CaseStudy.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Case study not found.',
      });
    }

    const updates = { ...req.body };

    if (updates.title && !updates.slug && updates.title !== existing.title) {
      updates.slug = await generateUniqueSlug(CaseStudy, updates.title, existing._id);
    }

    if (updates.tools !== undefined) {
      updates.tools = Array.isArray(updates.tools)
        ? updates.tools.map((t) => t.trim()).filter(Boolean)
        : typeof updates.tools === 'string'
          ? updates.tools.split(',').map((t) => t.trim()).filter(Boolean)
          : [];
    }

    if (Array.isArray(updates.images)) {
      const nextIds = new Set(updates.images.map((i) => i.publicId).filter(Boolean));
      for (const oldImg of existing.images || []) {
        if (oldImg.publicId && !nextIds.has(oldImg.publicId)) {
          await deleteFromCloudinary(oldImg.publicId);
        }
      }
    }

    const updated = await CaseStudy.findByIdAndUpdate(req.params.id, updates, {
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

export const deleteCaseStudy = async (req, res, next) => {
  try {
    const item = await CaseStudy.findById(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Case study not found.',
      });
    }

    for (const img of item.images || []) {
      if (img.publicId) {
        await deleteFromCloudinary(img.publicId);
      }
    }

    await item.deleteOne();
    res.json({
      success: true,
      message: 'Case study deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
