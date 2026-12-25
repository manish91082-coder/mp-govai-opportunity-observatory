# MP GovAI Opportunity Observatory — Original Objective vs Implementation Audit

**Audit date:** 25 December 2026  
**Repository:** https://github.com/manish91082-coder/mp-govai-opportunity-observatory  
**Branch:** main  
**Purpose:** Reconcile the original product objective with what is actually present in GitHub, the live deployment, backend/database integrations and AI functionality. This is a corrective audit, not a claim of product completion.

## 1. Executive finding

The current repository contains a substantial evidence/research dataset and a static dashboard prototype. The production URL serves the repository's HTML/CSS/vanilla-JavaScript application. However, it is **not the full AI-powered, database-backed ecosystem** described in the product charter and AI Workbench specification.

The most consequential gap is architectural, not cosmetic:

- The live application is static HTML/CSS/JavaScript.
- Its data loader fetches 76 JSON files from the same static site's `data/` directory.
- There is no API/backend route in the repository, no application server, no authenticated user/session layer, no live database client or database connection, no RAG/vector retrieval service, and no LLM/provider adapter in the frontend.
- The dashboard's own `data/dashboard_config.json` explicitly sets `ai_backend_connected=false` and `automated_monitoring=false`.
- The Mini-DPR Studio creates deterministic Markdown drafts from pre-existing research hypotheses. It is not AI generation.
- Browser SpeechSynthesis is only local text-to-speech narration of a fixed illustrative transcript, not an AI assistant.

Thus the prior response overstated the completeness of the dashboard ecosystem. The correct classification is: **Research Data Repository + Static Dashboard Prototype**, not **AI-powered Government Intelligence Platform**.

## 2. Verified implementation facts

### 2.1 GitHub repository
- Canonical repository: `manish91082-coder/mp-govai-opportunity-observatory`
- Default branch: `main`
- Repository is public.
- Current tracked application entry points: `index.html`, `assets/css/style.css`, `assets/js/data.js`, `assets/js/app.js`.
- Data, schemas, Python scripts, tests, documents and three GitHub Actions workflows are present.
- No `package.json`, backend source tree, API route, server entry point, database migration directory or AI service implementation is present in the audited tree.

### 2.2 Live application
- Production domain configured in Vercel: `https://mp-govai-opportunity-observatory.vercel.app/`.
- The fetched root page returns the MP GovAI Observatory HTML with six static workspaces: Overview, Government Entities, Tenders, Opportunities, Evidence Centre and Mini-DPR Studio.
- The root HTML includes only `assets/js/data.js` and `assets/js/app.js`.
- The app has no chat/assistant/copilot UI element in the current HTML.
- The app code has no LLM provider, chat API or server API call.
- The fixed voice demo uses browser `SpeechSynthesis`.
- The current live fetch confirms the served page and scripts, but it does not prove that the user's browser successfully loads every JSON request. The user's report that data is not visible remains a live-browser functional defect to reproduce and fix; do not dismiss it merely because the source JSON exists in GitHub.

### 2.3 Static data loading
- `assets/js/data.js` declares 76 JSON dataset names and fetches each using a relative `fetch(data/<name>.json)` request.
- All 76 corresponding JSON files exist in the GitHub `main` tree.
- Each fetch failure is caught and replaced with an empty array (except dashboard_config), and only the first error is retained in `window.GOVAI.loadError`.
- The current UI does not expose a comprehensive dataset-loading diagnostic/health screen. A partial failure can silently render empty panels.
- There is no live database query. The dashboard is a static JSON consumer.

### 2.4 Database/backend verification
- The audited GitHub tree contains no database integration, migrations, API handlers or server-side application service.
- Vercel project/deployment inspection shows a static Git-linked deployment; no application backend has been established in the repository.
- Neon project search for `govai`, `observatory` and `mp-gov` returned no matching dedicated project. Existing Neon projects with unrelated names must not be assumed to belong to this project or repurposed without an explicit identity/ownership decision.
- Connected Supabase project list contained no project named MP GovAI or Opportunity Observatory.
- No database URL/credentials should be added to public GitHub or browser-side code. Do not expose credentials in client bundles or commits.

### 2.5 Hosting mismatch / documentation drift
- `ARCHITECTURE.md` still describes Cloudflare Pages as the hosting candidate and explicitly excludes Workers, Pages Functions, D1, R2, backend secrets, LLM APIs and user accounts from the MVP.
- Other README sections now describe Vercel Hobby deployment as live. This creates contradictory deployment records.
- The Vercel production deployment is real, but hosting on Vercel does not create an API, database or AI runtime.
- Correct the hosting decision record and distinguish current static hosting from the future backend/AI service. Do not infer that Vercel functions or database are configured merely because the site is deployed.

