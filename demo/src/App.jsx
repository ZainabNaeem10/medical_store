import { useState } from "react";
import { HashRouter, Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Medicines from "./pages/Medicines";
import Sales from "./pages/Sales";
import Suppliers from "./pages/Suppliers";
import Customers from "./pages/Customers";

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const links = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/medicines", label: "Medicines" },
    { to: "/sales", label: "Sales" },
    { to: "/suppliers", label: "Suppliers" },
    { to: "/customers", label: "Customers" },
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-700 to-indigo-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-14 items-center">
          <Link to="/dashboard" className="text-xl font-bold text-white flex items-center gap-2">
            <span className="bg-white/20 rounded-lg px-2 py-0.5 text-sm">Rx</span> MedStore
          </Link>
          <div className="hidden md:flex items-center space-x-1">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="text-blue-100 hover:text-white hover:bg-white/10 px-3 py-1.5 rounded-lg text-sm font-medium transition">{l.label}</Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-blue-200 text-sm hidden sm:block">{user.name}</span>
            <button onClick={() => { onLogout(); navigate("/login"); }} className="bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-lg text-sm transition">Logout</button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("ms_user")); } catch { return null; }
  });

  const handleLogin = (u) => { setUser(u); localStorage.setItem("ms_user", JSON.stringify(u)); };
  const handleLogout = () => { setUser(null); localStorage.removeItem("ms_user"); };

  return (
    <HashRouter>
      {user ? (
        <div className="min-h-screen bg-gray-50">
          <Navbar user={user} onLogout={handleLogout} />
          <Routes>
            <Route path="/dashboard" element={<Dashboard user={user} />} />
            <Route path="/medicines" element={<Medicines />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </div>
      ) : (
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </HashRouter>
  );
}
