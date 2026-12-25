# MP GovAI Opportunity Observatory — Chat Thread Handoff

**Checkpoint date:** 25 December 2026  
**Canonical repository:** https://github.com/manish91082-coder/mp-govai-opportunity-observatory  
**Branch:** main  
**Public dashboard:** https://mp-govai-opportunity-observatory.vercel.app/  
**Dashboard status:** public read-only static MVP deployed; not final statewide product.

## 1. Mission and final deliverable
Build one public-accessible, Hindi-first MP Government operational and technology intelligence dashboard covering all eligible Madhya Pradesh Ministries, Departments, HODs, directorates, attached offices, corporations, boards, PSUs, authorities, commissions, societies and related state-controlled entities. For each institution the final dashboard should answer: (a) what it does and its legal/administrative parent; (b) what internal processes and operational problems are evidenced; (c) which software/IT systems and vendors/contracts are already present; (d) what process redesign, automation, AI/ML/GenAI, analytics or technology upgrade is feasible; (e) which IT/AI/technology tenders are relevant, their issuer, status, corrigenda, deadlines and award evidence; (f) what sources support each claim and how fresh/confident the evidence is. Two engines have equal priority: Operational Automation Opportunity Intelligence and Technology Tender & Procurement Intelligence. The dashboard/evidence centre/AI workbench/Mini-DPR Studio is the common decision layer.

This is an independent research/proposal workbench, not a government portal or endorsement. Do not drift into citizen transaction portals or a production employee assistant.

## 2. Current dashboard answer
Yes: the dashboard ecosystem has started and a public MVP is deployed. Six views exist: Overview, Government Entities, Tenders, Opportunities, Evidence Centre and Mini-DPR Studio. It includes statewide entity coverage, IGOD reconciliation, P1 institution queue, systems/process observations, policy and DE controls, energy/power-sector summary, tender taxonomy/issuer search, opportunity hypotheses, source/evidence relationships and draft studio. Production is read-only static. AI backend/RAG is not connected; source monitoring is not enabled; no official Government system is integrated. It is not yet a fully covered statewide institution-by-institution dashboard.

## 3. Last verified state
- Accepted repository HEAD for source metric reconciliation: `29f6016ff8521993bb6da0de73b8ce5a6b033dab`.
- Latest dashboard production deployment commit: `5a51d8b37dffa0cdbb13873f9bb4e455c757f8d5`, deployment READY.
- GitHub Actions Run #622: SUCCESS; dataset validation, structure tests and JavaScript syntax passed.
- Data counts: 246 source records; 216 evidence claims; 86 entity candidates; 56 department selector candidates (not legal master count); 31 digital-system observations; 6 process observations; 12 tender records/candidates; 5 opportunity hypotheses; 0 validated opportunities.
- Entity coverage: 61 entities have source links; 7 system links; 6 tender links; 2 workflow hypothesis links. Department Schedule crosswalk links: 54.
- IGOD: 136 raw memberships, P1 67/P2 54/P3 15; 2 exact normalized-name candidates; 0 verified legal parentage.
- P1/power crosswalk: 5 P1 rows connected to canonical power utility entity candidates by documented MPERC official-name variants; 15 system observations linked to four P1 rows; 9 tender records linked to five P1 rows. MPERC's seven-utility roster has Paschim Kshetra DISCOM with three tender records but no corresponding current P1 membership. Keep this taxonomy gap visible.
- Source relationships: 246 rows; 45 entity/system/tender-linked; 125 claim-only; 12 unlinked; 63 direct membership-linked; 1 sector-roster-linked; 215 claim links.
- All 21 Department Enquiry controls are not_verified. Procurement Rules allocation change remains cabinet-approved/notification-pending. Current consolidated Business (Allocation) Rules Schedule is not verified; authoritative department count stays null.