## 3. Original objective compared with implementation

| Product capability | Original target | Actual audited state | Gap |
|---|---|---|---|
| Statewide institutional universe | Every eligible MP department, HOD, office, corporation, board, PSU, authority, commission, society | Candidate registries and partial crosswalks | Major |
| Operational intelligence | Real day-to-day/periodic processes, roles, systems, evidence and bottlenecks | Research observations and hypotheses; very limited owner validation | Major |
| Procurement intelligence | Re-verifiable public technology tenders, daily updates, lifecycle, corrigenda, award evidence | Static candidate records; source monitoring disabled | Major |
| Database | Durable structured database for entities, systems, processes, tenders, evidence, relationships and review state | JSON files committed in GitHub only | Major |
| Backend/API | Secure service layer for data access, search, retrieval, ingestion, AI and review | Not present | Critical |
| AI copilot | Hindi-first evidence-grounded assistant with citations and domain reasoning | No chat UI, no provider, no model calls, no RAG | Critical |
| Agentic workflow | Orchestrated research/extraction/classification/cross-check/risk/review agents | Logical roles documented only; no runtime | Critical |
| Evidence retrieval | Search across datasets/documents with source spans and citations | Static list/filter rendering; no semantic retrieval service | Major |
| Mini-DPR | AI-assisted, source-linked draft generation with missing-data checks | Deterministic template-based Markdown composer | Major |
| Source monitoring | Approved scheduled checks, diffs, failures and daily digest | Manual-only GitHub workflow, no enabled sources | Major |
| Live data visibility | Working browser loads with diagnostics and verified deployment | JSON files exist; user's live display failure is unresolved | Critical user-facing defect |
| Security/governance | Auth, role-based review, secrets, audit and approval | Public read-only prototype; no user accounts/reviewer workflow service | Major |
| Dashboard | Interactive command view and cross-linked profiles/workspaces | Static six-view prototype | Major |

## 4. Where architecture drift occurred

The original Product Charter and AI Workbench specification describe an AI-assisted, evidence-grounded research workbench. However, the original Architecture Decision Record defines the MVP as static HTML/CSS/JS + JSON and explicitly excludes LLM API, backend, database and user accounts. The implementation followed that narrower ADR.

This is not merely an unfinished visual feature. It is a product-scope/architecture mismatch: the project charter describes the intended ecosystem, while the implemented architecture deliberately excludes the core AI and database capabilities.

A second drift is deployment documentation: Cloudflare Pages candidate text coexists with a live Vercel deployment. A third is reporting: some dashboard sections are research appendices and static lists rather than a functioning end-to-end intelligence workflow.

Do not resolve this by adding a cosmetic chatbot that cannot retrieve, cite, or act on structured evidence. Do not label a prompt box as an AI agent. The AI assistant must be backed by an actual service, retrieval layer, model adapter, tests and auditable outputs.

## 5. Correct target architecture

The corrected product must have five layers.

### Layer 1 — User experience
- Hindi-first responsive executive command dashboard.
- Global AI assistant available across all workspaces.
- Entity, department, HOD, office, corporation/board/PSU/authority profiles.
- Process/workflow explorer and existing-system landscape.
- Technology tender intelligence and daily review centre.
- Evidence centre, source freshness, contradictions and reviewer queue.
- AI comparison and Mini-DPR/Concept Note Studio.
- Every answer and generated proposal must link to evidence IDs and source documents.

### Layer 2 — Backend/API
- Server-side API for dashboard queries, search, entity profiles, tender details, source metadata, evidence retrieval, AI requests and proposal drafts.
- Server-side secrets only.
- Authentication and role-separated reviewer/admin access if private drafts or review state are introduced.
- Rate limits, request validation, structured errors, logging and audit trail.
- Read-only public endpoints for approved public data; never expose privileged review operations.

### Layer 3 — Data platform
Use a relational database as the canonical operational/query layer, with GitHub retaining code, schemas, migrations, source snapshots and versioned release artefacts. Do not make a public JSON folder the only runtime database.

Core relational entities:
- institutions, entity_aliases, entity_relationships, mandates, functions, offices, geographies;
- systems, system_capabilities, vendors_public, system_ownership_evidence;
- process_families, processes, process_steps, role_families, process_system_links;
- tenders, tender_versions, tender_documents, tender_issuers, tender_categories, awards;
- sources, source_snapshots, evidence_claims, claim_source_spans, source_relationships;
- opportunity_hypotheses, solution_options, validation_events, KPI_baselines;
- AI_runs, retrieved_evidence, model_metadata, review_events, proposal_drafts;
- ingestion_runs, errors, source permissions, audit events.

