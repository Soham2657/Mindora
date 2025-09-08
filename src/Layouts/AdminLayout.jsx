// src/Layouts/AdminLayout.jsx
import { useState } from "react";
import Sidebar from "../Components/Sidebar";
import TopNav from "../Components/TopNav";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#ecfae5]/40 to-white">
      {/* Sidebar for Admin */}
      <Sidebar
        role="admin"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Navigation */}
        <TopNav onToggleSidebar={() => setSidebarOpen(true)} />

        {/* Child routes will render here */}
        <main className="flex-1 p-4 md:p-8 lg:p-12">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
