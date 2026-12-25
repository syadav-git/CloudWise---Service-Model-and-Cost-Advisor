"use client";
import { useState } from "react";
export default function ShareButton() {
  const [msg, setMsg] = useState("Copy share link");
  return <button className="btn" onClick={() => navigator.clipboard.writeText(location.href).then(() => setMsg("Link copied"), () => setMsg("Copy from the address bar"))}>{msg}</button>;
}
