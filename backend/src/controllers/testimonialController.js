import Testimonial from '../models/Testimonial.js';

export const getTestimonials = async (req, res, next) => {
  try {
    const { includeDrafts } = req.query;
    const filter = {};
    if (!(req.admin && includeDrafts === 'true')) {
      filter.published = true;
    }

    const testimonials = await Testimonial.find(filter).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: testimonials.length,
      data: testimonials,
    });
  } catch (error) {
    next(error);
  }
};

export const createTestimonial = async (req, res, next) => {
  try {
    const { clientName, clientRole, content, rating, published, isSample } = req.body;
    const testimonial = await Testimonial.create({
      clientName,
      clientRole,
      content,
      rating: Number(rating) || 5,
      published: published !== undefined ? Boolean(published) : true,
      isSample: Boolean(isSample),
    });

    res.status(201).json({
      success: true,
      data: testimonial,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTestimonial = async (req, res, next) => {
  try {
    const updated = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found.',
      });
    }

    res.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTestimonial = async (req, res, next) => {
  try {
    const deleted = await Testimonial.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found.',
      });
    }

    res.json({
      success: true,
      message: 'Testimonial deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
