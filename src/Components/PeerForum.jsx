import  { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

/*
 Behavior:
  - load posts from localStorage key 'forumPosts'
  - add posts (anonymous)
  - posts persist in browser storage for demo
*/
export default function PeerForum() {
  const [text, setText] = useState("");
  const [posts, setPosts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("forumPosts") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("forumPosts", JSON.stringify(posts));
  }, [posts]);

  const handlePost = () => {
    if (!text.trim()) return;
    const p = { id: uuidv4(), text: text.trim(), createdAt: new Date().toISOString() };
    setPosts((s) => [p, ...s]);
    setText("");
  };

  return (
    <div className="bg-white p-4 rounded shadow max-w-3xl w-full">
      <h3 className="text-lg font-semibold mb-3">Peer Forum (anonymous)</h3>
      <textarea
        className="w-full border p-2 rounded mb-2"
        placeholder="Share your thoughts..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="flex gap-2 mb-4">
        <button onClick={handlePost} className="bg-green-600 text-white px-4 py-2 rounded">Post</button>
      </div>

      <div className="space-y-3">
        {posts.length === 0 && <p className="text-gray-500">No posts yet — be the first to share.</p>}
        {posts.map((p) => (
          <div key={p.id} className="border p-3 rounded bg-gray-50">
            <div className="text-sm text-gray-500 mb-1">Anonymous • {new Date(p.createdAt).toLocaleString()}</div>
            <div className="text-gray-800">{p.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}