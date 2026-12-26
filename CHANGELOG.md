## 4.59 — 26 December 2026
- Added deterministic evidence quality and relationship audit to the Evidence Centre.
- Audited 251 source records, 216 claims and 246 source relationships: 216 exact source URL matches; zero broken foreign-key references; five sources without relationship rows; three duplicate exact URL groups flagged for review.
- All 216 claims remain review-required, 12 tenders remain unverified and 18 opportunity hypotheses remain discovery-only. No status promotion or source monitoring activation.
- Added audit generator, snapshot freshness check and six tests; CI #725 passed with 239 total Python tests.
- Production deployment READY; homepage, JS and audit JSON HTTP 200.

## 4.58 — 25 December 2026
- Reconciled source relationship metrics to 246 source rows and 215 claim links after MPERC utility roster addition.
- Recorded authoritative dashboard MVP, data counts, legal/policy registers, source inventory and next execution point in continuity/checkpoint documents.
- Clarified dashboard is public read-only MVP, not completed statewide coverage; AI backend and unattended monitoring remain disabled.

## 4.57 — 25 December 2026
- Added MPERC-backed power-sector utility crosswalk: 5 IGOD P1 membership-to-entity mappings, 15 system observations and 9 technology tenders linked.
- Added Paschim Kshetra DISCOM as an MPERC roster-only gap (3 tenders, no current P1 IGOD membership); no synthetic membership created.

## 4.56 — 25 December 2026
- Added seven P1 institutional evidence sources/claims; source registry 245, evidence claims 215.
- Added five alternate official website candidates linked from Government sources.
- Flagged IGOD's Madhya Pradesh Stock Exchange listing for lifecycle review based on SEBI's 9 June 2015 exit order; not counted as an operating recognised exchange.
- P1 dashboard now displays additional evidence links and lifecycle alerts.

## 4.55 — 25 December 2026
- Added exact-ID P1 institutional technology-coverage matrix for 67 IGOD memberships.
- Exposed system and tender coverage counts in Government Entities P1 queue; zero exact-ID links remain visible as gaps, not interpreted as absence.

## 4.54 — 25 December 2026
- Added P1 institutional verification queue for 67 IGOD-listed candidates.
- Registered 56 IGOD-listed official website URLs in the manual-review-only source inventory; total sources now 238.
- Extended source relationship ledger with 56 exact IGOD membership links and exposed P1 queue in Government Entities dashboard.

## 4.53 — 25 December 2026
- Added P1/P2/P3 research triage to all 136 IGOD membership crosswalk records.
- Exposed the 67-record P1 institutional identity review queue in the dashboard.

## 4.52 — 25 December 2026
- Added exact-name IGOD membership-to-entity crosswalk for all 136 raw directory memberships.
- Exposed identity reconciliation status and category summary in the Government Entities dashboard.
- No fuzzy matching, legal parentage inference or automatic entity creation.

## 4.51 — 25 December 2026
- Added 86-record statewide entity evidence coverage matrix with source, system, tender, Schedule and IGOD profile dimensions.
- Added entity coverage panel to Government Entities page, filterable with existing entity search/type controls.
- Kept unresolved legal master count, parentage and profile status explicit; no inferred entity merges.

## 4.50 — 25 December 2026
- Added deterministic source-to-entity/system/tender/evidence crosswalk for all 182 registered resources.
- Added Evidence Centre related-entity/system/tender search and relationship summaries.
- No fuzzy name inference or automated source access was introduced.

## 4.49 — 25 December 2026
- Fixed source-directory event listener syntax found by CI; reran validation successfully.
- GitHub Actions Run #548 passed: 230 tests and JavaScript syntax checks.
- Verified public production dashboard HTTP 200 with searchable source directory and source-category filter present.


## 4.48 — 25 December 2026
- Connected the existing canonical online resource inventory to the public Evidence Centre.
- Added searchable source directory over all 182 registered resource records, top source-category summary, publisher/source type/review date and direct source links.
- Clearly labels all sources as manual-review-only; no automated monitoring enabled or access permissions inferred.
- Updated continuity and README to supersede stale 114/136 resource counts with the current 182-row inventory.


## 4.47 — 25 December 2026
- Public dashboard MVP v1 deployed to production: https://mp-govai-opportunity-observatory.vercel.app/
- Vercel Hobby Git-linked project connected to canonical GitHub main branch; production deployment READY.
- Production alias configured for public access; password protection disabled and SSO restricted to Preview deployments.
- Live endpoint checks returned HTTP 200 for HTML, JS and core JSON datasets.
- Dashboard-first delivery now active; backend research continues incrementally without blocking the public dashboard.


