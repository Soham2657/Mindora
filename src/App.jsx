
// src/App.jsx
// Handles all role-based routing

import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import MindoraLoader from "./Components/MindoraLoader";

/* Layouts (NavTop + Sidebar + <Outlet /> inside) */
import StudentLayout from "./Layouts/StudentLayout";
import CounsellorLayout from "./Layouts/CouncellorLayout";
import AdminLayout from "./Layouts/AdminLayout";

/* Public Pages */
import Home from "./Pages/Home";
import Notifications from "./Pages/Notifications";

/* Student Pages */
import StudentDashboard from "./Pages/StudentDashboard";
import StudentChat from "./Pages/StudentChat";
import StudentBook from "./Pages/StudentBook";
import StudentForum from "./Pages/StudentForum";
import ResourceHub from "./Pages/ResourseHub";

/* Counsellor Pages */
import CounsellorDashboard from "./Pages/CouncellorDashboard";
import CounsellorAppointments from "./Pages/CouncellorAppointments";
import ResourceManager from "./Components/ResourseManager";

/* Admin Pages */
import AdminDashboard from "./Pages/AdminDashboard";
import ManageCounsellors from "./Pages/ManageCouncellors";
import AnalyticDashboard from "./Pages/AnalyticDashboard";

export default function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500); // 1.5s splash
    return () => clearTimeout(timer);
  }, []);
  if (loading) return <MindoraLoader />;
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/notifications" element={<Notifications />} />

      {/* Student routes */}
      <Route path="/student" element={<StudentLayout />}>
        <Route index element={<StudentDashboard />} />
        <Route path="home" element={<StudentDashboard />} />
        <Route path="chat" element={<StudentChat />} />
        <Route path="book" element={<StudentBook />} />
        <Route path="forum" element={<StudentForum />} />
        <Route path="resources" element={<ResourceHub />} />
        <Route path="*" element={<Navigate to="/student/home" replace />} />
      </Route>

      {/* Counsellor routes */}
      <Route path="/counsellor" element={<CounsellorLayout />}>
        <Route index element={<CounsellorDashboard />} />
        <Route path="home" element={<CounsellorDashboard />} />
        <Route path="appointments" element={<CounsellorAppointments />} />
        <Route path="resources" element={<ResourceManager />} />
        <Route path="*" element={<Navigate to="/counsellor/home" replace />} />
      </Route>

      {/* Admin routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="home" element={<AdminDashboard />} />
        <Route path="analytics" element={<AnalyticDashboard />} />
        <Route path="counsellors" element={<ManageCounsellors />} />
        <Route path="resources" element={<ResourceManager />} />
        <Route path="*" element={<Navigate to="/admin/home" replace />} />
      </Route>
    </Routes>
  );
}
