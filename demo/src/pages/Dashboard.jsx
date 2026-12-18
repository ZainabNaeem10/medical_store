import { getAll } from "../services/mockData";

export default function Dashboard({ user }) {
  const medicines = getAll("medicines");
  const sales = getAll("sales");
  const suppliers = getAll("suppliers");
  const customers = getAll("customers");

  const lowStock = medicines.filter((m) => m.quantity < 10);
  const today = new Date().toISOString().slice(0, 10);
  const todaySales = sales.filter((s) => s.date === today);
  const todayRevenue = todaySales.reduce((acc, s) => acc + s.total, 0);
  const totalValue = medicines.reduce((acc, m) => acc + m.price * m.quantity, 0);

  const stats = [
    { label: "Total Medicines", value: medicines.length, color: "bg-blue-500" },
    { label: "Low Stock Items", value: lowStock.length, color: lowStock.length > 0 ? "bg-red-500" : "bg-green-500" },
    { label: "Today's Sales", value: todaySales.length, color: "bg-emerald-500" },
    { label: "Today's Revenue", value: `Rs.${todayRevenue}`, color: "bg-purple-500" },
    { label: "Suppliers", value: suppliers.length, color: "bg-indigo-500" },
    { label: "Customers", value: customers.length, color: "bg-teal-500" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome, {user.name} ({user.role})</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
            <div className={`w-12 h-12 ${s.color} rounded-xl flex items-center justify-center text-white text-lg font-bold mb-3`}>
              {typeof s.value === "number" ? s.value : "#"}
            </div>
            <p className="text-2xl font-bold text-gray-800">{s.value}</p>
            <p className="text-sm text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Inventory Value */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white mb-8 shadow-lg">
        <p className="text-blue-200 text-sm mb-1">Total Inventory Value</p>
        <p className="text-3xl font-bold">Rs. {totalValue.toLocaleString()}</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Low Stock Alert */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Low Stock Alert</h2>
          {lowStock.length === 0 ? (
            <p className="text-gray-400 text-center py-4">All items are well stocked</p>
          ) : (
            <div className="space-y-3">
              {lowStock.map((m) => (
                <div key={m.id} className="flex items-center justify-between p-3 rounded-xl border border-red-200 bg-red-50">
                  <div>
                    <p className="font-medium text-gray-800">{m.name}</p>
                    <p className="text-sm text-gray-500">{m.category}</p>
                  </div>
                  <span className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm font-bold">{m.quantity} left</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Sales */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Sales</h2>
          {sales.length === 0 ? (
            <p className="text-gray-400 text-center py-4">No sales recorded</p>
          ) : (
            <div className="space-y-3">
              {sales.slice(-5).reverse().map((s) => {
                const cust = customers.find((c) => c.id === s.customer);
                return (
                  <div key={s.id} className="flex items-center justify-between p-3 rounded-xl border border-gray-200">
                    <div>
                      <p className="font-medium text-gray-800">{cust?.name || "Walk-in"}</p>
                      <p className="text-sm text-gray-500">{s.date} | {s.items.length} item(s)</p>
                    </div>
                    <span className="font-bold text-blue-600">Rs.{s.total}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
