const fs = require("node:fs");
const path = require("node:path");
const postgres = require("postgres");

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is required. Configure it as a private GitHub Actions secret; never commit it.");
  process.exit(1);
}
const sql = postgres(process.env.DATABASE_URL, { max: 1, idle_timeout: 20, connect_timeout: 10, prepare: false });
const dataDir = path.join(__dirname, "..", "data");
function read(name) {
  const file = path.join(dataDir, name + ".json");
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, "utf8"));
}
function asArray(value) { return Array.isArray(value) ? value : []; }

async function main() {
  const entities = read("entities");
  const relationships = read("relationships");
  const sources = read("sources");
  const claims = read("evidence_claims");
  const systems = read("digital_system_observations");
  const processes = [...read("statewide_process_observations"), ...read("process_surface_observations")];
  const tenders = read("tenders");
  const opportunities = read("opportunity_hypotheses");
  const entityIds = new Set(entities.map(x => x.entity_id).filter(Boolean));
  const sourceIdByUrl = new Map(sources.filter(x => x.url && x.source_id).map(x => [x.url, x.source_id]));
  const counts = { institutions: 0, aliases: 0, relationships: 0, sources: 0, claims: 0, systems: 0, processes: 0, tenders: 0, opportunities: 0 };

  await sql.begin(async tx => {
    for (const x of entities) {
      if (!x.entity_id) continue;
      await tx`INSERT INTO govai.institutions(entity_id,name,name_hi,entity_type,legal_status,verification_status,source_updated_at,record)
        VALUES (${x.entity_id},${x.name || x.name_en || x.entity_id},${x.name_hi || null},${x.entity_type || "unknown"},${x.legal_form || null},${x.verification_status || "candidate"},${x.last_reviewed_at || null},${tx.json(x)})
        ON CONFLICT(entity_id) DO UPDATE SET name=EXCLUDED.name,name_hi=EXCLUDED.name_hi,entity_type=EXCLUDED.entity_type,legal_status=EXCLUDED.legal_status,verification_status=EXCLUDED.verification_status,source_updated_at=EXCLUDED.source_updated_at,record=EXCLUDED.record,updated_at=now()`;
      counts.institutions++;
      for (const alias of asArray(x.aliases)) {
        await tx`INSERT INTO govai.entity_aliases(entity_id,alias,language_code) VALUES (${x.entity_id},${String(alias)},"und") ON CONFLICT(entity_id,alias,language_code) DO NOTHING`;
        counts.aliases++;
      }
    }
    for (const x of relationships) {
      if (!x.relationship_id || !entityIds.has(x.from_entity_id) || !entityIds.has(x.to_entity_id)) continue;
      await tx`INSERT INTO govai.entity_relationships(relationship_id,from_entity_id,to_entity_id,relationship_type,verification_status,evidence_ids,record)
        VALUES (${x.relationship_id},${x.from_entity_id},${x.to_entity_id},${x.relationship_type || "observed"},${x.verification_status || "candidate"},${tx.json(x.basis_claim_ids || [])},${tx.json(x)})
        ON CONFLICT(relationship_id) DO UPDATE SET relationship_type=EXCLUDED.relationship_type,verification_status=EXCLUDED.verification_status,evidence_ids=EXCLUDED.evidence_ids,record=EXCLUDED.record`;
      counts.relationships++;
    }
    for (const x of sources) {
      if (!x.source_id || !x.url) continue;
      await tx`INSERT INTO govai.sources(source_id,title,url,publisher,source_type,access_mode,enabled,last_verified_at,record)
        VALUES (${x.source_id},${x.title || x.source_id},${x.url},${x.publisher || null},${x.source_type || null},${x.monitoring_mode || "manual_review_only"},${x.enabled === true},${x.last_verified_at || null},${tx.json(x)})
        ON CONFLICT(source_id) DO UPDATE SET title=EXCLUDED.title,url=EXCLUDED.url,publisher=EXCLUDED.publisher,source_type=EXCLUDED.source_type,access_mode=EXCLUDED.access_mode,enabled=EXCLUDED.enabled,last_verified_at=EXCLUDED.last_verified_at,record=EXCLUDED.record`;
      counts.sources++;
    }
    for (const x of claims) {
      if (!x.claim_id) continue;
      const sourceIds = [...new Set([
        ...asArray(x.source_ids),
        ...(x.source_id ? [x.source_id] : []),
        ...(x.source_url && sourceIdByUrl.has(x.source_url) ? [sourceIdByUrl.get(x.source_url)] : [])
      ])];
      await tx`INSERT INTO govai.evidence_claims(claim_id,claim_text,evidence_grade,verification_status,source_ids,retrieved_at,record)
        VALUES (${x.claim_id},${x.claim_text || ""},${x.evidence_grade || null},${x.verification_status || "unverified"},${tx.json(sourceIds)},${x.retrieved_at || null},${tx.json(x)})
        ON CONFLICT(claim_id) DO UPDATE SET claim_text=EXCLUDED.claim_text,evidence_grade=EXCLUDED.evidence_grade,verification_status=EXCLUDED.verification_status,source_ids=EXCLUDED.source_ids,retrieved_at=EXCLUDED.retrieved_at,record=EXCLUDED.record`;
      counts.claims++;
    }
    for (const x of systems) {
      if (!x.system_observation_id) continue;
      const owner = entityIds.has(x.owner_entity_candidate_id) ? x.owner_entity_candidate_id : null;
      await tx`INSERT INTO govai.systems(system_id,name,owner_entity_id,system_type,deployment_status,verification_status,record)
        VALUES (${x.system_observation_id},${x.system_name || x.system_observation_id},${owner},${x.system_category || null},${x.operational_status || "unverified"},${x.employee_workflow_usage || "observation"},${tx.json(x)})
        ON CONFLICT(system_id) DO UPDATE SET name=EXCLUDED.name,owner_entity_id=EXCLUDED.owner_entity_id,system_type=EXCLUDED.system_type,deployment_status=EXCLUDED.deployment_status,verification_status=EXCLUDED.verification_status,record=EXCLUDED.record`;
      counts.systems++;
    }
    for (const x of processes) {
      if (!x.process_observation_id) continue;
      const ownerId = x.entity_id || x.owner_entity_id;
      const owner = entityIds.has(ownerId) ? ownerId : null;
      await tx`INSERT INTO govai.process_observations(process_id,entity_id,process_name,process_scope,lifecycle_status,evidence_ids,record)
        VALUES (${x.process_observation_id},${owner},${x.process_name || x.observed_process_topic || x.process_observation_id},${x.scope_level || x.process_domain || null},${x.candidate_status || x.evidence_status || "observation"},${tx.json(x.claim_ids || x.manual_claim_ids || [])},${tx.json(x)})
        ON CONFLICT(process_id) DO UPDATE SET entity_id=EXCLUDED.entity_id,process_name=EXCLUDED.process_name,process_scope=EXCLUDED.process_scope,lifecycle_status=EXCLUDED.lifecycle_status,evidence_ids=EXCLUDED.evidence_ids,record=EXCLUDED.record`;
      counts.processes++;
    }
    for (const x of tenders) {
      if (!x.tender_id) continue;
      const issuer = entityIds.has(x.issuing_entity_id) ? x.issuing_entity_id : null;
      await tx`INSERT INTO govai.tenders(tender_id,issuer_entity_id,reference_no,title,lifecycle_status,published_at,deadline_at,last_verified_at,official_url,record)
        VALUES (${x.tender_id},${issuer},${x.reference_number || null},${x.title || x.tender_id},${x.current_status || "unknown"},${x.publish_date || null},${x.revised_deadline || null},${x.last_verified_at || null},${x.official_portal_url || null},${tx.json(x)})
        ON CONFLICT(tender_id) DO UPDATE SET issuer_entity_id=EXCLUDED.issuer_entity_id,reference_no=EXCLUDED.reference_no,title=EXCLUDED.title,lifecycle_status=EXCLUDED.lifecycle_status,published_at=EXCLUDED.published_at,deadline_at=EXCLUDED.deadline_at,last_verified_at=EXCLUDED.last_verified_at,official_url=EXCLUDED.official_url,record=EXCLUDED.record`;
      counts.tenders++;
    }
    for (const x of opportunities) {
      const opportunityId = x.opportunity_id || x.hypothesis_id;
      if (!opportunityId) continue;
      const owner = entityIds.has(x.entity_id) ? x.entity_id : null;
      await tx`INSERT INTO govai.opportunity_hypotheses(opportunity_id,entity_id,title,status,solution_options,evidence_ids,record)
        VALUES (${opportunityId},${owner},${x.title || opportunityId},${x.status || "discovery_hypothesis_only"},${tx.json(x.solution_options || [])},${tx.json(x.evidence_ids || [])},${tx.json(x)})
        ON CONFLICT(opportunity_id) DO UPDATE SET entity_id=EXCLUDED.entity_id,title=EXCLUDED.title,status=EXCLUDED.status,solution_options=EXCLUDED.solution_options,evidence_ids=EXCLUDED.evidence_ids,record=EXCLUDED.record`;
      counts.opportunities++;
    }
  });
  console.log(JSON.stringify({ ok: true, counts }, null, 2));
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => { await sql.end({ timeout: 5 }); });