Every record needs stable IDs, provenance, publication/retrieval dates, verification state, version history and source links. Preserve the distinction between candidate, observed, evidence-supported, owner-validated and approved.

### Layer 4 — AI/RAG/agent orchestration
A provider-neutral, server-side AI runtime:
1. Hindi/English intent and entity resolution.
2. Hybrid retrieval: PostgreSQL full-text + vector search where supported.
3. Evidence pack builder with exact source IDs and text spans.
4. Domain-specialist tasks: entity, tender, process, existing-system, opportunity and policy analysis.
5. Cross-check and contradiction detector.
6. Policy/sensitivity guard and structured schema validation.
7. Citation/grounding verifier.
8. Human review gate.
9. Source-linked proposal composer.

Logical agents: Source Scout, Entity Analyst, Tender Analyst, Process Analyst, Existing-System Auditor, Opportunity Analyst, Evidence Auditor, DPR Composer and Red-Team Auditor. These roles must be implemented as auditable tasks, not advertised as autonomous agents before they exist.

AI answer states: verified facts, secondary-source reports, observations, hypotheses, unknowns. The model must not promote a candidate to verified or an opportunity to approved.

### Layer 5 — Ingestion and operations
- Official-source allowlist and source-specific access permission register.
- Manual intake first; permitted APIs/bulk feeds next; scheduled fetch only after terms/permission/rate limits pass.
- Document capture, checksum, version/diff, extraction, classification and candidate queue.
- Deterministic validation and human review before publication.
- GitHub Actions for CI and bounded scheduled workflows only when permitted.
- Daily digest must distinguish sources checked, skipped, blocked, failed, changed and not monitored.

## 6. Zero-new-subscription implementation direction

The requirement is zero-cost/open-source-first, not an ungrounded promise of unlimited free hosted AI.

- GitHub: canonical source code, migrations, schemas, tests, source policies, reviewed release artefacts and continuity.
- Existing Vercel project: frontend hosting. Backend functions may be considered only after verifying the available plan/limits and choosing an explicit architecture; do not assume they are already configured.
- Database: select a dedicated existing free-tier Postgres project only after confirming project ownership, plan limits and separation. Neon is a candidate, but no MP GovAI-specific project was found in the current connected project search. Do not use an unrelated project.
- Retrieval: PostgreSQL full-text search first; pgvector only if supported within the chosen database plan and required by measured retrieval quality.
- Backend: open-source lightweight Python FastAPI or Node runtime, deployed only where a verified no-cost tier/compute allowance is available. If no suitable free always-on runtime exists, use bounded serverless calls or a user-triggered local/ephemeral processing mode; do not promise always-on AI at zero cost.
- AI: provider-neutral adapter. Prefer a genuinely available local/open-weight inference route or explicitly verified free quota. Do not put API keys in the frontend. Do not assume OpenAI/Gemini/Claude free API access.
- Agent orchestration: start with deterministic Python modules and a small state machine; adopt LangGraph or similar only if the operational complexity justifies it.
- Embeddings: optional, only after lexical retrieval baseline and evaluation dataset.
- Monitoring: GitHub Actions and application logs within existing quotas; bounded schedules and manual fallback.

## 7. Phased corrective implementation

### Phase A — Stop and baseline
- Preserve current GitHub state and static dashboard as a reference.
- Resolve the user's live data-loading failure using browser network/error diagnostics and dataset health checks.
- Verify exact Vercel deployment alias, deployed commit and asset/data responses.
- Remove generic/illustrative visuals from any claim of live screenshot evidence.
- Reconcile README, ARCHITECTURE and project plan so only one hosting/architecture truth remains.

### Phase B — Data foundation
- Confirm the database platform and dedicated project.
- Write versioned schema/migrations and import existing JSON records with stable IDs and provenance.
- Reconcile source/entity/process/system/tender relationships and build query APIs.
- Retain GitHub JSON as reproducible seed/release snapshots, not the only runtime source.

### Phase C — Working dashboard
- Replace fragile silent data loading with API-driven loading, per-dataset status, retries, empty/error states and a visible diagnostic panel.
- Add entity profile pages, system/process/tender cross-links and global search.
- Add source freshness and evidence-grade filters.
- Add Hindi-first accessible UI and real dashboard screenshot verification.

