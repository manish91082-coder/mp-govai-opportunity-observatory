# MP GovAI Opportunity Observatory — Architecture Decision Record

**Target:** database-backed, AI-assisted, evidence-grounded Madhya Pradesh Government operations and technology intelligence workbench.  
**Last audited:** 25 December 2026.

## 1. Current implementation status

### Frontend
- Static HTML/CSS/vanilla JavaScript, Hindi-first. Current GitHub `main` has the six original workspaces plus an AI Research Assistant workspace.
- The loader attempts 76 versioned JSON datasets and now records per-dataset success/failure, counts and URLs in a visible data-health panel.
- Mini-DPR Studio remains a deterministic source-linked draft composer, not yet AI-generated.
- The Assistant UI calls same-origin `/api/health` and `/api/assistant`.

### Database
- Dedicated Neon PostgreSQL 17 project: `bold-cake-45013752`, AWS Asia Pacific (Singapore), branch `br-frosty-pine-brnh1o9a`, database `mp_govai`.
- Schema `govai`, 15 relational tables; migration `migrations/001_initial_schema.sql`.
- SQL-verified seed: 86 institutions, 49 aliases, 16 relationships, 246 sources, 216 evidence claims (211 source-linked), 31 system observations, 15 process observations, 12 tender candidates and 5 opportunity hypotheses.
- Zero sources enabled for unattended monitoring. No employee PII or confidential Government records imported.
- Private pooled connection is stored as encrypted Vercel `DATABASE_URL`; never expose it in client code or Git.

### Backend and AI
- `api/health.js` and `api/assistant.js` are committed to GitHub; root `package.json` includes the PostgreSQL client.
- Assistant API retrieves records from PostgreSQL, records AI run metadata and rejects citation IDs not in the retrieved evidence set.
- Vercel config values: `AI_PROVIDER=gemini`, `AI_MODEL=gemini-3.5-flash-lite`. Private `AI_API_KEY` is missing; actual model inference is not active.
- Gemini free tier is the zero-new-subscription candidate, subject to account/model/quota eligibility. Google states that free-tier prompts/responses may be used to improve products; send public research evidence only. Never send employee, confidential, case-level or other non-public Government data.

### Production deployment
- Current Vercel production deployment remains at commit `98e24d06372729e316087c2676b9025683bd2d31`, which predates the API files and Assistant UI.
- Live `/api/health` on that older deployment returned 404. Current GitHub `main` has newer code but has not yet been deployed; therefore the assistant is not live.
- A first Neon Function experiment failed because its PostgreSQL dependency was not bundled; that failed function was deleted. The chosen backend path is Vercel Node serverless API plus Neon PostgreSQL.

## 2. Target system architecture

### User experience
- Hindi-first executive dashboard and global AI copilot.
- Institution/entity profiles, process/workflow explorer, systems/vendor landscape, technology tender intelligence, evidence centre, reviewer queue and AI-assisted Mini-DPR Studio.
- Answers and drafts cite evidence IDs, sources, retrieval dates, verification state and unknowns.

### Backend/API
- Vercel Node API for data queries, evidence retrieval, AI orchestration and proposal drafts.
- Secrets only in server-side environment. Public read-only research data is separated from reviewer/admin actions.
- Input validation, rate limits, structured errors, logs, timeouts and audit records.

### Data platform
- Neon PostgreSQL is the relational runtime store; GitHub remains canonical for code, migrations, schemas, tests, public JSON seed data, source policies and continuity.
- Stable IDs, provenance, dates, verification states and version history are mandatory.
- Candidate, observed, evidence-supported, owner-validated and approved states remain distinct.
- PostgreSQL full-text retrieval first; vector search only after evaluation proves value and plan support is verified.

### AI and retrieval
- Provider-neutral server-side adapter; Gemini is the current zero-new-subscription candidate.
- Hindi/English intent and entity resolution; retrieval from approved public data; evidence pack and source citations.
- Domain stages: Source Scout, Entity Analyst, Tender Analyst, Process Analyst, Existing-System Auditor, Opportunity Analyst, Evidence Auditor, DPR Composer and Red-Team Auditor.
- Citation validation, schema checks, prompt-injection defence, model/version metadata and human review before promotion/publication.
- Agent roles become operational only when their stages, state, logs, tests and review gates are implemented.

