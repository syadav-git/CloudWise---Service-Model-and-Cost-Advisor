"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
const NAV = [["/", "Home", "M3 11l9-8 9 8v10H3z"], ["/dashboard", "Dashboard", "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"], ["/new", "New Estimate", "M12 5v14M5 12h14"],
  ["/compare", "Compare Scenarios", "M7 4v16M17 4v16M3 8h8M13 16h8"], ["/how-we-decide", "How We Decide", "M12 3a9 9 0 100 18 9 9 0 000-18M12 11v6M12 7v1"], ["/dashboard#saved", "Saved Scenarios", "M6 3h12v18l-6-4-6 4z"]];
const Icon = ({ d }) => <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="shrink-0"><path d={d} /></svg>;
export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [small, setSmall] = useState(false);
  return (
    <aside className={"border-white/10 bg-[#0B1220] md:shrink-0 md:border-r " + (small ? "md:w-20" : "md:w-64")}>
      <div className="md:sticky md:top-0">
        <div className="flex items-center justify-between gap-2 p-4">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold text-sky-400"><Icon d="M7 18h10a4 4 0 000-8 6 6 0 00-11.5 1.5A3.3 3.3 0 007 18z" /><span className={small ? "md:hidden" : "text-white"}>CloudWise</span></Link>
          <button className="btn2 md:!hidden" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
        </div>
        <nav aria-label="Main" className={(open ? "block" : "hidden") + " space-y-1 px-3 pb-3 md:block"}>
          {NAV.map(([href, label, d]) => <Link key={href} href={href} title={label} onClick={() => setOpen(false)}
            className={"flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium " + (path === href ? "bg-blue-500/15 text-sky-400" : "text-slate-400 hover:bg-white/5 hover:text-white")}>
            <Icon d={d} /><span className={small ? "md:sr-only" : ""}>{label}</span></Link>)}
          <button className="btn2 !hidden w-full md:!flex" aria-label="Toggle sidebar" onClick={() => setSmall(!small)}>{small ? "»" : "« Collapse"}</button>
          <p className={"muted px-3 pt-4 " + (small ? "md:hidden" : "")}>CloudWise v1.0</p>
        </nav>
      </div>
    </aside>);
}
