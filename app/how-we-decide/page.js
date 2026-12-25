import { Head, Card } from "../../components/ui.js";
const RULES = {
  "Service model (first match wins)": ["OS-level control needed: IaaS.", "Otherwise, 50 users or fewer and peak of 150 req/s or less: SaaS.", "Otherwise: PaaS."],
  "Deployment model (first match wins)": ["Data on campus and peak over 3 times the average: Hybrid. Burst capacity must not store campus data.", "Data on campus otherwise: Private.", "Shared with similar organisations: Community.", "Otherwise: Public."],
  "Scaling": ["Instances = the larger of 1 and ceil(req/s ÷ (capacity × 0.7)).", "New instances are usable one hour after the request. Removal is immediate.", "A breach is an hour with fewer instances available than required."],
};
const TERMS = [["IaaS", "Rent servers and manage the operating system yourself."], ["PaaS", "Deploy code; the platform manages servers."], ["SaaS", "Use ready-made software per user."],
  ["Public", "Shared provider infrastructure, pay as you go."], ["Private", "Infrastructure for one organisation."], ["Hybrid", "Private and public used together."], ["Community", "Shared by organisations with common needs."]];
export default function Page() {
  return <><Head title="How we decide" text="Every rule behind your recommendation." />
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{TERMS.map(([t, d]) => <Card key={t} title={t}><p className="muted">{d}</p></Card>)}</div>
    {Object.entries(RULES).map(([title, items]) => <Card key={title} title={title}>
      <ol className="list-decimal space-y-2 pl-5">{items.map(i => <li key={i}>{i}</li>)}</ol></Card>)}
    <Card title="Cost methodology"><p>Monthly cost = compute + storage (₹2/GB) + data out (₹5/GB), over 30 days. Reserved IaaS is billed for 720 hours at 40% off. On-premise is ₹2,40,000 over 36 months plus ₹3,000 upkeep per unit, with no storage or transfer charge.</p></Card>
    <p className="muted">The 50-user and 3-times thresholds are our own design choices, not industry standards.</p></>;
}