## 4.46 — 25 December 2026
- Dashboard-first pivot: public read-only dashboard is now the primary delivery milestone; narrow single-entity deep dives must not block MVP.
- Upgraded overview command view with registry coverage, process/system/hypothesis status, energy research coverage and latest tender signals.
- Added frontend loading for Energy ecosystem/process, MPPTCL SAP scope, MPPMCL app-owner inventory, system owner queue and tender document datasets.
- Explicitly labels data coverage and unknowns; no live monitoring, AI backend or Government integration implied.
- Target hosting: Vercel Hobby Git-linked deployment from canonical GitHub repository.


## 4.45 — 25 December 2026
- Run #529 SUCCESS: 230 tests passed; dataset validation and JavaScript syntax passed.
- Added predecessor MPPTCL SAP consultancy procurement as a separate V2 evidence record, distinct from 2026 SI procurement.
- Award/vendor/value remain secondary-reported until official AOC and signed agreement are retrieved.
- Added cross-procurement duplicate-work guardrail; no deliverables accepted or migration completion inferred.


## 4.44 — 25 December 2026
- Added predecessor MPPTCL SAP upgrade consultancy tender 2025_MPPTC_398968_1 / TR-IT/01/2025 as a separate procurement record.
- Secondary tender-result page reports BOSONTECH IT SERVICES PRIVATE LIMITED L1/Accepted-AOC at ₹59.90 lakh on 24-Jun-2025; official AOC and signed agreement remain unverified (V2).
- Linked predecessor consultancy to 2026 SI procurement without conflating award or implementation status.
- Added consultancy-to-SI deliverables crosswalk requirement and regression tests. No deliverables accepted, migration completion or go-live inferred.


## 4.43 — 25 December 2026
- Run #519 SUCCESS: 229 tests passed.
- MPPTCL SAP pre-bid scope baseline accepted with nine evidence-bounded scope areas.
- Award/contract/implementation status remains not_verified; secondary tender-evaluation report remains an unverified lead.

## 4.42 — 25 December 2026
- Added official MPPTCL SAP S/4HANA/RISE pre-bid clarification source and evidence claim.
- Added nine-scope-item procurement baseline covering migration, fit-gap, cloud connectivity, KPI/analytics, ML capability requirement, SAP Joule ambiguity, Plant Maintenance master data, Icertis/Ariba and inactive OPGW portal.
- Official portal stage index exposes evaluation and AOC stages, but stage result documents/AOC not retrieved. Third-party technical evaluation summary remains an unverified lead only.
- Added evidence-bounded regression test; no implementation, award, ML/GenAI deployment or automation approval inferred.


## 4.41 — 25 December 2026
- Run #509 SUCCESS: 228 tests passed; dataset validation and JavaScript syntax passed.
- Accepted regression tests for tender lifecycle separation and MPPMCL nine-app public-link inventory.
- Counts: sources 180; claims 206; digital systems 31; tenders 11; MPPMCL apps 9; Energy architecture unique system rows 16.
- No awards, contracts, deployments, app owners or integrations inferred; all sources remain disabled/manual-review-only.


## 4.40 — 25 December 2026
- Official MPPTCL SAP tender lifecycle reconciled: original 2026_MPPTC_496243_1 marked retendered; snap-bid 2026_MPPTC_533652_1 remains separate with published financial bid opening date and Corrigendum-3. No AOC/award verified.
- Verified lifecycle metadata for MPPTCL SCADA staffing tender and MPPGCL Sarni SCADA tender; outcomes remain unknown.
- Replaced synthetic MPPGCL project-monitoring key with official tender ID 2026_MPPGC_838981_1 and reference 07-01/ PRG-MPPGCL/ Projects/ Enq-1/ 411.
- Added nine MPPMCL application-link observations and `data/mppmcl_application_owner_inventory.json`; added official Oct 2024 organisation chart evidence for CGM(IT)/System Analyst roles. Individual app owners remain unverified.
- Updated Energy architecture inventory to 16 unique system rows and digital system observations to 31. No logins, credentials, employee/legal case data or internal application data accessed.


## 4.39 — 25 December 2026
- Corrected two strict regression assertions after the Energy ecosystem data expansion: expected public system inventory and process baseline counts.
- Run #493 failed on stale test expectations; Run #494 SUCCESS with 226 tests passed. Dataset validation and JavaScript syntax passed.
- Accepted test commit: `793ebcfd82ba41bc73876b1111a20447e4a925b0`.
- Final counts: entities 86; systems 22; Energy process records 6; sources 179; claims 205; system relationships 10; responsibility observations 7; tenders 11.


