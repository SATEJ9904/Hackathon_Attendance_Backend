const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },

  password: {
    type: String,
    required: true
  },

  prn: {
    type: String,    // College ID number
    required: true,
    unique: true
  },

  course: {
    type: String,    // Example: "BCA"
    required: true
  },

  className: {
    type: String,    // Example: "BCA1", "BCA2"
    required: true
  },

  role: {
    type: String,
    default: "student"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Student", studentSchema);
