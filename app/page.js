import Link from "next/link";
export const metadata = { title: "CloudWise – Make Smarter Cloud Decisions" };

const LINKS = [["/", "Home"], ["/dashboard", "Dashboard"], ["/new", "Create Scenario"], ["/compare", "Compare Scenarios"], ["/how-we-decide", "How We Decide"]];
const STEPS = [["Describe your workload", "Enter users, 24-hour traffic, storage, data transfer and requirements."], ["Analyse the options", "Clear rules pick a service model and a deployment model."], ["Compare and decide", "See monthly costs, scaling behaviour and the reasoning."]];
const FEATURES = [["Service model advice", "IaaS, PaaS and SaaS recommendations.", "M4 6h16M4 12h16M4 18h16"], ["Deployment advice", "Public, Private, Hybrid or Community cloud.", "M7 18h10a4 4 0 000-8 6 6 0 00-11.5 1.5A3.3 3.3 0 007 18z"],
  ["Monthly cost comparison", "Five options using the fictional ABES Cloud rate card.", "M7 4h10M7 9h10M7 4c8 0 8 10 0 10l8 7"], ["24-hour autoscaling", "Simulates elasticity with a one-hour scale-up delay.", "M3 17l6-6 4 4 8-8M15 7h6v6"],
  ["Saved scenarios", "Store estimates and share them by link.", "M6 3h12v18l-6-4-6 4z"], ["Scenario comparison", "Put two workloads side by side.", "M7 4v16M17 4v16M3 8h8M13 16h8"], ["Visual analytics", "Charts for cost, traffic and instances.", "M5 20V10M12 20V4M19 20v-7"]];
const MODELS = [["IaaS", "Rent servers and control the operating system.", "M4 4h16v6H4zM4 14h16v6H4zM8 7h1M8 17h1"], ["PaaS", "Deploy your code while the platform runs the servers.", "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"], ["SaaS", "Use ready-made software and pay per user.", "M3 5h18v12H3zM8 21h8M12 17v4"]];
const WHY = ["Better cloud decisions", "Cost awareness", "Workload-based recommendations", "Easy scenario comparison", "Visual analytics"];

const Icon = ({ d }) => <svg aria-hidden width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const Art = () => (
  <svg viewBox="0 0 400 320" role="img" aria-label="A cloud connected to three servers" className="w-full">
    <defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#3B82F6" /><stop offset="1" stopColor="#8B5CF6" /></linearGradient></defs>
    <path className="float" fill="url(#g)" d="M125 140h155a45 45 0 000-90 68 68 0 00-128-10 52 52 0 00-27 100z" />
    <path d="M200 140v70M200 175H80v35M200 175h120v35" stroke="#38BDF8" strokeWidth="2" strokeDasharray="6 6" fill="none" />
    {[35, 155, 275].map(x => <g key={x}><rect x={x} y="210" width="90" height="90" rx="10" fill="#111B2D" stroke="#3B82F6" />
      {[228, 252, 276].map(y => <g key={y}><rect x={x + 14} y={y} width="44" height="6" rx="3" fill="#334155" /><circle cx={x + 72} cy={y + 3} r="4" fill="#38BDF8" /></g>)}</g>)}
  </svg>);
const Section = ({ id, title, children }) => <section id={id} className="mx-auto max-w-6xl px-4 py-14"><h2 className="mb-6 text-2xl font-bold">{title}</h2>{children}</section>;
const Links = () => LINKS.map(([href, label]) => <Link key={href} href={href} className="py-2 text-sm text-slate-400 hover:text-white">{label}</Link>);

export default function Home() {
  return (
    <div>
      <header className="border-b border-white/10 bg-[#0B1220]">
        <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-1 p-4">
          <Link href="/" className="mr-auto text-lg font-bold"><span className="text-sky-400">☁</span> CloudWise</Link>
          <Links /><Link href="/new" className="btn">Get Started</Link>
        </nav>
      </header>
      <main>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
          <div className="space-y-5">
            <span className="badge">Service model and cost advisor</span>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">Make Smarter Cloud Decisions with <span className="text-sky-400">CloudWise</span></h1>
            <p className="text-slate-400">Find a suitable service and deployment model for your workload, and compare what each option costs before you build.</p>
            <div className="flex flex-wrap gap-3"><Link href="/dashboard" className="btn">Explore Dashboard</Link><Link href="/new" className="btn2">Create Scenario</Link></div>
          </div>
          <Art />
        </div>
        <Section id="about" title="About CloudWise"><p className="max-w-3xl text-slate-400">Choosing how to run an application in the cloud is hard: too little capacity misses demand, too much wastes money. CloudWise helps students, startups and businesses turn workload numbers into an explained recommendation.</p></Section>
        <Section title="How It Works"><ol className="grid gap-4 md:grid-cols-3">{STEPS.map(([t, d], i) => <li key={t} className="card lift"><span className="badge">Step {i + 1}</span><h3 className="mt-3">{t}</h3><p className="muted">{d}</p></li>)}</ol></Section>
        <Section title="Main Features"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{FEATURES.map(([t, d, p]) => <div key={t} className="card lift"><Icon d={p} /><h3 className="mt-3">{t}</h3><p className="muted">{d}</p></div>)}</div></Section>
        <Section title="Cloud Service Models"><div className="grid gap-4 md:grid-cols-3">{MODELS.map(([t, d, p]) => <div key={t} className="card lift text-center"><div className="flex justify-center"><Icon d={p} /></div><h3 className="mt-3 text-xl">{t}</h3><p className="muted">{d}</p></div>)}</div></Section>
        <Section title="Why Choose CloudWise?"><ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{WHY.map(w => <li key={w} className="card lift"><span className="text-sky-400">✓ </span>{w}</li>)}</ul></Section>
        <Section title="Ready to plan your cloud?"><div className="card flex flex-wrap items-center justify-between gap-4"><p>Open the dashboard and review your saved scenarios.</p><Link href="/dashboard" className="btn">Explore Dashboard</Link></div></Section>
      </main>
      <footer className="border-t border-white/10 bg-[#0B1220]"><div className="mx-auto flex max-w-6xl flex-wrap items-center gap-5 p-6"><strong className="mr-auto">☁ CloudWise</strong><Links /></div></footer>
    </div>);
}
