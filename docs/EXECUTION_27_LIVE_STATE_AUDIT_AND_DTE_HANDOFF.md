# Execution 27 — Live-state audit and next research handoff

Date: 27 December 2026  
Repository: `manish91082-coder/mp-govai-opportunity-observatory`  
Branch audited: `main`  
Audited HEAD: `060fc154327894732ee35ef12556fc112b86855d`

## 1. Product-goal lock

The canonical product goal remains `docs/PRODUCT_GOAL_BASELINE_V2_2026-12-25.md`, supported by `docs/PROJECT_EXECUTION_STRATEGY_2026-12-25.md` and `docs/MASTER_EXECUTION_AND_COMPLETION_PLAN_V1_2026-12-25.md`.

The Observatory remains an independent, Hindi-first, evidence-grounded research and decision workbench for Madhya Pradesh. Its two connected intelligence engines are:
1. Statewide institutional, operational-process, existing-system and automation-opportunity intelligence.
2. Public procurement/tender intelligence, including technology-bearing requirements and lifecycle evidence.

The decision layer connects institutions, processes, systems, tenders and evidence to a governed AI workbench and source-linked Concept Note/Mini-DPR drafts.

No scope change is authorised by this checkpoint. No employee PII, confidential government data, private credentials, production government integration, official decision, signature, payment or tender submission is permitted. Unknowns remain unknown; no opportunity is owner-validated merely because a hypothesis exists.

## 2. Last accepted substantive research checkpoint

The last accepted substantive institutional research increment is **Execution 24 — Directorate of Small Savings and State Lotteries (DSSF)**, accepted on 26 December 2026.

- Latest validated research/data commit: `ce25391e72169a94a12f638e0777a92131964ee9`.
- GitHub Actions validation run: `51978148981`, SUCCESS.
- Dataset validation passed; 336 structure tests passed; JavaScript syntax checks passed.
- At that checkpoint: 281 registered sources, 248 evidence claims, 19 tender records, 16 canonical relationships, 5 opportunity hypotheses and 0 enabled automated source monitors.
- P1 evidence-backed profiles: 8.
- DSSF is a unique entity candidate with four linked evidence/source relationships, one documented 2022 ASLAAS-5 process and two unvalidated workflow hypotheses. Legal parentage and DSSF/DIF equivalence remain unresolved.
- The exact next institutional research target recorded in the checkpoint is IGOD membership `IGOD-MP-DIRECTORATES-007`: Directorate of Technical Education.

Execution 25 and 26 were subsequent infrastructure/CI changes, not new institutional research increments.

## 3. GitHub and CI status

Current main HEAD is `060fc154327894732ee35ef12556fc112b86855d`.

Three pull requests were merged:
- PR #1: parallel validation and validated-commit Neon sync.
- PR #2: explicit Neon Actions secret preflight.
- PR #3: shell-quoting correction for the secret-gate notice.

Latest main validation run #833 (`51986897755`) completed successfully. All four jobs passed:
- Dataset integrity and schema validation.
- Evidence quality and provenance audit.
- Structure and regression suite: 336 tests passed.
- Frontend/API/ingestion JavaScript syntax.

The latest main commits after the current Vercel production deployment are workflow/documentation-only:
- `d8c146023c69c24ae13ffc7d6f7fe4d2a00de3e5`
- `060fc154327894732ee35ef12556fc112b86855d`

The current production deployment is READY on application commit `12adb6ca17666d2b517d898e3744f8304493c64a`. The two later main commits only change `.github/workflows/sync-database.yml` and its execution note; no application-code deployment gap was identified in this comparison.

## 4. Live Neon database audit

Neon project: `bold-cake-45013752`  
Branch: `br-frosty-pine-brnh1o9a` (`main`)  
Schema: `govai`  
PostgreSQL: 17  
Tables: 15

Read-only SQL counts observed on 27 December 2026:

| Database table | Live rows |
|---|---:|
| institutions | 86 |
| entity_aliases | 49 |
| entity_relationships | 16 |
| sources | 251 |
| evidence_claims | 216 |
| systems | 31 |
| process_observations | 15 |
| tenders | 12 |
| opportunity_hypotheses | 5 |

The corresponding current GitHub JSON snapshot has:
- `data/entities.json`: 89 records.
- `data/relationships.json`: 16 records.
- `data/sources.json`: 281 records.
- `data/evidence_claims.json`: 248 records.
- `data/digital_system_observations.json`: 32 records.
- `data/statewide_process_observations.json` plus `data/process_surface_observations.json`: 6 + 9 = 15 records.
- `data/tenders.json`: 19 records.
- `data/opportunity_hypotheses.json`: 5 records.

