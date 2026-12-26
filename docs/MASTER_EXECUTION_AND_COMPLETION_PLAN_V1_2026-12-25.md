# MP GovAI Opportunity Observatory — Master Execution & Completion Plan

**Plan version:** 1.0  
**Baseline date:** 25 December 2026  
**Canonical product goal:** docs/PRODUCT_GOAL_BASELINE_V2_2026-12-25.md  
**Repository:** https://github.com/manish91082-coder/mp-govai-opportunity-observatory  
**Plan status:** Approved planning baseline; execution has not been started by this document commit.  
**Rule:** This document is the single operational plan for what exists, what remains, the order of execution, acceptance evidence and the exact restart point. Update this file and CONTINUITY.md at every meaningful execution checkpoint.

---

## 0. Executive decision

The product is a statewide MP Government intelligence observatory whose **primary mission** is discovering and analysing internal operational improvement and AI/technology automation opportunities across all eligible Government institutions. The connected procurement engine captures public tenders across categories and gives a dedicated technology-bearing view. Both feed one cross-linked, Hindi-first, AI-assisted dashboard.

The current product is a substantial research/data/frontend foundation with a provisioned PostgreSQL database and backend code. It is **not yet a production-verified, feature-complete, automatically collecting, fully AI-powered one-stop ecosystem**.

The project must stop treating every research increment as an independent destination. Every work item must directly advance one of these outcomes:
1. Complete and usable public dashboard.
2. Institution-wide operational/system/process intelligence.
3. Reliable, lawful, parallel source and tender collection.
4. Evidence-grounded AI analysis embedded in every workspace.
5. Cross-linked one-stop records and proposal outputs.

No unrelated deep research is to be started unless it resolves a named blocker or creates a measurable dataset/product deliverable.

## 1. Current-state inventory: what is already built

Status vocabulary:
- **IN-REPO:** code/data/docs exist in GitHub.
- **CI-VALIDATED:** current main has passed automated repository checks.
- **DEPLOYED:** exact commit is running on public production URL.
- **RUNTIME-VERIFIED:** browser/API behaviour was tested on that deployment.
- **DATA-VERIFIED:** records and provenance were checked against source/database.
- **OWNER-VALIDATED:** relevant competent process/system owner confirmed current-state facts.
- **NOT STARTED / BLOCKED / PARTIAL:** use literally; never promote a state by assumption.

### 1.1 Repository and delivery foundation

| Component | Current verified state | Gap |
|---|---|---|
| Canonical GitHub repository | IN-REPO; main HEAD at plan preparation: bba6480f653ace7b1104674125bee5ac81666df2 | Keep one canonical source of truth |
| Product Goal Baseline v2 | IN-REPO | Use as controlling scope |
| Product Charter / Project Plan / Continuity | Updated to point to v2 | Older sections still contain stale or contradictory technical status; reconcile |
| GitHub Actions validation | CI-VALIDATED; latest observed Run #702 success on HEAD | Add browser/API/integration test coverage |
| Dataset schemas and deterministic validators | IN-REPO; broad schema/test suite | Add cross-table and migration reconciliation |
| GitHub Pages / public dashboard assets | Existing app in repository | Exact production alias/commit and user-facing runtime need independent verification |

### 1.2 Dashboard and user experience

| Area | Current state | Remaining work |
|---|---|---|
| Executive Overview | IN-REPO | Denominator-aware metrics, truthful freshness and drill-down |
| Government Entities | IN-REPO; database API code exists | Verify deployment; full profile and relationship graph |
| Tender Intelligence | IN-REPO; database API code exists | Full category coverage, document viewer, lifecycle and issuer filters |
| Automation Opportunities | IN-REPO; hypotheses present | Evidence-linked process/system relationships and maturity states |
| Evidence Centre | IN-REPO | Source passage/page viewer, contradiction and review workflows |
| AI Research Assistant | UI/API code IN-REPO | Production deployment and private provider key/inference verification |
| Concept Note / Mini-DPR | Deterministic structured draft exists | AI-grounded drafting, full traceability and missing-input checks |
| Dataset loading | Browser loads a large dataset list using Promise.all; failure states are recorded | Runtime test every dataset; distinguish static JSON vs live database |
| Search/filter controls | Some module-level search and filters exist | Global search, consistent filters, multi-column sorting and pagination |
| Tooltips/help | Not comprehensively implemented/accepted | Universal hover/focus/click help and guided walkthrough |
| In-platform tender documents | Not accepted | Document metadata, viewer, versions and allowed cached text/files |
| Mobile/accessibility | Not accepted by end-to-end evidence | Responsive and keyboard/screen-reader acceptance |

### 1.3 Database, APIs and AI

| Component | Current state | Remaining work |
|---|---|---|
| Neon PostgreSQL | Provisioned; 15 tables in schema govai per repository continuity | Reconcile exact live counts with JSON snapshot and API |
| Initial migration | migrations/001_initial_schema.sql IN-REPO | Migration/recovery/backup tests |
| JSON-to-Postgres sync script | IN-REPO | Verify successful Actions run and idempotent reconciliation |
| Database sync workflow | Manual workflow_dispatch only | Safe schedule/event trigger only after sync correctness and cost limits |
| Health API | api/health.js IN-REPO | Verify on exact production deployment |
| Entity API | api/entities.js IN-REPO | Verify deployed query, Hindi search, filters, pagination and errors |
| Tender API | api/tenders.js IN-REPO | Verify deployed query, issuer join, filters and pagination |
| Assistant API | api/assistant.js IN-REPO | Verify provider, grounding, citations, logging, abuse controls and model behaviour |
| AI provider | Repository continuity says private AI_API_KEY missing; latest health status historically provider_not_configured | Recheck live deployment environment without exposing secret; do not assume AI is live |
| Retrieval | Basic SQL keyword retrieval code in assistant API | Improve hybrid retrieval only after deterministic baseline and evaluation corpus |
| Agents | Domain roles/sequence documented | Build auditable bounded workflows, not free-running autonomous agents |

### 1.4 Data and source collection

Historical verified snapshot in the v2 baseline / recent health checks: 86 institutions, 16 relationships, 251 sources, 216 evidence claims, 31 system observations, 15 process observations, 12 tender candidates, 5 opportunity hypotheses and 0 enabled source monitors. A prior database seed note records 246 sources. This 246 vs 251 difference must be reconciled as a data-sync/count-timing issue, not silently ignored. These counts are inventories, not completeness measures.

| Data universe | Current state | Gap |
|---|---|---|
| Institution registry | 86 database institutions in latest recorded health; legal reconciliation partial | Complete eligible universe and verified parentage |
| Sources | 251 health count vs 246 prior SQL seed snapshot | Reconcile, dedupe, classify and maintain |
| Evidence | 216 claims | Source/page/claim coverage and contradiction checks |
| Existing systems | 31 observations | Owner, capability, deployment status and coverage incomplete |
| Processes | 15 observations | Task/role/hand-off/approval/exception evidence incomplete |
| Opportunities | 5 hypotheses in DB health; JSON research includes hypotheses | Validated gaps absent; link to systems/processes and owner validation |
| Tenders | 12 candidates | Not complete tender universe; candidate lifecycle and document evidence pending |
| Procurement sources | MP Tenders, GeM, CPPP registered; disabled/manual review | Per-source access/issuer applicability and permitted feeds |
| Source watch | Manual workflow; metadata/hash watcher only | No unattended collector and no tender lifecycle crawler |
| Tender intake | Manual CSV/JSON workflow; review artifacts only | Does not fetch portals or publish canonical records |
| Daily source monitoring | 0 enabled monitors | Approved adapters, schedules, run ledger and alerts |

## 2. Product architecture to be delivered

