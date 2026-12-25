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
  try {
    const client = db();
    const rows = await client`
      SELECT
        (SELECT count(*)::int FROM govai.institutions) AS institutions,
        (SELECT count(*)::int FROM govai.entity_relationships) AS relationships,
        (SELECT count(*)::int FROM govai.sources) AS sources,
        (SELECT count(*)::int FROM govai.evidence_claims) AS evidence_claims,
        (SELECT count(*)::int FROM govai.systems) AS systems,
        (SELECT count(*)::int FROM govai.process_observations) AS process_observations,
        (SELECT count(*)::int FROM govai.tenders) AS tenders,
        (SELECT count(*)::int FROM govai.opportunity_hypotheses) AS opportunity_hypotheses,
        (SELECT count(*)::int FROM govai.sources WHERE enabled = true) AS enabled_sources
    `;
    return res.status(200).json({
      ok: true,
      service: "mp-govai-observatory-api",
      database: "connected",
      counts: rows[0],
      ai: process.env.AI_API_KEY && process.env.AI_MODEL ? "provider_configured" : "provider_not_configured",
      as_of: new Date().toISOString()
    });
  } catch (error) {
    return res.status(503).json({ ok: false, service: "mp-govai-observatory-api", database: "unavailable", error: "DATABASE_UNAVAILABLE", detail: String(error.message || error).slice(0, 240) });
  }
};
