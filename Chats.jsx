import { useState } from "react";

const mockMatches = [
  { id: "m1", name: "Alex", lastMessage: "See you near the café?" },
  { id: "m2", name: "Dana", lastMessage: "I think we were on the same bus." },
];

export default function Chats({ user, onBack }) {
  const [activeId, setActiveId] = useState(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState({
    m1: [{ from: "them", text: "Hey!" }],
    m2: [{ from: "them", text: "Hi there!" }],
  });

  function send() {
    if (!activeId || !input.trim()) return;
    setMessages((prev) => ({
      ...prev,
      [activeId]: [...(prev[activeId] || []), { from: "me", text: input.trim() }],
    }));
    setInput("");
  }

  return (
    <div style={{ display: "grid", gap: 10, minWidth: 600 }}>
      <h2>Chats</h2>
      <button onClick={onBack} style={{ width: 80, padding: 8, cursor: "pointer" }}>Back</button>

      <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 12 }}>
        <div style={{ border: "1px solid #ccc", padding: 8 }}>
          <strong>Your Matches</strong>
          <ul style={{ listStyle: "none", padding: 0, marginTop: 8 }}>
            {mockMatches.map((m) => (
              <li key={m.id}>
                <button
                  onClick={() => setActiveId(m.id)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: 8,
                    marginBottom: 6,
                    cursor: "pointer",
                    background: activeId === m.id ? "#eee" : "white",
                    border: "1px solid #ddd",
                  }}
                >
                  <div style={{ fontWeight: 600 }}>{m.name}</div>
                  <div style={{ fontSize: 12, color: "#555" }}>{m.lastMessage}</div>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ border: "1px solid #ccc", padding: 8, minHeight: 280, display: "grid", gridTemplateRows: "1fr auto", gap: 8 }}>
          <div style={{ overflowY: "auto", padding: 4 }}>
            {(messages[activeId] || []).map((msg, i) => (
              <div key={i} style={{ marginBottom: 6, textAlign: msg.from === "me" ? "right" : "left" }}>
                <span
                  style={{
                    display: "inline-block",
                    padding: "6px 10px",
                    borderRadius: 8,
                    background: msg.from === "me" ? "#dff0d8" : "#f0f0f0",
                  }}
                >
                  {msg.text}
                </span>
              </div>
            ))}
            {!activeId && <div style={{ color: "#666" }}>Select a match to start chatting.</div>}
          </div>

          <div style={{ display: "flex", gap: 6 }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message…"
              style={{ flex: 1, padding: 8 }}
              onKeyDown={(e) => e.key === "Enter" && send()}
            />
            <button onClick={send} style={{ padding: "8px 12px", cursor: "pointer" }}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}
