const genId = () => Math.random().toString(36).substring(2, 8);

export const SEED = {
  users: [
    { id: "u1", username: "admin", password: "admin123", name: "Admin User", role: "admin" },
    { id: "u2", username: "cashier", password: "demo123", name: "Cashier User", role: "cashier" },
  ],
  medicines: [
    { id: "m1", name: "Panadol Extra", category: "Painkiller", price: 150, quantity: 85, supplier: "s1", expiry: "2027-06-15" },
    { id: "m2", name: "Augmentin 625mg", category: "Antibiotic", price: 450, quantity: 42, supplier: "s1", expiry: "2027-03-20" },
    { id: "m3", name: "Risek 20mg", category: "Gastro", price: 320, quantity: 60, supplier: "s2", expiry: "2027-09-10" },
    { id: "m4", name: "Arinac Forte", category: "Cold & Flu", price: 180, quantity: 8, supplier: "s2", expiry: "2027-01-25" },
    { id: "m5", name: "Brufen 400mg", category: "Painkiller", price: 120, quantity: 95, supplier: "s3", expiry: "2027-07-30" },
    { id: "m6", name: "Flagyl 400mg", category: "Antibiotic", price: 200, quantity: 5, supplier: "s3", expiry: "2027-02-14" },
    { id: "m7", name: "Disprin", category: "Painkiller", price: 50, quantity: 200, supplier: "s1", expiry: "2027-12-01" },
    { id: "m8", name: "Zyrtec 10mg", category: "Allergy", price: 250, quantity: 35, supplier: "s2", expiry: "2027-04-18" },
    { id: "m9", name: "Nexium 40mg", category: "Gastro", price: 580, quantity: 3, supplier: "s1", expiry: "2027-01-10" },
    { id: "m10", name: "Ponstan 500mg", category: "Painkiller", price: 140, quantity: 70, supplier: "s3", expiry: "2027-08-22" },
  ],
  suppliers: [
    { id: "s1", name: "PharmaCare Distributors", contact: "0321-1234567", email: "pharma@demo.com", address: "Lahore" },
    { id: "s2", name: "MedSupply Pakistan", contact: "0300-9876543", email: "medsupply@demo.com", address: "Karachi" },
    { id: "s3", name: "HealthFirst Wholesale", contact: "0333-5551234", email: "healthfirst@demo.com", address: "Islamabad" },
  ],
  customers: [
    { id: "c1", name: "Muhammad Ali", phone: "0312-1111111", email: "ali@demo.com" },
    { id: "c2", name: "Fatima Khan", phone: "0321-2222222", email: "fatima@demo.com" },
    { id: "c3", name: "Hassan Ahmed", phone: "0333-3333333", email: "hassan@demo.com" },
  ],
  sales: [
    { id: "sl1", customer: "c1", items: [{ medicine: "m1", qty: 2, price: 150 }, { medicine: "m5", qty: 1, price: 120 }], total: 420, date: "2026-12-17" },
    { id: "sl2", customer: "c2", items: [{ medicine: "m3", qty: 1, price: 320 }], total: 320, date: "2026-12-17" },
    { id: "sl3", customer: "c3", items: [{ medicine: "m2", qty: 1, price: 450 }, { medicine: "m7", qty: 3, price: 50 }], total: 600, date: "2026-12-18" },
    { id: "sl4", customer: "c1", items: [{ medicine: "m8", qty: 2, price: 250 }], total: 500, date: "2026-12-18" },
  ],
};

function getStore(key) {
  const raw = localStorage.getItem("ms_" + key);
  if (raw) return JSON.parse(raw);
  localStorage.setItem("ms_" + key, JSON.stringify(SEED[key]));
  return [...SEED[key]];
}

function save(key, data) {
  localStorage.setItem("ms_" + key, JSON.stringify(data));
}

export function getAll(key) { return getStore(key); }

export function getById(key, id) { return getStore(key).find((x) => x.id === id); }

export function add(key, item) {
  const list = getStore(key);
  item.id = genId();
  list.push(item);
  save(key, list);
  return item;
}

export function update(key, id, updates) {
  const list = getStore(key);
  const idx = list.findIndex((x) => x.id === id);
  if (idx >= 0) { list[idx] = { ...list[idx], ...updates }; save(key, list); }
  return list[idx];
}

export function remove(key, id) {
  const list = getStore(key).filter((x) => x.id !== id);
  save(key, list);
}

export function login(username, password) {
  const users = getStore("users");
  return users.find((u) => u.username === username && u.password === password);
}

export function addSale(sale) {
  const sales = getStore("sales");
  sale.id = genId();
  sale.date = new Date().toISOString().slice(0, 10);
  sales.push(sale);
  save("sales", sales);

  const medicines = getStore("medicines");
  sale.items.forEach((item) => {
    const med = medicines.find((m) => m.id === item.medicine);
    if (med) med.quantity = Math.max(0, med.quantity - item.qty);
  });
  save("medicines", medicines);
  return sale;
}
