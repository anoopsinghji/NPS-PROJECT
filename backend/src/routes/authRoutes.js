// src/routes/authRoutes.js
const express = require('express');
const { body } = require('express-validator');
const { registerPrincipal, login } = require('../controllers/authController');

const router = express.Router();

// Validation rules
const usernameRule = body('username')
  .trim()
  .notEmpty()
  .withMessage('Username is required');

const passwordRule = body('password')
  .isLength({ min: 6 })
  .withMessage('Password must be at least 6 characters');

// One-time principal registration
router.post(
  '/register',
  [usernameRule, passwordRule],
  registerPrincipal
);

// Login route
router.post('/login', [usernameRule, passwordRule], login);

module.exports = router;
