import { neon } from "@neondatabase/serverless";
const sql = () => {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
  return neon(process.env.DATABASE_URL);
};
export async function save(name, input, r) {
  const q = sql();
  const [row] = await q`
    WITH s AS (INSERT INTO scenarios (name, recommendation) VALUES (${name}, ${JSON.stringify(r.recommendation)}) RETURNING id),
    w AS (INSERT INTO workloads SELECT id, ${JSON.stringify(input)}::jsonb FROM s),
    c AS (INSERT INTO cost_estimates SELECT id, ${JSON.stringify(r.costs)}::jsonb, ${r.cheapest} FROM s),
    x AS (INSERT INTO scaling_results SELECT id, ${JSON.stringify(r.scaling)}::jsonb FROM s)
    SELECT id FROM s`;
  return row.id;
}
export async function load(id) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const q = sql();
  const [row] = await q`SELECT s.name, s.recommendation, c.breakdown AS costs, c.cheapest, x.result AS scaling, w.input
    FROM scenarios s JOIN cost_estimates c ON c.scenario_id = s.id JOIN scaling_results x ON x.scenario_id = s.id
    JOIN workloads w ON w.scenario_id = s.id WHERE s.id = ${id}`;
  return row ?? null;
}
export async function list() {
  const q = sql();
  return q`SELECT s.id, s.name, s.recommendation, s.created_at, c.breakdown AS costs, c.cheapest, w.input
    FROM scenarios s JOIN cost_estimates c ON c.scenario_id = s.id JOIN workloads w ON w.scenario_id = s.id
    ORDER BY s.created_at DESC LIMIT 100`;
}
export async function count() {
  const q = sql();
  const [row] = await q`SELECT count(*)::int AS n FROM scenarios`;
  return row.n;
}

export async function remove(id) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return false;

  const q = sql();
  const [row] = await q`
    DELETE FROM scenarios
    WHERE id = ${id}
    RETURNING id
  `;

  return Boolean(row);
}
