// src/Layouts/StudentLayout.jsx
import { useState } from "react";
import Sidebar from "../Components/Sidebar";
import TopNav from "../Components/TopNav";
import { Outlet } from "react-router-dom";

export default function StudentLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#ecfae5] to-white">
      {/* Sidebar toggles open/close */}
      <Sidebar
        basePath="/student"
        role="student"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Navbar (with button to open sidebar) */}
        <TopNav onToggleSidebar={() => setSidebarOpen(true)} />

        {/* Main content renders here */}
        <main className="flex-1 p-4 md:p-8 lg:p-12">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
