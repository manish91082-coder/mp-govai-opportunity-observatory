# MP GovAI Opportunity Observatory — Architecture Decision Record

**Current state:** Corrective architecture decision required; 25 December 2026 audit.  
**Target:** Database-backed, AI-assisted, evidence-grounded research and procurement intelligence ecosystem.

## 1. Historical implementation (what exists today)
- Frontend: semantic HTML, CSS, vanilla JavaScript, Hindi-first.
- Data: 76 versioned JSON datasets in GitHub, fetched by `assets/js/data.js` using same-origin relative fetch requests.
- Hosting: Vercel production project currently serves the static frontend. Earlier Cloudflare Pages candidate text is stale/contradictory and is not the current hosting truth.
- Automation: GitHub Actions for deterministic validation and a manual-only source metadata watcher.
- Voice: browser SpeechSynthesis for a fixed illustrative transcript.
- No connected database, backend/API, AI provider, RAG, assistant UI, agent runtime or user authentication.
- Mini-DPR is deterministic Markdown template composition, not AI generation.

This static implementation is a useful research-data and frontend prototype. It is not the full target product.

## 2. Target architecture (must be implemented)

### User experience
- Hindi-first responsive executive dashboard and global AI copilot.
- Institution/entity profiles, process/workflow explorer, systems/vendor landscape, tender intelligence, evidence centre, review queue and AI-assisted Mini-DPR Studio.
- Every AI answer and generated proposal links to source evidence, dates, confidence and unknowns.

### Backend/API
- Server-side API for data queries, search, retrieval, ingestion candidates, AI orchestration, proposal drafts and review workflows.
- Secrets only in server-side environment; never in browser bundles or Git.
- Public read-only data endpoints separated from reviewer/admin operations.
- Validation, rate limits, structured errors, logs, audit trail and bounded retries.

### Data platform
- Dedicated relational PostgreSQL database after confirming an appropriate zero-cost plan and project ownership.
- GitHub remains canonical for code, migrations, schemas, tests, source policies, continuity and reproducible seed/release artefacts.
- Tables cover entities, aliases, relationships, mandates, offices, systems, processes, roles, tenders, tender versions/documents, sources, snapshots, claims, source spans, opportunities, solutions, review events, AI runs, retrieved evidence and audit events.
- Stable IDs, provenance, retrieval/publication dates, verification state and version history are mandatory.
- PostgreSQL full-text search first; pgvector only if supported and justified by retrieval evaluation.

### AI and retrieval
- Provider-neutral server-side model adapter.
- Hindi/English intent and entity resolution.
- Hybrid retrieval from approved database records and source documents.
- Evidence-pack builder, source-span citations, domain analysis, cross-checks, schema validation and hallucination/prompt-injection guards.
- Logical agent stages: Source Scout, Entity Analyst, Tender Analyst, Process Analyst, Existing-System Auditor, Opportunity Analyst, Evidence Auditor, DPR Composer and Red-Team Auditor.
- Human review required before publishing or promoting candidate claims/opportunities.
- Model/provider/version/prompt/workflow metadata, cost/rate controls and evaluation logs.

### Ingestion and automation
- Source allowlist with source-specific terms/permission, API/bulk access and rate-limit assessment.
- Manual intake first; scheduled fetch only when the individual source record explicitly permits it.
- Hash/version diff, document extraction, candidate classification, evidence review and publication gates.
- Daily digest must report checked/skipped/blocked/failed/changed sources accurately.

## 3. Zero-cost/open-source-first constraints
- No TinyFish or paid browser-agent dependency.
- Prefer GitHub, Python, PostgreSQL, open-source parsers and deterministic tests.
- Existing Vercel deployment is frontend hosting only. Verify actual plan/limits before choosing serverless backend functions.
- No MP GovAI-specific Neon or Supabase database was identified in the 25 Dec audit. Do not repurpose unrelated projects.
- A no-cost database/backend/LLM allowance must be verified, not assumed. If no free always-on inference exists, provide a bounded user-triggered route or explicitly record the compute constraint.
- No model key in public JS, no sensitive data in public datasets and no access-control/CAPTCHA bypass.

## 4. Release gates
1. Reproduce and fix the reported production JSON loading issue; add per-dataset diagnostics and visible error states.
2. Confirm one hosting architecture and remove Cloudflare/Vercel contradictions.
3. Provision an explicitly dedicated database only after owner/plan/cost/region/backup checks.
4. Add migrations, import/reconciliation and API integration tests.
5. Implement AI copilot with evidence retrieval and Hindi/English evaluation suite.
6. Implement auditable agent stages, human-review gates and AI-assisted Mini-DPR.
7. Verify deployed browser, source citations, access boundaries, security and rollback.

## 5. Explicitly prohibited claims
Do not call the current site AI-powered, database-backed, continuously monitored or agentic. Do not call template DPR generation AI. Do not claim data loading is fixed without production browser verification. Do not call the research universe complete while institutional/process/tender coverage remains partial.

See `docs/ORIGINAL_OBJECTIVE_VS_IMPLEMENTATION_AUDIT_2026-12-25.md` for the full mismatch matrix and phased correction plan.
