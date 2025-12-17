const AttendanceSession = require("../models/AttendanceSession");
const AttendanceRecord = require("../models/AttendanceRecord");

exports.markAttendance = async (req, res) => {
  try {
    let { studentId, code } = req.body;

    // Convert to number
    code = Number(code);
    if (isNaN(code)) {
      return res.status(400).json({ message: "Invalid attendance code format" });
    }

    const session = await AttendanceSession.findOne({
      attendanceCode: code,
      isActive: true,
      expiresAt: { $gte: new Date() }
    });

    if (!session) {
      return res.status(400).json({ message: "Invalid or expired code" });
    }

    const already = await AttendanceRecord.findOne({
      sessionId: session.sessionId,
      studentId
    });

    if (already) {
      return res.status(400).json({ message: "Already marked present" });
    }

    await AttendanceRecord.create({
      sessionId: session.sessionId,
      studentId,
      course: session.course,
      className: session.className,
    });

    res.status(200).json({ message: "Attendance marked" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};
