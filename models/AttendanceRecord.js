const mongoose = require("mongoose");

const attendanceRecordSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true
  },

  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },

  className: {
    type: String,
    required: true
  },

  course: {
    type: String,
    required: true
  },

  markedAt: {
    type: Date,
    default: Date.now
  },

  present: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model("AttendanceRecord", attendanceRecordSchema);
