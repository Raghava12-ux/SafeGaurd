import { useState } from "react";

const emergencyNumbers = [
  { label: "Women Helpline", number: "1091" },
  { label: "Police", number: "100" },
  { label: "Ambulance", number: "102" },
  { label: "Fire Station", number: "101" },
  { label: "National Emergency", number: "112" },
];

export default function Emergency() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [voiceActive, setVoiceActive] = useState(false);

  const addContact = () => {
    if (name && phone) {
      setContacts([...contacts, { name, phone }]);
      setName(""); setPhone("");
    }
  };

  return (
    <div style={{ padding: "32px 24px", maxWidth: "860px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "700", color: "#1a1a2e", margin: "0 0 20px", display: "flex", alignItems: "center", gap: "10px" }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
        Emergency Dial
      </h1>

      {/* Voice banner */}
      <div style={{
        background: "white", borderRadius: "12px", padding: "16px 20px",
        marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px",
        border: "1px solid #e5e7eb", fontSize: "14px", color: "#555"
      }}>
        <span>🎙️</span>
        <span>Say <strong>"Call Police"</strong> / <strong>"SOS"</strong> / <strong>"Ambulance"</strong> or just shake your phone to auto-trigger emergency calls.</span>
      </div>

      {/* Voice command button */}
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <button
          onClick={() => setVoiceActive(!voiceActive)}
          style={{
            background: voiceActive
              ? "linear-gradient(135deg, #22c55e, #16a34a)"
              : "linear-gradient(135deg, #8b5cf6, #7c3aed)",
            color: "white", border: "none", borderRadius: "50px",
            padding: "14px 32px", fontSize: "15px", fontWeight: "600",
            cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "8px",
            boxShadow: "0 4px 16px rgba(124,58,237,0.3)"
          }}>
          🎤 {voiceActive ? "Voice Command Active" : "Activate Voice Command"}
        </button>
      </div>

      {/* Emergency numbers grid */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
        gap: "16px", marginBottom: "40px"
      }}>
        {emergencyNumbers.map((e, i) => (
          <a key={i} href={`tel:${e.number}`} style={{ textDecoration: "none" }}>
            <div style={{
              background: `linear-gradient(135deg, #e040fb, #7c3aed)`,
              borderRadius: "16px", padding: "24px 20px",
              textAlign: "center", cursor: "pointer",
              transition: "transform 0.15s, box-shadow 0.15s",
              boxShadow: "0 4px 16px rgba(124,58,237,0.2)"
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(124,58,237,0.35)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(124,58,237,0.2)"; }}
            >
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>📞</div>
              <p style={{ color: "white", fontWeight: "700", fontSize: "15px", margin: "0 0 4px" }}>{e.label}</p>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "20px", fontWeight: "800", margin: 0 }}>{e.number}</p>
            </div>
          </a>
        ))}
      </div>

      {/* Trusted contacts */}
      <div style={{
        background: "white", borderRadius: "16px", padding: "28px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)"
      }}>
        <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#1a1a2e", margin: "0 0 20px" }}>
          Your Trusted Contacts
        </h2>

        <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
          <input
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
            style={{
              flex: "1", minWidth: "140px", padding: "12px 16px", borderRadius: "10px",
              border: "1.5px solid #e5e7eb", fontSize: "14px", outline: "none"
            }}
          />
          <input
            placeholder="Phone number"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            style={{
              flex: "1", minWidth: "140px", padding: "12px 16px", borderRadius: "10px",
              border: "1.5px solid #e5e7eb", fontSize: "14px", outline: "none"
            }}
          />
          <button onClick={addContact} style={{
            background: "#7c3aed", color: "white", border: "none",
            borderRadius: "10px", padding: "12px 20px", fontWeight: "600",
            cursor: "pointer", fontSize: "14px", whiteSpace: "nowrap"
          }}>
            + Add
          </button>
        </div>

        {contacts.length === 0 ? (
          <p style={{ color: "#aaa", fontSize: "14px", textAlign: "center", padding: "16px 0" }}>
            No trusted contacts added yet.
          </p>
        ) : (
          contacts.map((c, i) => (
            <div key={i} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "12px 0", borderBottom: "1px solid #f3f4f6"
            }}>
              <div>
                <p style={{ margin: 0, fontWeight: "600", color: "#1a1a2e", fontSize: "14px" }}>{c.name}</p>
                <p style={{ margin: 0, color: "#888", fontSize: "13px" }}>{c.phone}</p>
              </div>
              <button onClick={() => setContacts(contacts.filter((_, j) => j !== i))}
                style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: "18px" }}>
                ×
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