## 4. Governing legal/rules register
Read the actual machine-readable records before making legal claims:
- `data/rules_version_register.json`: MP Government Business (Allocation) Rules version chain. Base compilation labelled amended through 06 Oct 2023; full original compilation bytes not retrieved.
- `data/rules_schedule_amendments.json`: identified Gazette amendments Nos.30 (12 Feb 2024), 110 (22 Mar 2024), 197 (10 Jul 2024), 279/280 (26 Sep 2024), 317 (18 Nov 2024), 157 (19 Jun 2025), 239 (26 Aug 2025), 369 (30 Dec 2025), 154 (12 Jun 2026). No.369 contains 48 numbered Schedule clauses reviewed from archive-rendered text; original Govt Press PDF/checksum not independently verified. No.372 (4 Dec 2026) is a Rule 4 ministerial portfolio/charge instrument, not a full Schedule amendment unless primary text shows otherwise.
- `data/department_enquiry_compliance_controls.json`: 21 controls covering MP Civil Services (CCA) Rules 1966, Rule 30A e-portal, Rule 30 service, Rule 14(7) VC discretion, and pre-Rule-30A 2023/2024 online enquiry instructions. Every control remains not_verified; confirm portal identity, applicability and actual workflow with original instruments/authorised owner.
- `data/procurement_policy_changes.json`: 17 Mar 2026 Cabinet-approved allocation of MP Stores Purchase and Service Procurement Rules from MSME to Finance; implementing notification, Gazette and commencement remain pending. This does not mean all tender issuers/operations moved to Finance.
- Related registers: `data/ministerial_portfolio_assignments.json`, `data/office_schedule_history.json`, `data/office_reorganisation_orders.json`, `data/legal_function_allocation_matrix.json`, `data/statewide_policy_control_observations.json`, `data/administrative_structure_observations.json`.
- Legal evidence remains research-only; do not treat secondary indexes, partial page scans, metadata-only circulars or cabinet reports as complete operative law.

## 5. Online resource inventory
The exhaustive current inventory is `data/sources.json` (246 records). Do not hand-maintain a second competing URL list. Related files: `data/source_relationships.json` and `data/evidence_claims.json`. The inventory includes MP Government portal/e-Service, IGOD, Government Press Gazette and Rules archive, MP Tenders, GeM, CPPP/ePublishing, MP Treasury, MP Bhulekh, eOffice/eHRMS/Department Enquiry, MPOnline, MPERC, Energy Department, MPPMCL/MPPTCL/MPPGCL/three DISCOMs/SLDC, MPIDC/investment, MSME/Laghu Udyog Nigam, district/division portals, MP Vidhan Sabha, CAG, NIC, India Code, central directories and institution websites. Each record defines publisher, URL, source type, scope, evidence grade and access mode. Verify records in repository for exact URLs.

## 6. Zero-cost and access policy
No TinyFish or paid browser-agent/crawler. Use ChatGPT native web search/open for manual source discovery, Python standard library/approved parsers for deterministic processing, GitHub as canonical code/data/continuity store, GitHub Actions for bounded tests, and current static Vercel deployment. All sources remain disabled/manual-review-only unless their own record explicitly proves approval. No login/session/CAPTCHA/paywall/access-control bypass, no unattended extraction without source-specific terms/permission, documented API/bulk access and rate-limit review. No employee PII, credentials, confidential records or private procurement data. No government-network probing, live integrations, bid submission, automatic official communication, payment, signature or approval.

## 7. Current files to read first
1. `CONTINUITY.md` (authoritative current checkpoint at end of file).
2. `EXECUTION_CHECKPOINT.md` (latest execution block at end of file).
3. `PROJECT_PLAN.md` (phase status).
4. `docs/PRODUCT_CHARTER.md` and `docs/OPERATIONAL_AUTOMATION_INTELLIGENCE.md`.
5. `docs/TECHNOLOGY_TENDER_INTELLIGENCE.md` and `docs/PROCUREMENT_SOURCE_ACCESS_AUDIT_2026-12-24.md`.
6. `docs/AI_WORKBENCH_AND_DASHBOARD.md`, `docs/MINI_DPR_STUDIO.md`.
7. `docs/ZERO_COST_RESEARCH_AND_INGESTION_STACK.md`.
8. Data files listed in Sections 3–5.

