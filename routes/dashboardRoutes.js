const express = require("express");
const router = express.Router();

const { getStudentDashboard } = require("../controllers/studentDashboard");
const { getTeacherDashboard } = require("../controllers/teacherDashboard");

// STUDENT DASHBOARD
router.get("/student/:studentId", getStudentDashboard);

// TEACHER DASHBOARD
router.get("/teacher/:teacherId", getTeacherDashboard);

module.exports = router;
