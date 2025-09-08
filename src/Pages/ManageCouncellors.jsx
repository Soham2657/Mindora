// ManageCounsellors.jsx - simple prototype UI to add/remove counsellors (stored in localStorage)
import  { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function ManageCounsellors() {
  const [list, setList] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    setList(JSON.parse(localStorage.getItem("counsellors") || "[]"));
  }, []);

  useEffect(() => {
    localStorage.setItem("counsellors", JSON.stringify(list));
  }, [list]);

  const add = () => {
    if (!name.trim()) return;
    setList((s) => [{ id: uuidv4(), name: name.trim(), createdAt: new Date().toISOString() }, ...s]);
    setName("");
  };

  const remove = (id) => setList((s) => s.filter((c) => c.id !== id));

  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="bg-white/80 shadow-xl rounded-2xl p-8 w-full max-w-2xl border border-green-100">
        <h1 className="text-3xl font-extrabold mb-6 text-green-700 drop-shadow">Manage Counsellors</h1>
        <div className="bg-[#ecfae5] p-6 rounded-xl shadow w-full max-w-lg mb-8 border border-green-100 flex flex-col md:flex-row gap-2 md:gap-4 items-center">
          <input className="border p-2 rounded w-full md:w-auto flex-1" value={name} onChange={(e) => setName(e.target.value)} placeholder="Counsellor name" />
          <button onClick={add} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition w-full md:w-auto">Add</button>
        </div>
        <div className="space-y-4">
          {list.length === 0 ? <p className="text-gray-500">No counsellors yet.</p> : list.map((c) => (
            <div key={c.id} className="bg-white rounded-xl p-4 shadow flex justify-between items-center border border-green-100">
              <div>
                <div className="font-semibold text-lg text-gray-800 mb-1">{c.name}</div>
                <div className="text-xs text-gray-500">{new Date(c.createdAt).toLocaleString()}</div>
              </div>
              <button onClick={() => remove(c.id)} className="text-sm text-red-600 font-semibold hover:text-red-800 transition">Remove</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
