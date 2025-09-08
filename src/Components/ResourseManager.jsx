// ResourceManager.jsx - add / remove resources (for counsellor & admin)
// Note: stores resources in localStorage key 'resources'. No backend here.
import  { useState, useEffect } from "react";

// Default resources for first-run (same as ResourceHub)
const DEFAULT_RESOURCES = [
  { id: "r1", type: "Video", title: "Guided Breathing", link: "https://www.youtube.com/watch?v=nmFUDkj1Aq0" },
  { id: "r2", type: "Article", title: "Managing Exam Stress", link: "https://www.mind.org.uk/information-support/types-of-mental-health-problems/stress/" },
  { id: "r3", type: "Audio", title: "Sleep Relaxation Track", link: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: "r4", type: "PDF", title: "Coping with Anxiety - Guide", link: "https://www.mentalhealth.org.uk/sites/default/files/anxiety-guide.pdf" },
  { id: "r5", type: "Website", title: "Depression Self-Help Tools", link: "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/" },
  { id: "r6", type: "App", title: "Calm Meditation App", link: "https://www.calm.com/" },
  { id: "r7", type: "Video", title: "Yoga for Stress Relief", link: "https://www.youtube.com/watch?v=4pLUleLdwY4" },
  { id: "r8", type: "Article", title: "How to Talk About Mental Health", link: "https://www.mentalhealth.gov/talk" },
];
import { v4 as uuidv4 } from "uuid";

export default function ResourceManager() {
  const [resources, setResources] = useState([]);
  const [title, setTitle] = useState("");
  const [type, setType] = useState("Article");
  const [link, setLink] = useState("");

  useEffect(() => {
    let saved = JSON.parse(localStorage.getItem("resources") || "null");
    if (!saved || saved.length === 0) {
      saved = DEFAULT_RESOURCES;
      localStorage.setItem("resources", JSON.stringify(saved));
    }
    setResources(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("resources", JSON.stringify(resources));
  }, [resources]);

  const add = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const r = { id: uuidv4(), title: title.trim(), type, link: link || "#" };
    setResources((s) => [r, ...s]);
    setTitle(""); setLink(""); setType("Article");
  };

  const remove = (id) => {
    setResources((s) => s.filter((x) => x.id !== id));
  };

  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="bg-white/80 shadow-xl rounded-2xl p-8 w-full max-w-3xl border border-green-100">
        <h2 className="text-3xl font-extrabold mb-6 text-green-700 drop-shadow">Manage Resources</h2>
        <form onSubmit={add} className="bg-[#ecfae5] p-6 rounded-xl shadow w-full max-w-lg mb-8 border border-green-100">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="border p-2 rounded w-full mb-2" />
          <select value={type} onChange={(e) => setType(e.target.value)} className="border p-2 rounded w-full mb-2">
            <option>Article</option>
            <option>Video</option>
            <option>Audio</option>
            <option>Guide</option>
          </select>
          <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="Link (optional)" className="border p-2 rounded w-full mb-2" />
          <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">Add Resource</button>
        </form>
        <div className="space-y-4">
          {resources.length === 0 && <p className="text-gray-500">No resources yet.</p>}
          {resources.map((r) => (
            <div key={r.id} className="bg-white rounded-xl p-4 shadow flex justify-between items-center border border-green-100">
              <div>
                <div className="text-xs uppercase tracking-wide text-green-700 font-bold mb-1">{r.type}</div>
                <div className="font-semibold text-lg text-gray-800 mb-1">{r.title}</div>
              </div>
              <div className="flex gap-2">
                <a href={r.link} target="_blank" rel="noreferrer" className="text-sm text-green-700 underline font-semibold hover:text-green-900 transition">Open</a>
                <button onClick={() => remove(r.id)} className="text-sm text-red-600 font-semibold hover:text-red-800 transition">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
