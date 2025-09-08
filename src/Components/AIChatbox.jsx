// If a message contains a risky keyword, it creates an alert in localStorage.

import React, { useState, useRef, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

/*
 Props:
   - none (the component stores alerts directly in localStorage).
 Behavior:
   - stores conversation in component state.
   - when a risky keyword is detected in user message:
       -> an alert string is pushed to localStorage alerts array (key: 'alerts')
       -> the bot replies with an empathetic message
*/

export default function AIChatbox() {
  const [messages, setMessages] = useState([
    { id: uuidv4(), sender: "bot", text: "Hi — I'm MindCareBot. How can I help today?" },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef();

  // risk keyword list (simple approach for prototype)
  const riskKeywords = ["suicidal", "suicide", "kill myself", "worthless", "hopeless", "die"];

  // helper: push alert to localStorage array 'alerts'
  const pushAlertToStorage = (alertText) => {
    try {
      const prev = JSON.parse(localStorage.getItem("alerts") || "[]");
      prev.unshift({ id: uuidv4(), text: alertText, time: new Date().toISOString() });
      localStorage.setItem("alerts", JSON.stringify(prev));
    } catch (e) {
      console.error("Failed to save alert:", e);
    }
  };

  // simple bot reply logic (rule-based)
  const getBotReply = (text) => {
    const t = text.toLowerCase();

    // if contains risk keyword => create a high-risk alert and responsive reply
    if (riskKeywords.some((kw) => t.includes(kw))) {
      pushAlertToStorage(`HIGH RISK detected: "${text.substring(0, 80)}..."`); // store alert
      return "I'm really sorry you're feeling this way. Please reach out to a counsellor right away — a flag has been sent to the admin/counsellor team.";
    }

    // rule-based helpful replies
    if (t.includes("stress")) {
      return "For stress, try a 4-4-4 breathing exercise: inhale 4s, hold 4s, exhale 4s. Want a guided audio?";
    }
    if (t.includes("sleep")) {
      return "Sleep hygiene helps: avoid screens before bed, keep a consistent routine.";
    }
    if (t.includes("anxiety")) {
      return "When anxiety hits, grounding helps: name 5 things you can see, 4 things you can touch.";
    }

    // fallback generic empathetic reply
    return "Thanks for sharing. I'm here to listen. Would you like some resources or to book a counsellor?";
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    const userMsg = { id: uuidv4(), sender: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");

    // bot reply (local, synchronous)
    const replyText = getBotReply(text);
    const botMsg = { id: uuidv4(), sender: "bot", text: replyText };
    setTimeout(() => setMessages((m) => [...m, botMsg]), 400); // small delay to mimic thinking
  };

  // keep chat scrolled to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  return (
    <div className="bg-white p-4 rounded shadow max-w-3xl w-full">
      <h3 className="text-lg font-semibold mb-3">AI Chatbox</h3>

      <div ref={scrollRef} className="h-64 overflow-y-auto border p-2 rounded mb-3 bg-gray-50">
        {messages.map((m) => (
          <div key={m.id} className={`mb-2 p-2 rounded ${m.sender === "user" ? "bg-green-100 text-right" : "bg-gray-200 text-left"}`}>
            <strong className="block text-xs text-gray-600">{m.sender === "user" ? "You" : "MindCareBot"}</strong>
            <span>{m.text}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 border p-2 rounded-l"
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
        />
        <button onClick={handleSend} className="bg-green-600 text-white px-4 py-2 rounded-r">
          Send
        </button>
      </div>
    </div>
  );
}