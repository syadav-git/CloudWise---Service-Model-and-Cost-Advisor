import Link from "next/link";
import { list, count } from "../lib/db.js";
import { inr, recommendedCost } from "../lib/format.js";
export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const [rows, total] = await Promise.all([list(), count()]);
  const last = rows[0];
  const cards = last ? [["Saved scenarios", total], ["Latest workload", `${last.input.users.toLocaleString("en-IN")} users, peak ${Math.max(...last.input.curve)} req/s`],
    ["Monthly cost, latest", inr(recommendedCost(last))], ["Recommended model", `${last.recommendation.service}, ${last.recommendation.deployment}`]] : [];
  return (
    <>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <Link href="/new" className="inline-block rounded bg-teal-700 px-4 py-2 text-white">New estimate</Link>
      {!last && <p>No saved scenarios yet. Create an estimate and save it to see it here.</p>}
      <dl className="grid gap-3 sm:grid-cols-2">{cards.map(([k, v]) =>
        <div key={k} className="rounded-lg border border-slate-300 p-4"><dt className="text-sm">{k}</dt><dd className="text-xl font-bold">{v}</dd></div>)}</dl>
      {last && <><h2 className="font-bold">Recent scenarios</h2>
        <ul>{rows.slice(0, 8).map(r => <li key={r.id} className="border-t border-slate-300 py-2">
          <Link className="underline" href={`/scenario/${r.id}`}>{r.name}</Link>, {inr(recommendedCost(r))} a month</li>)}</ul></>}
    </>
  );
}
