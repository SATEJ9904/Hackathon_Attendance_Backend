const mongoose = require("mongoose");

const attendanceSessionSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    unique: true
  },

  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Teacher",
    required: true
  },

  course: {
    type: String,
    required: true
  },

  className: {
    type: String,
    required: true
  },

  attendanceCode: {
    type: Number,
    required: true
  },

  expiresAt: {
    type: Date,
    required: true
  },

  isActive: {
    type: Boolean,
    default: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("AttendanceSession", attendanceSessionSchema);