### Ingestion and operations
- Source allowlist with per-source terms, access permission and API/bulk interface checks.
- Manual intake first; scheduled fetch only when each source is approved.
- Hash/version diff, extraction, candidate queue, evidence review and publication gates.
- Daily digest distinguishes checked, skipped, blocked, failed, changed and unmonitored sources.

## 3. Zero-cost/open-source-first controls
- No TinyFish or paid browser-agent dependency.
- Neon Free and Google AI Studio free tier are subject to quotas and eligibility; monitor consumption and fail closed rather than silently upgrading to paid usage.
- Google AI Studio free-tier content may be used to improve Google products. Only public research records may be sent; any future non-public Government data requires a separately approved provider/data-protection arrangement.
- No model key in public JavaScript, no credentials in GitHub, no unattended scraping without source-specific permission, and no access-control/CAPTCHA bypass.

## 4. Release gates
1. Deploy current GitHub HEAD to Vercel and verify deployed SHA.
2. Verify all 76 dataset requests in the browser; data-health panel must show exact loaded/failed counts.
3. Verify `/api/health` returns database counts and provider-key state.
4. Configure private `AI_API_KEY`; run Hindi/English queries and verify source citations and AI run logs.
5. Add reproducible database sync and data reconciliation tests.
6. Add retrieval evaluation, agent workflows, source review and AI-assisted Mini-DPR.
7. Verify security, quotas, backups, recovery, deployment rollback and public-data boundaries.

## 5. Explicitly prohibited claims
Do not describe production as AI-powered or database-backed until the latest deployment is live and API verified. Do not call inference active until the provider key is configured and a real model request passes. Do not call deterministic Mini-DPR output AI. Do not claim complete statewide coverage or automated source monitoring.

Full original-objective mismatch and acceptance criteria: `docs/ORIGINAL_OBJECTIVE_VS_IMPLEMENTATION_AUDIT_2026-12-25.md`.


## Deployment verification update — 25 December 2026, 21:20 IST

The earlier ChatGPT deployment-card message “Couldn't open Deployments” was a deployment-viewer integration/UI failure, not a Vercel build failure. Direct Vercel deployment-history lookup and the interactive deployment card now both work.

A fresh production deployment was explicitly created from current GitHub `main` SHA `5650a2ff3b98a168dc0d5b8aed26f9628243ad13`:
- Deployment: `dpl_H4uU6WaZfhWAE1hyq7L9vzHGCsJy`
- State: READY; build completed successfully.
- Production alias: `https://mp-govai-opportunity-observatory.vercel.app`
- The production alias now resolves to this deployment; Vercel reports no alias error.
- Live `GET /api/health`: HTTP 200, database connected. Counts returned: 86 institutions, 16 relationships, 246 sources, 216 evidence claims, 31 systems, 15 process observations, 12 tender candidates, 5 opportunity hypotheses, 0 enabled source monitors.
- Live `GET /api/assistant`: HTTP 405 METHOD_NOT_ALLOWED, as designed because the assistant endpoint accepts POST only.
- The dashboard HTML and JavaScript were fetched successfully; Assistant workspace is present.
- The health API reports `ai=provider_not_configured`. Vercel project environment inventory contains `DATABASE_URL`, `AI_PROVIDER=gemini`, `AI_MODEL=gemini-3.5-flash-lite`; no `AI_API_KEY` is present. Thus database connectivity is live, but actual model inference remains key-gated.
- Current main validation run #670 passed on SHA `5650a2ff3b98a168dc0d5b8aed26f9628243ad13`.

Do not describe the assistant as fully live until a private provider key is supplied and a real POST request returns a citation-validated answer. The deployment viewer itself is now working; no Vercel project deletion/recreation or rollback is required.
