const postgres = require("postgres");
let sql;
function db() { if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not configured"); if (!sql) sql = postgres(process.env.DATABASE_URL, { max: 1, idle_timeout: 20, connect_timeout: 10, prepare: false }); return sql; }
function number(value, fallback, max) { const n = Number.parseInt(value, 10); return Number.isFinite(n) ? Math.min(max, Math.max(0, n)) : fallback; }
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store"); res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "GET") return res.status(405).json({ ok: false, error: "METHOD_NOT_ALLOWED" });
  try {
    const q = String(req.query.q || "").trim().slice(0, 120); const status = String(req.query.status || "all").trim().slice(0, 64);
    const limit = number(req.query.limit, 50, 100); const offset = number(req.query.offset, 0, 100000); const pattern = "%" + q + "%"; const filter = status === "all" ? null : status;
    const sort = String(req.query.sort || "recent").trim();
    const orderBy = ({recent:"t.last_verified_at DESC NULLS LAST,t.published_at DESC NULLS LAST,t.title ASC",title_asc:"t.title ASC",title_desc:"t.title DESC",deadline_asc:"COALESCE((t.record->>'revised_deadline')::date,(t.record->>'original_deadline')::date) ASC NULLS LAST,t.title ASC",deadline_desc:"COALESCE((t.record->>'revised_deadline')::date,(t.record->>'original_deadline')::date) DESC NULLS LAST,t.title ASC",issuer_asc:"i.name ASC NULLS LAST,t.title ASC",status_asc:"t.lifecycle_status ASC,t.title ASC"})[sort] || "t.last_verified_at DESC NULLS LAST,t.published_at DESC NULLS LAST,t.title ASC";
    const client = db();
    const where = "($1 = '' OR t.title ILIKE $2 OR COALESCE(t.reference_no, '') ILIKE $2 OR t.tender_id ILIKE $2 OR COALESCE(t.record->>'issuer_name_as_published', '') ILIKE $2) AND ($3::text IS NULL OR t.lifecycle_status = $3)";
    const counts = await client.unsafe("SELECT count(*)::int AS total FROM govai.tenders t WHERE " + where, [q, pattern, filter]);
    const records = await client.unsafe("SELECT t.tender_id,t.reference_no,t.title,t.lifecycle_status,t.last_verified_at,t.official_url,t.record,i.name AS issuer_name,i.name_hi AS issuer_name_hi FROM govai.tenders t LEFT JOIN govai.institutions i ON i.entity_id=t.issuer_entity_id WHERE " + where + " ORDER BY " + orderBy + " LIMIT $4 OFFSET $5", [q, pattern, filter, limit, offset]);
    return res.status(200).json({ ok: true, records, total: counts[0].total, limit, offset, as_of: new Date().toISOString(), source: "govai.tenders" });
  } catch (error) { return res.status(503).json({ ok: false, error: "TENDER_QUERY_FAILED", detail: String(error.message || error).slice(0, 200) }); }
};