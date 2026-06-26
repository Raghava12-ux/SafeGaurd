import { useState, useRef } from "react";

export default function SOS() {
  const [status, setStatus] = useState("idle"); // idle | holding | sent
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);

  const startHold = () => {
    if (status === "sent") return;
    setStatus("holding");
    let p = 0;
    intervalRef.current = setInterval(() => {
      p += 3.5;
      setProgress(Math.min(p, 100));
      if (p >= 100) {
        clearInterval(intervalRef.current);
        setStatus("sent");
      }
    }, 100);
  };

  const endHold = () => {
    if (status === "sent") return;
    clearInterval(intervalRef.current);
    setStatus("idle");
    setProgress(0);
  };

  const reset = () => {
    setStatus("idle");
    setProgress(0);
  };

  return (
    <div style={{
      minHeight: "calc(100vh - 130px)",
      background: status === "sent" ? "#fff0f0" : "#fdf2f8",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "40px 20px", transition: "background 0.4s"
    }}>
      <div style={{ textAlign: "center", marginBottom: "48px" }}>
        <h1 style={{ fontSize: "32px", fontWeight: "700", color: "#dc2626", margin: "0 0 12px" }}>
          🚨 SOS Emergency
        </h1>
        <p style={{ color: "#666", fontSize: "16px", margin: 0 }}>
          Hold the <strong>SOS</strong> button for 3 seconds to activate an alert.
        </p>
      </div>

      {/* SOS Button */}
      <div style={{ position: "relative", marginBottom: "40px" }}>
        {/* Progress ring */}
        {status === "holding" && (
          <svg style={{ position: "absolute", top: "-12px", left: "-12px", transform: "rotate(-90deg)" }}
            width="224" height="224" viewBox="0 0 224 224">
            <circle cx="112" cy="112" r="104" fill="none" stroke="#fca5a5" strokeWidth="6" />
            <circle cx="112" cy="112" r="104" fill="none" stroke="#dc2626" strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 104}`}
              strokeDashoffset={`${2 * Math.PI * 104 * (1 - progress / 100)}`}
              style={{ transition: "stroke-dashoffset 0.1s linear" }}
            />
          </svg>
        )}

        <button
          onMouseDown={startHold} onMouseUp={endHold}
          onTouchStart={startHold} onTouchEnd={endHold}
          style={{
            width: "200px", height: "200px", borderRadius: "50%",
            background: status === "sent" ? "#16a34a" : "#dc2626",
            border: "none", cursor: "pointer",
            color: "white", fontSize: "22px", fontWeight: "800",
            letterSpacing: "2px", transition: "background 0.3s, transform 0.1s",
            transform: status === "holding" ? "scale(0.96)" : "scale(1)",
            boxShadow: status === "holding"
              ? "0 0 0 12px rgba(220,38,38,0.15)"
              : "0 8px 32px rgba(220,38,38,0.35)"
          }}>
          {status === "sent" ? "✓ SENT" : "HOLD SOS"}
        </button>
      </div>

      {status === "sent" && (
        <div style={{
          background: "white", borderRadius: "16px", padding: "24px 32px",
          textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          maxWidth: "320px"
        }}>
          <p style={{ color: "#16a34a", fontWeight: "700", fontSize: "18px", margin: "0 0 8px" }}>
            ✅ Alert Sent!
          </p>
          <p style={{ color: "#666", fontSize: "14px", margin: "0 0 16px" }}>
            Your location has been shared with your emergency contacts via SMS.
          </p>
          <button onClick={reset} style={{
            background: "#f3f0fa", border: "none", borderRadius: "10px",
            padding: "10px 24px", color: "#7c3aed", fontWeight: "600",
            cursor: "pointer", fontSize: "14px"
          }}>Reset</button>
        </div>
      )}

      {status === "idle" && (
        <p style={{ color: "#aaa", fontSize: "13px" }}>Press and hold the button above</p>
      )}
      {status === "holding" && (
        <p style={{ color: "#dc2626", fontSize: "14px", fontWeight: "600" }}>
          Sending in {Math.ceil((100 - progress) / 35)}s...
        </p>
      )}
    </div>
  );
}
