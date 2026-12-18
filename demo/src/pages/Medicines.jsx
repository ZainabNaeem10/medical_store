import { useState } from "react";
import { getAll, add, remove } from "../services/mockData";

export default function Medicines() {
  const [medicines, setMedicines] = useState(() => getAll("medicines"));
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", category: "", price: "", quantity: "", expiry: "" });
  const suppliers = getAll("suppliers");

  const filtered = medicines.filter((m) => m.name.toLowerCase().includes(search.toLowerCase()) || m.category.toLowerCase().includes(search.toLowerCase()));

  const handleAdd = (e) => {
    e.preventDefault();
    const item = add("medicines", { ...form, price: +form.price, quantity: +form.quantity, supplier: "s1" });
    setMedicines([...getAll("medicines")]);
    setForm({ name: "", category: "", price: "", quantity: "", expiry: "" });
    setShowAdd(false);
  };

  const handleDelete = (id) => {
    remove("medicines", id);
    setMedicines([...getAll("medicines")]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Medicines</h1>
        <div className="flex gap-2">
          <input placeholder="Search medicines..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition text-sm w-64" />
          <button onClick={() => setShowAdd(!showAdd)} className="px-4 py-2 bg-blue-500 text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition">
            + Add
          </button>
        </div>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 mb-6 grid sm:grid-cols-3 gap-4">
          <input required placeholder="Medicine Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" />
          <input required placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" />
          <input required type="number" placeholder="Price (Rs)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" />
          <input required type="number" placeholder="Quantity" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" />
          <input required type="date" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })}
            className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" />
          <button type="submit" className="px-4 py-2.5 bg-blue-500 text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition">Save Medicine</button>
        </form>
      )}

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-5 py-3 font-semibold text-gray-600">Name</th>
                <th className="text-left px-5 py-3 font-semibold text-gray-600">Category</th>
                <th className="text-right px-5 py-3 font-semibold text-gray-600">Price</th>
                <th className="text-right px-5 py-3 font-semibold text-gray-600">Stock</th>
                <th className="text-left px-5 py-3 font-semibold text-gray-600">Expiry</th>
                <th className="text-left px-5 py-3 font-semibold text-gray-600">Supplier</th>
                <th className="text-right px-5 py-3 font-semibold text-gray-600">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => {
                const sup = suppliers.find((s) => s.id === m.supplier);
                return (
                  <tr key={m.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="px-5 py-3 font-medium text-gray-800">{m.name}</td>
                    <td className="px-5 py-3 text-gray-500">{m.category}</td>
                    <td className="px-5 py-3 text-right text-gray-800">Rs.{m.price}</td>
                    <td className="px-5 py-3 text-right">
                      <span className={`px-2 py-0.5 rounded-lg text-xs font-bold ${m.quantity < 10 ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                        {m.quantity}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-gray-500">{m.expiry}</td>
                    <td className="px-5 py-3 text-gray-500">{sup?.name || "-"}</td>
                    <td className="px-5 py-3 text-right">
                      <button onClick={() => handleDelete(m.id)} className="text-red-500 hover:text-red-700 text-xs font-medium">Delete</button>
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
