// src/routes/index.js
const express = require('express');

const authRoutes = require('./authRoutes');
const studentRoutes = require('./studentRoutes');
const feeRoutes = require('./feeStructureRoutes');
const paymentRoutes = require('./paymentRoutes');
const dashboardRoutes = require('./dashboardRoutes');
const academicYearRoutes = require('./academicYearRoutes');
const activeAcademicYearMiddleware = require('../middleware/activeAcademicYear');

const router = express.Router();

/**
 * API Health Check
 */
router.get('/', (req, res) => {
  res.json({ message: 'API root is working' });
});

/**
 * AUTH (no active year needed)
 */
router.use('/auth', authRoutes);

/**
 * ACADEMIC YEARS (no active year needed for managing years)
 */
router.use('/academic-years', academicYearRoutes);

/**
 * ALL ROUTES BELOW require active academic year
 */
router.use(activeAcademicYearMiddleware);

/**
 * STUDENTS
 */
router.use('/students', studentRoutes);

/**
 * FEE STRUCTURE
 */
router.use('/fees', feeRoutes);

/**
 * PAYMENTS
 */
router.use('/payments', paymentRoutes);

/**
 * DASHBOARD
 */
router.use('/dashboard', dashboardRoutes);

module.exports = router;
