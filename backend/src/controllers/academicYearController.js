const AcademicYear = require('../models/AcademicYear');

// ===============================
// CREATE ACADEMIC YEAR
// ===============================
exports.createAcademicYear = async (req, res, next) => {
  try {
    const { name, startDate, endDate } = req.body;

    if (!name || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'name, startDate and endDate are required',
      });
    }

    const exists = await AcademicYear.findOne({ name });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: 'Academic year already exists',
      });
    }

    // check if any active year exists
    const activeExists = await AcademicYear.findOne({ isActive: true });

    const year = await AcademicYear.create({
      name,
      startDate,
      endDate,
      isActive: !activeExists, // 🔥 first year becomes active automatically
    });

    res.status(201).json({
      success: true,
      message: 'Academic year created successfully',
      data: year,
    });
  } catch (err) {
    next(err);
  }
};

// ===============================
// GET ALL ACADEMIC YEARS
// ===============================
exports.getAllAcademicYears = async (req, res, next) => {
  try {
    const years = await AcademicYear.find().sort({ startDate: -1 });

    res.json({
      success: true,
      data: years,
    });
  } catch (err) {
    next(err);
  }
};

// ===============================
// GET ACTIVE ACADEMIC YEAR
// ===============================
exports.getActiveAcademicYear = async (req, res, next) => {
  try {
    const year = await AcademicYear.findOne({ isActive: true });

    if (!year) {
      return res.status(404).json({
        success: false,
        message: 'No active academic year found',
      });
    }

    res.json({
      success: true,
      data: year,
    });
  } catch (err) {
    next(err);
  }
};

// ===============================
// ACTIVATE ACADEMIC YEAR
// ===============================
exports.activateAcademicYear = async (req, res, next) => {
  try {
    const { id } = req.params;

    const year = await AcademicYear.findById(id);
    if (!year) {
      return res.status(404).json({
        success: false,
        message: 'Academic year not found',
      });
    }

    if (year.isLocked) {
      return res.status(400).json({
        success: false,
        message: 'Locked academic year cannot be activated',
      });
    }

    // deactivate all
    await AcademicYear.updateMany({}, { isActive: false });

    // activate selected
    year.isActive = true;
    await year.save();

    res.json({
      success: true,
      message: 'Academic year activated successfully',
      data: year,
    });
  } catch (err) {
    next(err);
  }
};

// ===============================
// LOCK ACADEMIC YEAR
// ===============================
exports.lockAcademicYear = async (req, res, next) => {
  try {
    const { id } = req.params;

    const year = await AcademicYear.findById(id);
    if (!year) {
      return res.status(404).json({
        success: false,
        message: 'Academic year not found',
      });
    }

    year.isLocked = true;
    year.isActive = false; // 🔒 locked year cannot remain active
    await year.save();

    res.json({
      success: true,
      message: 'Academic year locked successfully',
      data: year,
    });
  } catch (err) {
    next(err);
  }
};
