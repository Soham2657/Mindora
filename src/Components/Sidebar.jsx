// src/components/Sidebar.jsx

import { Link, useNavigate } from "react-router-dom";
import { FiMessageCircle, FiCalendar, FiBookOpen, FiUsers, FiBarChart2, FiUserCheck, FiArchive } from "react-icons/fi";

const icons = {
  "AI Chatbot": <FiMessageCircle className="inline mr-2 text-lg" />,
  "Book Appointment": <FiCalendar className="inline mr-2 text-lg" />,
  "Resource Hub": <FiBookOpen className="inline mr-2 text-lg" />,
  "Peer Forum": <FiUsers className="inline mr-2 text-lg" />,
  "Dashboard": <FiBarChart2 className="inline mr-2 text-lg" />,
  "Counsellor Management": <FiUserCheck className="inline mr-2 text-lg" />,
  "Resource Manager": <FiArchive className="inline mr-2 text-lg" />,
  "View Appointments": <FiCalendar className="inline mr-2 text-lg" />,
  "Manage Resources": <FiArchive className="inline mr-2 text-lg" />,
  "View Alerts": <FiBarChart2 className="inline mr-2 text-lg" />,
};

export default function Sidebar({ role, isOpen, onClose }) {
  const navigate = useNavigate();
  if (!isOpen) return null;

  const menus = {
    student: [
      { name: "AI Chatbot", path: "/student/chat" },
      { name: "Book Appointment", path: "/student/book" },
      { name: "Resource Hub", path: "/student/resources" },
      { name: "Peer Forum", path: "/student/forum" },
    ],
    counsellor: [
      { name: "View Appointments", path: "/counsellor/appointments" },
      { name: "Manage Resources", path: "/counsellor/resources" },
      { name: "View Alerts", path: "/counsellor/alerts" },
    ],
    admin: [
      { name: "Dashboard", path: "/admin/analytics" },
      { name: "Counsellor Management", path: "/admin/counsellors" },
      { name: "Resource Manager", path: "/admin/resources" },
    ],
  };

  return (
  <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-xl p-6 z-50 border-r border-green-100 flex flex-col">
      {/* Close button */}
      <button
        className="mb-6 text-sm font-bold text-red-500 self-end hover:text-red-700 transition"
        onClick={onClose}
      >
        ✖ Close
      </button>

      {/* Menu items based on role */}
  <ul className="space-y-2 flex-1">
        {menus[role]?.map((menu, i) => (
          <li key={i}>
            <Link
              to={menu.path}
              className="flex items-center gap-3 px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-[#ecfae5] hover:text-green-800 transition group shadow-sm border border-transparent hover:border-green-200"
            >
              <span className="text-xl text-green-400 group-hover:text-green-600 transition">{icons[menu.name]}</span>
              <span className="group-hover:font-bold transition">{menu.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      {/* Logout button at the bottom */}
      <button
        className="mt-6 mb-2 w-full py-2 rounded-lg bg-red-100 text-red-600 font-semibold hover:bg-red-200 transition shadow border border-red-200"
        onClick={() => {
          // Clear any session info if needed
          localStorage.removeItem("role");
          navigate("/");
          if (onClose) onClose();
        }}
      >
        Logout
      </button>
      <div className="mt-2 text-xs text-gray-400 text-center select-none">Mindora &copy; 2025</div>
    </div>
  );
}
