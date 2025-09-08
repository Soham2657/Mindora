// src/pages/AdminDashboard.jsx
export default function AdminDashboard() {
  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="bg-white/80 shadow-xl rounded-2xl p-10 max-w-lg w-full border border-green-100">
        <h2 className="text-3xl font-extrabold text-green-700 mb-2 drop-shadow">Welcome, Admin</h2>
        <p className="text-gray-600 text-lg mb-4">Select a feature from the sidebar to get started.</p>
        <div className="mt-6 flex flex-col gap-2">
          <span className="inline-block bg-[#ecfae5] text-green-800 px-4 py-2 rounded-lg font-semibold text-center shadow-sm">View Analytics, Manage Counsellors, and Resources!</span>
        </div>
      </div>
    </div>
  );
}
