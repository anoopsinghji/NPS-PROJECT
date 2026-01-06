const { validationResult } = require('express-validator');
const FeeStructure = require('../models/FeeStructure');

// ===============================
// CREATE fee structure
// ===============================
exports.createFeeStructure = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { className, totalFee } = req.body;

    // Always use the active academic year from middleware
    const academicYear = req.activeAcademicYear;

    const exists = await FeeStructure.findOne({ className, academicYear });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: `Fee structure already exists for ${className} in academic year ${academicYear}`,
      });
    }

    const fs = await FeeStructure.create({
      className,
      academicYear,
      totalFee,
    });

    return res.status(201).json({
      success: true,
      message: `Fee structure created for ${academicYear}`,
      data: fs,
    });
  } catch (err) {
    next(err);
  }
};

// ===============================
// GET fee structure (class + year)
// ===============================
exports.getFeeForClass = async (req, res, next) => {
  try {
    const { className } = req.query;

    if (!className) {
      return res.status(400).json({
        success: false,
        message: 'className is required',
      });
    }

    // Always use active academic year
    const academicYear = req.activeAcademicYear;

    const fs = await FeeStructure.findOne({ className, academicYear });

    if (!fs) {
      return res.status(404).json({
        success: false,
        message: `Fee structure not found for ${className} in ${academicYear}`,
      });
    }

    return res.json({
      success: true,
      data: fs,
    });
  } catch (err) {
    next(err);
  }
};

// ===============================
// GET all fee structures
// ===============================
exports.getAllFeeStructures = async (req, res, next) => {
  try {
    // Only show fee structures for active academic year
    const academicYear = req.activeAcademicYear;
    
    const list = await FeeStructure.find({ academicYear }).sort({
      className: 1,
    });

    return res.json({
      success: true,
      academicYear,
      data: list,
    });
  } catch (err) {
    next(err);
  }
};

// ===============================
// UPDATE fee structure
// ===============================
exports.updateFeeStructure = async (req, res, next) => {
  try {
    const { id } = req.params;
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { className, totalFee } = req.body;

    // Ensure we're updating within the active academic year
    const academicYear = req.activeAcademicYear;

    const fs = await FeeStructure.findOne({ _id: id, academicYear });
    if (!fs) {
      return res.status(404).json({
        success: false,
        message: `Fee structure not found in ${academicYear}`,
      });
    }

    fs.className = className;
    fs.totalFee = totalFee;
    // academicYear stays the same

    await fs.save();

    return res.json({
      success: true,
      message: 'Fee structure updated successfully',
      data: fs,
    });
  } catch (err) {
    next(err);
  }
};
