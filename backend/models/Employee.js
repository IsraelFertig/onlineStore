const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: {
      type: String,
      enum: ['admin', 'staff', 'manager'],
      default: 'staff',
    },
    salary: Number,
    phone: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Employee', employeeSchema);