import React, { useEffect, useState } from "react";
import {
    Box,
    Grid,
    Paper,
    Typography,
    Button,
    TextField,
    Alert,
} from "@mui/material";
import axios from "axios";
import { io } from "socket.io-client";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

// Socket connection
const socket = io("http://10.235.89.154:5000");

const Home = () => {
    const role = localStorage.getItem("role");
    const token = localStorage.getItem("token");
    const navigate = useNavigate();

    const [attendanceCode, setAttendanceCode] = useState("");
    const [expiresAt, setExpiresAt] = useState("");
    const [studentCodeInput, setStudentCodeInput] = useState("");
    const [message, setMessage] = useState("");

    let userId = "";
    try {
        if (token) {
            const decoded = jwtDecode(token);
            userId = decoded.id;
        }
    } catch (err) {
        console.log(err);
    }

    const handleStartAttendance = async () => {
        try {
            const res = await axios.post(
                "http://10.235.89.154:5000/api/attendance/start",
                {
                    teacherId: userId,
                    course: "BCA",
                    className: "BCA1",
                }
            );
            setAttendanceCode(res.data.attendanceCode);
            setExpiresAt(res.data.expiresAt);
            setMessage("Live attendance session started.");
        } catch {
            setMessage("Failed to start attendance.");
        }
    };

    const handleMarkAttendance = async () => {
        try {
            await axios.post(
                "http://10.235.89.154:5000/api/attendance/mark",
                {
                    studentId: userId,
                    code: studentCodeInput,
                }
            );
            setMessage("Attendance marked successfully.");
        } catch {
            setMessage("Invalid or expired code.");
        }
    };

    useEffect(() => {
        if (role === "teacher") {
            socket.on("attendance_code_generated", (data) => {
                setAttendanceCode(data.attendanceCode);
                setExpiresAt(data.expiresAt);
                setMessage("New secure code generated.");
            });
        }
        return () => socket.off("attendance_code_generated");
    }, [role]);

    return (
        <>
            {/* NAVBAR */}
            <Box sx={navbarStyle}>
                <Typography sx={navTitle}>Attendly</Typography>

                <Box sx={{ display: "flex", gap: 2 }}>
                    <Button sx={navBtn} onClick={() => navigate("/dashboard")}>
                        Dashboard
                    </Button>
                    <Button sx={navBtn} onClick={() => navigate("/profile")}>
                        Profile
                    </Button>
                </Box>
            </Box>

            {/* MAIN */}
            <Grid
                container
                alignItems="center"
                justifyContent="center"
                sx={pageBg}
            >
                <Grid item xs={12} sm={9} md={6} lg={4}>
                    <Paper sx={cardStyle}>
                        <Typography sx={titleStyle}>
                            ATTENDANCE SESSION
                        </Typography>

                        <Typography sx={subtitleStyle}>
                            Secure • Live • Proxy-Free
                        </Typography>

                        {message && (
                            <Alert severity="info" sx={alertStyle}>
                                {message}
                            </Alert>
                        )}

                        {role === "teacher" && (
                            <>
                                <Button
                                    fullWidth
                                    onClick={handleStartAttendance}
                                    sx={teacherBtn}
                                >
                                    Start Attendance
                                </Button>

                                {attendanceCode && (
                                    <Box sx={codeBox}>
                                        <Typography sx={codeText}>
                                            {attendanceCode}
                                        </Typography>
                                        <Typography sx={expiryText}>
                                            Expires at{" "}
                                            {new Date(
                                                expiresAt
                                            ).toLocaleTimeString()}
                                        </Typography>
                                    </Box>
                                )}
                            </>
                        )}

                        {role === "student" && (
                            <>
                                <TextField
                                    fullWidth
                                    label="Attendance Code"
                                    value={studentCodeInput}
                                    onChange={(e) =>
                                        setStudentCodeInput(e.target.value)
                                    }
                                    sx={inputStyle}
                                />

                                <Button
                                    fullWidth
                                    onClick={handleMarkAttendance}
                                    sx={studentBtn}
                                >
                                    Mark Attendance
                                </Button>
                            </>
                        )}
                    </Paper>
                </Grid>
            </Grid>
        </>
    );
};

/* ================= STYLES ================= */

const navbarStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "94%",
    height: "70px",
    px: 4,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "rgba(10,10,30,0.85)",
    backdropFilter: "blur(16px)",
    borderBottom: "1px solid rgba(255,255,255,0.15)",
    zIndex: 1000,
};

const navTitle = {
    fontSize: "0.9rem",
    fontWeight: 900,
    letterSpacing: "0.2em",
    color: "#fff",
};

const navBtn = {
    fontSize: "0.75rem",
    fontWeight: 700,
    px: 2.5,
    py: 0.7,
    borderRadius: "12px",
    color: "#fff",
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.25)",
};

const pageBg = {
    minHeight: "100vh",
    pt: "90px",
    background:
        "radial-gradient(circle at 20% 10%, #00c6ff33, transparent 35%), radial-gradient(circle at 80% 90%, #7f00ff33, transparent 35%), #050510",
    px: 2,
};

const cardStyle = {
    p: 4,
    borderRadius: "26px",
    background:
        "linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0.03))",
    backdropFilter: "blur(22px)",
    border: "1px solid rgba(255,255,255,0.25)",
    color: "#fff",
};

const titleStyle = {
    textAlign: "center",
    fontWeight: 900,
    letterSpacing: "0.12em",
    fontSize: "1.8rem",
};

const subtitleStyle = {
    textAlign: "center",
    fontSize: "0.8rem",
    opacity: 0.75,
    mb: 3,
};

const alertStyle = {
    mb: 3,
    background: "rgba(255,255,255,0.12)",
    color: "#fff",
};

const teacherBtn = {
    py: 1.6,
    borderRadius: "16px",
    fontWeight: 800,
    background: "linear-gradient(135deg, #00f2fe, #4facfe)",
    color: "#000",
    mb: 2,
};

const studentBtn = {
    py: 1.6,
    borderRadius: "16px",
    fontWeight: 800,
    background: "linear-gradient(135deg, #43e97b, #38f9d7)",
    color: "#002",
};

const inputStyle = {
    mb: 3,
    "& input": {
        color: "#fff",
        textAlign: "center",
        letterSpacing: "0.3em",
    },
};

const codeBox = {
    mt: 3,
    p: 3,
    textAlign: "center",
    borderRadius: "18px",
    background: "rgba(0,0,0,0.45)",
};

const codeText = {
    fontSize: "2.1rem",
    fontWeight: 900,
    letterSpacing: "0.35em",
};

const expiryText = {
    mt: 1,
    fontSize: "0.75rem",
    opacity: 0.7,
};

export default Home;
