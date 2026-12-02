import Enquiry from '../models/Enquiry.js';
import Portfolio from '../models/Portfolio.js';
import Settings from '../models/Settings.js';
import { sendEnquiryNotification } from '../config/mailer.js';

export const createEnquiry = async (req, res, next) => {
  try {
    const {
      name,
      email,
      phone,
      service,
      budget,
      message,
      source,
      quotationDetails,
    } = req.body;

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      service,
      budget: budget || '',
      message,
      source: source || 'contact',
      quotationDetails: quotationDetails || {},
    });

    const settings = await Settings.findOne({ singletonKey: 'default' }).lean();
    const emailResult = await sendEnquiryNotification(enquiry, settings?.email);

    res.status(201).json({
      success: true,
      message: 'Your enquiry has been submitted successfully. We will get back to you soon!',
      emailSent: emailResult.sent,
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
};

export const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalEnquiries,
      newEnquiries,
      inProgressProjects,
      completedProjects,
      totalPortfolioProjects,
      recentEnquiries,
    ] = await Promise.all([
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: 'New' }),
      Enquiry.countDocuments({ status: 'In Progress' }),
      Enquiry.countDocuments({ status: 'Completed' }),
      Portfolio.countDocuments(),
      Enquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    res.json({
      success: true,
      data: {
        totalEnquiries,
        newEnquiries,
        inProgressProjects,
        completedProjects,
        totalPortfolioProjects,
        recentEnquiries,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getEnquiries = async (req, res, next) => {
  try {
    const { search, service, status } = req.query;
    const filter = {};

    if (service && service !== 'All') {
      filter.service = service;
    }

    if (status && status !== 'All') {
      filter.status = status;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { name: regex },
        { email: regex },
        { phone: regex },
        { service: regex },
        { message: regex },
      ];
    }

    const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    next(error);
  }
};

export const getEnquiryById = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found.',
      });
    }

    res.json({
      success: true,
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
};

export const updateEnquiry = async (req, res, next) => {
  try {
    const { status, adminNotes } = req.body;
    const enquiry = await Enquiry.findById(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found.',
      });
    }

    if (status !== undefined) enquiry.status = status;
    if (adminNotes !== undefined) enquiry.adminNotes = adminNotes;

    await enquiry.save();

    res.json({
      success: true,
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteEnquiry = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found.',
      });
    }

    await enquiry.deleteOne();
    res.json({
      success: true,
      message: 'Enquiry deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