## 8. Exact next execution
Dashboard-first, not another isolated research deep dive:
1. Audit existing six dashboard views and every view-to-data binding; correct stale/misleading counts and ensure all available records render with source links and evidence status.
2. Improve the landing dashboard to give an executive answer: departments/entities covered, systems mapped, processes evidenced, tenders by issuer/category/status, opportunity hypotheses vs validated, evidence freshness and gaps.
3. Expand Finance, Urban Development, MSME/Industry and Agriculture in bounded parallel workstreams, using official institutional directories and exact/explicit source-backed joins. Reuse the MPERC power-sector crosswalk pattern. Do not create guessed entities or parentage.
4. Reconcile 12 tender candidates and official tender documents/corrigenda/AOC; keep unknown if inaccessible.
5. Create opportunity hypotheses only where process/system evidence identifies a credible gap; do not promote to validated opportunity without owner/process validation.
6. After every milestone update CONTINUITY, EXECUTION_CHECKPOINT, PROJECT_PLAN, README, Changelog; run CI and verify production.

## 9. Chat continuity and alert limitation
At every meaningful checkpoint the assistant must commit the exact last execution point and one next action to GitHub. If context is missing, truncated or contradictory, stop and tell the user; re-read the repository before proceeding. A fresh chat should begin by asking the assistant to read this handoff and current HEAD. The assistant cannot inspect hidden context-window usage, schedule itself to warn before truncation, or send an independent background alert. Do not promise automatic pre-limit notification. The canonical GitHub handoff is the recovery mechanism.


## 10. Critical correction: original objective vs actual implementation
The 25 Dec 2026 audit established that the current website is a static HTML/CSS/JS prototype with 76 JSON datasets fetched from the same static site. There is no database integration, backend/API, LLM, RAG, chat assistant UI or agent runtime. Mini-DPR is deterministic template output; voice uses browser SpeechSynthesis. The user's report that data is not visible is an unresolved production browser defect. No MP GovAI/Observatory-specific Neon project was found by search, and connected Supabase projects contained no matching project. Do not use unrelated databases.

Read `docs/ORIGINAL_OBJECTIVE_VS_IMPLEMENTATION_AUDIT_2026-12-25.md` before implementing. It defines the original-objective comparison, target five-layer architecture, zero-cost constraints, phased corrections and acceptance criteria. The prior static MVP must be preserved as groundwork, not misrepresented as the full ecosystem.

**Next execution must start with:** reproduce/fix deployed JSON loading and add visible diagnostics; reconcile Vercel/Cloudflare documentation; confirm dedicated database/backend viability; then implement API, data platform and evidence-grounded AI copilot. Do not start with a cosmetic chatbot.


## 11. Latest execution handoff — database/API/AI (25 Dec 2026)

Neon project `bold-cake-45013752` (PostgreSQL 17, Singapore), branch `br-frosty-pine-brnh1o9a`, database `mp_govai`, schema `govai`. SQL-confirmed counts: 86 institutions, 49 aliases, 16 relationships, 246 sources (0 enabled), 216 claims (211 linked), 31 systems, 15 process observations, 12 tender candidates and 5 hypotheses. Migration: `migrations/001_initial_schema.sql`.

GitHub `main` contains the data-health loader, AI Assistant workspace, `api/health.js`, `api/assistant.js` (Gemini adapter + citation-ID guard), and package dependency. Vercel environment: encrypted `DATABASE_URL`, `AI_PROVIDER=gemini`, `AI_MODEL=gemini-3.5-flash-lite`; `AI_API_KEY` is not configured. Latest production deployment remains SHA `98e24d06372729e316087c2676b9025683bd2d31`, before API/UI files; production `/api/health` returns 404. Deploy current main before claiming API live. GitHub Actions #656 succeeded with 230 tests and JavaScript syntax checks; verify the latest main commit's run.

**Next exact action:** deploy current main to Vercel; verify deployed SHA, data-health count and `/api/health`; then add the private Google AI Studio key as Vercel `AI_API_KEY`, test Hindi/English evidence-backed queries, and record citations/AI runs. Free Gemini tier may use prompts/responses to improve Google products, so only public research data may be sent. Do not send confidential Government or employee data.
