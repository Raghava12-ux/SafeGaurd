const features = [
  {
    id: "sos",
    icon: "!",
    iconBg: "#ef4444",
    title: "SOS Emergency",
    description: "Instant alert to contacts",
    badge: "Critical",
    page: "sos"
  },
  {
    id: "tracking",
    icon: "📍",
    iconBg: "#3b82f6",
    title: "Live Tracking",
    description: "Real-time location sharing",
    page: null
  },
  {
    id: "voice",
    icon: "🎤",
    iconBg: "#22c55e",
    title: "Voice SOS",
    description: "Say safe word to alert",
    page: null
  },
  {
    id: "shake",
    icon: "📳",
    iconBg: "#f97316",
    title: "Shake Alert",
    description: "Shake phone for SOS",
    page: null
  },
  {
    id: "fakecall",
    icon: "📞",
    iconBg: "#8b5cf6",
    title: "Fake Call",
    description: "Exit unsafe situations",
    page: null
  },
  {
    id: "help",
    icon: "➤",
    iconBg: "#14b8a6",
    title: "Help Centers",
    description: "Find nearby assistance",
    page: "emergency"
  },
];

export default function Dashboard({ onNavigate }) {
  return (
    <div style={{ padding: "32px 24px 0", maxWidth: "1100px", margin: "0 auto" }}>
      <div style={{ display: "flex", gap: "40px", alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: "32px", fontWeight: "700", color: "#1a1a2e", margin: "0 0 8px" }}>
            Stay Safe, Stay Connected
          </h1>
          <p style={{ color: "#888", fontSize: "16px", margin: "0 0 32px" }}>
            Your comprehensive safety companion is ready
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px"
          }}>
            {features.map(f => (
              <div key={f.id} style={{
                background: "white",
                borderRadius: "16px",
                padding: "24px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                cursor: "pointer",
                transition: "transform 0.15s, box-shadow 0.15s"
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(0,0,0,0.1)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)"; }}
              >
                <div style={{
                  width: "52px", height: "52px", borderRadius: "14px",
                  background: f.iconBg, display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "22px", marginBottom: "16px",
                  color: "white", fontWeight: "800"
                }}>
                  {f.id === "sos" ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  ) : f.icon}
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#1a1a2e", margin: 0 }}>{f.title}</h3>
                  {f.badge && (
                    <span style={{
                      background: "#fff0f0", color: "#ef4444", fontSize: "11px",
                      fontWeight: "600", padding: "2px 8px", borderRadius: "20px",
                      border: "1px solid #fecaca"
                    }}>{f.badge}</span>
                  )}
                </div>

                <p style={{ color: "#888", fontSize: "13px", margin: "0 0 16px" }}>{f.description}</p>

                <button
                  onClick={() => f.page && onNavigate(f.page)}
                  style={{
                    background: "none", border: "none", color: "#7c3aed",
                    fontSize: "13px", fontWeight: "600", cursor: "pointer",
                    padding: 0, display: "flex", alignItems: "center", gap: "4px"
                  }}>
                  Open feature <span>›</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Illustration placeholder */}
        <div style={{
          width: "200px", flexShrink: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          paddingTop: "40px"
        }}>
          <div style={{
            width: "160px", height: "280px", background: "linear-gradient(180deg, #e8d5f5, #fde8f0)",
            borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center",
            flexDirection: "column", gap: "8px"
          }}>
            <div style={{ fontSize: "60px" }}>🛡️</div>
            <p style={{ color: "#7c3aed", fontSize: "13px", fontWeight: "600", textAlign: "center", margin: 0, padding: "0 12px" }}>
              Your safety companion
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
