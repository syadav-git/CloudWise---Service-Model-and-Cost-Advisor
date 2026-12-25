const RULES = {
  "Service model (first match wins)": ["OS-level control needed: IaaS.", "Otherwise, 50 users or fewer and peak of 150 req/s or less: SaaS.", "Otherwise: PaaS."],
  "Deployment model (first match wins)": ["Data on campus and peak over 3 times the average: Hybrid. Burst capacity must not store campus data.", "Data on campus otherwise: Private.", "Shared with similar organisations: Community.", "Otherwise: Public."],
  "Scaling": ["Instances = the larger of 1 and ceil(req/s ÷ (capacity × 0.7)).", "New instances are usable one hour after the request. Removal is immediate.", "A breach is an hour with fewer instances available than required."],
};
export default function Page() {
  return <><h1 className="text-2xl font-bold">How we decide</h1>
    {Object.entries(RULES).map(([title, items]) => <section key={title}><h2 className="font-bold">{title}</h2>
      <ol className="list-decimal pl-5">{items.map(i => <li key={i}>{i}</li>)}</ol></section>)}
    <p>The 50-user and 3-times thresholds are our own design choices, not industry standards.</p></>;
}
