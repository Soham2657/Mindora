import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

/*
 Props:
   onBooked (optional): callback after booking
 Behavior:
   - saves appointment to localStorage ('appointments')
   - shows a browser alert confirmation
   - in production this would call backend API
*/
export default function AppointmentForm({ onBooked }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !date) return alert("Please fill name and date");

    const appt = { id: uuidv4(), name: name.trim(), date, createdAt: new Date().toISOString() };

    // store in localStorage (simple prototype persistence)
    const prev = JSON.parse(localStorage.getItem("appointments") || "[]");
    prev.unshift(appt);
    localStorage.setItem("appointments", JSON.stringify(prev));

    // optional callback for parent to update UI
    if (onBooked) onBooked(appt);

    alert("✅ Appointment booked successfully (prototype).");
    setName("");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow w-full max-w-sm">
      <h3 className="text-lg font-semibold mb-3">Book Appointment</h3>
      <input
        type="text"
        placeholder="Your name (or alias)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border p-2 rounded w-full mb-3"
      />
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded w-full">Book</button>
    </form>
  );
}