## 4.38 — 25 December 2026
- Expanded Energy sector research to MPPGCL, MPPTCL, MPPMCL and MP SLDC in addition to three DISCOMs.
- Added public evidence for MPPGCL Project e-Genco (Oct 2024 status), MPPTCL SAP ECC to S/4HANA with RISE migration procurement, MPPTCL SCADA office staffing tender, MPPGCL Sarni 400kV SCADA upgrade tender, MPPMCL employee application catalogue and SLDC 2024 Operating Procedure / MPERC Grid Code.
- Added 5 procurement candidates; all remain unknown/pending/needs_more_evidence. No tender award, current implementation or go-live inferred.
- Added 8 sources, 8 claims, 4 system observations, 3 process records and `data/energy_ecosystem_architecture_baseline.json` with 7 entities, 6 system rows, 4 process records and 7 cross-entity handoffs.
- Process volumes remain unknown, gaps not assessed, automation approvals false. All new sources disabled/manual-review-only.
- No live SCADA/EMS/OT/grid access or sensitive data collection. No AI proposed in dispatch/protection controls.


## 4.37 — 25 December 2026
- Added six official MPTenders-indexed DISCOM/Power Management technology procurement candidates to `data/tenders.json`.
- All six are pending/unknown, last_verified_at=null, candidate_rule_based_unreviewed and needs_more_evidence; no tender award or lifecycle state inferred.
- Direct MPTenders detail-page opens returned expired-session/unauthorised-access responses. No CAPTCHA/session bypass or undocumented endpoint access attempted; tender documents/corrigenda/AOC remain outstanding.
- Run #474 SUCCESS; 224 tests passed, dataset validation and JavaScript syntax passed.
- Tender records: 6 pending candidates; verified/awarded tenders from this increment: 0.


## 4.36 — 25 December 2026
- Added three-DISCOM cross-system reconciliation for Central MPMKVVCL, East MPPoKVVCL and West MPPaKVVCL.
- Captured six official procurement signals: East ERP modernization; West IT application licences/services, Oracle ATS and Data Centre/WAN support; Central Oracle ERP ATS; MPPMCL KfW system-strengthening consultant.
- Added 2018 Central DISCOM ERP module-accountability circular and MPERC's zonal consumer-grievance escalation guide.
- Added `data/discom_cross_system_reconciliation.json` with three DISCOM profiles, six procurement evidence records and five cross-system handoffs.
- Registered eight sources and eight evidence claims; all disabled/manual-review-only. No tender award, production system state, integration, system-of-record or process gap inferred.
- Counts: entities 86; relationships 16; digital systems 18; Energy process baseline 3; sources 172; evidence claims 197.
- Tender dataset remains empty pending official tender document/lifecycle validation.


## 4.35 — 25 December 2026
- CI dataset-boundary correction: retained exactly four historical e-Mandi process hypotheses in `system_process_hypotheses.json`; added three Energy process candidates to separate `energy_sector_process_baseline.json`.
- Updated public system observation regression test for five Energy-sector systems.
- Run #451 and #454 failures were diagnosed and corrected; Run #455 SUCCESS with 222 tests, dataset validation and JS syntax passed.
- Final counts: digital systems 18; Energy process baseline 3; e-Mandi hypotheses 4; sources 164; claims 189; entities 86; relationships 16.


## 4.34 — 25 December 2026
- Added five Energy-sector existing-system observations: MPMKVVCL Oracle ERP, internal application catalogue, SLDC scheduling/commercial portal, MPERC e-Filing and MPOnline consumer gateway.
- Added three documented process candidates: utility ERP cross-functional scope, SLDC scheduling/DSM, MPERC petition filing.
- Registered six sources and six evidence claims; all sources disabled/manual-review-only.
- No process gap, volume, savings or automation opportunity claimed. Grid scheduling remains safety-critical; MPERC adjudication stays with authorised actors.
- Counts: digital system observations 18; process hypotheses 7; sources 164; evidence claims 189; entities 86; relationships 16.

