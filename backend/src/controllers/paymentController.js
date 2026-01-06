// src/controllers/paymentController.js

const { validationResult } = require('express-validator');
const Payment = require('../models/Payment');
const Student = require('../models/Student');
const FeeStructure = require('../models/FeeStructure');

// ===============================
// Generate unique receipt number
// ===============================
const generateReceiptNumber = () => {
  const now = new Date();
  return (
    'RCPT-' +
    now.getFullYear().toString().slice(-2) +
    (now.getMonth() + 1).toString().padStart(2, '0') +
    now.getDate().toString().padStart(2, '0') +
    '-' +
    Math.floor(1000 + Math.random() * 9000)
  );
};

// ===============================
// CREATE PAYMENT
// ===============================
exports.createPayment = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { studentCode } = req.params;
    const { amountPaid, mode, remarks, paymentDate } = req.body;

    // Always use active academic year
    const academicYear = req.activeAcademicYear;

    // Find student in active academic year
    const student = await Student.findOne({ 
      studentCode,
      academicYear 
    });
    
    if (!student) {
      return res.status(404).json({ 
        success: false, 
        message: `Student not found in academic year ${academicYear}` 
      });
    }

    const feeStructure = await FeeStructure.findOne({
      className: student.className,
      academicYear,
    });

    if (!feeStructure) {
      return res.status(400).json({
        success: false,
        message: `Fee structure not defined for ${student.className} in ${academicYear}`,
      });
    }

    const payment = await Payment.create({
      studentId: student._id,
      academicYear,
      amountPaid,
      mode,
      remarks,
      receiptNumber: generateReceiptNumber(),
      paymentDate: paymentDate || new Date(),
    });

    const payments = await Payment.find({ studentId: student._id, academicYear });
    const totalPaid = payments.reduce((s, p) => s + p.amountPaid, 0);

    res.status(201).json({
      success: true,
      message: `Payment recorded for ${academicYear}`,
      payment,
      summary: {
        totalFee: feeStructure.totalFee,
        totalPaid,
        pending: feeStructure.totalFee - totalPaid,
      },
    });
  } catch (err) {
    next(err);
  }
};

// ===============================
// GET FEE SUMMARY
// ===============================
exports.getFeeSummaryForStudent = async (req, res, next) => {
  try {
    const { studentCode } = req.params;
    
    // Always use active academic year
    const academicYear = req.activeAcademicYear;

    const student = await Student.findOne({ 
      studentCode,
      academicYear 
    });
    
    if (!student) {
      return res.status(404).json({ 
        success: false, 
        message: `Student not found in ${academicYear}` 
      });
    }

    const feeStructure = await FeeStructure.findOne({
      className: student.className,
      academicYear,
    });

    if (!feeStructure) {
      return res.status(400).json({ 
        success: false, 
        message: `Fee structure not found for ${student.className} in ${academicYear}` 
      });
    }

    const payments = await Payment.find({
      studentId: student._id,
      academicYear,
    }).sort({ paymentDate: 1 });

    const totalPaid = payments.reduce((s, p) => s + p.amountPaid, 0);

    res.json({
      success: true,
      academicYear,
      student,
      summary: {
        totalFee: feeStructure.totalFee,
        totalPaid,
        pending: feeStructure.totalFee - totalPaid,
      },
      payments,
    });
  } catch (err) {
    next(err);
  }
};

// ===============================
// DOWNLOAD FULL REPORT (CSV)
// ===============================
exports.downloadReport = async (req, res, next) => {
  try {
    const { studentCode } = req.params;
    
    // Always use active academic year
    const academicYear = req.activeAcademicYear;

    const student = await Student.findOne({ 
      studentCode,
      academicYear 
    });
    
    if (!student) {
      return res.status(404).send(`Student not found in ${academicYear}`);
    }

    const payments = await Payment.find({
      studentId: student._id,
      academicYear,
    }).sort({ paymentDate: 1 });

    if (!payments.length) {
      return res.status(404).send('No payments found');
    }

    // CSV Header
    let csv = 'Receipt Number,Date,Amount,Mode,Remarks\n';

    payments.forEach(p => {
      csv += `${p.receiptNumber},${p.paymentDate.toISOString()},${p.amountPaid},${p.mode},${p.remarks || ''}\n`;
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${studentCode}_${academicYear}_payments.csv"`
    );

    res.send(csv);
  } catch (err) {
    next(err);
  }
};

// ===============================
// DOWNLOAD SINGLE RECEIPT
// ===============================
exports.downloadReceipt = async (req, res, next) => {
  try {
    const { receiptNumber } = req.params;

    const payment = await Payment.findOne({ receiptNumber }).populate('studentId');
    if (!payment) return res.status(404).send('Receipt not found');

    res.json({
      receiptNumber: payment.receiptNumber,
      student: payment.studentId.name,
      amount: payment.amountPaid,
      mode: payment.mode,
      date: payment.paymentDate,
    });
  } catch (err) {
    next(err);
  }
};
