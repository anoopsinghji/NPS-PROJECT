// src/controllers/studentController.js
const { validationResult } = require('express-validator');
const Student = require('../models/Student');

/**
 * POST /api/students
 */
exports.createStudent = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const {
      studentCode,
      name,
      className,
      section,
      parentName,
      parentPhone,
      admissionDate,
    } = req.body;

    // Check if student code exists in the ACTIVE academic year
    const existing = await Student.findOne({ 
      studentCode,
      academicYear: req.activeAcademicYear 
    });
    
    if (existing) {
      return res.status(409).json({
        success: false,
        message: `Student code already exists in academic year ${req.activeAcademicYear}`,
      });
    }

    // Automatically assign to active academic year
    const student = await Student.create({
      studentCode,
      name,
      className,
      section,
      parentName,
      parentPhone,
      admissionDate,
      status: 'ACTIVE',
      academicYear: req.activeAcademicYear, // Auto-assign active year
    });

    res.status(201).json({
      success: true,
      message: `Student created successfully for academic year ${req.activeAcademicYear}`,
      student,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/students
 */
exports.listStudents = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page || '1', 10));
    const limit = Math.max(1, parseInt(req.query.limit || '20', 10));
    const skip = (page - 1) * limit;

    const filters = {};

    // Always filter by active academic year
    filters.academicYear = req.activeAcademicYear;
    filters.status = req.query.status || 'ACTIVE';

    if (req.query.className) {
      filters.className = req.query.className;
    }

    if (req.query.search) {
      const q = req.query.search;
      filters.$or = [
        { studentCode: { $regex: q, $options: 'i' } },
        { name: { $regex: q, $options: 'i' } },
        { parentName: { $regex: q, $options: 'i' } },
        { parentPhone: { $regex: q, $options: 'i' } },
      ];
    }

    const [students, total] = await Promise.all([
      Student.find(filters)
        .sort({ admissionDate: -1, name: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Student.countDocuments(filters),
    ]);

    res.json({
      success: true,
      data: {
        students,
        academicYear: req.activeAcademicYear,
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/students/code/:studentCode
 */
exports.getStudentByCode = async (req, res, next) => {
  try {
    const { studentCode } = req.params;

    // Find student in active academic year only
    const student = await Student.findOne({ 
      studentCode,
      academicYear: req.activeAcademicYear 
    }).lean();
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student not found in academic year ${req.activeAcademicYear}`,
      });
    }

    res.json({
      success: true,
      student,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/students/:studentCode
 */
exports.updateStudentByCode = async (req, res, next) => {
  try {
    const { studentCode } = req.params;

    // Update student in active academic year only
    const updated = await Student.findOneAndUpdate(
      { 
        studentCode,
        academicYear: req.activeAcademicYear 
      },
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: `Student not found in academic year ${req.activeAcademicYear}`,
      });
    }

    res.json({
      success: true,
      message: 'Student updated successfully',
      student: updated,
    });
  } catch (err) {
    next(err);
  }
};
