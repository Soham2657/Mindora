// ResourceHub.jsx - displays resources from localStorage or default list
import { useState, useEffect } from "react";

/* default resources for first-run */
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

export default function ResourceHub() {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("resources") || "null");
    setResources(saved || DEFAULT_RESOURCES);
  }, []);

  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="bg-white/80 shadow-xl rounded-2xl p-8 w-full max-w-4xl border border-green-100">
        <h2 className="text-3xl font-extrabold mb-6 text-green-700 drop-shadow">Resource Hub</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {resources.map((r) => (
            <a key={r.id} href={r.link || "#"} target="_blank" rel="noreferrer" className="bg-[#ecfae5] p-6 rounded-xl shadow hover:bg-green-100 border border-green-100 transition block">
              <div className="text-xs uppercase tracking-wide text-green-700 font-bold mb-1">{r.type}</div>
              <div className="font-semibold text-lg text-gray-800 mb-1">{r.title}</div>
              <div className="text-xs text-green-600 mt-2 underline">Open resource</div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}