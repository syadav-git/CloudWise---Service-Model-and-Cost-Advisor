import { SYS, RATES } from "./config.js";

export function validate(b) {
  const e = [];
  if (!b || typeof b !== "object") return ["Send a JSON object."];
  if (!Number.isInteger(b.users) || b.users < 1) e.push("Users must be a whole number of at least 1.");
  if (!Array.isArray(b.curve) || b.curve.length !== 24 || !b.curve.every(n => Number.isFinite(n) && n >= 0 && n <= 1e6))
    e.push("Traffic curve needs exactly 24 numbers from 0 to 1,000,000.");
  for (const k of ["storage", "transfer"])
    if (!Number.isFinite(b[k]) || b[k] < 0) e.push(`${k} must be 0 or more (GB).`);
  for (const k of ["osControl", "onCampus"])
    if (typeof b[k] !== "boolean") e.push(`${k} must be true or false.`);
  return e;
}

const need = (rps, cap) => Math.max(SYS.min, Math.ceil(rps / (cap * SYS.target)));
const sum = a => a.reduce((x, y) => x + y, 0);

// Instances requested in one hour are usable from the next. Removal is immediate.
export function simulate(curve, cap) {
  let requested = SYS.min;
  const hours = curve.map((rps, hour) => {
    const required = need(rps, cap);
    const available = Math.min(required, requested);
    requested = required;
    return { hour, rps, required, available, breach: available < required };
  });
  const peak = Math.max(...hours.map(h => h.required));
  return { hours, peak };
}

export function recommend(i) {
  const peak = Math.max(...i.curve), avg = sum(i.curve) / 24;
  let service, why;
  if (i.osControl) [service, why] = ["IaaS", "You need OS-level control, which only IaaS gives."];
  else if (i.users <= 50 && peak <= 150) [service, why] = ["SaaS", "A small team with light traffic and no OS control need can use ready-made software."];
  else [service, why] = ["PaaS", "No OS control is needed, so the platform can manage servers for you."];
  let deployment, reason;
  if (i.onCampus && peak > 3 * avg) [deployment, reason] = ["Hybrid Cloud", "Data stays on campus; the sharp peak (over 3× average) can burst to public compute that stores no data."];
  else if (i.onCampus) [deployment, reason] = ["Private Cloud", "Data must stay on campus and demand is fairly steady."];
  else if (i.shared) [deployment, reason] = ["Community Cloud", "Organisations with common requirements share the infrastructure."];
  else [deployment, reason] = ["Public Cloud", "No residency or sharing constraint, so pay-as-you-go public cloud fits."];
  return { service, serviceReason: why, deployment, deploymentReason: reason };
}

export function estimate(i) {
  const storage = i.storage * RATES.storageGB, transfer = i.transfer * RATES.transferGB;
  const row = (name, compute, extra = {}, cloud = true) => {
    const s = cloud ? storage : 0, t = cloud ? transfer : 0;
    return { name, compute: Math.round(compute * 100) / 100, storage: s, transfer: t, total: Math.round((compute + s + t) * 100) / 100, ...extra };
  };
  const sizes = RATES.iaas.map(z => {
    const sim = simulate(i.curve, z.cap);
    return { ...z, sim, auto: sum(sim.hours.map(h => h.available)) * SYS.days * z.price,
      reserved: sim.peak * SYS.hours * z.price * (1 - RATES.reservedDiscount) };
  });
  const od = sizes.reduce((a, b) => (b.auto < a.auto ? b : a));
  const rs = sizes.reduce((a, b) => (b.reserved < a.reserved ? b : a));
  const paas = simulate(i.curve, RATES.paas.cap);
  const o = RATES.onprem;
  const units = need(Math.max(...i.curve), o.cap);
  const costs = [
    row("On-demand IaaS", od.auto, { size: od.name }),
    row("Reserved IaaS", rs.reserved, { size: rs.name }),
    row("PaaS", sum(paas.hours.map(h => h.available)) * SYS.days * RATES.paas.price),
    row("SaaS", i.users * RATES.saasUser),
    row("On-premise", units * (o.capital / o.months + o.upkeep), { units }, false),
  ];
  const min = Math.min(...costs.map(c => c.total));
  costs.forEach(c => (c.difference = Math.round((c.total - min) * 100) / 100));

  const rec = recommend(i);
  const usePaas = rec.service === "PaaS";
  const sim = usePaas ? paas : od.sim;
  const price = usePaas ? RATES.paas.price : od.price;
  const fixed = sim.peak * 24, auto = sum(sim.hours.map(h => h.available)), required = sum(sim.hours.map(h => h.required));
  return {
    recommendation: rec, costs, cheapest: costs.find(c => c.total === min).name,
    scaling: {
      basis: usePaas ? "PaaS" : `IaaS ${od.name}`, ...sim,
      breachHours: sim.hours.filter(h => h.breach).map(h => h.hour),
      fixedInstanceHours: fixed, autoInstanceHours: auto,
      wastePercent: Math.round((1 - required / fixed) * 10000) / 100,
      monthlySavings: (fixed - auto) * SYS.days * price,
    },
  };
}
