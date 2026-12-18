import { useState } from "react";
import { getAll, add, remove } from "../services/mockData";

export default function Customers() {
  const [customers, setCustomers] = useState(() => getAll("customers"));
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const sales = getAll("sales");

  const handleAdd = (e) => {
    e.preventDefault();
    add("customers", form);
    setCustomers([...getAll("customers")]);
    setForm({ name: "", phone: "", email: "" });
    setShowAdd(false);
  };

  const handleDelete = (id) => { remove("customers", id); setCustomers([...getAll("customers")]); };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Customers</h1>
        <button onClick={() => setShowAdd(!showAdd)} className="px-4 py-2 bg-blue-500 text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition">+ Add</button>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 mb-6 grid sm:grid-cols-3 gap-4">
          <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" />
          <input required placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" />
          <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" />
          <button type="submit" className="sm:col-span-3 px-4 py-2.5 bg-blue-500 text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition">Save Customer</button>
        </form>
      )}

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200"><tr>
              <th className="text-left px-5 py-3 font-semibold text-gray-600">Name</th>
              <th className="text-left px-5 py-3 font-semibold text-gray-600">Phone</th>
              <th className="text-left px-5 py-3 font-semibold text-gray-600">Email</th>
              <th className="text-right px-5 py-3 font-semibold text-gray-600">Total Purchases</th>
              <th className="text-right px-5 py-3 font-semibold text-gray-600">Action</th>
            </tr></thead>
            <tbody>
              {customers.map((c) => {
                const custSales = sales.filter((s) => s.customer === c.id);
                const totalSpent = custSales.reduce((acc, s) => acc + s.total, 0);
                return (
                  <tr key={c.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="px-5 py-3 font-medium text-gray-800">{c.name}</td>
                    <td className="px-5 py-3 text-gray-500">{c.phone}</td>
                    <td className="px-5 py-3 text-gray-500">{c.email || "-"}</td>
                    <td className="px-5 py-3 text-right font-bold text-blue-600">Rs.{totalSpent}</td>
                    <td className="px-5 py-3 text-right">
                      <button onClick={() => handleDelete(c.id)} className="text-red-500 hover:text-red-700 text-xs font-medium">Delete</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
