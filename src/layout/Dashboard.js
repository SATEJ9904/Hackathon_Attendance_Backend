import React, { useEffect, useState } from "react";
import {
    Box,
    Grid,
    Typography,
    Card,
    Divider,
    Chip,
    LinearProgress,
    TextField,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import axios from "axios";

import {
    PieChart,
    BarChart,
    LineChart,
} from "@mui/x-charts";

const API = "http://10.235.89.154:5000/api/dashboard";

const DashboardPage = () => {
    const role = localStorage.getItem("role");
    const [userId, setUserId] = useState("");
    const [loading, setLoading] = useState(true);
    const [studentData, setStudentData] = useState(null);
    const [teacherData, setTeacherData] = useState(null);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const storedUser = localStorage.getItem("userData");
        if (storedUser) setUserId(JSON.parse(storedUser).id);
    }, []);

    useEffect(() => {
        if (!userId) return;
        const fetchData = async () => {
            try {
                if (role === "student") {
                    const res = await axios.get(`${API}/student/${userId}`);
                    setStudentData(res.data);
                }
                if (role === "teacher") {
                    const res = await axios.get(`${API}/teacher/${userId}`);
                    setTeacherData(res.data);
                }
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [userId, role]);

    /* ================= LOADING ================= */

    if (loading) {
        return (
            <Box sx={loadingBox}>
                <Typography fontWeight={800}>Loading Dashboard</Typography>
                <LinearProgress sx={{ width: 300 }} />
            </Box>
        );
    }

    /* ================= STUDENT DASHBOARD ================= */

    if (role === "student" && studentData) {
        const {
            student,
            attendancePercent,
            presentLectures,
            totalLectures,
        } = studentData;

        /* ---------- Static Chart Data ---------- */
        const pieData = [
            { id: 0, value: attendancePercent, label: "Present" },
            { id: 1, value: 100 - attendancePercent, label: "Absent" },
        ];

        const barData = [78, 82, 75, 88, 90, 84];
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

        return (
            <Box sx={pageContainer}>
                {/* HEADER */}
                <Box sx={header}>
                    <Typography sx={pageTitle}>Welcome, {student.fullName}</Typography>
                    <Typography sx={pageSubtitle}>
                        {student.course} • {student.className}
                    </Typography>
                </Box>

                {/* KPI CARDS */}
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={4}>
                        <Card sx={kpiCard}>
                            <Typography>Total Lectures</Typography>
                            <Typography sx={kpiValue}>{totalLectures}</Typography>
                        </Card>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                        <Card sx={kpiCard}>
                            <Typography>Attended</Typography>
                            <Typography sx={kpiValue}>{presentLectures}</Typography>
                        </Card>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                        <Card
                            sx={{
                                ...kpiCard,
                                background:
                                    attendancePercent < 75
                                        ? "linear-gradient(135deg,#ffebee,#ffcdd2)"
                                        : "linear-gradient(135deg,#e8f5e9,#c8e6c9)",
                            }}
                        >
                            <Typography>Status</Typography>
                            <Typography sx={kpiValue}>
                                {attendancePercent}%
                            </Typography>
                        </Card>
                    </Grid>
                </Grid>

                {/* CHARTS */}
                <Grid container spacing={3} sx={{ mt: 1 }}>
                    <Grid item xs={12} md={4}>
                        <Card sx={chartCard}>
                            <Typography sx={cardTitle}>Attendance Split</Typography>
                            <PieChart
                                series={[{ data: pieData, innerRadius: 60 }]}
                                height={260}
                            />
                        </Card>
                    </Grid>

                    <Grid item xs={12} md={8}>
                        <Card sx={chartCard}>
                            <Typography sx={cardTitle}>Monthly Attendance</Typography>
                            <BarChart
                                xAxis={[{ data: months }]}
                                series={[{ data: barData }]}
                                height={260}
                            />
                        </Card>
                    </Grid>

                    <Grid item xs={12}>
                        <Card sx={chartCard}>
                            <Typography sx={cardTitle}>Attendance Growth</Typography>
                            <LineChart
                                xAxis={[{ data: months }]}
                                series={[{ data: [65, 70, 72, 80, 85, 88] }]}
                                height={280}
                            />
                        </Card>
                    </Grid>
                </Grid>
            </Box>
        );
    }

    /* ================= TEACHER DASHBOARD ================= */

    if (role === "teacher" && teacherData) {
        const { totalSessions, studentData } = teacherData;

        return (
            <Box sx={pageContainer}>
                <Box sx={header}>
                    <Typography sx={pageTitle}>Teacher Dashboard</Typography>
                    <Typography sx={pageSubtitle}>
                        Attendance analytics & records
                    </Typography>
                </Box>

                {/* KPI */}
                <Grid container spacing={2}>
                    <Grid item xs={12} md={4}>
                        <Card sx={kpiCard}>
                            <Typography>Total Sessions</Typography>
                            <Typography sx={kpiValue}>{totalSessions}</Typography>
                        </Card>
                    </Grid>
                </Grid>

                {/* SEARCH */}
                <Card sx={{ ...chartCard, mt: 2 }}>
                    <Typography sx={cardTitle}>Search Students</Typography>
                    <TextField
                        fullWidth
                        placeholder="Search by name or PRN"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}
                    />
                </Card>

                {/* TABLE */}
                <Card sx={{ ...chartCard, mt: 3 }}>
                    <Typography sx={cardTitle}>Attendance Records</Typography>
                    <Box sx={{ overflowX: "auto" }}>
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    {["Name", "PRN", "Class", "Total", "Present", "%"].map((h) => (
                                        <TableCell key={h} sx={{ fontWeight: 700 }}>
                                            {h}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {studentData
                                    .filter(
                                        (s) =>
                                            s.fullName.toLowerCase().includes(search.toLowerCase()) ||
                                            s.prn.toLowerCase().includes(search.toLowerCase())
                                    )
                                    .map((s, i) => (
                                        <TableRow key={i} hover>
                                            <TableCell>{s.fullName}</TableCell>
                                            <TableCell>{s.prn}</TableCell>
                                            <TableCell>{s.className}</TableCell>
                                            <TableCell>{s.totalLectures}</TableCell>
                                            <TableCell>{s.presentLectures}</TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={`${s.attendancePercent}%`}
                                                    color={
                                                        s.attendancePercent < 75
                                                            ? "error"
                                                            : "success"
                                                    }
                                                    size="small"
                                                />
                                            </TableCell>
                                        </TableRow>
                                    ))}
                            </TableBody>
                        </Table>
                    </Box>
                </Card>
            </Box>
        );
    }

    return <Typography>No Data Found</Typography>;
};

/* ================= STYLES ================= */

const pageContainer = {
    px: { xs: 1.5, md: 4 },
    py: 3,
    minHeight: "100vh",
    background: "linear-gradient(180deg,#f8fafc,#eef2f7)",
};

const header = {
    mb: 3,
};

const pageTitle = {
    fontSize: { xs: "1.6rem", md: "2.3rem" },
    fontWeight: 900,
};

const pageSubtitle = {
    color: "text.secondary",
};

const kpiCard = {
    p: 2,
    borderRadius: 4,
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
};

const kpiValue = {
    fontSize: "2.2rem",
    fontWeight: 900,
};

const chartCard = {
    p: 2,
    borderRadius: 4,
    boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
};

const cardTitle = {
    fontWeight: 800,
    mb: 1,
};

const loadingBox = {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    gap: 2,
    alignItems: "center",
    justifyContent: "center",
};

export default DashboardPage;