## 4.33 — 25 December 2026
- Added 11 Energy/power-sector entity candidates: seven Government-company/PSU candidates, two Inspectorate/CEI candidates retained separately, MPERC as a separate statutory regulator, and SLDC as unresolved entity candidate.
- Added seven evidence-backed relationships: Energy administrative control over MPPMCL plus three DISCOMs; MPPMCL holding-company relationship to all three DISCOMs.
- Did not infer Energy administrative control over MPPGCL, MPPTCL or MPUVN; did not place MPERC under Energy; did not assign SLDC to MPPTCL.
- Registered five sources and five evidence claims; all sources disabled/manual-review-only.
- Counts: entities 86; relationships 16; sources 158; evidence claims 183.
- Run #439 failed on one test assertion text mismatch; corrected test in commit 279c2f5. Run #440 SUCCESS; 221 tests passed, dataset validation and JS syntax passed.

## 4.31 — 25 December 2026
- Added five Finance Department directorate candidate nodes and five administrative-control relationships based on the official DoPPFI page (last updated 12 Dec 2024).
- Preserved IGOD 24 Dec 2026 category mismatch: DTA under Boards/Undertakings; Small Savings and State Lotteries under Directorates; DFMIS and Local Fund/Audit absent from reviewed Finance child categories.
- Current 2026 organogram and establishment instruments remain pending; all effective dates null.
- Counts: entities 75; relationships 9; sources 153; evidence claims 178; offices 2; office timeline 15.
- Run #437 SUCCESS; 220 tests passed; dataset validation and JavaScript syntax passed.

## 4.30 — 25 December 2026
- Added MPSBB Board correspondence office address candidate from Board Corrigendum No.1 dated 25 Oct 2024: Fourth Floor, B-38, Vikas Bhawan, Zone-1, M.P. Nagar, Bhopal-462011.
- Registered NBA's separate “Secretary Address” at E-Block, Ground Floor, Wan Bhawan, Tulsi Nagar, Bhopal-462003 as an unreconciled directory observation; did not create a second office or infer relocation.
- Added date-stamped office identity address observation, not formal establishment.
- Counts: sources 152; claims 176; offices 2; office timeline 15; entities 70; relationships 4.
- Run #435 SUCCESS; 219 tests passed, dataset validation and JS syntax passed.

# Madhya Pradesh State Biodiversity Board — Institutional Identity Reconciliation

**Date:** 25 December 2026  
**Project:** MP GovAI Opportunity Observatory  
**Workstream:** Phase 1 — Master Government Entity Registry  
**Status:** Board entity and Forest affiliation recorded as officially reported; Board effective date now corroborated as 11 April 2005; original 11 April 2005 notification PDF still pending.

## 1. Decision

Maintain the Madhya Pradesh State Biodiversity Board (MPSBB) as a separate statutory Board node in the statewide institutional graph, linked to the Forest Department based on the Board's own official publication. Do not classify it as a department or office. Record `effective_from=2005-04-11` as officially reported by converging Government publications, while retaining `original_constitution_notification_retrieved=false` until the original Gazette is inspected.

## 2. Evidence

### A. Official MPSBB publication, 2021
The MP Forest Department-hosted BABSC publication carries the cover statement:

> Statutory and Autonomous Body of Forest Department, Govt. of M.P.

Source: https://mpforest.gov.in/mpsbb/Publication/BABSC.pdf  
Evidence claim: `CLM-MPSBB-STATUTORY-AUTONOMOUS-BODY-FOREST-2021`

This is strong evidence of the Board's official self-described institutional affiliation.

### B. Official MPSBB RFP, 04 October 2024
RFP No. `MPSBB/2280`, dated 04.10.2024, states on printed page 5:
- MPSBB along with MP Forest Department is the Project Implementation Agency for the Biodiversity Park.
- MPSBB and the Forest Department are technical-support agencies.
- The Board was constituted under the Biological Diversity Act, 2002 and the constitution notification was issued on 11 April 2005.
- The Board's functions are regulatory and advisory for conservation, sustainable use and equitable benefit sharing.

Source: https://www.mpforest.gov.in/mpsbb/Latestnews/RFP.pdf  
Evidence claim: `CLM-MPSBB-CONSTITUTION-NOTIFICATION-DATE-2005-04-11-RFP`

The RFP does not reproduce the original constitution notification or give its notification number.

### C. Original Madhya Pradesh Biological Diversity Rules, 2004
The NBA-hosted Government of Madhya Pradesh Gazette copy shows:
- Gazette S.No.562, 17 December 2004.
- Issuing department: Biodiversity & Biotechnology Department.
- Notification No. `F.1-2/2003/LVII`.
- Made under Section 63(1) of the Biological Diversity Act, 2002.
- Rule 2(c) defines the Board as the Madhya Pradesh State Biodiversity Board established under Section 22.

