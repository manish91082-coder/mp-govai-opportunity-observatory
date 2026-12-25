const postgres = require("postgres");
let sql;
function db() { if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not configured"); if (!sql) sql = postgres(process.env.DATABASE_URL, { max: 1, idle_timeout: 20, connect_timeout: 10, prepare: false }); return sql; }
function number(value, fallback, max) { const n = Number.parseInt(value, 10); return Number.isFinite(n) ? Math.min(max, Math.max(0, n)) : fallback; }
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store"); res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "GET") return res.status(405).json({ ok: false, error: "METHOD_NOT_ALLOWED" });
  try {
    const q = String(req.query.q || "").trim().slice(0, 120); const type = String(req.query.type || "all").trim().slice(0, 64);
    const limit = number(req.query.limit, 50, 100); const offset = number(req.query.offset, 0, 100000); const pattern = "%" + q + "%"; const filter = type === "all" ? null : type; const client = db();
    const where = "($1 = '' OR name ILIKE $2 OR COALESCE(name_hi, '') ILIKE $2 OR entity_id ILIKE $2 OR COALESCE(record->'aliases', '[]'::jsonb)::text ILIKE $2) AND ($3::text IS NULL OR entity_type = $3)";
    const counts = await client.unsafe("SELECT count(*)::int AS total FROM govai.institutions WHERE " + where, [q, pattern, filter]);
    const records = await client.unsafe("SELECT entity_id,name,name_hi,entity_type,legal_status,verification_status,source_updated_at,record FROM govai.institutions WHERE " + where + " ORDER BY CASE WHEN verification_status='officially_reported' THEN 0 ELSE 1 END,name LIMIT $4 OFFSET $5", [q, pattern, filter, limit, offset]);
    return res.status(200).json({ ok: true, records, total: counts[0].total, limit, offset, as_of: new Date().toISOString(), source: "govai.institutions" });
  } catch (error) { return res.status(503).json({ ok: false, error: "ENTITY_QUERY_FAILED", detail: String(error.message || error).slice(0, 200) }); }
};