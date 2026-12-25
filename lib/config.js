export const SYS = { target: 0.7, min: 1, days: 30, hours: 720 };
export const RATES = {
  iaas: [{ name: "Small", price: 4, cap: 100 }, { name: "Medium", price: 8, cap: 200 }, { name: "Large", price: 16, cap: 400 }],
  reservedDiscount: 0.4, paas: { price: 6, cap: 150 }, saasUser: 150,
  storageGB: 2, transferGB: 5,
  onprem: { capital: 240000, months: 36, upkeep: 3000, cap: 400 },
};
const curve = s => s.split(" ").map(Number);
export const TEMPLATES = {
  "College ERP": { users: 3000, storage: 200, transfer: 100, curve: curve("5 5 5 5 5 10 30 80 200 350 400 320 200 250 300 260 180 100 80 90 60 30 10 5") },
  "Food Delivery": { users: 20000, storage: 100, transfer: 500, curve: curve("40 20 10 10 10 20 50 100 150 180 300 600 800 600 300 200 250 400 700 800 700 450 200 80") },
  "E-commerce": { users: 50000, storage: 500, transfer: 1000, curve: curve("80 50 30 30 30 50 90 150 250 350 450 500 500 450 450 500 550 650 750 800 800 650 350 150") },
};
