import { useState } from "react";
import { getAll, add, remove } from "../services/mockData";

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState(() => getAll("suppliers"));
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", contact: "", email: "", address: "" });

  const handleAdd = (e) => {
    e.preventDefault();
    add("suppliers", form);
    setSuppliers([...getAll("suppliers")]);
    setForm({ name: "", contact: "", email: "", address: "" });
    setShowAdd(false);
  };

  const handleDelete = (id) => { remove("suppliers", id); setSuppliers([...getAll("suppliers")]); };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Suppliers</h1>
        <button onClick={() => setShowAdd(!showAdd)} className="px-4 py-2 bg-blue-500 text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition">+ Add</button>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 mb-6 grid sm:grid-cols-2 gap-4">
          <input required placeholder="Company Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" />
          <input required placeholder="Contact Number" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" />
          <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" />
          <input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" />
          <button type="submit" className="sm:col-span-2 px-4 py-2.5 bg-blue-500 text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition">Save Supplier</button>
        </form>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {suppliers.map((s) => (
          <div key={s.id} className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
            <h3 className="font-bold text-gray-800 text-lg mb-2">{s.name}</h3>
            <p className="text-sm text-gray-500 mb-1">{s.contact}</p>
            {s.email && <p className="text-sm text-gray-500 mb-1">{s.email}</p>}
            {s.address && <p className="text-sm text-gray-500 mb-3">{s.address}</p>}
            <button onClick={() => handleDelete(s.id)} className="text-red-500 hover:text-red-700 text-xs font-medium">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
