"use client";
import { ResponsiveContainer, ComposedChart, BarChart, Bar, Line, LineChart, XAxis, YAxis, Tooltip, Legend } from "recharts";
const inr = n => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
const Chart = ({ children }) => <div className="h-64"><ResponsiveContainer>{children}</ResponsiveContainer></div>;

export default function Results({ r }) {
  const { recommendation: c, scaling: s, costs } = r;
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">{c.service} on {c.deployment}</h2>
        <p>{c.serviceReason} {c.deploymentReason}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-right">
          <thead><tr><th className="text-left">Monthly</th><th>Compute</th><th>Storage</th><th>Transfer</th><th>Total</th><th>Above cheapest</th></tr></thead>
          <tbody>{costs.map(x => (
            <tr key={x.name} className={"border-t " + (x.name === r.cheapest ? "font-bold text-teal-700" : "")}>
              <td className="text-left py-2">{x.name} {x.size}</td>
              {[x.compute, x.storage, x.transfer, x.total, x.difference].map((v, i) => <td key={i}>{inr(v)}</td>)}
            </tr>))}
          </tbody>
        </table>
      </div>
      <Chart><BarChart data={costs}><XAxis dataKey="name" /><YAxis width={80} /><Tooltip formatter={inr} /><Bar dataKey="total" fill="#0f766e" /></BarChart></Chart>
      <p>Scaling on {s.basis}: {s.breachHours.length ? `SLA breach at hours ${s.breachHours.join(", ")}` : "no SLA breaches"}.
        Fixed peak provisioning wastes {s.wastePercent}%. Auto-scaling saves {inr(s.monthlySavings)} a month.</p>
      <h3 className="font-bold">Traffic over 24 hours (requests/s)</h3>
      <Chart><LineChart data={s.hours}><XAxis dataKey="hour" /><YAxis /><Tooltip /><Line dataKey="rps" stroke="#0f766e" /></LineChart></Chart>
      <h3 className="font-bold">Auto-scaling and fixed provisioning (instances)</h3>
      <Chart><BarChart data={s.hours.map(h => ({ ...h, fixed: s.peak }))}><XAxis dataKey="hour" /><YAxis allowDecimals={false} /><Tooltip /><Legend />
        <Bar dataKey="available" name="Auto-scaling" fill="#0f766e" /><Bar dataKey="fixed" name="Fixed at peak" fill="#7c3aed" /></BarChart></Chart>
      <h3 className="font-bold">Required and available instances</h3>
      <Chart><ComposedChart data={s.hours}>
        <XAxis dataKey="hour" /><YAxis allowDecimals={false} /><Tooltip /><Legend />
        <Line dataKey="required" stroke="#dc2626" />
        <Line dataKey="available" stroke="#0f766e" />
      </ComposedChart></Chart>
    </section>
  );
}
