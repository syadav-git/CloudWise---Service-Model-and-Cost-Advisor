import { notFound } from "next/navigation";
import { load } from "../../../lib/db.js";
import Results from "../../../components/Results.js";
export const dynamic = "force-dynamic";
export default async function Page({ params }) {
  const row = await load((await params).id);
  if (!row) notFound();
  return <><h1 className="text-xl">{row.name}</h1><Results r={row} /></>;
}
