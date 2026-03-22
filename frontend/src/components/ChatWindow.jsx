import { useState, useRef, useEffect } from "react";
import MessageBubble from "./MessageBubble";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export default function ChatWindow({ sessionId }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content: "👋 Hi! I'm SmartDesk, your AI productivity assistant.\n\nI can help you with:\n• 📧 Summarizing & drafting emails\n• 📅 Managing your calendar\n• 📁 Finding files in Drive\n• 🔍 Web searches\n\nWhat would you like to do today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const userMsg = { id: Date.now(), role: "user", content: text };
    setMessages((m) => [...m, userMsg]);
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, session_id: sessionId }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { id: Date.now() + 1, role: "assistant", content: data.reply || "Sorry, I couldn't process that." },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { id: Date.now() + 1, role: "assistant", content: "⚠️ Connection error. Make sure the backend is running." },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{
        padding: "16px 24px",
        borderBottom: "1px solid var(--border)",
        background: "var(--bg2)",
        display: "flex", alignItems: "center", gap: 12,
      }}>
        <div style={{ fontWeight: 600, fontSize: 16 }}>SmartDesk</div>
        <div style={{
          fontSize: 11, padding: "2px 8px", borderRadius: 20,
          background: "#1a2e1a", color: "#4ade80", border: "1px solid #166534",
        }}>● Live</div>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: "auto", padding: "24px",
        display: "flex", flexDirection: "column",
      }}>
        {messages.map((m) => <MessageBubble key={m.id} message={m} />)}
        {loading && (
          <div style={{ display: "flex", gap: 8, alignItems: "flex-end", marginBottom: 16 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 10,
              background: "linear-gradient(135deg, #7c6fef, #2dd4bf)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
            }}>⚡</div>
            <div style={{
              padding: "12px 16px", borderRadius: "16px 16px 16px 4px",
              background: "var(--bg3)", border: "1px solid var(--border)",
              display: "flex", gap: 6, alignItems: "center",
            }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{
                  width: 6, height: 6, borderRadius: "50%", background: "var(--purple)",
                  animation: `bounce 1.2s ${i * 0.2}s ease-in-out infinite`,
                }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{
        padding: "16px 24px",
        borderTop: "1px solid var(--border)",
        background: "var(--bg2)",
        display: "flex", gap: 12, alignItems: "flex-end",
      }}>
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Ask anything — emails, calendar, files, search..."
          rows={1}
          style={{
            flex: 1, resize: "none", background: "var(--bg3)",
            border: "1px solid var(--border)", borderRadius: 12,
            padding: "12px 16px", color: "var(--text)", fontSize: 14,
            fontFamily: "var(--font)", outline: "none", lineHeight: 1.5,
            maxHeight: 120, overflowY: "auto",
          }}
          onInput={(e) => {
            e.target.style.height = "auto";
            e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
          }}
          onFocus={e => e.target.style.borderColor = "var(--purple)"}
          onBlur={e => e.target.style.borderColor = "var(--border)"}
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim() || loading}
          style={{
            width: 44, height: 44, borderRadius: 12, border: "none",
            background: input.trim() && !loading ? "var(--purple)" : "var(--bg3)",
            color: "var(--text)", fontSize: 18, cursor: input.trim() && !loading ? "pointer" : "not-allowed",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "background .15s", flexShrink: 0,
          }}
        >
          ➤
        </button>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: .5; }
          40% { transform: translateY(-6px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
