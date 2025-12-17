const AttendanceRecord = require("../models/AttendanceRecord");
const AttendanceSession = require("../models/AttendanceSession");
const Student = require("../models/Student");

exports.getTeacherDashboard = async (req, res) => {
  try {
    const { teacherId } = req.params;

    // 1) Fetch all sessions conducted by this teacher
    const sessions = await AttendanceSession.find({ teacherId });

    const totalSessions = sessions.length;
    const sessionIds = sessions.map(s => s.sessionId);

    // 2) Fetch all students belonging to teacher courses/classes
    const students = await Student.find(); // You can later filter by class/course

    // 3) Fetch all attendance records for these sessions
    const records = await AttendanceRecord.find({
      sessionId: { $in: sessionIds }
    });

    // 4) Build student-wise summary
    const studentData = students.map(stu => {
      const studentRecords = records.filter(r => r.studentId.toString() === stu._id.toString());

      const presentLectures = studentRecords.length;
      const attendancePercent = totalSessions === 0
        ? 0
        : Math.round((presentLectures / totalSessions) * 100);

      return {
        fullName: stu.fullName,
        prn: stu.prn,
        className: stu.className,
        course: stu.course,
        totalLectures: totalSessions,
        presentLectures,
        attendancePercent
      };
    });

    res.json({
      totalSessions,
      studentData
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
