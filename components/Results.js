import Chart from "./Charts.js";
import { Card, Stat, Table } from "./ui.js";
import { inr, recommendedCost } from "../lib/format.js";
export default function Results({ r }) {
  const { recommendation: c, scaling: s, costs } = r;
  return (
    <div className="space-y-4">
      <Card className="border-l-4 !border-l-blue-600">
        <p className="muted">Recommendation</p><div className="mt-2 flex flex-wrap gap-2"><span className="badge">Service: {c.service}</span><span className="badge">Deployment: {c.deployment}</span></div>
        <p className="mt-2">{c.serviceReason}</p><p>{c.deploymentReason}</p>
      </Card>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Monthly cost (recommended)" value={inr(recommendedCost(r))} />
        <Stat label="Cheapest option" value={r.cheapest} />
        <Stat label="Scaling savings a month" value={inr(s.monthlySavings)} />
        <Stat label="Fixed provisioning waste" value={s.wastePercent + "%"} />
      </div>
      <Card title="Monthly cost breakdown">
        <Table><thead><tr>{["Option", "Compute", "Storage", "Transfer", "Total", "Above cheapest"].map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{costs.map(x => <tr key={x.name} className={x.name === r.cheapest ? "bg-blue-500/10 font-semibold" : ""}>
            <td>{x.name} {x.size}</td>{[x.compute, x.storage, x.transfer, x.total, x.difference].map((v, i) => <td key={i}>{inr(v)}</td>)}</tr>)}</tbody></Table>
        <Chart data={costs} x="name" series={[["total", "Total ₹", "#3B82F6"]]} />
      </Card>
      <p className="card">Scaling basis: {s.basis}. {s.breachHours.length ? `SLA breach at hours: ${s.breachHours.join(", ")}.` : "No SLA breaches."}</p>
      <div className="grid gap-4 xl:grid-cols-2">
        <Card title="Traffic (requests/s)"><Chart line data={s.hours} x="hour" series={[["rps", "Requests/s", "#3B82F6"]]} /></Card>
        <Card title="Required and available"><Chart line data={s.hours} x="hour" series={[["required", "Required", "#38BDF8"], ["available", "Available", "#3B82F6"]]} /></Card>
        <Card title="Auto-scaling and fixed" className="xl:col-span-2"><Chart data={s.hours.map(h => ({ ...h, fixed: s.peak }))} x="hour" series={[["available", "Auto-scaling", "#3B82F6"], ["fixed", "Fixed at peak", "#8B5CF6"]]} /></Card>
      </div>
    </div>);
}
