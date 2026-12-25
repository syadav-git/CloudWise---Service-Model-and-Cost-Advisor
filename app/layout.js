import Link from "next/link";
import "./globals.css";
export const metadata = { title: "CloudWise – Service Model and Cost Advisor" };
const NAV = [["/", "Dashboard"], ["/new", "New estimate"], ["/compare", "Compare"], ["/how-we-decide", "How we decide"]];
export default function Layout({ children }) {
  return <html lang="en"><body className="bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
    <div className="md:flex">
      <nav className="flex flex-wrap gap-4 bg-teal-900 p-4 text-white md:min-h-screen md:w-52 md:flex-col">
        <strong className="text-xl">CloudWise</strong>
        {NAV.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <main className="min-w-0 max-w-4xl flex-1 space-y-6 p-4 md:p-8">{children}</main>
    </div>
  </body></html>;
}