This establishes count deltas that require sync/reconciliation: sources 30, claims 32, digital-system observations 1 and tender records 7. Entity JSON (89) and relational institution table (86) are not assumed to be a strict one-to-one mapping; reconcile record identities and mapping rules before treating the three-row difference as missing data. Relationships, process observations and opportunity hypotheses currently agree by row count. Row-count agreement alone is not proof of row-by-row field equality.

The database contains 0 rows in `govai.ai_runs`, `govai.ingestion_runs` and `govai.review_events` at this inspection. This is consistent with no recorded production AI inference, ingestion run or review event to date.

## 5. Neon sync blocker — exact observed cause

The Neon sync workflow is implemented and is triggered after a successful `Validate Observatory` run on `main`. Its latest run #3 (`51986962625`) reports overall SUCCESS, but the job steps show:
- Checkout exact validated commit: SUCCESS.
- Check private database secret: SUCCESS as a preflight step.
- Set up Node: SKIPPED.
- Install dependencies: SKIPPED.
- Sync validated versioned public JSON datasets: SKIPPED.

The workflow's explicit notice says the GitHub Actions secret `DATABASE_URL` is not configured. No database connection was attempted and no records were changed.

A Vercel environment variable named `DATABASE_URL` does not automatically become a GitHub Actions repository secret.

**Owner-gated action:** add the existing Neon pooled PostgreSQL connection string as repository Actions secret `DATABASE_URL`, then manually rerun the sync workflow and verify its insert/update summary and live database counts. Never put the connection string in Git, an issue, chat, a commit or logs.

## 6. Vercel and AI provider status

Vercel project: `mp-govai-opportunity-observatory`  
Project ID: `prj_ubCmRfissr8wAZr0aj2EJf2pdNrL`  
Production alias: https://mp-govai-opportunity-observatory.vercel.app  
Latest production deployment: `dpl_5t7emdr8FyzAvkMDmYYrJNmb7GDq`  
Deployment state: READY  
Deployed Git SHA: `12adb6ca17666d2b517d898e3744f8304493c64a`

The Vercel environment inventory currently contains:
- `DATABASE_URL`: encrypted, Production/Preview/Development.
- `AI_PROVIDER=gemini`: Production/Preview/Development.
- `AI_MODEL=gemini-3.5-flash-lite`: Production/Preview/Development.
- `AI_API_KEY`: absent.

**Owner-gated action:** generate a Gemini Developer API key in Google AI Studio and add it only in Vercel as encrypted/sensitive `AI_API_KEY` for Production, Preview and Development. Do not paste the key into chat or commit it to Git.

After adding `AI_API_KEY`, redeploy Production and run a real Hindi and English POST inference test. A configured environment variable or a health status of `provider_configured` is not sufficient acceptance; require a citation-grounded answer and a recorded AI run.

## 7. Source collection and runtime guardrails

- All registered sources remain disabled/manual-review-only until source-specific terms, robots, lawful access and reuse checks are recorded.
- No unattended source monitor is enabled.
- No CAPTCHA/session/login/private-endpoint bypass.
- Tender records remain a mixture of pending candidates and verified lifecycle observations; do not infer award, active status or completion.
- No source ingestion or AI run was recorded in the live database at this audit.
- No new government contact, tender submission, production integration or external action was initiated.

## 8. Next institutional research increment — Directorate of Technical Education

The next substantive research target is the existing department candidate:
- Entity candidate: `MP-DEPT-TECH_ED_SKILL`.
- Raw Schedule heading: `XLII-TECHNICAL EDUCATION, SKILL DEVELOPMENT AND EMPLOYMENT DEPARTMENT`.
- Existing source/crosswalk references include `SRC-IGOD-P1-WEBSITE-007`.
- IGOD membership target: `IGOD-MP-DIRECTORATES-007`.

Initial public-source reconnaissance (discovery only; no records have been promoted or added by this checkpoint):

1. The Department's 7th eBoard meeting minutes dated 4 April 2025 state that an Enterprise Architecture concept note had been sent to Government for approval, an MPPGCL RFP was being studied as the basis for a Technical Education implementation RFP, and the PUSTAK application SRS still required finalisation. The minutes also discuss apprenticeship-scheme coordination, ITI attendance and dropout issues. These are dated meeting observations, not proof of current approval, procurement, deployment or implementation.
   Source: https://mptesde.mp.gov.in/images/7AMOM/7A_VC_040425.pdf

2. An official DTE counselling notice for academic session 2025-26 records the polytechnic admission workflow: candidate registration, provisional registration where qualifying results are pending, later result entry, document upload and registration lock/acknowledgement. It directs candidates to the DTE MPOnline portal. This is a dated student-facing workflow, not evidence of current 2026-27 rules or internal back-office implementation.
   Source: https://www.mptesde.mp.gov.in/images/files/Notice-Circulars/File_1.pdf
   Portal referenced by the notice: https://dte.mponline.gov.in/

