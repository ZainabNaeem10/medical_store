import { useState } from "react";
import { getAll, addSale } from "../services/mockData";

export default function Sales() {
  const [sales, setSales] = useState(() => getAll("sales"));
  const medicines = getAll("medicines");
  const customers = getAll("customers");
  const [showNew, setShowNew] = useState(false);
  const [cart, setCart] = useState([]);
  const [selMed, setSelMed] = useState("");
  const [selQty, setSelQty] = useState(1);
  const [selCust, setSelCust] = useState("");
  const [msg, setMsg] = useState("");

  const addToCart = () => {
    const med = medicines.find((m) => m.id === selMed);
    if (!med) return;
    setCart([...cart, { medicine: med.id, name: med.name, qty: selQty, price: med.price }]);
    setSelMed("");
    setSelQty(1);
  };

  const removeFromCart = (idx) => setCart(cart.filter((_, i) => i !== idx));

  const total = cart.reduce((acc, c) => acc + c.qty * c.price, 0);

  const completeSale = () => {
    if (cart.length === 0) return;
    addSale({ customer: selCust || "c1", items: cart.map((c) => ({ medicine: c.medicine, qty: c.qty, price: c.price })), total });
    setSales([...getAll("sales")]);
    setCart([]);
    setShowNew(false);
    setMsg("Sale completed successfully!");
    setTimeout(() => setMsg(""), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Sales</h1>
        <button onClick={() => setShowNew(!showNew)} className="px-4 py-2 bg-blue-500 text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition">
          + New Sale
        </button>
      </div>

      {msg && <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 mb-6 text-sm">{msg}</div>}

      {showNew && (
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">New Sale</h2>
          <div className="grid sm:grid-cols-4 gap-3 mb-4">
            <select value={selCust} onChange={(e) => setSelCust(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm bg-white">
              <option value="">Select Customer</option>
              {customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select value={selMed} onChange={(e) => setSelMed(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm bg-white">
              <option value="">Select Medicine</option>
              {medicines.filter((m) => m.quantity > 0).map((m) => <option key={m.id} value={m.id}>{m.name} (Rs.{m.price})</option>)}
            </select>
            <input type="number" min="1" value={selQty} onChange={(e) => setSelQty(+e.target.value)} placeholder="Qty"
              className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm" />
            <button onClick={addToCart} disabled={!selMed}
              className="px-4 py-2.5 bg-blue-100 text-blue-700 rounded-xl text-sm font-medium hover:bg-blue-200 transition disabled:opacity-40">
              Add to Cart
            </button>
          </div>

          {cart.length > 0 && (
            <div className="border border-gray-200 rounded-xl overflow-hidden mb-4">
              <table className="w-full text-sm">
                <thead className="bg-gray-50"><tr>
                  <th className="text-left px-4 py-2 text-gray-600">Medicine</th>
                  <th className="text-right px-4 py-2 text-gray-600">Price</th>
                  <th className="text-right px-4 py-2 text-gray-600">Qty</th>
                  <th className="text-right px-4 py-2 text-gray-600">Subtotal</th>
                  <th className="px-4 py-2"></th>
                </tr></thead>
                <tbody>
                  {cart.map((c, i) => (
                    <tr key={i} className="border-t border-gray-100">
                      <td className="px-4 py-2">{c.name}</td>
                      <td className="px-4 py-2 text-right">Rs.{c.price}</td>
                      <td className="px-4 py-2 text-right">{c.qty}</td>
                      <td className="px-4 py-2 text-right font-medium">Rs.{c.qty * c.price}</td>
                      <td className="px-4 py-2 text-right"><button onClick={() => removeFromCart(i)} className="text-red-500 text-xs">Remove</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="bg-blue-50 px-4 py-3 flex justify-between items-center border-t border-gray-200">
                <span className="font-bold text-gray-800">Total: Rs.{total}</span>
                <button onClick={completeSale} className="px-5 py-2 bg-blue-500 text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition">
                  Complete Sale
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Sales History */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200"><tr>
              <th className="text-left px-5 py-3 font-semibold text-gray-600">Date</th>
              <th className="text-left px-5 py-3 font-semibold text-gray-600">Customer</th>
              <th className="text-left px-5 py-3 font-semibold text-gray-600">Items</th>
              <th className="text-right px-5 py-3 font-semibold text-gray-600">Total</th>
            </tr></thead>
            <tbody>
              {[...sales].reverse().map((s) => {
                const cust = customers.find((c) => c.id === s.customer);
                return (
                  <tr key={s.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="px-5 py-3 text-gray-800">{s.date}</td>
                    <td className="px-5 py-3 text-gray-500">{cust?.name || "Walk-in"}</td>
                    <td className="px-5 py-3 text-gray-500">
                      {s.items.map((it) => { const m = medicines.find((x) => x.id === it.medicine); return m?.name || "?"; }).join(", ")}
                    </td>
                    <td className="px-5 py-3 text-right font-bold text-blue-600">Rs.{s.total}</td>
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
