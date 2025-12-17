const Student = require("../models/Student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// LOGIN CONTROLLER
exports.loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(req.body)

    // Check if student exists
    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Create JWT token
    const token = jwt.sign(
      { id: student._id, role: "student" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      student: {
        id: student._id,
        fullName: student.fullName,
        email: student.email,
        prn: student.prn,
        className: student.className,
        course: student.course,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.signupStudent = async (req, res) => {
  try {
    const { fullName, email, password, prn, course, className } = req.body;
        console.log(req.body)


    // Check duplicate email or PRN
    const studentExists = await Student.findOne({ email });
    const prnExists = await Student.findOne({ prn });

    if (studentExists || prnExists) {
      return res.status(400).json({ message: "Student already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const student = await Student.create({
      fullName,
      email,
      password: hashedPassword,
      prn,
      course,
      className,
    });

    // Create token
    const token = jwt.sign(
      { id: student._id, role: "student" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "Student created successfully",
      token,
      student: {
        id: student._id,
        fullName: student.fullName,
        email: student.email,
        prn: student.prn,
        className: student.className,
        course: student.course,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