### Phase D — AI assistant
- Implement backend AI adapter and global chat interface.
- Connect retrieval to approved database records and source documents.
- Enforce citations, source dates, evidence grade and explicit unknowns.
- Build evaluation tests for Hindi/English questions, citation precision, hallucination resistance, entity ambiguity and prompt injection.
- Add domain workflows and human review, not a generic ungrounded chatbot.

### Phase E — Agentic research and procurement
- Implement source ingestion candidate workflow with permission gates.
- Add tender document extraction, corrigendum comparison, issuer resolution and daily digest.
- Add process/system/opportunity analysis and duplicate-solution checks.
- No unattended scraping until per-source permission and access method is approved.

### Phase F — Proposal and governance
- AI-assisted Concept Note/Mini-DPR grounded only in selected eligible records.
- Explicit unknowns, cost inputs, assumptions, KPI baseline and risk/approval gates.
- Versioned drafts and review events; no implied official endorsement or submission.

### Phase G — Coverage and pilot
- Expand all eligible institutions and processes using bounded sector batches.
- Measure registry completeness, process evidence coverage, tender freshness, retrieval citation precision and human validation throughput.
- Pilot only with an authorised public-sector sponsor and formally approved non-sensitive evidence.

## 8. Immediate priority order

1. Fix and verify the live data-loading defect before adding features.
2. Freeze architecture and hosting decision, remove contradictory docs.
3. Establish the dedicated database and API layer, if a genuinely suitable no-cost plan is confirmed.
4. Connect existing GitHub datasets to the database with migration/reconciliation tests.
5. Implement the real AI copilot and evidence retrieval service.
6. Build the interactive entity/process/system/tender profiles on the data/API layer.
7. Implement permitted source ingestion and review.
8. Enable AI-assisted DPR generation after grounding and evaluation gates.

## 9. Acceptance criteria for the actual target product

Do not call the ecosystem complete until all of the following pass:
- A user can open the public dashboard and see live-loaded, timestamped data with no silent dataset failures.
- Entity profiles show institution identity, parentage status, systems, processes, tenders and evidence with traceable links.
- Global AI assistant answers Hindi and English questions from the approved database, cites the retrieved evidence and identifies unknowns.
- A user can ask a tender/process/system question and get reproducible, source-backed analysis.
- AI-generated concept note/Mini-DPR drafts list each supporting claim/source and explicitly mark assumptions and missing inputs.
- Agent workflow runs have IDs, stage logs, model/version metadata, validation outcomes and human-review status.
- Database migrations, backup/export, restore and data-quality reconciliation are tested.
- No secrets or sensitive data are present in the public bundle or repository.
- Source monitoring operates only for explicitly permitted sources and reports failures honestly.
- Deployment URL, commit SHA, build status and browser functional tests match the release being claimed.

## 10. Final correction

The existing static MVP is not worthless and should not be discarded. Its datasets, source provenance, crosswalks, schemas, research and tests are valuable groundwork. But it is only the research-data and frontend prototype layer.

The project must now return to its original ambition: **a database-backed, fully AI-assisted, evidence-grounded, continuously maintained MP Government operations and technology intelligence ecosystem**, with a real AI copilot and connected agent workflows. Do not describe the current static website as that finished system.


## 11. Execution addendum — 25 December 2026

The audit's former “no database/backend” status is partially superseded by implementation. A dedicated Neon PostgreSQL 17 project (`bold-cake-45013752`, Singapore) is provisioned with 15 tables in schema `govai`. SQL-verified seed counts: 86 institutions, 49 aliases, 16 relationships, 246 sources, 216 evidence claims (211 source-linked), 31 system observations, 15 process observations, 12 tender candidates and 5 opportunity hypotheses. All sources remain disabled for unattended monitoring.

Vercel has encrypted `DATABASE_URL` and config `AI_PROVIDER=gemini`, `AI_MODEL=gemini-3.5-flash-lite`. `AI_API_KEY` is not configured. API source `api/health.js` and `api/assistant.js`, Assistant UI and data-health diagnostics are committed in GitHub. The latest production deployment still points to old commit `98e24d06372729e316087c2676b9025683bd2d31`; `/api/health` on that deployment returns 404 because the API files postdate it. Thus the API and assistant are not yet live in production.

Next release gate: deploy current `main`, verify production browser/API, then configure private `AI_API_KEY` and run a real Hindi/English assistant test. Gemini free-tier content may be used by Google to improve products, so this public Observatory must send public research records only. Do not send confidential Government or employee data.