Source: https://www.nbaindia.nic.in/sites/default/files/2026-09/Madhya-Pradesh-Biological-Diversity-Rules-2004-%28English%29.pdf  
Evidence claim: `CLM-MP-BIOLOGICAL-DIVERSITY-RULES-2004-NOTIFICATION-2004-12-17`

This is the 2004 Rules notification, not the later 11 April 2005 Board notification.

### D. Gazette No.309, 11 November 2025
The reproduced text of Forest Department notification `FOR/5/0003/2024-Sec-2-10 (FOR)` cites notification `F 1-2-2002-LVII` dated 11 April 2005 and amends its Board-composition entries:
- Forest Department ACS/PS is named as Chairperson.
- Panchayat and Rural Development Department ACS/PS is listed as an ex-officio member.

Source: https://egazette.servantsofknowledge.in/details/in.gazette.madhya.2025-11-11.309.Extraordinary/  
Evidence claim: `CLM-MP-GAZETTE-FOREST-PANCHAYAT-REFERENCE-2025-11-11-309`

The original Government Press PDF for No.309 was not retrieved in this increment; the source is an archive-mirror reproduction.

### E. NBA Annual Report 2005–2006 reference discrepancy
Page 45 of the NBA Annual Report lists the MP State Biodiversity Board establishment notification as `F.1-2/2003/LVII-Bhopal`, dated 17 December 2004.

Source: https://nirantar.moef.gov.in/reports_docs/20240531_133322.pdf  
Evidence claim: `CLM-NBA-AR-2005-06-MP-SBB-ESTABLISHMENT-REFERENCE-2004-12-17`

This is the same reference and date that the Government of India-hosted Rules PDF identifies for the 2004 Biological Diversity Rules. The annual-report table entry therefore conflicts with the 2024 RFP and No.309/2025 references to a distinct Board constitution notification on 11 April 2005, `F 1-2-2002-LVII`.

**Resolution:** record what the annual report says, but do not infer that the 2004 Rules notification and 2005 Board constitution notification are identical. Original 2005 notice remains required.

## 3. Canonical data model changes

- `data/entities.json`: added Forest and Panchayat as department candidates, plus MPSBB as a separate `board` entity.
- MPSBB entity ID: `MP-BODY-STATE-BIODIVERSITY-BOARD`.
- MPSBB `parent_entity_id`: `MP-DEPT-FOREST`.
- `data/relationships.json`: added `REL-MP-FOREST-DEPT-TO-STATE-BIODIVERSITY-BOARD` with relationship type `statutory_autonomous_body_of`.
- The existing Gazette No.309 claim now also references the MPSBB Board entity.
- MPSBB `effective_from=2005-04-11` is now recorded as officially reported by the NBA 2008-09 Annual Report and official MPSBB publications; original 2005 notice remains unretrieved.
- Forest and Panchayat remain `directory_candidate` / pending GAD Schedule reconciliation. No department Schedule crosswalk entry is promoted.

## 4. Current counts and CI

| Registry | Before | After |
|---|---:|---:|
| Sources | 143 | 147 |
| Evidence claims | 167 | 171 |
| Entities | 67 | 70 |
| Institutional relationships | 3 | 4 |
| Offices | 1 | 1 |
| Department selector labels | 56 | 56 |
| Department Schedule crosswalk rows | 56 | 56 |

Data commit: `d5e2284c48a3cd385e312dd6bc9e09a0429a2091`  
Test correction commit: `03121718634fde5610c99a712ced6423093ea65e`  
GitHub Actions Run #425: SUCCESS; 216 tests passed, dataset validation and JavaScript syntax checks passed.

## 5. Exact next legal action

Retrieve the original notification dated 11 April 2005, `F 1-2-2002-LVII`. Record its Gazette number, printed pages, complete operative text, issuer, commencement and SHA-256. Compare it against the Annual Report's 2004 Rules reference without merging the instruments.

Continue the separate Business (Allocation) Rules workstream: original Gazette No.378/2014 and the complete current Schedule remain outstanding. Neither the MPSBB Board's Forest affiliation nor the Board composition reference proves Forest's current Business Allocation Schedule placement.


## 2F. Additional official date corroboration and annual-report reconciliation

### Official MP Forest-hosted Biodiversity Quiz/Leadership Book, 2019
Printed page 33, section 11.2:
- MP Biological Diversity Rules, 2004 notified 17.12.2004 under Section 63(1).
- Separate sentence: notification regarding constitution of the Board issued on 11 April 2005.

