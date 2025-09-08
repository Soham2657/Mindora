// Notifications.jsx - global notifications page (static + from localStorage)
import { useEffect, useState } from "react";

export default function Notifications() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const a = JSON.parse(localStorage.getItem("alerts") || "[]");
    setAlerts(a);
  }, []);

  const staticNotifs = [
    "Reminder: Counselling week starts Monday",
    "New resource added: Sleep guide",
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-green-700 mb-4">Notifications</h1>

      <div className="bg-white p-4 rounded shadow mb-4">
        <h3 className="font-semibold mb-2">System Notifications</h3>
        <ul className="list-disc pl-6">
          {staticNotifs.map((n, i) => <li key={i}>{n}</li>)}
        </ul>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">AI Alerts</h3>
        {alerts.length === 0 ? <p className="text-gray-500">No alerts</p> : (
          <ul className="list-disc pl-6 text-red-600">
            {alerts.map((a) => <li key={a.id}>{a.text} • {new Date(a.time).toLocaleString()}</li>)}
          </ul>
        )}
      </div>
    </div>
  );
}
