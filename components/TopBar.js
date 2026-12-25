"use client";
import { usePathname } from "next/navigation";
const NAMES = { dashboard: "Dashboard", new: "New Estimate", compare: "Compare Scenarios", "how-we-decide": "How We Decide", scenario: "Scenario Details" };
export default function TopBar() {
  const key = usePathname().split("/")[1];
  return <div className="muted flex justify-between border-b border-white/10 px-4 py-3 md:px-8"><span>CloudWise / <b className="text-white">{NAMES[key] ?? "Page"}</b></span><span>Dark theme</span></div>;
}
