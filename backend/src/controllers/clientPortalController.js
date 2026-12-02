import ClientProject from '../models/ClientProject.js';

/**
 * Future Client Dashboard Foundation Controller
 * Provides architectural endpoints for future client login, project tracking,
 * file sharing, and feedback workflows.
 */
export const getClientPortalStatus = async (_req, res) => {
  res.json({
    success: true,
    module: 'Client Dashboard Foundation',
    status: 'ready_for_expansion',
    plannedFeatures: [
      'Client Login',
      'Project Status Tracking',
      'Project Details',
      'File Sharing',
      'Client Feedback',
    ],
  });
};

export const getClientProjectsAdmin = async (_req, res, next) => {
  try {
    const projects = await ClientProject.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};
