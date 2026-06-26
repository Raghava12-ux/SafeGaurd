import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import SOS from "./pages/SOS";
import Emergency from "./pages/Emergency";
import Navbar from "./components/Navbar";
import BottomNav from "./components/BottomNav";

export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);

  const handleLogin = (name) => {
    setUser(name || "Raghava");
    setPage("dashboard");
  };

  if (page === "login") {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f3f0fa", fontFamily: "'Inter', sans-serif" }}>
      <Navbar user={user} />
      <div style={{ paddingBottom: "70px" }}>
        {page === "dashboard" && <Dashboard onNavigate={setPage} />}
        {page === "sos" && <SOS />}
        {page === "emergency" && <Emergency />}
      </div>
      <BottomNav page={page} onNavigate={setPage} />
    </div>
  );
}
