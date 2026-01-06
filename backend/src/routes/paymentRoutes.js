// src/routes/paymentRoutes.js

const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

router.post('/:studentCode', paymentController.createPayment);
router.get('/:studentCode/summary', paymentController.getFeeSummaryForStudent);

// DOWNLOADS (academicYear will come from middleware)
router.get('/:studentCode/report', paymentController.downloadReport);
router.get('/receipt/:receiptNumber', paymentController.downloadReceipt);

module.exports = router;
