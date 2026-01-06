// src/routes/studentRoutes.js
const express = require('express');
const auth = require('../middleware/authMiddleware');

const {
  createStudent,
  getStudentByCode,
  listStudents,
  updateStudentByCode,
} = require('../controllers/studentController');

const {
  getFeeSummaryForStudent,
} = require('../controllers/paymentController');

const router = express.Router();

// Create student
router.post('/', auth, createStudent);

// List students
router.get('/', auth, listStudents);

// Get student by code
router.get('/code/:studentCode', auth, getStudentByCode);

// Update student by code ✅ FIXED
router.put('/:studentCode', auth, updateStudentByCode);

// Fee summary
router.get('/:studentCode/fees-summary', auth, getFeeSummaryForStudent);

module.exports = router;
