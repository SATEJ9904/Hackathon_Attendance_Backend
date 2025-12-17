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
} from "@mui/material";
import axios from "axios";

const AuthPage = () => {
  const [tab, setTab] = useState(0); // 0 = login, 1 = signup
  const [error, setError] = useState("");

  // Login states
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // Signup states
  const [signupData, setSignupData] = useState({
    fullName: "",
    email: "",
    password: "",
    prn: "",
    course: "",
    className: "",
  });

  const handleTabChange = (_, newTab) => {
    setTab(newTab);
    setError("");
  };

  // -------------------------------
  // 📌 LOGIN HANDLER
  // -------------------------------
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
        localStorage.setItem("userData", studentRes.data.student)
        localStorage.setItem("role", "student");
        window.location.href = "/home"; // redirect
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
        localStorage.setItem("User",teacherRes.data.teacher)
        localStorage.setItem("role", "teacher");
        setTab(0);
        setError("Signup successful! Please login.");

        return;
      }
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  // -------------------------------
  // 📌 SIGNUP HANDLER (Student Only)
  // -------------------------------
  const handleSignup = async () => {
    setError("");

    try {
      const response = await axios.post(
        "http://10.235.89.154:5000/api/student/signup",
        signupData
      );

      if (response.data?.token) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", "student");
        window.location.href = "/home";
      }
    } catch (err) {
      setError("Signup failed - check your details");
    }
  };

  return (
    <Grid
      container
      justifyContent="center"
      alignItems="center"
      sx={{
        height: "100vh",
        padding: 2,
        background: "#f5f5f5",
      }}
    >
      <Grid item xs={12} sm={8} md={5} lg={4}>
        <Paper elevation={5} sx={{ borderRadius: 3, padding: 3 }}>
          <Typography variant="h4" textAlign="center" mb={2}>
            Attendance System
          </Typography>

          {/* Tabs for Login / Signup */}
          <Tabs
            value={tab}
            onChange={handleTabChange}
            centered
            sx={{ marginBottom: 2 }}
          >
            <Tab label="Login" />
            <Tab label="Signup" />
          </Tabs>

          {error && (
            <Alert severity="error" sx={{ marginBottom: 2 }}>
              {error}
            </Alert>
          )}

          {/* ---------------- LOGIN UI ---------------- */}
          {tab === 0 && (
            <Box>
              <TextField
                label="Email"
                fullWidth
                margin="normal"
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
              />
              <TextField
                label="Password"
                type="password"
                fullWidth
                margin="normal"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
              />

              <Button
                variant="contained"
                fullWidth
                sx={{ marginTop: 2, paddingY: 1.2 }}
                onClick={handleLogin}
              >
                Login
              </Button>
            </Box>
          )}

          {/* ---------------- SIGNUP UI ---------------- */}
          {tab === 1 && (
            <Box>
              <TextField
                label="Full Name"
                fullWidth
                margin="normal"
                value={signupData.fullName}
                onChange={(e) =>
                  setSignupData({ ...signupData, fullName: e.target.value })
                }
              />
              <TextField
                label="Email"
                fullWidth
                margin="normal"
                value={signupData.email}
                onChange={(e) =>
                  setSignupData({ ...signupData, email: e.target.value })
                }
              />
              <TextField
                label="Password"
                type="password"
                fullWidth
                margin="normal"
                value={signupData.password}
                onChange={(e) =>
                  setSignupData({ ...signupData, password: e.target.value })
                }
              />
              <TextField
                label="PRN"
                fullWidth
                margin="normal"
                value={signupData.prn}
                onChange={(e) =>
                  setSignupData({ ...signupData, prn: e.target.value })
                }
              />
              <TextField
                label="Course (BCA/BBA)"
                fullWidth
                margin="normal"
                value={signupData.course}
                onChange={(e) =>
                  setSignupData({ ...signupData, course: e.target.value })
                }
              />
              <TextField
                label="Class Name (BCA1/BCA2)"
                fullWidth
                margin="normal"
                value={signupData.className}
                onChange={(e) =>
                  setSignupData({ ...signupData, className: e.target.value })
                }
              />

              <Button
                variant="contained"
                fullWidth
                sx={{ marginTop: 2, paddingY: 1.2 }}
                onClick={handleSignup}
              >
                Signup
              </Button>
            </Box>
          )}
        </Paper>
      </Grid>
    </Grid>
  );
};

export default AuthPage;
