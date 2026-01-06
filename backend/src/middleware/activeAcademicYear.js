// src/middleware/activeAcademicYear.js
const AcademicYear = require('../models/AcademicYear');

/**
 * Middleware to automatically inject the active academic year into every request
 * This ensures all CRUD operations are scoped to the current active year
 */
const activeAcademicYearMiddleware = async (req, res, next) => {
  try {
    // Find the currently active academic year
    const activeYear = await AcademicYear.findOne({ isActive: true });

    if (!activeYear) {
      return res.status(400).json({
        success: false,
        message: 'No active academic year found. Please set an academic year as active.',
      });
    }

    // Attach to request object for use in controllers
    req.activeAcademicYear = activeYear.name;
    req.activeAcademicYearId = activeYear._id;
    
    next();
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Error fetching active academic year',
      error: err.message,
    });
  }
};

module.exports = activeAcademicYearMiddleware;
