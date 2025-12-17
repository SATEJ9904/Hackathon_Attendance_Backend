const express = require("express");
const router = express.Router();

const { startAttendance } = require("../controllers/startAttendance");
const { markAttendance } = require("../controllers/markAttendance");

// ---------------------------
// 🟦 TEACHER: Start Attendance
// ---------------------------
router.post("/start", startAttendance);

// ---------------------------
// 🟩 STUDENT: Mark Attendance
// ---------------------------
router.post("/mark", markAttendance);

module.exports = router;
