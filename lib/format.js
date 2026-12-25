export const inr = n => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
const NAMES = { IaaS: "On-demand IaaS", PaaS: "PaaS", SaaS: "SaaS" };
export const recommendedCost = r => r.costs.find(c => c.name === NAMES[r.recommendation.service]).total;