### 2.1 Six layers

1. **Source and policy layer:** source register, terms/permission, official APIs/feeds, rate limits, schedule and publisher.
2. **Collection layer:** bounded parallel collectors, snapshots, document capture, retry/checkpoint, hash/diff.
3. **Evidence/data layer:** parsing, OCR where allowed, normalisation, entity resolution, deduplication, claims, provenance and review.
4. **Knowledge layer:** institutions, relationships, mandates, functions, processes, roles, systems, vendors, tenders, documents, opportunities and cross-links.
5. **AI layer:** intent resolver, retrieval, entity resolver, domain analysts, validators, contextual explainers, copilot and DPR composer.
6. **Experience layer:** public Hindi-first dashboard, global search, tables, details, visualisations, help/tooltips, document viewer, exports and guided narration.

### 2.2 Canonical relationship graph

Institution → Mandate/Function → Process → Task/Role → Existing System → Evidence → Friction/Control Question → Improvement Options → Validation → Opportunity.

Tender → Issuer Institution → Category/Technology Component → Tender Documents/Versions → Existing System/Capability → Related Process/Opportunity (only where evidence supports the relationship).

### 2.3 Data lifecycle

discovered → captured → parsed → candidate → evidence_supported → owner_validated → approved_for_pilot → piloted → deployed.

No automatic transition may skip human/evidence gates. AI extraction is a candidate, never the final verifier.

## 3. Detailed phased execution plan

Each phase must produce a commit, a testable artifact, an acceptance report and a continuity update. Independent workstreams can run in parallel, but each must use canonical IDs and avoid duplicate research.

### Phase 0 — Scope and technical truth freeze
**Status: PARTIAL / baseline committed.**

Tasks:
- [x] Product Goal Baseline v2 created.
- [x] Charter, Project Plan, README and Continuity reference the baseline.
- [ ] Audit all older documents for conflicting statements about database, hosting, AI, counts and dashboard state.
- [ ] Create one implementation status ledger (feature, code path, data source, deployment SHA, test, state, blocker).
- [ ] Reconcile Neon count (246 source seed) vs production health (251).
- [ ] Reconfirm canonical URL, deployment project, alias and deployed commit.

Acceptance: no contradictory current-state claims; every advertised feature maps to implementation and test evidence; exact deployed commit is known.

### Phase 1 — Production deployment and data integrity gate
**Status: NOT ACCEPTED; highest immediate priority.**

