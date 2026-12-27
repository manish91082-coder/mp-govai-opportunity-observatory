import { Pool } from "pg";
import { attachDatabasePool } from "@neon/functions";

let pool;
function getPool(){
  if(!pool){pool=new Pool({ connectionString: process.env.DATABASE_URL, max: 5, idleTimeoutMillis: 30000, connectionTimeoutMillis: 10000 });attachDatabasePool(pool);}
  return pool;
}
const allowedOrigins = new Set([
  "https://mp-govai-opportunity-observatory.vercel.app",
  "https://mp-govai-opportunity-observatory-manish91082-1603.vercel.app"
]);

function headers(origin) {
  const h = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Vary": "Origin" };
  if (origin && allowedOrigins.has(origin)) {
    h["Access-Control-Allow-Origin"] = origin;
    h["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
    h["Access-Control-Allow-Headers"] = "Content-Type";
  }
  return h;
}
function json(data, status = 200, origin = null) {
  return new Response(JSON.stringify(data), { status, headers: headers(origin) });
}
async function counts() {
  const result = await getPool().query(`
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
  `);
  return result.rows[0];
}
const handler = {
  async fetch(request) {
    const origin = request.headers.get("origin");
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: headers(origin) });
    // Never parse the request body, construct a DB pool, retrieve, log or invoke a provider here.
    if (url.pathname === "/assistant") return json({ ok: false, error: "AI_PROVIDER_DISABLED_PENDING_REVIEW", message: "Use the public Observatory snapshot lookup; model access is disabled / सार्वजनिक शोध खोज उपयोग करें; मॉडल बंद है।" }, request.method === "POST" ? 503 : 405, origin);
    try {
      if (url.pathname === "/health" && request.method === "GET") {
        const c = await counts();
        return json({ ok: true, service: "mp-govai-observatory-api", database: "connected", counts: c, ai: "provider_disabled_pending_review", as_of: new Date().toISOString() }, 200, origin);
      }
      return json({ ok: false, error: "NOT_FOUND", routes: ["/health", "/assistant"] }, 404, origin);
    } catch (error) {
      return json({ ok: false, error: "API_REQUEST_FAILED" }, 500, origin);
    }
  }
};
export default handler;
