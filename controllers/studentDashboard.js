const AttendanceRecord = require("../models/AttendanceRecord");
const AttendanceSession = require("../models/AttendanceSession");
const Student = require("../models/Student");

exports.getStudentDashboard = async (req, res) => {
  try {
    const { studentId } = req.params;
    console.log(req.params)

    const student = await Student.findById(studentId);
    if (!student) return res.status(404).json({ message: "Student not found" });

    // Fetch attendance records
    const records = await AttendanceRecord.find({ studentId });

    const totalLectures = records.length;
    const presentLectures = records.filter((r) => r.present).length;

    const attendancePercent = totalLectures === 0 
      ? 0 
      : Math.round((presentLectures / totalLectures) * 100);

    // Monthly heatmap data
    const monthlyData = {};
    records.forEach((r) => {
      const date = new Date(r.markedAt).toISOString().split("T")[0];
      if (!monthlyData[date]) monthlyData[date] = 0;
      monthlyData[date] += 1;
    });

    res.json({
      student: {
        fullName: student.fullName,
        course: student.course,
        className: student.className,
      },
      attendancePercent,
      totalLectures,
      presentLectures,
      monthlyData,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
