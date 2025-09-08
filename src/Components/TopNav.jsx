// src/components/NavTop.jsx

import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import mindoraLogo from "../assets/mindora.png";

export default function NavTop({ onToggleSidebar }) {
  const navigate = useNavigate();
  return (
  <nav className="flex items-center justify-between px-6 py-3 shadow-md bg-gradient-to-r from-[#ecfae5] to-[#34d399]">
      {/* App name/icon clickable to open sidebar */}
      <div className="flex items-center gap-2 cursor-pointer select-none" onClick={onToggleSidebar}>
  <img src={mindoraLogo} alt="Mindora Logo" className="h-12 w-12 object-contain" />
        <span className="text-2xl font-extrabold tracking-tight text-green-700 drop-shadow">Mindora</span>
      </div>

      {/* Notifications */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <Bell className="cursor-pointer text-green-700 hover:text-green-900 transition" onClick={() => navigate('/notifications')} size={26} />
          {/* Notification badge (dummy) */}
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 shadow font-bold">3</span>
        </div>
      </div>
    </nav>
  );
}

