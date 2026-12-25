import { list, load } from "../../lib/db.js";
import { inr, recommendedCost } from "../../lib/format.js";
export const dynamic = "force-dynamic";

const FIELDS = [
  ["Users", r => r.input.users], ["Peak req/s", r => Math.max(...r.input.curve)],
  ["Storage GB", r => r.input.storage], ["Data out GB", r => r.input.transfer],
  ["OS control", r => r.input.osControl ? "Yes" : "No"], ["On campus", r => r.input.onCampus ? "Yes" : "No"],
  ["Service model", r => r.recommendation.service], ["Deployment", r => r.recommendation.deployment],
  ["Recommended monthly cost", r => inr(recommendedCost(r))],
  ...["On-demand IaaS", "Reserved IaaS", "PaaS", "SaaS", "On-premise"].map(n => [n, r => inr(r.costs.find(c => c.name === n).total)]),
  ["Peak instances", r => `${r.scaling.peak} (${r.scaling.basis})`],
  ["SLA breach hours", r => r.scaling.breachHours.length],
  ["Scaling savings a month", r => inr(r.scaling.monthlySavings)],
];

export default async function Compare({ searchParams }) {
  const { a, b } = await searchParams;
  const rows = await list();
  const picked = a && b ? await Promise.all([load(a), load(b)]) : null;
  return (
    <>
      <h1 className="text-2xl font-bold">Compare scenarios</h1>
      {rows.length < 2 ? <p>Save at least two scenarios to compare them.</p> :
        <form className="flex flex-wrap items-end gap-3">
          {[["a", "First", a], ["b", "Second", b]].map(([k, l, v]) => <label key={k}>{l}
            <select name={k} defaultValue={v} required>
              <option value="">Choose a scenario</option>
              {rows.map(r => <option key={r.id} value={r.id}>{r.name} ({new Date(r.created_at).toLocaleDateString("en-IN")})</option>)}
            </select></label>)}
          <button className="rounded bg-teal-700 px-4 py-2 text-white">Compare</button>
        </form>}
      {picked && (picked.every(Boolean) ?
        <div className="overflow-x-auto"><table className="w-full text-left">
          <thead><tr><th></th>{picked.map((p, i) => <th key={i}>{p.name}</th>)}</tr></thead>
          <tbody>{FIELDS.map(([label, get]) => <tr key={label} className="border-t border-slate-300">
            <th className="py-2 font-normal">{label}</th>{picked.map((p, i) => <td key={i}>{get(p)}</td>)}</tr>)}</tbody>
        </table></div> : <p>One of those scenarios was not found.</p>)}
    </>
  );
}
