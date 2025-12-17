import React, { useState } from "react";
import {
    Box,
    Grid,
    TextField,
    Button,
    Typography,
    Paper,
    Tabs,
    Tab,
    Alert,
    ToggleButton,
    ToggleButtonGroup
} from "@mui/material";
import axios from "axios";

const AuthPage = () => {
    const [tab, setTab] = useState(0); // 0 = login, 1 = signup
    const [signupRole, setSignupRole] = useState("student"); // student | teacher

    const [error, setError] = useState("");

    // Login states
    const [loginData, setLoginData] = useState({
        email: "",
        password: "",
    });

    // Signup states - Student
    const [signupData, setSignupData] = useState({
        fullName: "",
        email: "",
        password: "",
        prn: "",
        course: "",
        className: "",
    });

    // Signup states - Teacher
    const [teacherData, setTeacherData] = useState({
        fullName: "",
        email: "",
        password: "",
        courses: "",
    });

    const handleTabChange = (_, newTab) => {
        setTab(newTab);
        setError("");
    };

    const handleSignupRoleChange = (_, newRole) => {
        if (newRole !== null) setSignupRole(newRole);
    };

    const handleLogin = async () => {
        setError("");

        try {
            // First try Student Login
            const studentRes = await axios.post(
                "http://10.235.89.154:5000/api/student/login",
                loginData
            );

            if (studentRes.data?.token) {
                localStorage.setItem("token", studentRes.data.token);
                localStorage.setItem(
                    "userData",
                    JSON.stringify(studentRes.data.student)
                );
                localStorage.setItem("role", "student");

                window.location.href = "/home";
                return;
            }

        } catch (err) {
            // Student login failed → try teacher login
        }

        try {
            // Try teacher login
            const teacherRes = await axios.post(
                "http://10.235.89.154:5000/api/teacher/login",
                loginData
            );

            if (teacherRes.data?.token) {
                localStorage.setItem("token", teacherRes.data.token);
                localStorage.setItem(
                    "userData",
                    JSON.stringify(teacherRes.data.teacher)
                );
                localStorage.setItem("role", "teacher");

                window.location.href = "/home";
                return;
            }

        } catch (err) {
            setError("Invalid email or password");
        }
    };

    const handleSignup = async () => {
        setError("");
        try {
            if (signupRole === "student") {
                const res = await axios.post(
                    "http://10.235.89.154:5000/api/student/signup",
                    signupData
                );
                if (res.data?.message) {
                    setTab(0);
                    setError("Signup successful! Please login.");
                }
            }
            if (signupRole === "teacher") {
                const payload = {
                    fullName: teacherData.fullName,
                    email: teacherData.email,
                    password: teacherData.password,
                    courses: teacherData.courses.split(",").map(c => c.trim())
                };
                const res = await axios.post(
                    "http://10.235.89.154:5000/api/teacher/signup",
                    payload
                );
                if (res.data?.message) {
                    setTab(0);
                    setError("Teacher signup successful! Please login.");
                }
            }
        } catch (err) {
            setError("Signup failed - check your details");
        }
    };

    // --- Custom Styles for Dark Theme Inputs ---
    const customTextFieldSx = {
        '& .MuiOutlinedInput-root': {
            color: '#fff', // Input text color
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '12px',
            transition: '0.3s',
            '& fieldset': {
                borderColor: 'rgba(255, 255, 255, 0.2)',
            },
            '&:hover fieldset': {
                borderColor: 'rgba(255, 255, 255, 0.5)',
            },
            '&.Mui-focused fieldset': {
                borderColor: '#00d4ff', // Focus border color
            },
            '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
            }
        },
        '& .MuiInputLabel-root': {
            color: 'rgba(255, 255, 255, 0.7)',
        },
        '& .MuiInputLabel-root.Mui-focused': {
            color: '#00d4ff',
        }
    };

    return (
        <Grid
            container
            justifyContent="center"
            alignItems="center"
            sx={{
                minHeight: "100vh",
                width: "100%",
                padding: { xs: 2, sm: 4 },
                // Deep modern gradient background
                background: "radial-gradient(circle at 10% 20%, rgb(69, 86, 102) 0%, rgb(34, 34, 34) 90%)",
                backgroundSize: 'cover',
            }}
        >
            <Grid item xs={12} sm={10} md={5} lg={4}>
                <Paper
                    elevation={24}
                    sx={{
                        // Glassmorphism effect
                        background: "rgba(255, 255, 255, 0.05)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.5)",
                        borderRadius: "24px",
                        padding: { xs: 3, md: 5 },
                        color: "#fff"
                    }}
                >
                    <Typography
                        variant="h4"
                        align="center"
                        sx={{
                            fontWeight: 700,
                            letterSpacing: '1px',
                            background: "linear-gradient(90deg, #00d4ff, #ff007a)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            mb: 3
                        }}
                    >
                        ATTENDANCE
                    </Typography>

                    <Tabs
                        value={tab}
                        onChange={handleTabChange}
                        centered
                        variant="fullWidth"
                        sx={{
                            marginBottom: 4,
                            '& .MuiTabs-indicator': {
                                backgroundColor: '#00d4ff',
                                height: '3px',
                                borderRadius: '3px'
                            },
                            '& .MuiTab-root': {
                                color: 'rgba(255,255,255,0.6)',
                                transition: '0.3s',
                                fontSize: '1rem',
                                '&.Mui-selected': {
                                    color: '#fff',
                                    fontWeight: 'bold'
                                }
                            }
                        }}
                    >
                        <Tab label="Login" />
                        <Tab label="Signup" />
                    </Tabs>

                    {error && (
                        <Alert
                            severity="error"
                            variant="filled"
                            sx={{
                                marginBottom: 3,
                                borderRadius: '12px',
                                backgroundColor: 'rgba(255, 82, 82, 0.9)'
                            }}
                        >
                            {error}
                        </Alert>
                    )}

                    {/* ---------------- LOGIN UI ---------------- */}
                    {tab === 0 && (
                        <Box component="form">
                            <TextField
                                label="Email Address"
                                fullWidth
                                margin="normal"
                                value={loginData.email}
                                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                                sx={customTextFieldSx}
                            />
                            <TextField
                                label="Password"
                                type="password"
                                fullWidth
                                margin="normal"
                                value={loginData.password}
                                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                sx={customTextFieldSx}
                            />

                            <Button
                                variant="contained"
                                fullWidth
                                size="large"
                                onClick={handleLogin}
                                sx={{
                                    mt: 4,
                                    py: 1.8,
                                    borderRadius: '50px',
                                    fontSize: '1rem',
                                    fontWeight: 'bold',
                                    textTransform: 'none',
                                    background: "linear-gradient(45deg, #00d4ff 30%, #0056ff 90%)",
                                    boxShadow: '0 3px 15px rgba(0, 212, 255, 0.3)',
                                    '&:hover': {
                                        background: "linear-gradient(45deg, #00b0d4 30%, #0046cf 90%)",
                                    }
                                }}
                            >
                                Login securely
                            </Button>
                        </Box>
                    )}

                    {/* ---------------- SIGNUP UI ---------------- */}
                    {tab === 1 && (
                        <Box component="form">
                            <ToggleButtonGroup
                                fullWidth
                                color="primary"
                                value={signupRole}
                                exclusive
                                onChange={handleSignupRoleChange}
                                sx={{
                                    mb: 3,
                                    backgroundColor: 'rgba(255,255,255,0.05)',
                                    borderRadius: '50px',
                                    padding: '4px',
                                    '& .MuiToggleButton-root': {
                                        border: 'none',
                                        borderRadius: '50px !important',
                                        color: 'rgba(255,255,255,0.6)',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        '&.Mui-selected': {
                                            backgroundColor: '#ff007a',
                                            color: '#fff',
                                            '&:hover': {
                                                backgroundColor: '#d60066',
                                            }
                                        }
                                    }
                                }}
                            >
                                <ToggleButton value="student">Student</ToggleButton>
                                <ToggleButton value="teacher">Teacher</ToggleButton>
                            </ToggleButtonGroup>

                            {signupRole === "student" && (
                                <>
                                    <TextField label="Full Name" fullWidth margin="normal" value={signupData.fullName} onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })} sx={customTextFieldSx} />
                                    <TextField label="Email" fullWidth margin="normal" value={signupData.email} onChange={(e) => setSignupData({ ...signupData, email: e.target.value })} sx={customTextFieldSx} />
                                    <TextField label="Password" type="password" fullWidth margin="normal" value={signupData.password} onChange={(e) => setSignupData({ ...signupData, password: e.target.value })} sx={customTextFieldSx} />
                                    <TextField label="PRN Number" fullWidth margin="normal" value={signupData.prn} onChange={(e) => setSignupData({ ...signupData, prn: e.target.value })} sx={customTextFieldSx} />
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} sm={6}>
                                            <TextField label="Course (e.g. BCA)" fullWidth margin="normal" value={signupData.course} onChange={(e) => setSignupData({ ...signupData, course: e.target.value })} sx={customTextFieldSx} />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <TextField label="Class (e.g. FY)" fullWidth margin="normal" value={signupData.className} onChange={(e) => setSignupData({ ...signupData, className: e.target.value })} sx={customTextFieldSx} />
                                        </Grid>
                                    </Grid>
                                </>
                            )}

                            {signupRole === "teacher" && (
                                <>
                                    <TextField label="Full Name" fullWidth margin="normal" value={teacherData.fullName} onChange={(e) => setTeacherData({ ...teacherData, fullName: e.target.value })} sx={customTextFieldSx} />
                                    <TextField label="Email" fullWidth margin="normal" value={teacherData.email} onChange={(e) => setTeacherData({ ...teacherData, email: e.target.value })} sx={customTextFieldSx} />
                                    <TextField label="Password" type="password" fullWidth margin="normal" value={teacherData.password} onChange={(e) => setTeacherData({ ...teacherData, password: e.target.value })} sx={customTextFieldSx} />
                                    <TextField label="Assigned Courses" fullWidth margin="normal" placeholder="BCA, BBA..." value={teacherData.courses} onChange={(e) => setTeacherData({ ...teacherData, courses: e.target.value })} sx={customTextFieldSx} />
                                </>
                            )}

                            <Button
                                variant="contained"
                                fullWidth
                                size="large"
                                onClick={handleSignup}
                                sx={{
                                    mt: 3,
                                    py: 1.8,
                                    borderRadius: '50px',
                                    fontSize: '1rem',
                                    fontWeight: 'bold',
                                    textTransform: 'none',
                                    background: "linear-gradient(45deg, #ff007a 30%, #ff5e00 90%)",
                                    boxShadow: '0 3px 15px rgba(255, 0, 122, 0.3)',
                                    '&:hover': {
                                        background: "linear-gradient(45deg, #d60066 30%, #e65500 90%)",
                                    }
                                }}
                            >
                                Create Account
                            </Button>
                        </Box>
                    )}
                </Paper>
            </Grid>
        </Grid>
    );
};

export default AuthPage;