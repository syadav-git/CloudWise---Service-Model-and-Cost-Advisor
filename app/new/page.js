"use client";
import { useState } from "react";
import { Head, Card } from "../../components/ui.js";
import Results from "../../components/Results.js";
import { TEMPLATES } from "../../lib/config.js";

const toForm = t => ({ ...t, curve: t.curve.join(", ") });

export default function Home() {
  const [f, setF] = useState({ name: "My scenario", ...toForm(TEMPLATES["College ERP"]), osControl: false, onCampus: false, shared: false });
  const [out, setOut] = useState(null);
  const [errors, setErrors] = useState([]);
  const [busy, setBusy] = useState(false);
  const field = ([k, l]) => <label key={k}>{l}<input inputMode={k === "name" ? "text" : "decimal"} value={f[k]} onChange={e => set(k, e.target.value)} /></label>;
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
      <Head title="New estimate" text="Start from a template and edit any value." />
      <Card title="1. Scenario information"><p className="muted mb-3">Pick a template, then name your scenario.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>Template
            <select onChange={e => TEMPLATES[e.target.value] && setF(p => ({ ...p, ...toForm(TEMPLATES[e.target.value]) }))}>
              {[...Object.keys(TEMPLATES), "Custom Workload"].map(n => <option key={n}>{n}</option>)}
            </select></label>
          {field(["name", "Scenario name"])}
        </div>
      </Card>
      <Card title="2. Users and workload">{field(["users", "Number of users"])}</Card>
      <Card title="3. Storage and data transfer"><div className="grid gap-4 sm:grid-cols-2">{[["storage", "Storage (GB)"], ["transfer", "Data out (GB/month)"]].map(field)}</div></Card>
      <Card title="4. Deployment requirements">
        <div className="grid gap-3 sm:grid-cols-3">
          {[["osControl", "Need OS-level control"], ["onCampus", "Data must stay on campus"], ["shared", "Shared with similar organisations"]].map(([k, l]) =>
            <label key={k} className="flex items-center gap-3 rounded-xl border border-white/10 p-3"><input type="checkbox" checked={f[k]} onChange={e => set(k, e.target.checked)} />{l}</label>)}
        </div>
      </Card>
      <Card title="5. Traffic over 24 hours">
        <label>Requests per second: 24 values separated by commas, starting at hour 0
          <textarea rows={3} value={f.curve} onChange={e => set("curve", e.target.value)} /></label>
        <p className="muted mt-2">{f.curve.split(",").filter(v => v.trim()).length} of 24 values entered</p>
      </Card>
      <h2>6. Generate recommendation</h2>
      <div className="flex flex-wrap gap-3">
        <button className="btn" disabled={busy} onClick={() => run(false)}>{busy ? "Working…" : "Get recommendation"}</button>
        <button className="btn2" disabled={busy} onClick={() => run(true)}>Save and share</button>
      </div>
      {errors.length > 0 && <div role="alert" className="card !border-red-300 text-red-300">{errors.map(e => <p key={e}>{e}</p>)}</div>}
      {out?.id && <p className="card break-all !border-green-300">Saved. <a className="text-sky-400 underline" href={`/scenario/${out.id}`}>/scenario/{out.id}</a></p>}
      {out && <Results r={out} />}
    </>
  );
}
