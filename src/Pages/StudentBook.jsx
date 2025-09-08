// StudentBook.jsx - dedicated booking page (form + list of user's appointments)
import  { useEffect, useState } from "react";
import AppointmentForm from "../Components/AppointmentForm";

/*
  For prototype we keep the appointments in localStorage.
  This page shows all saved appointments from localStorage.
*/
export default function StudentBook() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("appointments") || "[]");
    setAppointments(saved);
  }, []);

  const refresh = () => {
    setAppointments(JSON.parse(localStorage.getItem("appointments") || "[]"));
  };

  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="bg-white/80 shadow-xl rounded-2xl p-8 w-full max-w-4xl border border-green-100">
        <h1 className="text-3xl font-extrabold text-green-700 mb-6 drop-shadow">Book Appointment</h1>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-[#ecfae5] rounded-xl p-6 shadow flex flex-col justify-between">
            <AppointmentForm onBooked={refresh} />
          </div>
          <div className="bg-white rounded-xl p-6 shadow border border-green-100">
            <h3 className="font-semibold text-lg mb-3 text-green-700">My Appointments</h3>
            {appointments.length === 0 ? (
              <p className="text-gray-500">No appointments booked yet.</p>
            ) : (
              <ul className="list-disc pl-6 space-y-1">
                {appointments.map((a) => (
                  <li key={a.id} className="text-gray-800 font-medium">{a.name}  {a.date}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
