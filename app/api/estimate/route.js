import { validate, estimate } from "../../../lib/engine.js";
import { save } from "../../../lib/db.js";

export async function POST(req) {
  let body;
  try { body = await req.json(); } catch { return Response.json({ errors: ["Invalid JSON."] }, { status: 400 }); }
  const errors = validate(body);
  if (errors.length) return Response.json({ errors }, { status: 400 });
  const result = estimate(body);
  if (!body.save) return Response.json(result);
  try {
    const name = String(body.name || "Untitled").slice(0, 80);
    return Response.json({ ...result, id: await save(name, body, result) }, { status: 201 });
  } catch (err) {
    console.error(err);
    return Response.json({ errors: ["Could not save. Check the database and try again."] }, { status: 503 });
  }
}