3. A separate official DTE notice describes online counselling across diploma, B.E./B.Tech, architecture, pharmacy, hotel management, design, BBA/BCA, MCA/MBA/M.Tech and other listed programme categories. Treat the notice as a published programme-scope observation, not a current live course inventory.
   Source: https://www.mptesde.mp.gov.in/images/files/Notice-Circulars/File_2.pdf

4. A Directorate-hosted Technical Education office manual says the separate Directorate was established in 1963 and describes office administration, inward/receipt and distribution, file noting and dispatch, inspections, Assembly/Parliament questions, filing/records, purchases, grants, scholarships and personnel-related procedures. The manual's current version/effective status is not established; use only as a historical process-surface discovery lead until current SOPs and owner confirmation are obtained.
   Source: https://mptechedu.org/files/MPDTE-Established-19631.pdf

5. CAG's AMG-III audit jurisdiction lists Technical Education, Skill Development and Employment, including ITI and Employment. This is an audit grouping and must not be used as proof of legal parentage or an exact department/HOD structure.
   Source: https://www.cag.gov.in/ag1/madhya-pradesh/en/page-ag1-madhya-pradesh-page-gssa-madhya-pradesh-auditee-units

6. CAG Madhya Pradesh Compliance Audit Report No. 5 of 2023 includes Technical Education, Skill Development and Employment and covers test audit primarily for 2019-21. Review relevant report paragraphs before recording any audit observation; do not generalise historical findings to current operations.
   Source: https://cag.gov.in/ag2/madhya-pradesh/en/audit-report/details/119590

7. Official MPTenders search-index results show historical DTE-institution procurement examples at Ujjain Engineering College and Government Polytechnic College Ujjain (2024/2025). These are not current tenders and are not to be imported as active records without official lifecycle/AOC review.
   Examples: https://mptenders.gov.in/nicgep/app?component=%24DirectLink&page=FrontEndTenderDetails&service=direct&session=T&sp=SOh7aKONTgxhr1cMPa6SbvuSJge%2FMOuBR%2BaAsI38I%2Bs4%3D
   https://mptenders.gov.in/nicgep/app?component=%24DirectLink&page=FrontEndTenderDetails&service=direct&session=T&sp=SfKBkmnMPkm%2Fd1R5DrRmw9OSJge%2FMOuBR%2BaAsI38I%2Bs4%3D

### DTE next research tasks

- Reconcile DTE as a Directorate/HOD candidate separately from the parent department and from the Directorate of Skill Development; do not collapse DTE, DSD, ITI and Employment into one legal entity.
- Retrieve the current signed GAD/department orders, organogram, current HOD/directorate and subordinate-institution roster.
- Verify the current status, scope, owner, procurement and approval state of the Enterprise Architecture initiative and PUSTAK; avoid proposing a duplicate architecture/platform.
- Map the DTE MPOnline counselling service as an existing external-facing system, while keeping public-facing admissions distinct from internal administrative workflows.
- Review the historical office manual only as a process discovery catalogue; obtain current approved SOP/version, process owners and authorised non-personal aggregate baselines before promoting processes or opportunities.
- Review relevant CAG paragraphs with period/sample boundaries and subsequent action-taken status.
- Reconcile DTE institution-level tender history against official tender IDs, corrigenda and AOC; no tender is marked active from search snippets alone.
- Add structured source, claim, system, process, tender and profile records only after evidence grading and duplicate/identity checks; add regression tests and require CI before acceptance.

## 9. Acceptance vocabulary and next execution point

This checkpoint is a live-state audit and research handoff, not a declaration that the Observatory is complete.

**Current overall status: PARTIAL / OWNER-GATED.**

Immediate owner actions:
1. Add GitHub Actions secret `DATABASE_URL`.
2. Add Vercel private `AI_API_KEY` after generating the key in Google AI Studio.

Assistant/development continuation:
1. Once the owner adds `DATABASE_URL`, rerun Neon sync and reconcile current JSON against Neon row-by-row/count-by-count.
2. Once the owner adds `AI_API_KEY`, redeploy and execute Hindi/English evidence-grounding and citation tests.
3. Continue the DTE evidence-backed profile from IGOD membership `IGOD-MP-DIRECTORATES-007`.
4. Keep browser interaction/accessibility, responsive regression, database backup/export/recovery and complete release-dossier gates open until separately tested.

Do not mark the project feature-complete, statewide-complete, AI-live, or source-monitoring-live until the corresponding acceptance evidence exists.
