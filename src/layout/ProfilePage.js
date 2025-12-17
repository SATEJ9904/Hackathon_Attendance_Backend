import React, { useEffect, useState } from "react";
import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    Button,
    Avatar,
    Divider,
    TextField,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Chip
} from "@mui/material";
import axios from "axios";

const API = "http://10.235.89.154:5000/api/profile";

const ProfilePage = () => {
    const role = localStorage.getItem("role"); // "student" | "teacher"
    const userData = JSON.parse(localStorage.getItem("userData"));
    const userId = userData?.id;

    const [profile, setProfile] = useState(null);
    const [editOpen, setEditOpen] = useState(false);
    const [editForm, setEditForm] = useState({});

    useEffect(() => {
        if (!userId) return;
        fetchProfile();
    }, [userId]);

    const fetchProfile = async () => {
        try {
            const url = `${API}/${role}/${userId}`;
            const res = await axios.get(url);
            setProfile(res.data);
            setEditForm(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const handleSave = async () => {
        try {
            const url = `${API}/${role}/${userId}`;
            const res = await axios.put(url, editForm);
            setProfile(res.data);
            setEditOpen(false);
        } catch {
            alert("Update failed.");
        }
    };

    if (!profile) return <Typography sx={{ p: 4 }}>Loading profile...</Typography>;

    return (
        <Box sx={{ p: 4 }}>
            {/* ================= HEADER CARD ================= */}
            <Card
                sx={{
                    p: 3,
                    display: "flex",
                    alignItems: "center",
                    gap: 3,
                    borderRadius: "18px",
                    background: "linear-gradient(135deg, #1976d2, #2196f3)",
                    color: "white"
                }}
            >
                <Avatar
                    sx={{ width: 90, height: 90, border: "3px solid white" }}
                    src="https://cdn-icons-png.flaticon.com/512/4140/4140037.png"
                />

                <Box>
                    <Typography variant="h4" fontWeight={700}>
                        {profile.fullName}
                    </Typography>

                    <Typography sx={{ opacity: 0.8, fontSize: "1rem" }}>
                        {role === "student"
                            ? `${profile.course} • ${profile.className}`
                            : `Courses: ${profile.courses?.join(", ")}`}
                    </Typography>


                    <Chip
                        label="Profile Verified"
                        color="success"
                        sx={{ mt: 1, fontWeight: 700 }}
                    />
                </Box>

                <Box sx={{ flexGrow: 1 }} />

                <Button
                    variant="contained"
                    sx={{
                        background: "white",
                        color: "#1976d2",
                        fontWeight: 700,
                        px: 3
                    }}
                    onClick={() => setEditOpen(true)}
                >
                    Edit Profile
                </Button>
            </Card>

            {/* ================= DETAILS SECTION ================= */}
            <Grid container spacing={3} sx={{ mt: 2 }}>
                {/* LEFT SIDE: Profile Details */}
                <Grid item xs={12} md={6}>
                    <Card sx={{ p: 3, borderRadius: "16px" }}>
                        <Typography variant="h6" fontWeight={700}>
                            Profile Details
                        </Typography>
                        <Divider sx={{ my: 2 }} />

                        <Detail label="Full Name" value={profile.fullName} />
                        <Detail label="Email" value={profile.email} />
                        <Detail label="Role" value={profile.role.toUpperCase()} />

                        {role === "student" && (
                            <>
                                <Detail label="PRN Number" value={profile.prn} />
                                <Detail label="Course" value={profile.course} />
                                <Detail label="Class" value={profile.className} />
                            </>
                        )}

                        {role === "teacher" && (
                            <Detail label="Courses Assigned" value={profile.courses.join(", ")} />
                        )}

                    </Card>
                </Grid>

                {/* RIGHT SIDE: Notifications (Static Example Section) */}
                <Grid item xs={12} md={6}>
                    <Card sx={{ p: 3, borderRadius: "16px" }}>
                        <Typography variant="h6" fontWeight={700}>
                            Recent Notifications
                        </Typography>
                        <Divider sx={{ my: 2 }} />

                        <Notification
                            title="Attendance Alert"
                            time="1 day ago"
                            message="You are at risk of falling below 75%."
                        />
                        <Notification
                            title="Weekly Attendance Report"
                            time="3 days ago"
                            message="Your weekly report is now available."
                        />
                        <Notification
                            title="Hybrid Class Tomorrow"
                            time="5 days ago"
                            message="Attend lab session at 10:00 AM."
                        />
                    </Card>
                </Grid>
            </Grid>

            {/* ================= EDIT PROFILE POPUP ================= */}
            <Dialog open={editOpen} onClose={() => setEditOpen(false)} fullWidth>
                <DialogTitle>Edit Profile</DialogTitle>
                <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <TextField
                        label="Full Name"
                        value={editForm.fullName}
                        onChange={e => setEditForm({ ...editForm, fullName: e.target.value })}
                    />
                    <TextField
                        label="Email"
                        value={editForm.email}
                        onChange={e => setEditForm({ ...editForm, email: e.target.value })}
                    />
                    {role === "student" && (
                        <>
                            <TextField
                                label="PRN"
                                value={editForm.prn}
                                onChange={e => setEditForm({ ...editForm, prn: e.target.value })}
                            />
                            <TextField
                                label="Course"
                                value={editForm.course}
                                onChange={e => setEditForm({ ...editForm, course: e.target.value })}
                            />
                            <TextField
                                label="Class"
                                value={editForm.className}
                                onChange={e => setEditForm({ ...editForm, className: e.target.value })}
                            />
                        </>
                    )}
                    {role === "teacher" && (
                        <TextField
                            label="Courses (comma separated)"
                            value={editForm.courses.join(", ")}
                            onChange={e =>
                                setEditForm({ ...editForm, courses: e.target.value.split(",") })
                            }
                        />
                    )}
                </DialogContent>

                <DialogActions>
                    <Button onClick={() => setEditOpen(false)}>Cancel</Button>
                    <Button variant="contained" onClick={handleSave}>Save Changes</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

/* ================= SMALL REUSABLE COMPONENTS ================= */

const Detail = ({ label, value }) => (
    <Box sx={{ mb: 1.5 }}>
        <Typography sx={{ fontSize: "0.8rem", opacity: 0.6 }}>{label}</Typography>
        <Typography sx={{ fontSize: "1rem", fontWeight: 600 }}>{value}</Typography>
    </Box>
);

const Notification = ({ title, time, message }) => (
    <Box sx={{ mb: 2, p: 1, borderRadius: "10px", background: "#f7f7f7" }}>
        <Typography fontWeight={700}>{title}</Typography>
        <Typography sx={{ fontSize: "0.8rem", opacity: 0.6 }}>{time}</Typography>
        <Typography sx={{ fontSize: "0.9rem" }}>{message}</Typography>
    </Box>
);

export default ProfilePage;