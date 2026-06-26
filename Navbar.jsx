export default function Navbar({ user }) {
  return (
    <div style={{
      background: "white", padding: "14px 24px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      boxShadow: "0 1px 8px rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 100
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
        <div>
          <p style={{ margin: 0, fontWeight: "700", fontSize: "16px", color: "#1a1a2e" }}>SafeGuard</p>
          <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>Hello, {user}</p>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <div style={{
          width: "36px", height: "36px", borderRadius: "50%",
          background: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "white", fontWeight: "700", fontSize: "14px"
        }}>
          {user?.[0]?.toUpperCase() || "R"}
        </div>
        <span style={{ fontSize: "20px", cursor: "pointer", color: "#555" }}>☰</span>
      </div>
    </div>
  );
}
