"use client";
import { useState } from "react";
import Results from "../../components/Results.js";
import { TEMPLATES } from "../../lib/config.js";

const toForm = t => ({ ...t, curve: t.curve.join(", ") });

export default function Home() {
  const [f, setF] = useState({ name: "My scenario", ...toForm(TEMPLATES["College ERP"]), osControl: false, onCampus: false, shared: false });
  const [out, setOut] = useState(null);
  const [errors, setErrors] = useState([]);
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));

  async function run(save) {
    setBusy(true); setErrors([]);
    const num = v => (String(v).trim() === "" ? null : Number(v));
    try {
      const res = await fetch("/api/estimate", { method: "POST", body: JSON.stringify({
        ...f, save, users: num(f.users), storage: num(f.storage), transfer: num(f.transfer), curve: f.curve.split(",").map(num) }) });
      const data = await res.json();
      if (res.ok) setOut(data); else setErrors(data.errors);
    } catch { setErrors(["Request failed. Try again."]); }
    setBusy(false);
  }

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-3">
        <label>Template
          <select onChange={e => TEMPLATES[e.target.value] && setF(p => ({ ...p, ...toForm(TEMPLATES[e.target.value]) }))}>
            {[...Object.keys(TEMPLATES), "Custom Workload"].map(n => <option key={n}>{n}</option>)}
          </select>
        </label>
        {[["name", "Scenario name"], ["users", "Users"], ["storage", "Storage (GB)"], ["transfer", "Data out (GB/month)"]].map(([k, l]) =>
          <label key={k}>{l}<input value={f[k]} onChange={e => set(k, e.target.value)} /></label>)}
        <label className="sm:col-span-3">24 hourly requests per second, comma separated
          <textarea rows={3} value={f.curve} onChange={e => set("curve", e.target.value)} /></label>
        {[["osControl", "Need OS-level control"], ["onCampus", "Data must stay on campus"], ["shared", "Shared with similar organisations"]].map(([k, l]) =>
          <label key={k}><input type="checkbox" checked={f[k]} onChange={e => set(k, e.target.checked)} /> {l}</label>)}
      </div>
      <div className="flex gap-3">
        <button disabled={busy} onClick={() => run(false)} className="rounded bg-teal-700 px-4 py-2 text-white disabled:opacity-50">{busy ? "Working…" : "Estimate"}</button>
        <button disabled={busy} onClick={() => run(true)} className="rounded border border-teal-700 px-4 py-2">Save and share</button>
      </div>
      {errors.map(e => <p key={e} role="alert" className="text-red-700">{e}</p>)}
      {out?.id && <p>Saved: <a className="underline" href={`/scenario/${out.id}`}>/scenario/{out.id}</a></p>}
      {out && <Results r={out} />}
    </>
  );
}
