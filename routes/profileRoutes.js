const express = require("express");
const router = express.Router();

const { getStudentProfile, updateStudentProfile } = require("../controllers/studentProfile");
const { getTeacherProfile, updateTeacherProfile } = require("../controllers/teacherProfile");

router.get("/student/:id", getStudentProfile);
router.put("/student/:id", updateStudentProfile);

router.get("/teacher/:id", getTeacherProfile);
router.put("/teacher/:id", updateTeacherProfile);

module.exports = router;
