// src/models/FeeStructure.js
const mongoose = require('mongoose');

const feeStructureSchema = new mongoose.Schema(
  {
    className: {
      type: String,
      required: true, // e.g. "LKG", "UKG", "1", "2", ...
      trim: true,
    },
    academicYear: {
      type: String,
      required: true, // e.g. "2024-2025"
      trim: true,
    },
    totalFee: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { timestamps: true }
);

// To avoid duplicates, you can enforce unique combination of class + year
feeStructureSchema.index({ className: 1, academicYear: 1 }, { unique: true });

module.exports = mongoose.model('FeeStructure', feeStructureSchema);
