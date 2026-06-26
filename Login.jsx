import { useState } from "react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin("Raghava");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e8d5f5 0%, #f5e6ff 50%, #fde8f0 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Inter', sans-serif",
      padding: "20px"
    }}>
      <div style={{
        background: "white",
        borderRadius: "24px",
        padding: "48px 40px",
        width: "100%",
        maxWidth: "420px",
        boxShadow: "0 4px 40px rgba(120,60,200,0.08)"
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <div style={{
            width: "64px", height: "64px", borderRadius: "50%",
            background: "#f0e6ff", display: "inline-flex",
            alignItems: "center", justifyContent: "center", marginBottom: "16px"
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <h1 style={{ fontSize: "26px", fontWeight: "700", color: "#1a1a2e", margin: "0 0 6px" }}>SafeGuard</h1>
          <p style={{ color: "#888", fontSize: "14px", margin: 0 }}>Your Safety, <span style={{ color: "#7c3aed" }}>Our Priority</span></p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#333", marginBottom: "8px" }}>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{
                width: "100%", padding: "14px 16px", borderRadius: "12px",
                border: "1.5px solid #e5e7eb", fontSize: "14px", outline: "none",
                boxSizing: "border-box", color: "#333",
                transition: "border-color 0.2s"
              }}
              onFocus={e => e.target.style.borderColor = "#7c3aed"}
              onBlur={e => e.target.style.borderColor = "#e5e7eb"}
            />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#333", marginBottom: "8px" }}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{
                width: "100%", padding: "14px 16px", borderRadius: "12px",
                border: "1.5px solid #e5e7eb", fontSize: "14px", outline: "none",
                boxSizing: "border-box", color: "#333",
                transition: "border-color 0.2s"
              }}
              onFocus={e => e.target.style.borderColor = "#7c3aed"}
              onBlur={e => e.target.style.borderColor = "#e5e7eb"}
            />
          </div>

          <button type="submit" style={{
            width: "100%", padding: "14px", borderRadius: "12px",
            background: "#7c3aed", color: "white", fontSize: "16px",
            fontWeight: "600", border: "none", cursor: "pointer",
            marginBottom: "20px", transition: "background 0.2s"
          }}
            onMouseEnter={e => e.target.style.background = "#6d28d9"}
            onMouseLeave={e => e.target.style.background = "#7c3aed"}
          >
            Sign In
          </button>
        </form>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: "20px", gap: "12px" }}>
          <div style={{ flex: 1, height: "1px", background: "#e5e7eb" }} />
          <span style={{ color: "#aaa", fontSize: "13px" }}>OR</span>
          <div style={{ flex: 1, height: "1px", background: "#e5e7eb" }} />
        </div>

        {/* Google */}
        <button onClick={() => onLogin("Raghava")} style={{
          width: "100%", padding: "13px", borderRadius: "12px",
          background: "white", border: "1.5px solid #e5e7eb",
          fontSize: "15px", fontWeight: "500", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
          color: "#333", marginBottom: "20px"
        }}>
          <svg width="20" height="20" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          Continue with Google
        </button>

        <div style={{ textAlign: "center" }}>
          <a href="#" style={{ color: "#7c3aed", fontSize: "14px", display: "block", marginBottom: "10px", textDecoration: "none" }}>Forgot Password?</a>
          <span style={{ color: "#888", fontSize: "14px" }}>Don't have an account? </span>
          <a href="#" style={{ color: "#7c3aed", fontSize: "14px", fontWeight: "600", textDecoration: "none" }}>Sign Up</a>
        </div>
      </div>
    </div>
  );
}
