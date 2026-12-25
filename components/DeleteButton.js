"use client";
import { useState } from "react";

export default function DeleteButton({ id, name }) {
  const [open, setOpen] = useState(false);
  const [key, setKey] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function confirmDelete() {
    setBusy(true); setError("");
    try {
      const res = await fetch(`/api/scenario/${id}`, { method: "DELETE", headers: { "x-delete-key": key } });
      if (res.ok) return window.location.assign("/dashboard");
      setError((await res.json()).errors[0]);
    } catch { setError("Request failed. Try again."); }
    setBusy(false);
  }

  if (!open) return <button className="btn2 text-red-300" onClick={() => setOpen(true)}>Delete</button>;
  return (
    <div className="space-y-2">
      <label>Delete key to remove “{name}” permanently
        <input type="password" value={key} onChange={e => setKey(e.target.value)} /></label>
      <div className="flex gap-2">
        <button className="btn2 text-red-300" disabled={busy || !key} onClick={confirmDelete}>{busy ? "Deleting…" : "Confirm delete"}</button>
        <button className="btn2" onClick={() => setOpen(false)}>Cancel</button>
      </div>
      {error && <p role="alert" className="text-red-300">{error}</p>}
    </div>
  );
}
