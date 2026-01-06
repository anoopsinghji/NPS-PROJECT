const express = require('express');
const auth = require('../middleware/authMiddleware');

const {
  createAcademicYear,
  getAllAcademicYears,
  getActiveAcademicYear,
  activateAcademicYear,
  lockAcademicYear,
} = require('../controllers/academicYearController');

const router = express.Router();

// Create academic year (Principal)
router.post('/', auth, createAcademicYear);

// Get all years
router.get('/', auth, getAllAcademicYears);

// Get active year
router.get('/active', auth, getActiveAcademicYear);

// Activate year
router.put('/:id/activate', auth, activateAcademicYear);

// Lock year
router.put('/:id/lock', auth, lockAcademicYear);

module.exports = router;
