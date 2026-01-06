// src/controllers/dashboardController.js
const mongoose = require('mongoose');
const AcademicYear = require('../models/AcademicYear');
const Student = require('../models/Student');
const FeeStructure = require('../models/FeeStructure');
const Payment = require('../models/Payment');

exports.getDashboardSummary = async (req, res, next) => {
  try {
    // 1️⃣ Get ACTIVE academic year - always use the active one
    const activeYear = await AcademicYear.findOne({ isActive: true });

    if (!activeYear) {
      return res.status(400).json({
        success: false,
        message: 'No active academic year found. Please set an academic year as active.',
      });
    }

    const academicYear = activeYear.name;

    // 2️⃣ Students count
    const totalStudents = await Student.countDocuments({
      status: 'ACTIVE',
      academicYear,
    });

    // 3️⃣ Fee structures for this year
    const feeStructures = await FeeStructure.find({ academicYear });

    const totalFee = feeStructures.reduce(
      (sum, f) => sum + Number(f.totalFee || 0),
      0
    );

    // 4️⃣ Payments for this year
    const payments = await Payment.find({ academicYear });

    const totalCollected = payments.reduce(
      (sum, p) => sum + Number(p.amountPaid || 0),
      0
    );

    // 5️⃣ Pending amount
    const totalPending = totalFee - totalCollected;

    // 6️⃣ Response - Return in the format expected by frontend
    res.json({
      success: true,
      data: {
        academicYear,
        totalStudents,
        totalFeeExpected: totalFee,
        totalCollected,
        totalPending,
        totalPayments: payments.length,
        collectionPercentage: totalFee > 0 ? ((totalCollected / totalFee) * 100).toFixed(2) : 0,
      },
    });
  } catch (err) {
    next(err);
  }
};
