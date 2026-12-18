import { useState } from "react";
import { login } from "../services/mockData";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = login(username, password);
    if (user) onLogin(user);
    else setError("Invalid credentials");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-blue-100">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <span className="text-2xl font-bold text-blue-600">Rx</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-800">MedStore</h2>
          <p className="text-gray-500 mt-2">Medical Store Management System</p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 text-sm">
          <p className="font-semibold text-blue-700 mb-2">Demo Credentials</p>
          <p className="text-gray-600">Admin: <span className="font-mono text-blue-600">admin</span> / <span className="font-mono text-blue-600">admin123</span></p>
          <p className="text-gray-600">Cashier: <span className="font-mono text-blue-600">cashier</span> / <span className="font-mono text-blue-600">demo123</span></p>
        </div>

        {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 mb-6 text-sm text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} required placeholder="Enter username"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Enter password"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
          </div>
          <button type="submit" className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl font-semibold hover:brightness-110 transition shadow-lg">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
