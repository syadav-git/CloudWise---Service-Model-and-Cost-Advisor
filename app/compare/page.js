import Chart from "../../components/Charts.js";
import { Head, Card, Stat, Table } from "../../components/ui.js";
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
      <Head title="Compare scenarios" text="Rows highlighted in blue are different." />
      {rows.length < 2 ? <p>Save at least two scenarios to compare them.</p> :
        <form className="card flex flex-wrap items-end gap-3">
          {[["a", "First", a], ["b", "Second", b]].map(([k, l, v]) => <label key={k}>{l}
            <select name={k} defaultValue={v} required>
              <option value="">Choose a scenario</option>
              {rows.map(r => <option key={r.id} value={r.id}>{r.name} ({new Date(r.created_at).toLocaleDateString("en-IN")})</option>)}
            </select></label>)}
          <button className="btn">Compare</button>
        </form>}
      {picked && (picked.every(Boolean) ? <>
        <div className="grid gap-4 sm:grid-cols-2">{picked.map((p, i) => <Stat key={i} label={p.name} value={`${inr(recommendedCost(p))} a month`} />)}</div>
        <Card title="Cost by option"><Chart x="name" series={[["a", "First", "#3B82F6"], ["b", "Second", "#8B5CF6"]]}
          data={picked[0].costs.map(c => ({ name: c.name, a: c.total, b: picked[1].costs.find(d => d.name === c.name).total }))} /></Card>
        <Card title="Traffic comparison (requests/s)"><Chart line x="hour" series={[["a", "First", "#38BDF8"], ["b", "Second", "#8B5CF6"]]}
          data={picked[0].input.curve.map((a, hour) => ({ hour, a, b: picked[1].input.curve[hour] }))} /></Card>
        <Card><Table>
          <thead><tr><th>Measure</th>{picked.map((p, i) => <th key={i}>{p.name}</th>)}</tr></thead>
          <tbody>{FIELDS.map(([label, get]) => <tr key={label} className={get(picked[0]) !== get(picked[1]) ? "bg-blue-500/10" : ""}>
            <th>{label}</th>{picked.map((p, i) => <td key={i}>{get(p)}</td>)}</tr>)}</tbody>
        </Table></Card></> : <p className="card">One of those scenarios was not found.</p>)}
    </>
  );
}