Source: https://mpforest.gov.in/mpsbb/LatestNews/Biodiversity%20English%20Book.pdf  
Claim: `CLM-MPSBB-CONSTITUTION-NOTIFICATION-DATE-2005-04-11-BOOK-2019`

This is a State Forest-hosted Board publication and independently separates the two dates.

### NBA Annual Report 2008–2009
- Printed page 44, section 3.7, says MPSBB was constituted by the State Government **w.e.f. 11 April 2005**.
- Printed page 32 table is titled “The following states have notified the SBB rules”; it lists Madhya Pradesh with `F-1-2-2002-L VII` dated 17.12.04. This is a Rules table, not the Board effective-date statement.

Source: https://nirantar.moef.gov.in/reports_docs/20240531_133100.pdf  
Claim: `CLM-NBA-AR-2008-09-MPSBB-EFFECTIVE-DATE-2005-04-11`

### NBA Annual Report 2004–2005
- Printed page 31 records “Chairman: Not yet notified”.
- The same section's Activities heading cites `F.1-2/2003/LVII` dated 17 Dec 2004 while describing the MP Biological Diversity Rules, 2004.
- Printed page 20 also lists that Rules reference.

Source: https://nirantar.moef.gov.in/reports_docs/20240531_133403.pdf  
Claim: `CLM-NBA-AR-2004-05-MP-SBB-CHAIRMAN-NOT-YET-NOTIFIED-RULES-REFERENCE`

### Conclusion on the date/reference discrepancy
The 2004–05 NBA report is a pre-constitution snapshot and identifies the 2004 Rules notice; the 2008–09 NBA narrative and 2019/2024 MPSBB official publications report constitution on 11 April 2005. Gazette No.309/2025 quotes the separate 11 April 2005 notification No. F 1-2-2002-LVII and says it was published in the MP Extraordinary Gazette on the same date.

Accordingly, MPSBB `effective_from` is now recorded as `2005-04-11` with an **officially reported** status. The original 2005 Gazette PDF has not yet been retrieved, so its full operative wording, exact printed pages and SHA-256 remain pending. The NBA Annual Report 2005–06 p45 row and the 2008–09 p32 Rules-table row remain recorded as documentary table anomalies and are not used to override the converging Board constitution date evidence.


## 6. Accepted CI checkpoint — 25 December 2026

Data/evidence commit `d3476ae55c7566e241dc67ea0e911832268cbc08`; corrected regression-test commit `3b5ef41ae6053e86f96f4cdd31ba8e821643932c`; GitHub Actions Run #430 SUCCESS. All 217 tests passed, dataset validation passed, and JavaScript syntax checks passed. Sources: 150; evidence claims: 174; entities: 70.


## 7. Database and AI/API foundation — 25 December 2026

- Provisioned dedicated Neon PostgreSQL 17 project and 15-table `govai` schema.
- Seeded core public research records and verified SQL row counts.
- Stored private database URL as encrypted Vercel `DATABASE_URL`.
- Added `api/health.js`, `api/assistant.js`, Gemini adapter, citation-ID validation and AI run logging.
- Added AI Research Assistant workspace and per-dataset loading diagnostics.
- GitHub Actions #656 SUCCESS: 230 tests, dataset validation and JavaScript syntax checks.
- Production remains at older SHA `98e24d06372729e316087c2676b9025683bd2d31`; API/UI updates await deployment. `AI_API_KEY` remains unconfigured; inference is not active.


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
## 4.60 — 26 December 2026
- Extended read-only record details to systems, process observations, role families, role-responsibility mappings, policy controls, Department Enquiry/CCA controls, system relationships, system responsibility layers and system coverage.
- Added nine detail handlers and accessible triggers to the corresponding tables/cards; six regression tests added.
- CI #727 SUCCESS: 245 Python tests, dataset validation, evidence-audit freshness and JavaScript syntax.
- Production deployment READY; homepage and app JS HTTP 200; deployed handlers/triggers verified.
- No fuzzy joins, status promotions, owner verification or live system integrations.
## 4.61 — 26 December 2026
- Added bilingual contextual interpretation guides to all seven workspaces, with evidence maturity, status, source and human-control guardrails.
- Added five regression tests for workspace coverage, accessible details semantics, interpretation rules, safe escaping and keyboard focus.
- CI #729 SUCCESS: 250 Python tests, dataset validation, evidence-audit freshness and JavaScript syntax.
- No research dataset or verification state changed.
