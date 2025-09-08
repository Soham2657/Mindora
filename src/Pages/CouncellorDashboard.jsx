// src/pages/CounsellorDashboard.jsx
export default function CounsellorDashboard() {
  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="bg-white/80 shadow-xl rounded-2xl p-10 max-w-lg w-full border border-purple-100">
        <h2 className="text-3xl font-extrabold text-purple-700 mb-2 drop-shadow">Welcome, Counsellor</h2>
        <p className="text-gray-600 text-lg mb-4">Select a feature from the sidebar to get started.</p>
        <div className="mt-6 flex flex-col gap-2">
          <span className="inline-block bg-[#db9cdb]/30 text-purple-800 px-4 py-2 rounded-lg font-semibold text-center shadow-sm">View Appointments, Manage Resources, and Alerts!</span>
        </div>
      </div>
    </div>
  );
}