Tasks:
1. Inspect Vercel project/deployment configuration and exact production alias.
2. Identify latest successful production deployment and deployed Git SHA.
3. Deploy current main only through the verified project/authorized deployment path; do not create a different project or attach unrelated accounts.
4. Verify /api/health, /api/entities, /api/tenders and /api/assistant routes on production.
5. Verify static dataset URLs, HTTP status, JSON parsing and expected dataset counts.
6. Compare live Neon counts with canonical JSON and document exact discrepancies.
7. Verify database sync workflow prerequisites and run status. Dispatch a sync only if credentials/configuration are already present and the action is safe; never expose secrets.
8. Browser-test every workspace and capture real runtime results, not illustrative mock screenshots.
9. Fix Vercel access/deployment visibility issue (“couldn't open deployments”) by confirming the correct team/project context and deployment ownership; do not assume it is an application bug.

Acceptance:
- Production URL serves expected current commit.
- Health endpoint reports DB connected and real counts.
- Entity/tender APIs return bounded, correct records.
- Dataset failures are zero or visibly explained.
- Database and JSON snapshots reconcile or have an explicit, approved source-of-truth policy.
- Deployment access problem is diagnosed and resolved or recorded with exact blocker.

### Phase 2 — Dashboard usability and one-stop experience
**Status: PARTIAL UI; feature acceptance pending.**

Tasks:
1. Create consistent app shell: navigation, breadcrumbs, global search, language, help, data freshness and status.
2. Build universal tooltip/help component supporting hover, keyboard focus and click; every metric, button, filter, field, status, chart and acronym gets authored explanation.
3. Add module-level “What is this page?” AI explanation and static fallback help.
4. Add guided Hindi/English walkthrough per workspace; transcript first, user-triggered audio, pause/stop, no autoplay.
5. Implement global search across entities, systems, processes, tenders, evidence, vendors and opportunities.
6. Standardise table engine: sort ascending/descending, multi-column sort, search, filters, date range, reset, pagination, result counts and stable sorting.
7. Add detailed record drawer/page with provenance, as-of date, confidence, verification state, relationships and change history.
8. Add consistent loading, empty, error, stale, partial-data and retry states.
9. Add document viewer for permitted PDFs/text, page/section references and version navigation.
10. Add exports (CSV/XLSX/PDF) only where permitted and preserve provenance.
11. Accessibility and responsive tests: keyboard-only, focus order, contrast, semantic labels, mobile/tablet/desktop.

Acceptance: task-based browser tests for every workspace; all meaningful controls explained; sort/filter/search correct; no silent errors; document and record details work; accessibility checks pass.

### Phase 3 — Institution universe and registry completion
**Status: PARTIAL research and crosswalks.**

Tasks:
1. Define eligible institutional denominator and taxonomy; preserve source-specific counts separately.
2. Reconcile GAD Allocation Rules/Schedule, effective amendments, portfolio orders and official entity creation/merger/rename instruments.
3. Reconcile departments, ministries/portfolios, HODs, directorates, commissionerates, attached/subordinate offices, district/division/field offices.
4. Expand to corporations, nigams, boards, mandals, PSUs, authorities, commissions, statutory/autonomous bodies, missions, societies and other eligible bodies.
5. Capture legal form, owner/control, parentage, reporting, audit grouping, jurisdiction, aliases, effective dates and sources as distinct fields.
6. Build entity profile and hierarchy pages.
7. Maintain unresolved identity/parentage queue; never force a match.
8. Run independent sector batches in parallel (administrative departments; finance/revenue; infrastructure/energy; health/education; agriculture/rural; urban/transport; industry/MSME; social sectors; corporations/boards/PSUs), then reconcile IDs.

Acceptance: each entity has source-backed identity or explicit candidate status; duplicate/alias tests pass; coverage denominator and unresolved rows are visible; no directory count is represented as legal total without primary evidence.

### Phase 4 — Existing system and vendor/capability intelligence
**Status: PARTIAL; 31 recorded observations, not full inventory.**

Tasks:
1. Collect public evidence from NIC MP, MPSeDC, department/PSU/board portals, annual reports, RFPs, tenders and official manuals.
2. For each system record: owner, operator/vendor if public, purpose, modules, user/office coverage, deployment status, version/date, hosting where public, integrations, contract/AMC evidence, support and confidence.
3. Distinguish planned, announced, pilot, training, operational, legacy, discontinued and unknown.
4. Link systems to canonical entities and process observations.
5. Build capability matrix and overlap/duplicate analysis.
6. Maintain system-owner validation queue for facts that public sources cannot establish.
7. Map shared platforms vs entity-specific systems; do not infer a system-of-record from a public link.
8. Use sector batches in parallel and reconcile common vendors/platforms.

Acceptance: system profiles and crosswalks traceable; deployment/ownership status not inferred; every proposed improvement has existing-system check.

### Phase 5 — Process and internal operations intelligence
**Status: PARTIAL; 15 process observations and research hypotheses.**

Tasks:
1. Create process taxonomy covering administration, finance, HR, procurement, legal, audit, records, assets, projects, inspections, maintenance, planning, reporting, coordination and management.
2. Map recurring day/week/month/quarter/year/event-driven processes.
3. Record task, role family, input, output, system, handoff, approval, exception, evidence, frequency and unknown fields.
4. Map secretariat, HOD, field office, corporation, board and PSU differences.
5. Build process-to-system-to-entity relationship records.
6. Separate documented process from actual current practice.
7. Create owner-validation questions and aggregate/non-identifying validation templates.
8. Prioritise processes by evidenced volume/criticality/repetition/risk only when data exists; do not invent scores.

Acceptance: process records are source-linked and structured; unverified elements remain unknown; no named employee or sensitive case data; owner validation status is explicit.

### Phase 6 — Opportunity and solution intelligence
**Status: HYPOTHESES only; validated operational gaps not established.**

Tasks:
1. For each process, identify evidence-backed friction/control question.
2. Compare options in order: no change; SOP/process simplification; existing-system configuration; integration; rules/workflow; RPA; BI/analytics; ML; document AI; GenAI; agentic AI.
3. Record rationale, prerequisites, risks, human approvals, data classification, dependencies and measurable KPI baseline.
4. Detect overlap with existing systems and current procurements.
5. Assign lifecycle: candidate, evidence-supported, owner-validated, pilot-approved, piloted, deployed.
6. Generate opportunity profiles with evidence links and explicit unknowns.
7. Keep speculative ideas in a separate hypothesis register.

Acceptance: no opportunity labelled verified without evidence and appropriate owner validation; every recommendation explains why AI is or is not needed.

### Phase 7 — Procurement and tender intelligence
**Status: PARTIAL taxonomy/manual intake; 12 candidates in latest recorded DB health; automated source monitoring disabled.**

Tasks:
1. Define full procurement category taxonomy, with technology-bearing flag and multi-tag components.
2. Preserve issuer's original category and add Observatory category.
3. Review source-specific access and issuer applicability for MP Tenders, GeM, CPPP and direct entity portals.
4. Establish documented public API/export/approved feed or other permitted access route for each source; no CAPTCHA/session/auth bypass.
5. Implement source-specific collectors only after approval.
6. Capture tender metadata, issuer, reference, category, scope, value, eligibility, dates, lifecycle, corrigenda, pre-bid clarifications, documents, award/AOC and contract details where public.
7. Resolve issuer against canonical entity registry.
8. Deduplicate cross-posted notices without losing source provenance.
9. Download/cache only where terms and copyright permit; otherwise preserve allowed metadata/extract and official reference.
10. Parse PDFs/BOQs/RFPs with source page/section spans; validate extracted fields.
11. Build full tender detail page and in-platform document viewer; external source is provenance/fallback, not the main reading experience.
12. Build corrigendum/version comparison, expiry/status recheck and daily category/issuer digest.
13. Link tenders to systems/processes/opportunities only with evidence and reason.

Acceptance: all tender facts have source/date/status; current/closing status rechecked; document/version completeness shown; category coverage disclosed; no claim of all tenders beyond measured source coverage; no bid actions.

### Phase 8 — Source orchestration and bounded parallel ingestion
**Status: NOT OPERATIONAL; 0 enabled monitors.**

Tasks:
1. Audit every row in data/sources.json and procurement_source_assessments.json.
2. Assign source policy state: disabled, manual_review_only, approved_public_api, approved_bulk_download or approved_scheduled_fetch.
3. Record access permission, terms, rate limits, attribution, caching, data class, owner and review date.
4. Build central orchestrator and source adapters.
5. Partition work by source/domain and bounded batches; use concurrency caps, timeouts, retries/backoff and rate limits.
6. Add idempotency, run IDs, checkpoints, resume, dead-letter queue and per-source error state.
7. Store immutable snapshots/hash and incremental changes where allowed.
8. Run parser/classifier workers in parallel after collection; preserve source and page/section provenance.
9. Add duplicate and conflict detection.
10. Route candidates to review; do not auto-publish AI-extracted or ambiguous records.
11. Add daily run ledger: checked, changed, unchanged, skipped, blocked, failed, parsed, review-pending and published.
12. Add dashboard source-health and freshness views.
13. Only schedule sources with documented permission and stable permitted access path.

Acceptance: test with approved sample feeds; duplicate/retry/restart tests pass; source policy enforced; run ledger truthful; no unauthorised crawling. “Maximum parallel” is measured throughput within source limits, not unlimited workers.

### Phase 9 — Real AI and contextual copilot
**Status: API/UI code in repo; provider secret and production inference not confirmed.**

Tasks:
1. Verify deployed environment configuration privately; never expose API keys.
2. Choose provider/model by verified availability, privacy terms, quota, latency and cost; do not promise zero-cost API.
3. Implement provider-neutral adapter server-side.
4. Build retrieval baseline from PostgreSQL full-text search; add vector/hybrid retrieval only after evaluation demonstrates benefit and hosting supports it.
5. Return structured answer, cited evidence/source IDs, source dates, confidence and unknowns.
6. Implement contextual AI actions: explain page, explain record, summarise tender, compare systems, map process, assess automation options, prepare briefing.
7. Add prompt-injection defence for web/PDF content, input limits, rate limiting, timeout/retry and safe fallback.
8. Log run ID, provider/model, prompt/workflow version, retrieved evidence, status and latency; avoid logging sensitive content.
9. Create Hindi/English evaluation set and expected evidence.
10. Test citation entailment, entity ambiguity, contradiction handling, hallucination, unsupported number, prompt injection, rate limit and provider failure.
11. Keep AI features visibly disabled or clearly marked when provider is unavailable.

Acceptance: real production Hindi/English queries return evidence-grounded answers; citations resolve to retrieved records; no fabricated claims; logs and failure states work; security/cost tests pass.

### Phase 10 — Mini-DPR and executive outputs
**Status: deterministic composer exists; AI-assisted end-to-end acceptance pending.**

Tasks:
1. Select institution, process, systems, evidence, opportunity and relevant tender signals.
2. Build source-linked problem statement and current-state summary.
3. Compare solution alternatives and explain why selected option is proportionate.
4. Add architecture, implementation phases, governance, security/privacy, change management, procurement route, risks and dependencies.
5. Include baseline/KPI/benefit/cost only when evidenced; otherwise show explicit input placeholders.
6. Generate Concept Note, preliminary Mini-DPR and executive brief in Hindi/English.
7. Maintain draft version, source set and human review status.
8. Export Markdown/PDF/DOCX only after rendering tests.

Acceptance: each factual section traceable; assumptions/missing inputs visible; no implied government endorsement or approval; output reproducible.

### Phase 11 — Security, resilience, cost and governance
**Status: design constraints documented; complete release audit pending.**

Tasks:
- Secret scanning and least-privilege GitHub/Vercel permissions.
- Public-data-only guardrail for public AI.
- Input/output sanitisation, prompt-injection defence, rate limiting and abuse controls.
- Database migration, backup, restore, export and retention checks.
- Dependency and supply-chain review.
- Source-policy compliance and document copyright review.
- Error monitoring and operational runbook.
- GitHub Actions/Vercel/Neon quota and cost monitoring; no paid dependency by default.
- Accessibility and privacy review.
- Clear independent research disclaimer.
- Separate future government operational platform approval path.

Acceptance: security/privacy/source policy and recovery checks pass; no secrets or restricted data exposed; failure modes documented.

### Phase 12 — Statewide release and continuous operations
**Status: NOT STARTED as complete release.**

Tasks:
1. Establish eligible institutional denominator.
2. Publish coverage matrix by department/entity/sector and data maturity.
3. Publish source coverage and limitations.
4. Complete user task-based acceptance across desktop/tablet/mobile.
5. Produce a release dossier: features, data coverage, AI evaluation, source policy, security, deployment SHA, known limitations and backlog.
6. Operate daily/weekly monitoring only for approved sources.
7. Review failed/stale sources and open validation queues.
8. Expand sectors and processes in parallel bounded batches.
9. Pilot recommendations only after owner validation and formal approval.

Acceptance: all Definition-of-Done gates in Product Goal Baseline v2 pass; public release status and limitations are explicit.

## 4. Parallel workstream design

Run these independently where dependencies permit; reconcile at integration gates.

| Workstream | Output | Depends on |
|---|---|---|
| W1 Production & database | Verified deploy, API, DB reconciliation | Access to existing project/config |
| W2 Dashboard UX | Tooltips, search, sort, filters, details, document viewer | Stable UI/data contracts |
| W3 Institution registry | Entity batches and relationship crosswalks | Canonical IDs/source evidence |
| W4 Existing systems | System/vendor/capability records | Institution IDs |
| W5 Process intelligence | Process/task/role/approval observations | Entity/system IDs |
| W6 Tender intelligence | All-category tender records and technology tags | Source access + entity IDs |
| W7 Ingestion platform | Source adapters, orchestrator, run ledger | Source permission registry |
| W8 AI assistant | Retrieval, contextual tools, evaluations | Stable DB/API/evidence IDs |
| W9 Mini-DPR | Evidence-grounded proposal outputs | W3-W8 data relationships |
| W10 Governance/QA | Security, privacy, policy and acceptance | All release candidates |

Parallel execution must not mean duplicate workers collecting the same source or multiple agents editing the same canonical files without coordination. Use separate branch/workstream outputs and one integration/reconciliation step.

## 5. Dependency order and critical path

Critical path:
1. Production truth and DB/data reconciliation.
2. Stable data/API contracts and runtime.
3. UX and data detail patterns.
4. Entity/system/process/tender cross-linking.
5. Approved ingestion adapters and run ledger.
6. Grounded AI retrieval and contextual workflows.
7. Mini-DPR integration.
8. Statewide coverage and release dossier.

Can run in parallel after baseline: entity sector research, system research, process taxonomy, source access review, tender category taxonomy, tooltip content inventory, AI evaluation dataset preparation.

Do not start high-volume ingestion before source permission gates. Do not start broad AI agent orchestration before retrieval and evidence quality. Do not claim full DPR automation before data relationships and grounding work.

## 6. Immediate next execution checkpoint

**Restart from Phase 1 — Production deployment and data integrity gate.**

Exact ordered actions:
1. Re-read current CONTINUITY.md tail and verify main HEAD.
2. Inspect latest Vercel project/deployment using connected account context; identify the exact project/team and production alias.
3. Verify deployment SHA against current main.
4. If current main is not deployed, deploy through the existing verified project only.
5. Test /api/health, /api/entities, /api/tenders and /api/assistant plus static data endpoints.
6. Verify actual AI environment state without printing secrets.
7. Reconcile live database counts against repository JSON and the 246/251 source discrepancy.
8. Verify whether the manual DB sync workflow has run successfully; if not, check secret presence through workflow outcome, never reveal secret.
9. Run browser acceptance smoke test and log failures.
10. Update this plan and CONTINUITY.md with exact results, commit SHA, run IDs and unresolved blockers.

**Do not start Phase 2 feature work until the deployment/data truth is established**, except independent documentation/UX inventory preparation that does not change production behaviour.

## 7. Status ledger template

Every execution increment must append/update:

| Field | Required value |
|---|---|
| Phase/workstream | Stable identifier |
| Goal | One measurable outcome |
| Files/data changed | Exact paths |
| Commit | Exact SHA |
| CI | Run number, result |
| Deployment | URL and deployed SHA or not deployed |
| Runtime test | Exact endpoints/browser flows and result |
| Data result | Counts, source dates, discrepancy |
| AI result | Provider/model state and evaluation |
| Source policy | Access state and permission evidence |
| Acceptance | Pass/fail with evidence |
| Blocker | Exact blocker, owner/action |
| Next action | One executable next step |

No generic “completed” status without evidence. A commit is not a deployment; CI is not browser QA; source registration is not source monitoring; candidate extraction is not verification.

## 8. Non-goals and anti-drift rules

- No narrow legal/process deep dive unless it resolves a named product blocker or supplies a measurable record.
- No duplicate source inventories; enrich canonical data/sources.json.
- No generic AI use-case inflation without process evidence.
- No tender-only project drift; Engine A remains primary.
- No IT-only tender universe; all permitted categories are classified and technology components tagged.
- No unlimited crawling, CAPTCHA bypass, session/auth bypass or unauthorised automation.
- No claims of complete statewide coverage without a verified denominator.
- No claims of AI live without production provider test.
- No external links as substitute for in-platform tender/document intelligence where hosting/extraction is permitted.
- No separate production employee assistant on the public research platform.
- No paid browser automation/TinyFish or paid infrastructure as default.
- No repeating audits without a concrete decision or artifact.

## 9. Release definition of done

The Observatory may be described as complete only when:
- Dashboard is publicly accessible at the correct URL and deployed SHA is verified.
- All workspaces operate, with self-explanatory UI, tooltips, global search, sort/filter/pagination, details and document experience.
- Every record has provenance, freshness and maturity state.
- Institutional denominator and coverage are transparent.
- Existing systems/processes/roles/opportunities are cross-linked and appropriately validated.
- Permitted tender universe is collected and classified, with technology view, documents/version/corrigenda and coverage limitations.
- Approved source collectors operate with bounded parallelism, checkpoint/retry, dedupe and truthful run ledger.
- AI is actually integrated in production and passes evidence-grounding/security/Hindi-English evaluations.
- Mini-DPR outputs are source-linked and clearly disclose assumptions.
- DB migration/backup/export/recovery, security, privacy, accessibility and performance tests pass.
- A release dossier lists exact coverage and remaining limitations.

---

## 10. Change control

This plan is subordinate only to the canonical Product Goal Baseline v2. Any scope change must explain:
1. Which original objective it serves.
2. Whether it is primary mission, supporting tender mission, platform enabler or explicitly out of scope.
3. Expected measurable output.
4. Data/source dependency and permission.
5. Acceptance test.
6. What work it replaces or defers.

If no measurable contribution exists, do not add the work.

**End of Master Execution & Completion Plan v1.0.**


---

## Execution checkpoint 1 — Production/database verification (26 December 2026)

### Verified results
- Vercel project: `mp-govai-opportunity-observatory`, project ID `prj_ubCmRfissr8wAZr0aj2EJf2pdNrL`, Hobby team `manish91082-1603`.
- Production alias: `https://mp-govai-opportunity-observatory.vercel.app`.
- Latest production deployment at inspection: READY, deployment `dpl_HcRGFEE68BQ42vE7ahrc1q5GHYuD`, commit `0caaef8f237e9dbeb02def475e2d37b5d42353f3`. The newer commits through `f702347163993dd80d0892635f6f63f809311abd` were documentation-only plan links; no application code changed after the deployed commit. No app-code deployment gap was found.
- Production `/api/health`: HTTP 200, database connected.
- Production `/api/entities?limit=2`: HTTP 200, 86 total institutions, records returned.
- Production `/api/tenders?limit=2`: HTTP 200, records returned.
- Production homepage: HTTP 200; current app HTML includes live PostgreSQL entity/tender explorers and AI Assistant UI.
- Neon project `bold-cake-45013752`, PostgreSQL 17, main branch ready, 15 govai tables; migrations 001 and 002 applied.
- SQL counts: 86 institutions, 16 relationships, 251 sources, 216 evidence claims, 31 systems, 15 process observations, 12 tenders, 5 opportunity hypotheses, 0 enabled sources.
- All 251 source records are `manual_review_only`; none are scheduled/automatically monitored.
- `govai.ingestion_runs` has 0 rows; `govai.ai_runs` has 0 rows.
- Source count discrepancy is now explained: 246 was an earlier seed snapshot; current live PostgreSQL and health API agree at 251. Treat 251 as current count, but still reconcile the five-row delta to the exact GitHub JSON snapshot/seed history before declaring full data sync accepted.
- AI status from production health: `provider_not_configured`. No production model inference is active. Do not describe AI assistant as live.
- The public homepage contains stale copy in the Mini-DPR section claiming no connected AI/secure backend, despite the API/backend code existing; update this copy only after provider state is resolved. Other labels also call the explorer "technology tender" while product scope requires all-category tender classification plus technology lens.

### Phase 1 status
**PARTIAL — core deployment/API/database connectivity verified.** Remaining gates:
1. Verify the five-source JSON/DB discrepancy and successful database sync workflow evidence.
2. Configure a provider key privately in Vercel only if user supplies/authorizes it; never ask to paste it in chat or commit it.
3. Verify actual production assistant inference and Hindi/English grounding tests after provider configuration.
4. Run complete browser acceptance, not just HTTP smoke checks.

### Immediate parallel-safe next work
- Start Phase 2 UI acceptance and fixes that do not depend on model inference: universal help/tooltips, sorting, global search, accessible detail patterns, truthful UI copy and status states.
- Continue bounded entity/system/process/tender research workstreams using existing canonical IDs, but do not enable unattended collection until source permissions are documented.
- Do not dispatch database sync until exact workflow/secret prerequisites and current source snapshot reconciliation are verified.


---

## Execution checkpoint 2 — Phase 2 global search (26 December 2026)

- Implemented cross-workspace, read-only global search over public snapshot datasets: departments, institutions, tenders, sources, digital-system observations, statewide process observations and evidence claims.
- Requires two characters, matches all query terms, escapes rendered values, caps results at 12 and opens the relevant workspace. Ctrl/Cmd+K focuses search; Enter opens first result; Escape closes results.
- Explicitly snapshot-only, not complete live-DB search or AI semantic search.
- Evidence results filter the evidence table; entity/tender/source/process/system results route to the relevant workspace.
- Responsive styling and accessible input/listbox labelling added.
- Phase 2 remains IN PROGRESS pending browser acceptance, detail/accessibility patterns, sorting/pagination and full workspace regression checks.


### Phase 2 validation finding — CI #709
- Dataset validation and all 233 Python tests passed.
- JavaScript syntax check failed because the global-search insertion contained a literal escaped newline before `function speakDemo`. The same patch also had an over-escaped whitespace regex.
- Both are corrected in the follow-up commit. Do not call Phase 2 increment accepted until CI passes.


### Phase 2 validation correction — CI #710
- Dataset validation and all 233 Python tests passed.
- JavaScript syntax check identified remaining literal escaped newline separators in the click and search event-listener insertion. These are corrected in this commit. Acceptance remains gated on the next CI run.


### Phase 2 validation correction — CI #711
- Dataset validation and all 233 Python tests passed.
- JavaScript syntax check found one final literal escaped newline before the existing live database refresh listener. It is corrected in this commit. Awaiting CI confirmation.


### Phase 2 acceptance checkpoint — 26 December 2026
- Final validation run #712 succeeded: dataset validation, all 233 Python tests, and JavaScript syntax checks passed.
- Production Vercel deployment is READY on commit `7c76fd743979ea7874252a8f92aad11d49c120d2`.
- Production smoke checks: homepage HTTP 200; deployed `assets/js/app.js` HTTP 200 and contains global search implementation; homepage contains search input and result panel; `/api/health` HTTP 200 with Neon database connected.
- Phase 2 increment accepted: global snapshot search is deployed. This does not mean the full Phase 2 is complete; browser interaction/accessibility, detail patterns, sorting/pagination and broader workspace acceptance remain open.
- AI provider remains unconfigured; no AI inference claim is made.


---

## Execution checkpoint 3 — Phase 2 table usability (26 December 2026)

- Added reusable accessible column sorting and pagination to primary institution, institution-coverage, institution-review queue, tender, source, evidence, live institution, live tender, process-evidence, Department Enquiry compliance and statewide system-coverage tables.
- Page sizes: 10, 25 and 50. Column sorting supports mouse and keyboard; pagination controls expose disabled states and row counts.
- Source directory no longer silently truncates results at 50; all filtered source rows are available through pagination.
- Reconciled the earlier five-source discrepancy: current canonical `data/sources.json` has 251 unique source IDs and Neon `govai.sources` has 251 rows / 251 unique IDs. Current JSON and DB counts also agree for institutions (86), relationships (16), claims (216), systems (31), tenders (12), and opportunity hypotheses (5). Process observations: 6 statewide + 9 process-surface inputs = 15 DB records.
- This confirms row-count and unique-key agreement, not complete field-by-field semantic equivalence.
- Awaiting CI and production acceptance for this UI increment.


### Phase 2 acceptance checkpoint 2 — table usability (26 December 2026)
- Final validation run #719 SUCCESS: dataset validation, 233 Python tests and JavaScript syntax checks passed.
- Production deployment READY on the current `main` head. Production homepage HTTP 200; deployed application JS HTTP 200 and contains the sorting/pagination implementation; production health endpoint HTTP 200 with Neon connected.
- Primary research tables now have sortable columns and pagination (10/25/50 rows), with keyboard-operable column headers and row counts. Live entity and tender tables are wired to re-apply pagination after API refresh.
- Source directory exposes all filtered source records through pagination instead of silently capping the rendered set at 50.
- Exact source-count discrepancy from the earlier checkpoint is resolved: current GitHub source snapshot and Neon sources both contain 251 unique IDs. Other key row counts align as documented in Execution checkpoint 3. This is row-count/key agreement, not full row-by-row field equality.
- Phase 2 remains IN PROGRESS: complete interactive browser testing on desktop/mobile, record-detail panels, contextual help/tooltips, and accessibility/regression acceptance are still open.


### Phase 2 execution checkpoint 3 — record details and evidence traceability (26 December 2026)
- Implemented read-only detail panels for institution/entity, technology tender, source registry record and evidence claim records.
- Main institution, tender, source and evidence tables expose keyboard-accessible detail triggers. Live Neon institution and tender tables also expose detail views using their returned record payloads.
- Detail panels surface record identity, status, verification, scope limitations, dates, source URLs and exact linked evidence/source/system/tender records where explicit IDs or exact source URLs exist. Unresolved links remain unresolved; no fuzzy relationship is promoted.
- Added responsive dialog layout, Escape/backdrop/close interactions, focus target and keyboard activation.
- CI run #721 SUCCESS: dataset validation, all 233 tests and JavaScript syntax passed.
- Production deployment READY for commit `d2a231adf1cbde02ca4382d527e14f7d5eec215f`; homepage and JS asset HTTP 200; detail panel and handlers present in deployed assets. Health API HTTP 200; Neon connected; institution and tender APIs HTTP 200.
- This is a read-only evidence-detail increment, not a write workflow, legal verification, government integration or owner approval.
- Phase 2 remains IN PROGRESS pending browser interaction/accessibility testing, coverage of additional institutional/system/process tables, and complete regression acceptance.


### Phase 2 execution checkpoint 4 — evidence quality and relationship audit (26 December 2026)
- Added `data/evidence_quality_audit.json` and deterministic generator `scripts/audit_evidence_quality.py`. CI now checks that the committed audit exactly matches current source datasets; six dedicated regression tests cover exact URL matching, broken foreign keys, unlinked sources, duplicate URLs and non-promotion rules.
- Added an Evidence Quality & Relationship Audit panel to the Evidence Centre with claim/source matching, broken-reference counts, source records lacking relationship rows, duplicate exact URL groups, evidence-grade distribution, relationship-status distribution and explicit interpretation.
- Snapshot audit: 251 source records; 216 evidence claims; 246 source relationship records; 216/216 claims have an exact source URL match; 0 broken relationship references across source/claim/entity/system/tender IDs.
- Five source records have no source_relationship record. Three exact duplicate URL groups are flagged for human review; no source records are merged.
- All 216 claims carry `review_required=true`; this is a review queue flag, not a false-claim determination. All 12 tender records remain unverified. All 18 opportunity hypotheses remain discovery-only and 0 workflow gaps are confirmed.
- No source monitoring is enabled. No claim, tender, entity, relationship or opportunity status was promoted by this audit.
- CI #725 SUCCESS: evidence audit snapshot check, dataset validation, 239 Python tests and JavaScript syntax passed.
- Production deployment READY for `4322935b6027531e7f4d6f57fbda9aa0a5ee7dcc`; homepage, application JS and evidence audit JSON each returned HTTP 200; panel and renderer are present in deployed assets.
- Phase 2 remains IN PROGRESS. Remaining acceptance work: actual browser interaction and accessibility tests, detail panels for remaining system/process/role/policy tables, contextual Hindi help, and full workspace regression.

### Phase 2 execution checkpoint 5 — extended record-detail coverage (26 December 2026)
- Extended accessible read-only detail dialogs to nine further record types: digital systems, processes, role families, role-responsibility mappings, policy controls, Department Enquiry/CCA controls, system relationships, system responsibility layers and system coverage observations.
- Added accessible detail buttons to the relevant lists and tables; details retain evidence/source IDs, verification state, human authority and data-security boundaries, and unresolved relationships.
- No inferred joins, owner confirmations, verification promotions or system write actions.
- CI #727 SUCCESS: evidence audit snapshot check, dataset validation, JavaScript syntax and 245 Python tests passed (six new detail-coverage tests).
- Production READY on `d8db192b2b920e2dd824c0af6a36b566262c35e7`; homepage and JS HTTP 200; all nine new detail types and triggers present in deployed JS.
- Phase 2 remains IN PROGRESS pending actual browser interaction/accessibility checks, contextual Hindi help and full workspace regression.

### Phase 2 execution checkpoint 6 — contextual bilingual workspace help (26 December 2026)
- Added collapsible Hindi/English interpretation guides to all seven workspaces (overview, entities, tenders, opportunities, evidence, assistant and studio).
- Guides explain status/evidence maturity, registry and tender limitations, hypothesis versus confirmed gap, exact-linkage limitations, AI availability, human authority and restricted-data boundaries.
- Native details/summary control is keyboard accessible; copy is escaped before rendering and follows the language toggle.
- CI #729 SUCCESS: evidence-audit freshness, dataset validation, JavaScript syntax and 250 Python tests passed (five new help tests).
- No data, verification, source monitoring, opportunity or procurement status was changed.
- Phase 2 remains IN PROGRESS pending deployed smoke verification, actual browser interaction/accessibility and full regression.

### Phase 2 execution checkpoint 7 — production API smoke and documentation reconciliation (26 December 2026)
- Revalidated canonical production alias and commit-specific deployment: /api/health, /api/entities and /api/tenders return HTTP 200.
- Neon health response reports connected; current counts: 86 institutions, 16 relationships, 251 sources, 216 evidence claims, 31 systems, 15 process observations, 12 tenders, 5 opportunity hypotheses and 0 enabled source monitors. AI provider remains unconfigured.
- README's 25 Dec static-only corrective-audit paragraph was marked historical/superseded in part and replaced with current API-backed reality and limitations.
- Existing open browser tab was last opened 25 Dec and contains an older 75-dataset static snapshot; it is stale-tab evidence only. The available browser connector is read-only, so live click/reload/accessibility tests are not claimed.
- Recent Vercel runtime query returned no error/fatal entries; this is a bounded log check only.
- Phase 2 remains IN PROGRESS pending fresh-browser interaction/accessibility/responsive acceptance.

### Phase 2 execution checkpoint 8 — production API query/filter/pagination smoke (26 December 2026)
- Sampled production API query behaviour: entity search (finance) total 6; entity type filter (department) total 55; tender search (SAP) total 3; tender lifecycle filter (unknown) total 10. All returned HTTP 200 with expected record arrays and counts.
- Entity and tender offset=5 requests returned the next five records, confirming sampled server-side pagination contract.
- This is API-level smoke only. It does not certify browser controls, configurable sort, complete result traversal, responsive/accessibility behaviour or data completeness.
- Source inspection found tender table rows still expose external official-portal links. This is a known product mismatch with the one-stop in-platform experience. A future correction must preserve provenance but avoid routine navigation away; actual tender documents are not yet comprehensively archived/viewable in-platform.
- Phase 2 remains IN PROGRESS. Next: internal tender detail/evidence presentation, explicit archived-document availability state, then fresh-browser interaction acceptance.

### Phase 2 execution checkpoint 9 — internal tender detail/provenance presentation (26 December 2026)
- Removed external portal navigation from live tender table rows; the row now directs users to the Observatory's internal record details.
- Preserved official source URL as non-clickable provenance metadata in tender detail, retained linked evidence/source/lifecycle observations, and added an explicit archived-document availability field with a conservative not-archived default.
- Added five regression tests for no external tender-row navigation, provenance retention, archive-state disclosure, evidence/source/lifecycle linkage and DB-backed table loading.
- This does not implement a tender document archive, PDF viewer, attachment/corrigendum ingestion or full-text search. Those remain future requirements and are not represented as complete.
- Phase 2 remains IN PROGRESS pending CI/deployment and fresh-browser interaction/accessibility acceptance.

### Phase 2 execution checkpoint 9a — corrective follow-up after CI failure (26 December 2026)
- CI #733 exposed one remaining external tender link inside the detail dialog. The table-row correction alone was incomplete.
- Removed that residual anchor and retained the official URL as escaped, non-clickable provenance text. Regression test already asserts absence of outbound anchor.
- Do not mark this checkpoint accepted until the corrective commit's CI and production deployment are verified.

### Phase 2 execution checkpoint 10 — tender document archive metadata surface (26 December 2026)
- Added read-only /api/tender-documents?tender_id=... over existing govai.tender_versions. It returns metadata and a conservative content-availability indicator, never a public document URL.
- Tender detail now loads and displays the manifest in-platform; empty archive state explicitly says no archived document metadata is registered.
- No external portal scraping, CAPTCHA bypass, fabricated documents or unsupported archive claims.
- Added five regression tests covering read-only endpoint, tender ID requirement, metadata-only response, UI integration and honest empty state.
- This does not implement document ingestion, object storage, OCR/full-text search, PDF viewing or corrigendum extraction. Those remain open until permitted source access and storage design are established.
- Acceptance pending CI and production smoke.

#### Checkpoint 10 acceptance result
- CI #735 SUCCESS; all workflow validation stages passed.
- Vercel deployment for commit 4d749ee is READY.
- Production health: HTTP 200, database connected. Tender document manifest endpoint: HTTP 200 with explicit empty response for a deliberately nonexistent test ID. Deployed JS includes the manifest integration.
- No document/tender was created or fabricated. This accepts only the metadata manifest surface; document storage, ingestion, OCR, viewer and full-text search remain open.

### Phase 2 execution checkpoint 11 — server-side tender sorting (26 December 2026)
- Added allowlisted API sorting for recency, title ascending/descending, deadline ascending/descending, issuer and lifecycle status.
- Added a labelled selector to the live Tender Explorer; changing it reloads the live database API.
- Ordering expressions come from a fixed allowlist, not arbitrary user input.
- Added four regression tests. Production sort-mode smoke, CI and deployment verification are pending.
- Browser end-to-end acceptance and tender document ingestion/viewer remain open.

### Phase 2 execution checkpoint 12 — tender result pagination (26 December 2026)
- Added 25-row server-backed pagination with Previous/Next and accessible page indicator.
- Search, status filter and sort reset the offset to page one; navigation uses existing API limit/offset bounds.
- Added five regression tests for API parameters, controls, handlers, reset behaviour and server bounds.
- Browser end-to-end acceptance remains open. CI and deployment verification pending.

#### Checkpoint 12 CI finding and correction
- CI #738 failed one pre-existing sorting test that asserted the old event-listener implementation. The sort handler now resets page offset to zero before reloading; all five pagination-specific tests passed and 268 other tests passed.
- Updated the stale test to assert the new intended handler. No production code was changed to silence the failure.
- Rerun CI before acceptance.

#### Checkpoint 12 acceptance result
- CI #738 failed due to one stale sort-handler assertion; pagination-specific tests passed. Updated assertion to reflect reset-offset-and-reload semantics.
- CI #739 SUCCESS.
- Vercel production deployment for 14bbb04 READY; homepage and JS HTTP 200.
- Seven production sort modes returned HTTP 200. Limit=5, offsets 0 and 5 returned distinct records for the current 12-row dataset.
- This is production API/asset verification, not full browser end-to-end acceptance. Phase 2 remains open.

### Phase 1 execution checkpoint 13 — P1 institutional registry controls (26 December 2026)
- Added IGOD category filtering and deterministic name/category/status sorting to the existing 67-record P1 verification queue.
- The controls operate only on directory candidates and do not infer legal entity status, ownership or parentage.
- Added five regression tests for category coverage, accessibility, filtering, sorting and event wiring.
- No source data or legal classifications were changed. CI and production verification pending.

#### Checkpoint 13 acceptance result
- CI #741 SUCCESS.
- Vercel production deployment for 8a5f7ea READY; production homepage and app.js HTTP 200; deployed JS includes P1 category filter and sort.
- Accepted only as review UX. No data status or legal classification was promoted.
- 67 P1 rows remain directory candidates; among 136 IGOD memberships, 2 have exact entity-name candidates and 134 remain unmatched. Next substantive work: evidence-backed identity and parentage resolution, not more UI polish.

### Phase 1 execution checkpoint 14 — full IGOD membership explorer and relationship evidence (26 December 2026)
- Full 136-row IGOD raw membership explorer now supports filters across all nine observed directory categories and deterministic sorting by name, category and parent-relationship status.
- Browser loader now includes all 82 existing relationship-to-membership reconciliation observations. Membership table and summary expose linked observation counts and reconciliation outcomes.
- Audit: 82 observations = 74 exact membership-ID links reused + 1 single-suffix candidate pending manual review + 7 detail-only unmatched. 75 rows carry a membership/candidate link. This is directory relationship evidence only, not legal parentage certification.
- Seven unmatched rows remain separate; no fuzzy merge, auto-creation, ownership inference or legal-status promotion.
- Eight regression tests added for complete category coverage, accessible controls, filtering, sorting, loader inclusion and relationship status safeguards.
- CI and production runtime verification pending.

#### Checkpoint 14 validation and deployment status
- Initial CI #743 failed five tests, revealing missing HTML controls and JavaScript state/event wiring. These defects were fixed in follow-up commits, not waived.
- CI #745 passed on main commit f8e22163010566f3709e738d35cdf018430907ae. Eight new IGOD explorer regression tests plus the existing suite passed.
- Production deployment is BLOCKED: latest READY deployment is d7ed871c238d6ae33dc473ff2783669f9028c1e4, not the final branch SHA. Vercel deployment creation returned HTTP 402 because the free-plan API deployment daily resource limit was exceeded (retry-after 86400 seconds). No plan/billing settings were changed. Do not label this feature production-live.
- Resume: after the quota window clears, deploy exact main SHA and verify live index.html, app.js, data.js, and nine category filters.

### Phase 1 execution checkpoint 15 — statewide IGOD identity research queue
- Complete 136-row statewide identity research queue created from raw memberships, exact-name crosswalk, P1 queue and child-directory reconciliation.
- Priority partition: P1 67 / P2 54 / P3 15. This is a research sequence, not a legal classification.
- Two exact-name candidate links retained for human review; 134 memberships remain without exact entity-name match. 75 memberships have linked child-directory observations.
- 114 listed websites are carried as directory evidence only; reachability, identity and legal status are not asserted.
- Dashboard now has a filterable all-priority queue with evidence, identity-match status, relationship observation count and verification status.
- Eight regression tests cover completeness, uniqueness, priority totals, exact candidate handling, legal-inference safeguards, relationship counts and UI wiring.
- CI/deployment acceptance pending.

#### Checkpoint 15 acceptance — CI and production
- GitHub Actions #747 SUCCESS on commit dcd103886c336a09214268b4fd70b4ad67c60247.
- Vercel deployment dpl_43hHWycLd5RY5haNb1qrH9vnkcE8 READY for the exact same SHA; stable production alias attached.
- Production smoke tests: homepage, app.js, data.js and new identity queue JSON returned HTTP 200. Deployed JavaScript includes queue rendering and P1/P2/P3 filter wiring. Production dataset reports 136 memberships and priority split 67/54/15.
- Static asset and dataset smoke tests passed. No human visual/browser interaction test is claimed.

### Phase 1 execution checkpoint 16 — first P1 primary-evidence profile: DTCP
- Created one structured primary-evidence profile for IGOD membership `IGOD-MP-DIRECTORATES-008`, Directorate of Town and Country Planning.
- Eight evidence records: CAG Report No. 5 of 2025 (organisational setup, mandate, historical audit findings and recommendations), MPSeDC-hosted ALPASS project documentation, and DTCP directorate/district office contact list.
- Administrative reporting link to UDHD is corroborated by CAG organisational chart and ALPASS documentation. Current formal allocation/reporting order and legal constituting instrument remain unverified.
- Documented ALPASS system and workflow without asserting runtime status, uptime, API or current adoption. Existing-system-first; no duplicate portal proposal.
- Three historical CAG findings are time-scoped to audit coverage April 2018–March 2023 and explicit status dates (Dec 2024 / Feb 2025). Selected district committee sample: 13 of 204 expected meetings, 94% shortfall; not generalised statewide or claimed current.
- Four AI/automation hypotheses are marked not owner-validated and include human-control safeguards.
- Dashboard profile rendering added; seven regression tests added. CI/deployment acceptance pending.

#### Checkpoint 16 acceptance — CI and production
- GitHub Actions #749 SUCCESS on exact implementation SHA `6b6c1b693d7efc2d6acc08fb9d8624c6f09a10aa`.
- Vercel deployment `dpl_7Twuwy57gNSf6pZ6nr7AddxstXiJ` READY for the exact same SHA.
- Production smoke tests: homepage, app.js, data.js and new P1 evidence profile JSON returned HTTP 200. Deployed app renderer and dataset loader include the new profile; dataset exposes DTCP profile P1-DTCP-001, 8 evidence references and 3 historical audit findings.
- This is asset/data smoke acceptance, not human visual browser acceptance or Government owner validation.
- Continue with evidence-led P1 profiles; do not bulk infer identity, systems or AI opportunities without source support.

### Phase 1 execution checkpoint 17 — second P1 profile: MPPCB
- Added MPPCB profile `P1-MPPCB-001` (IGOD-MP-BOARDS-012), taking structured evidence-backed P1 profiles to 2.
- Eight evidence records: official MPPCB pages, government inspection SOP, CAG Report No. 2 of 2024 and MPPCB historical pre-RFP consultation document.
- Existing systems documented: XGN, IEMS, real-time pollution monitoring, e-Office/MIS/CS MONIT. Listing is not runtime/API/uptime verification.
- Recorded conflicting office counts (14 regional + 3 district on current Introduction page; 15 regional + 3 district in historical pre-RFP notice) as unresolved.
- CAG historical sample findings include 202/510 water-quality tests (60.39% shortfall) across 34 test-checked ULBs during 2017-18 to 2021-22, hardcopy inspection reports not in XGN in sampled cases, and selected consent-status discrepancies. No statewide/current generalisation.
- Four AI hypotheses remain owner-unvalidated. Historical pre-RFP system integrator consultation is treated only as procurement history, not a live tender.
- Dashboard now renders documented processes and procurement history within each profile. Regression tests added. CI/deployment acceptance pending.

#### Checkpoint 17 acceptance — CI and production
- GitHub Actions #751 SUCCESS on exact commit `a51d8ef1164d7812748e655c734060f305561016`.
- Vercel production deployment `dpl_DhYjaPDqaVjk8SN4vWsR9Mi6FNoy` READY for the same SHA.
- Production smoke tests: homepage, app.js, data.js and P1 profile JSON returned HTTP 200; two profiles are served, including MPPCB with 8 evidence references, 4 system groups, 3 processes, 3 audit findings and historical procurement record. Process and procurement renderer present.
- Acceptance is static asset/data smoke only, not human visual/browser acceptance or Government owner validation.
- Next: resolve MPPCB current field office roster and subsequent procurement history; proceed to next evidence-backed P1 profile.

### Phase 1 execution checkpoint 18 — MPPCB monitoring rollout and tender status reconciliation
- Added two official MPPCB ESC circulars: 04-Nov-2025 CAAQMS-to-CPCB connectivity instruction (13 named RO addressees) and 13-Nov-2025 >100 KLD real-time monitoring instruction (15 named RO jurisdictions). Completion is unknown.
- Added ESC as an existing monitoring coordination/server capability and two documented monitoring rollout processes.
- Retained four distinct dated field-office observations: website 14 RO + 3 District; 26-Jun-2023 pre-RFP 15 RO + 3 District; Nov-2025 operational circular addressee lists 13 and 15. These are not conflated into a sanctioned office count.
- Corrected CMMS pre-RFP consultation date to 26-Jun-2023 (prior 2019 metadata label was erroneous).
- Added state eProcurement tender MPPCB/RTWQMS/2025-2026, ID 2025_MPPCB_416045_1, published 11-Apr-2025, bid close 27-May-2025, indexed latest corrigendum cancellation. No active status claimed; cancellation order/reason, retender and award unknown.
- Dashboard now displays office-count observations and tender identity/status fields. Added regression tests. CI/deployment acceptance pending.

#### Checkpoint 18 — MPPCB evidence reconciliation and deployment gate
- Added Nov-2025 official ESC instructions for CAAQMS-to-CPCB connectivity (13 named RO addressees) and >100 KLD real-time monitoring rollout (15 RO jurisdictions); completion remains unknown.
- Added RTWQMS state tender MPPCB/RTWQMS/2025-2026, ID 2025_MPPCB_416045_1, published 11-Apr-2025, bid close 27-May-2025, latest indexed corrigendum cancellation. Not active.
- Corrected CMMS pre-RFP consultation date to 26-Jun-2023.
- Kept official website office count, 2023 pre-RFP count and two 2025 operational addressee lists distinct; sanctioned roster unresolved.
- CI test assertion corrections: #753/#754 failed on stale expectations; #755 and #756 passed after tests were aligned with 11 evidence records and separate historic/cancelled procurement types. #756 passed all 304 tests.
- Vercel build for commit 0a0a5c0 is READY and smoke tests passed, but its data snapshot is prior to final 8fc456 data correction. Latest Vercel deploy attempt blocked by 402 daily API deployment quota; do not claim final 11-record data is live. Retry after quota reset and verify.


### Checkpoint 19 — CI acceptance and project state
- DoPPFI profile is the third evidence-backed P1 institution profile, with 4 evidence references, 3 existing system groups, 5 process surfaces, 5 unvalidated automation hypotheses, one field-office footprint observation and one IT-hardware procurement candidate.
- Provenance integrated into source registry, evidence claims, source relationships and tender candidate inventory. No personal employee/pensioner data included.
- GitHub Actions #760 SUCCESS: data validation passed (255 sources), evidence quality audit passed (220 claims, 250 relationship rows, zero broken references), and all 309 structure tests passed.
- P1 progress: 3 institution profiles / 67 P1 candidates. Do not imply broad coverage or validated government opportunities.
- Production remains on an earlier Vercel build because daily API deployment quota blocked the exact latest-SHA deployment. Retry after quota reset and smoke-test data version.
- Next research gates: DoPPFI e_DPF attachment, current DPO roster, GeM award/delivery and formal establishment orders; MPPCB official AOC/work order/acceptance/AMC for the 2023 integrated portal SI and RTWQMS follow-on/cancellation status.


### Checkpoint 20 — Directorate of Institutional Finance evidence-backed profile
- Added fourth P1 profile: DIF, linked to existing Finance HOD entity candidate MP-HOD-FINANCE-DIF and IGOD membership IGOD-MP-DIRECTORATES-001.
- Sources: official 194th SLBC minutes (July 2025), official Annual Credit Plan 2025-26, official 2019 SLBC agenda describing historical HELAMS, and official DoPPFI Finance departmental self-description (2024).
- Added seven process surfaces, seven owner-unvalidated automation hypotheses and three dated historical audit observations. HELAMS current status remains unknown; no current system status inferred.
- Added three source records, three claims and three source-relationship records; refreshed deterministic evidence quality audit and queue status.
- No DIF-specific technology tender/AOC or live procurement record verified in this pass.
- Open gates: current establishment/administrative order, current organogram, HELAMS owner/runtime, FY2026-27 ACP, subsequent SLBC action-taken reports and current technology procurement.


### Checkpoint 20 validation acceptance
- GitHub Actions #765 SUCCESS on `9f3496daabde20f8bd0d8d54517a9d9bc75d00c5`; 315 structure tests passed.
- Deterministic data validation passed: 258 sources, 223 claims, 253 relationships, 13 tender candidates, zero broken foreign keys, zero enabled sources, five visibly unlinked sources and three exact-URL duplicate groups retained.
- P1 evidence-backed profiles: 4 / 67. No profile is owner-validated; DIF legal instrument, current organogram, HELAMS status and FY2026-27 ACP remain open.
- Production still trails GitHub because the previous Vercel daily deployment quota block remains within its 24-hour window. Do not claim the new DIF profile is live until exact-SHA deployment and smoke verification.


### Checkpoint 21 — Directorate of Medical Education profile and audit-backed process intelligence
- Added fifth P1 profile for DME, matched to existing entity candidate MP-HOD-MEDICAL-EDUCATION-DIRECTORATE and IGOD membership IGOD-MP-DIRECTORATES-002.
- Sources: official PHME Administrative Report 2023-24, Gazette No.30/2024 merger/nomenclature page, CAG SFAR 2024-25 Grant 52, PIB Ministry release 18-Sep-2026, DME Letter 26/IT/DME/2023.
- Added eight process surfaces, eight dated audit/capacity observations, seven owner-unvalidated automation hypotheses and source/claim/relationship links.
- CAG FY2024-25 findings are historical, not current. No current remediation, tender award, portal runtime or owner validation inferred.
- Open gates: signed GAD merger instrument/current organogram, CAG action-taken status, current Grant 52 data, SNA/UC/PD account closure, current portal operator and procurement.
