// src/models/PrincipalUser.js
const mongoose = require('mongoose');

const principalUserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PrincipalUser', principalUserSchema);
