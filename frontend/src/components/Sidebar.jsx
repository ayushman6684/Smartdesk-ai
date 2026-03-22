const integrations = [
  { icon: "✉️", label: "Gmail", color: "#f87171", hint: "Emails & drafts" },
  { icon: "📅", label: "Calendar", color: "#60a5fa", hint: "Events & reminders" },
  { icon: "📁", label: "Drive", color: "#fbbf24", hint: "File search" },
  { icon: "🔍", label: "Web Search", color: "#2dd4bf", hint: "Real-time info" },
];

const suggestions = [
  "Summarize my unread emails",
  "What meetings do I have today?",
  "Find my Q1 report in Drive",
  "What's the latest AI news?",
];

export default function Sidebar() {
  return (
    <aside style={{
      width: 260,
      background: "var(--bg2)",
      borderRight: "1px solid var(--border)",
      display: "flex",
      flexDirection: "column",
      padding: "24px 16px",
      gap: 32,
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: "linear-gradient(135deg, #7c6fef, #2dd4bf)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18,
        }}>⚡</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16, color: "var(--text)" }}>SmartDesk</div>
          <div style={{ fontSize: 11, color: "var(--text2)" }}>AI Productivity</div>
        </div>
      </div>

      {/* Integrations */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text2)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>
          Connected
        </div>
        {integrations.map((i) => (
          <div key={i.label} style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "8px 10px", borderRadius: 8, marginBottom: 4,
            background: "var(--bg3)",
          }}>
            <span style={{ fontSize: 16 }}>{i.icon}</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{i.label}</div>
              <div style={{ fontSize: 11, color: "var(--text2)" }}>{i.hint}</div>
            </div>
            <div style={{
              marginLeft: "auto", width: 8, height: 8,
              borderRadius: "50%", background: i.color,
            }} />
          </div>
        ))}
      </div>

      {/* Quick prompts */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text2)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>
          Try asking
        </div>
        {suggestions.map((s) => (
          <div key={s} style={{
            fontSize: 12, color: "var(--text2)", padding: "6px 10px",
            borderRadius: 8, marginBottom: 4, cursor: "pointer",
            border: "1px solid var(--border)",
            transition: "all .15s",
          }}
            onMouseEnter={e => e.currentTarget.style.color = "var(--text)"}
            onMouseLeave={e => e.currentTarget.style.color = "var(--text2)"}
          >
            {s}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ marginTop: "auto", fontSize: 11, color: "var(--text2)", textAlign: "center" }}>
        Powered by Gemini + ADK
      </div>
    </aside>
  );
}
