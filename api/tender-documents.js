const postgres = require("postgres");
let sql;
function db() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not configured");
  if (!sql) sql = postgres(process.env.DATABASE_URL, { max: 1, idle_timeout: 20, connect_timeout: 10, prepare: false });
  return sql;
}
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "GET") return res.status(405).json({ ok: false, error: "METHOD_NOT_ALLOWED" });
  const tenderId = String(req.query.tender_id || "").trim().slice(0, 160);
  if (!tenderId) return res.status(400).json({ ok: false, error: "TENDER_ID_REQUIRED" });
  try {
    const rows = await db()`
      SELECT version_id, tender_id, document_hash, version_label, published_at, record
      FROM govai.tender_versions
      WHERE tender_id = ${tenderId}
      ORDER BY published_at DESC NULLS LAST, version_id
    `;
    return res.status(200).json({
      ok: true,
      tender_id: tenderId,
      records: rows.map(row => ({
        version_id: row.version_id,
        version_label: row.version_label,
        published_at: row.published_at,
        document_hash: row.document_hash,
        document_available_in_platform: Boolean(row.record && (row.record.storage_key || row.record.content_text || row.record.extracted_text)),
        record: row.record || {}
      })),
      total: rows.length,
      as_of: new Date().toISOString(),
      note: "Metadata only. A document is available in-platform only when an approved storage/content reference is present."
    });
  } catch (error) {
    return res.status(503).json({ ok: false, error: "TENDER_DOCUMENT_QUERY_FAILED", detail: String(error.message || error).slice(0, 180) });
  }
};
