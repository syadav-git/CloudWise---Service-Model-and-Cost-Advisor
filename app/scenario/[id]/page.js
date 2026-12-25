import { notFound } from "next/navigation";
import { load } from "../../../lib/db.js";
import DeleteButton from "../../../components/DeleteButton.js";
import ShareButton from "../../../components/ShareButton.js";
import { inr } from "../../../lib/format.js";
import Link from "next/link";
import { Head } from "../../../components/ui.js";
import Results from "../../../components/Results.js";
export const dynamic = "force-dynamic";
export default async function Page({ params }) {
  const row = await load((await params).id);
  if (!row) notFound();
  return <><Head title={row.name} text="Saved scenario"><div className="flex flex-wrap gap-2"><Link href="/dashboard" className="btn2">← Dashboard</Link><ShareButton /><DeleteButton id={(await params).id} name={row.name} /></div></Head><p className="card muted">{row.input.users} users · {row.input.storage} GB storage · {row.input.transfer} GB data out · OS control: {row.input.osControl ? "Yes" : "No"} · On campus: {row.input.onCampus ? "Yes" : "No"}</p><Results r={row} /></>;
}
