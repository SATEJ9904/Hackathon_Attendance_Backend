const AttendanceSession = require("../models/AttendanceSession");
const { v4: uuidv4 } = require("uuid");

exports.startAttendance = async (req, res) => {
  try {
    const { teacherId, course, className } = req.body;

    // Generate 8-Digit numeric code
    const attendanceCode = Math.floor(10000000 + Math.random() * 90000000);

    const session = await AttendanceSession.create({
      sessionId: uuidv4(),
      teacherId,
      course,
      className,
      attendanceCode,
      expiresAt: new Date(Date.now() + 30 * 1000), // 30 seconds
    });

    // Emit code in real-time to teacher UI
    req.io.emit("attendance_code_generated", {
      sessionId: session.sessionId,
      attendanceCode: session.attendanceCode,
      expiresAt: session.expiresAt,
    });

    res.status(201).json({
      message: "Attendance session started",
      sessionId: session.sessionId,
      attendanceCode: session.attendanceCode,
      expiresAt: session.expiresAt,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};
