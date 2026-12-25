import Chart from "../../components/Charts.js";
import { Head, Card, Stat, Table } from "../../components/ui.js";
import DeleteButton from "../../components/DeleteButton.js";
import Link from "next/link";
import { list, count } from "../../lib/db.js";
import { inr, recommendedCost } from "../../lib/format.js";
export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const [rows, total] = await Promise.all([list(), count()]);
  const last = rows[0];
  const cards = last ? [["Saved scenarios", total], 
    ["Monthly cost, latest", inr(recommendedCost(last))], ["Peak traffic, latest", `${Math.max(...last.input.curve)} req/s`], ["Recommended model", `${last.recommendation.service}, ${last.recommendation.deployment}`]] : [];
  return (
    <>
      <Head title="Welcome to CloudWise" text="Plan your cloud model, cost and scaling."><Link href="/new" className="btn">Create New Estimate</Link></Head>
      {!last && <Card><h2>No saved scenarios yet</h2><p className="muted">Create an estimate and save it to see it here.</p></Card>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([k, v]) => <Stat key={k} label={k} value={v} />)}</div>
      {last && <>
        <div className="grid gap-4 xl:grid-cols-2">
          <Card title={`Monthly cost: ${last.name}`}><Chart data={last.costs} x="name" series={[["total", "Total ₹", "#3B82F6"]]} /></Card>
          <Card title="Latest traffic (requests/s)"><Chart line x="hour" data={last.input.curve.map((rps, hour) => ({ hour, rps }))} series={[["rps", "Requests/s", "#38BDF8"]]} /></Card>
        </div>
        <div id="saved" className="scroll-mt-4"><Card title="Recent scenarios"><Table>
          <thead><tr><th>Name</th><th>Model</th><th>Monthly cost</th><th>Created</th><th>Action</th></tr></thead>
          <tbody>{rows.slice(0, 8).map(r => <tr key={r.id}>
            <td><Link className="font-medium text-sky-400" href={`/scenario/${r.id}`}>{r.name}</Link></td>
            <td>{r.recommendation.service}</td><td>{inr(recommendedCost(r))}</td><td>{new Date(r.created_at).toLocaleDateString("en-IN")}</td><td><DeleteButton id={r.id} name={r.name} /></td></tr>)}</tbody>
        </Table></Card></div>
        <Link href="/compare" className="btn2">Compare scenarios</Link></>}
    </>
  );
}
