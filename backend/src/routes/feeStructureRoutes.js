// src/routes/feeStructureRoutes.js
const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/authMiddleware');

const {
  createFeeStructure,
  getAllFeeStructures,
  getFeeForClass,
  updateFeeStructure
} = require('../controllers/feeStructureController.js');

const router = express.Router();

// Validation
const feeValidation = [
  body('className').notEmpty().withMessage('Class name is required'),
  body('academicYear').notEmpty().withMessage('Academic year is required'),
  body('totalFee').isNumeric().withMessage('Total fee must be numeric'),
];

// CREATE
router.post('/', auth, feeValidation, createFeeStructure);

// GET ALL
router.get('/all', auth, getAllFeeStructures);

// GET FEE FOR CLASS + YEAR
// Example: GET /api/fees?className=5&academicYear=2024-25
router.get('/class', auth, getFeeForClass);

// UPDATE
router.put('/:id', auth, feeValidation, updateFeeStructure);

module.exports = router;
