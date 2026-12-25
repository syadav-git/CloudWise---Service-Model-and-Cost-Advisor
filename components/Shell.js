"use client";
import { usePathname } from "next/navigation";
import Nav from "./Nav.js";
import TopBar from "./TopBar.js";

// The landing page has its own navigation; every other page gets the app sidebar.
export default function Shell({ children }) {
  if (usePathname() === "/") return children;
  return (
    <div className="min-h-screen md:flex"><Nav />
      <div className="min-w-0 flex-1"><TopBar />
        <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-8">{children}</main>
      </div>
    </div>);
}
