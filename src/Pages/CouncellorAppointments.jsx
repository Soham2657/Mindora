// CounsellorAppointments.jsx - separate page to list appointments in detail
import  { useEffect, useState } from "react";

export default function CounsellorAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    setAppointments(JSON.parse(localStorage.getItem("appointments") || "[]"));
  }, []);

  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="bg-white/80 shadow-xl rounded-2xl p-8 w-full max-w-2xl border border-green-100">
        <h1 className="text-3xl font-extrabold mb-6 text-green-700 drop-shadow">Appointments</h1>
        <div className="bg-[#ecfae5] p-6 rounded-xl shadow border border-green-100">
          {appointments.length === 0 ? <p className="text-gray-500">No appointments booked.</p> : (
            <ul className="list-disc pl-6 space-y-1">
              {appointments.map(a => <li key={a.id} className="text-gray-800 font-medium">{a.name} — {a.date}</li>)}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
