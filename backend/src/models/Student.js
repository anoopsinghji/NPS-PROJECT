// src/models/Student.js
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    studentCode: {
      type: String,
      required: true,
      unique: true, // principal uses this as search ID
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    className: {
      type: String,
      required: true, // e.g. "LKG", "UKG", "1", "2", ...
      trim: true,
    },
    section: {
      type: String,
      trim: true,
    },
    parentName: {
      type: String,
      trim: true,
    },
    parentPhone: {
      type: String,
      trim: true,
    },
    admissionDate: {
      type: Date,
    },
    academicYear: {
      type: String,
      required: true,
      index: true,
    },

    status: {
      type: String,
      enum: ['ACTIVE', 'LEFT'],
      default: 'ACTIVE',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
