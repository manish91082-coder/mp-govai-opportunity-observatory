# Execution Plan

## Phase 0 — scaffold
Repository baseline, scope, disclaimer, security and data contracts. Acceptance: static app loads; no fabricated records; validation workflow green.

## Phase 1 — verified institution registry
Reconcile current GAD orders with IGOD, MP e-Service and official entity directories. Capture legal form, owner, parent relationship, alias, effective date, source and confidence. Unknowns remain explicit. Acceptance: each registry row traceable; duplicate and contradictory entries reviewed.

## Phase 2 — executive dashboard and entity profiles
Add verified counts, filters, hierarchy, source freshness, department/entity profile and accessibility checks. No totals without denominator and as-of date.

## Phase 3 — current systems and task-level processes
Inventory only publicly evidenced platforms and owners. Model employee role families, inputs, steps, handoffs, approvals and exception paths. No named employee profiles.

## Phase 4 — technology and procurement intelligence
MP Tenders first; GeM/CPPP only where applicability is confirmed. Track status, corrigenda, deadlines and award records only from official pages. Map procurement demand to existing systems and possible opportunities. No bid automation.

## Phase 5 — source watch
Only after source-specific terms/robots and rate-limit review. Schedule/manual scan, conditional fetch, hash/diff, retries, run ledger and review branch. Automated discovery is not verification.

## Phase 6 — opportunities and demos
Compare process redesign, existing-system enhancement, rules/workflow, RPA, analytics, ML, GenAI and agentic options. Recommend the least complex fit. Add transcript-first Hindi/English narration.

## Phase 7 — Concept Note / Mini-DPR
Generate drafts from source-linked data. Missing costs, baselines, benefits and approvals flagged. Human review before any circulation.

## Phase 8 — coverage expansion and pilot dossier
Expand across all eligible state entities; validate processes with authorized owners before recommending real pilots.

## Release gates
Data integrity; evidence traceability; functional tests; accessibility; security and source-policy review; static build and deployment health.


## Phase 1 execution record — 23 December 2026
Initial directory baseline is now committed in the repository. The MP e-Service department selector contributes 56 stable-ID directory candidates, not 56 verified departments. IGOD reports 54 department directory results and 15 directorate/commissionerate results; the MP Government portal navigation shows 47 links; CAG Report No. 6 of 2025 states 55 departments in an audit context for the year ended 31 March 2023, with a specific tax-department grouping footnote. These observations are preserved separately in data/directory_observations.json and data/registry_reconciliation.json.

Acceptance for Phase 1 remains incomplete until the current GAD Government Business (Allocation) Rules/Schedule and all effective amendments, department creation/merger/rename orders, and official HOD/attached-office records are reconciled. No directory count may be promoted to the master count. The e-Service label “General Administration Department - Personnel” remains a non-department selector candidate pending confirmation.


## Phase 1 additional merger crosswalk and worked hierarchy
A first source-backed merger crosswalk maps the legacy Public Health and Family Welfare and Medical Education e-Service labels to the canonical Public Health and Medical Education Department. The original GAD F-1-5/2020 circular is not yet downloaded directly; merger is corroborated by the official department Administrative Report 2023-24 and Gazette No.369 dated 30 Dec 2025. Preserve the old labels; do not count them as two present departments.

A worked hierarchy includes the combined department and reported directorates/offices: Public Health and Family Welfare Directorate, Medical Education Directorate, Controller Food and Drug Administration, NHM MP, State Health Authority, MP Medical Science University, government/autonomous medical colleges group, Ayushman Bharat Niramayam office, MP Public Health Services Corporation Ltd and State AIDS Control Society. These are historical/reported candidates; current 2026 legal form/parentage needs validation. The 2023-24 report's director-level prose/list inconsistency is explicitly stored with a null count.


## Business (Allocation) Rules version chain
A research-only version register now records the base compilation dated 06 Oct 2023 and amendments listed for 12 Feb 2024, 22 Mar 2024 (No.110), 10 Jul 2024 (No.197), 26 Sep 2024 (Nos.280 and 279), 18 Nov 2024 (No.317), and 30 Dec 2025 (No.369). The index is secondary and does not replace the original notifications. The consolidated Schedule as at 23 Dec 2026 has not yet been acquired; the master department count remains null. The Gazette No.372 on 4 Dec 2026 is a ministerial charge-assignment amendment under Rule 4 and is tracked separately.


## Phase 1 — MP portal navigation crosswalk
The 47 visible MP Government portal departmental links across nine sectors are mapped to 47 distinct e-Service selector candidates. Mapping categories are 13 same-label, 30 normalized variants, two health legacy labels mapped to one combined successor, and two possible alias matches requiring GAD review. Nine e-Service labels are not visible in the portal menu: Tribal Affairs, Cottage and Village Industries, New and Renewable Energy, Denotified/Nomadic Tribes Development, Overseas Indian, MSME, Anand, GAD Personnel and Public Assets Management. Their non-appearance is not evidence of non-existence.


## 2026 Cabinet change signals
17 Mar 2026 Cabinet approvals reported by NDTV MPCG and TOI: (1) rename Animal Husbandry and Dairy Development Department and directorate to Cow Husbandry and Animal Husbandry; (2) allocate Stores Purchase and Service Procurement Rules from MSME to Finance. The original GAD notification/Gazette and commencement date are not yet retrieved. This is a change signal only. Do not update legal department identity or procurement authority as effective until primary instrument verification.

## IGOD category records
The repository now captures 130 raw memberships across 9 IGOD categories and 25 of 55 district results. These are raw source memberships, not unique entity totals. The category counts are non-additive, and parent/legal form remain unresolved.

Correction dated 23 Dec 2026: direct opening of the IGOD Schemes / Programmes / Missions / Applications category shows 15 results, not the earlier partial capture of five. All 15 visible labels are now captured. Raw IGOD membership total is 130, not 120. This count remains directory memberships, not unique legal entities.


## Phase 1 — First-pass duplicate audit
A deterministic first-pass audit of the 130 captured IGOD memberships found 130 normalized unique display labels, 0 exact duplicate groups, 108 listed website domains with 0 repeated hostnames, and 22 records without listed website. Two possible relationship reviews remain. This does not establish unique legal-entity count; no automatic merge was performed.

## IGOD Others continuation update — 23 December 2026
Five additional named memberships were captured from the IGOD continuation URL organizations_more/25/5: Madhya Pradesh Police; Madhya Pradesh State Agricultural Marketing (Mandi) Board; Madhya Pradesh State Employment Guarantee Council (MGNREGA); Madhya Pradesh Warehousing and Logistics Corporation; MP Online Limited Citizen Services Portal. Others capture is now 30/40, with 10 records still outstanding. Total raw memberships are 135. The first-pass duplicate audit covers all 135 records; this is still not a unique legal-entity count.

## Geographic directory baseline — 23 December 2026
The official Government of Madhya Pradesh District Portal lists 55 districts and 10 divisions. The registry now contains all 55 district directory candidates and all 10 division candidates. The first 25 districts cross-match with IGOD's first visible group; 30 more are supplied from the State Portal list. “Khandwa” on the State Portal corresponds to IGOD's “Khandwa (East Nimar)” label and is kept as one candidate with a source-name variant. District-to-division parentage is not inferred; parent_division_id remains null until division-wise official orders/maps are reviewed. Current Revenue Department district creation/renaming effective dates also remain to be verified.



## District-to-Revenue-Division relationship layer — 23 December 2026
The 55 districts now have 55 source-linked relationship candidates across the 10 official divisional websites. 53 parent_division_id links are source-linked; two remain null due to conflicting official pages:
- Pandhurna: Jabalpur Division home page lists it as the ninth district; its separate About Division page still says eight and omits it.
- Maihar: Rewa Division's dedicated Divisional Districts page lists it among six districts; the division home page contains an older five-district narrative omitting it.
For both, candidate_parent_division_id is populated but parent_division_id remains null pending current Revenue/GAD primary order verification. No effective dates are inferred. Division pages provide the source membership evidence, not legal commencement dates.

## Geography registry strategy update
LGD becomes the standard code spine for district/sub-district/village/development-block/local-body entities, while Revenue Department orders remain necessary for revenue hierarchy and effective dates. District/tehsil/Janpad/ULB categories are not interchangeable. Public LGD query forms show CAPTCHA, so use permitted official exports or approved access rather than automated CAPTCHA handling.

## Indore district pilot acceptance gates
The pilot captures 24 source-listed candidates (10 older tehsil labels, 10 subdivision labels, four development blocks) and five quality flags. The best-supported operational candidate roster is ten names, corroborated by the Gazette archive transcription, the 16 Oct 2026 officer directory and the 23 Dec 2026 LGD-source IGOD page; the legally verified current count remains null pending original Gazette PDF and LGD/Revenue jurisdiction verification. Ten label matches between tehsil and subdivision pages are not treated as legal/administrative equivalence. Indore GIS is an existing public system observation; operational/employee workflow/integration/contract evidence remains pending.

## Indore eOffice process discovery phase
Use the official Indore eOffice resource catalogue as an entry point for process manuals, not as evidence of adoption. Inspect the linked pre-implementation checklist, employee master-data format, file movement/digitisation formats and eFile manuals before deriving process maps. Four catalogue topics (Letter Panji, receipts, digitisation, file movement) are currently only research candidates. The district officer directory provides role-family directory aggregates (10 SDM, 10 Tehsildar, four Janpad CEO entries); these are not workforce-strength counts and no personal data is stored.

## Indore eOffice process discovery — manual content extracted, operation not verified
Four linked historical manuals/formats have been read. The process register now records detailed historical manual flows for (1) incoming receipt/Letter Panji, (2) physical-file digitisation and eFile migration, (3) notesheet/draft approval, and (4) file movement/dispatch/send-back. These records cite manual claims/page references and generic roles; they are not proof of current Indore deployment. Transaction volumes remain unknown and each item remains research_candidate_only. No automation should bypass human approval or current retention/security controls.

The receipts manual warns that its ministry demo site is practice-only and formal records must not be uploaded. A legacy digitisation guide includes FTP examples; credentials have been excluded. The Employee Master Data page link opens a file titled Sample Email Account Format; only the label/filename mismatch and sensitive-data risk are recorded. No employee names, contact details, DOBs, login identifiers or employee rows are stored.


## eOffice operational control and implementation-readiness layer — 23 December 2026

### Additional historical manual coverage
The linked “More Modules in eFile” Hindi manual has been reviewed. It documents Inbox Receive/Send/Send Back, priority filters (Unread/Read, Physical/Electronic, Out Today, Immediate/Most Immediate), Move To folders, Park/Unpark with due-date and remarks, Bulk Closing up to 50 files with role-based Superior/Competent Authority approval, Closed histories and role-based reopening, RMS Inbox/Record Room transfer, physical-to-electronic conversion, Create Part, physical/P-file-only Create Volume, and privileged Initiated Action tracking.

This expands the Indore eOffice process register to nine manual-described research surfaces. Each remains research_candidate_only; current Indore deployment, current version, current role assignments, permissions and process volumes remain unverified.

### Pendency KPI control
The historical manual states that Parked files do not appear in File Pendency. The Observatory must not use only the active inbox/pendency count as a workload total. Keep active, parked, closed, reopened, and RMS/Record Room states distinct until current live report semantics are verified. This is a material metric risk, not an observed count of current Indore files.

### Historical implementation readiness and roles
The officially linked eOffice pre-implementation checklist is version 1.0 dated 26 July 2019. It describes a Collector-chaired Project Implementation Committee, 2–3 prominent department representatives, DIO as Member Secretary, employee master data, government email accounts, file-head and organisation-unit masters, infrastructure gap reporting, hardware planning, approval-led file weeding, digitisation/migration strategy, File Custodian responsibility, DSC/eSign handling and master-trainer/hands-on training. These are historical requirements and not proof that Indore currently follows them.

The project now records 8 manual-defined role responsibilities and 19 implementation-readiness requirements. All current local assignments/execution fields remain not_verified. No personal names, employee rows, phone numbers, email addresses, DOBs or credentials are stored.

### Generic eOffice product suite
The 2019-linked presentation describes eFile, eLeave, eServiceBook/PIMS, SPARROW/IPR, eTour, KMS and CAMS as generic product-suite modules. Each is registered as a capability reference with Indore and statewide deployment marked not_verified. Do not infer use from product availability.

### Legacy technical specifications
The one-page linked requirements sheet lists i3-equivalent, 4GB RAM, 512GB storage, 4Mbps, Windows 8.1+, and section-level ADF scanners at 30–50 pages/minute and 100–600 dpi. It is retained only as a historical document snapshot. It must not be used as a current procurement/security baseline without confirmation from NIC and MP State IT authorities.


## Expanded Indore eOffice process and implementation control inventory
The historical eFile manual provides more than receipt and movement flows: Inbox triage, urgency filters, Park/Unpark and due dates, bulk close (up to 50 files with role-based superior/competent authority approval), closed/reopen approvals, RMS/Record Room, physical-to-electronic conversion, Create Part, physical-only Create Volume, and privileged initiated actions. These have been mapped into nine process research surfaces.

Key metric rule: historical manual says Parked files do not appear in File Pendency. A production dashboard must separate active, parked, closed, reopened, and RMS/Record Room records. Current Indore implementation and reporting behaviour must be verified.

Historical checklist responsibilities and prerequisites are recorded as 8 role responsibility observations and 19 readiness requirements. Generic eOffice suite modules (eFile, eLeave, eServiceBook/PIMS, SPARROW/IPR, eTour, KMS, CAMS) are references only, not deployment proof. Legacy hardware specifications must not be used as current procurement requirements.


## Evidence-linked opportunity hypotheses and IGOD source limitation — 23 December 2026

### Five Indore eOffice discovery hypotheses
The Observatory now carries five research hypotheses, all linked to historical eOffice manuals and the nine documented process surfaces:
1. Incoming receipt metadata quality and routing assistance.
2. Physical-file digitisation quality assurance and migration reconciliation.
3. Complete lifecycle/pendency visibility, explicitly separating active, parked, closed, reopened and RMS/Record Room states.
4. Secure notesheet/draft preparation assistance with officer review and approval intact.
5. Privileged action and bulk-closure audit visibility.

All five are deliberately tagged discovery_hypothesis_only, verification_status not_verified and workflow_gap_confirmed=false. Their benefits/costs are not calculated because there is no authorised baseline. Each has evidence claims/source IDs/process IDs, existing eOffice capability notes, a preferred first test, alternatives, data requirements, candidate metrics, human-control boundaries, rejection conditions, duplication check and procurement route still not assessed. Approved opportunity count remains zero; no savings are claimed. These are not DPR recommendations.

### Existing-system-first rule
Before any new automation, verify whether the current eOffice version/configuration already meets the requirement. Start with process redesign, configuration and rules-based validation; use read-only BI only when authorised data proves a visibility gap. Use OCR/ML/GenAI only where a measured need remains and approved hosting/security/data access exists. File closure, approval, dispatch, role grants, privileged actions and official noting remain human/role-controlled.

### IGOD disclaimer
IGOD's own About/website policy describes it as a directory/discovery service and states the directory should not be construed as a statement of law or used for legal purposes; it advises verification with relevant government departments. Thus, IGOD is used for URL/discovery crosswalks only, not sole proof of a legal entity, statutory status, ownership, or parent/child hierarchy. GAD orders, Gazette, Acts/Rules and department confirmation remain the controlling evidence.


## Evidence-linked opportunity hypothesis evaluation
Five Indore eOffice discovery hypotheses are now visible: receipt metadata/routing, digitisation QA/migration, lifecycle/pendency analytics, draft assistance, and privileged-action audit visibility. All remain discovery_hypothesis_only; confirmed workflow gaps = 0, approved opportunities = 0, baseline benefit/cost = not calculated.

Acceptance sequence per hypothesis:
1. Confirm current production deployment/version and actual office coverage.
2. Map current native eOffice feature, configuration, reports and access permissions; reject duplication.
3. Obtain authorised non-personal baseline aggregates.
4. Compare process redesign, configuration, rules-based automation and read-only BI before AI/agentic alternatives.
5. Verify security, legal basis, records retention, role-based access, procurement path and human approval.
6. Only then classify as verified opportunity and calculate cost/benefit with auditable assumptions.

IGOD is a directory discovery tool, not a legal-entity proof source. Legal status/hierarchy must be confirmed with GAD, Gazette, Acts/Rules or direct department authorities.


## Statewide eOffice/KMS/SPARROW coverage baseline — 23 February 2026

The Madhya Pradesh Legislative Assembly proceedings PDF dated 23 February 2026 (printed pp.133–134) contains a ministerial statement by the Minister of State (General Administration):
- Departmental circulars dated 9 Jan 2025 and 16 Jan 2025 were cited as directing government work, files and correspondence through eOffice at Mantralaya, district, division, HOD and office levels.
- Reported eOffice/eFile rollout: 56 Mantralaya departments, 276 HODs, 10 divisions and 55 districts.
- Reported usage/output: approximately 60,000 eFile users and approximately 8 lakh eFiles created.
- KMS: more than 2.61 lakh files digitised/uploaded for 41 Mantralaya departments.
- SPARROW: 26 departments using the application; about 34,000 employees submitting APARs online.

Critical source-quality caveat: the official Assembly PDF repeatedly labels itself "अशोधित / प्रकाशन के लिए नहीं" (uncorrected / not for publication). These are dated ministerial statement figures, not an audited data export and not a December 2026 live status. The circulars dated 9/16 Jan 2025 have not yet been independently retrieved. No Indore-specific active-user count, office-by-office coverage, current version or role/module permission matrix is provided. Accordingly the project records them as official reported snapshots, with current Dec 2026 status not_verified and Indore office-specific active users null.

This changes the research baseline: state-level eOffice implementation is no longer an unknown. It is reported across all 55 districts, 10 divisions, 56 Mantralaya departments and 276 HODs as of the 23 Feb 2026 Assembly statement. The unresolved question is now the exact current Indore office coverage, active usage, module configuration, workflow state reporting and authorised aggregate baseline.


## Statewide native-platform baseline now identified
The MP Assembly proceedings dated 23 Feb 2026 report eOffice/eFile implementation across 56 Mantralaya departments, 276 HODs, 10 divisions and 55 districts, plus approx. 60,000 eFile users and 8 lakh files created. The same statement reports KMS in 41 Mantralaya departments (>2.61 lakh files digitised/uploaded) and SPARROW in 26 departments (~34,000 APAR users). The PDF is marked uncorrected/not for publication; treat as an official statement snapshot, not audited live status.

The research gap shifts from “does statewide eOffice exist?” to “what is the exact current Indore office/version/module/role/usage and lifecycle-state coverage, what do native reports already provide, and what measurable gap remains?” Original GAD circulars dated 9 and 16 Jan 2025 are to be retrieved. The five discovery hypotheses remain unapproved until local evidence and native-capability duplication checks are complete.

## Statewide GAD eOffice signature/approval control
The signed GAD circular dated 14 Feb 2025 requires DSC/eSign at every level and each officer's own opinion/note before forwarding; Blank Note is expressly disallowed. The annex states two signature routes (Aadhaar eSign/DSC) and draft approval must precede eSign. This is an absolute AI guardrail: no signing/authentication, no Aadhaar/OTP/biometric/DSC credential handling, no approval/dispatch and no Blank Note generation/forwarding.

GAD 9 Jan 2025 implementation deadlines are currently secondary-mirrored only; 16 Jan 2025 order content remains unread. Agniban's 16 Mar 2025 Indore report says training/preparation for planned 1 Apr rollout, 22 clerks, email IDs and Zila Panchayat CEO nodal, but does not prove go-live. Current Indore operational confirmation remains pending.


## Indore historical administrative hierarchy baseline — 23 September 2021

A Collector-forwarded Indore District Environment Plan hosted on the MP Pollution Control Board website carries Collector letter no. 2474/Steno/21 dated 23 Sep 2021. It reports:
- Table: 10 Revenue Subdivisions, 5 Revenue Tehsils, 312 Gram Panchayats, 9 Nagar Palika/Nagar Parishad, 676 Revenue Villages and 621 Development Villages.
- Narrative: says “10 tehsils” but visibly names only nine (Indore, Mhow, Sanwer, Depalpur, Hatod, Kanadiya, Bicholi Hapsi, Khudel, Rau).
- Historical role structure: Collector/DM heads district; SDMs placed at block level; Tehsildars as revenue officers in tehsils; CEO Zila Panchayat at district level; Janpad Panchayat offices at tehsil level under Janpad CEO.

This is a 2021 historical administrative plan, not a current sanctioned office chart or legal roster. Its table's five-Revenue-Tehsil count and the 2019 Indore Demography page's five-tehsil count are historical snapshots, not the best-supported present operational roster. The best-supported operational candidate roster is ten names, corroborated by the 2018 Gazette archive transcription effective 01 Jan 2019, the District Officers Directory updated 16 Oct 2026 with ten SDM and ten Tehsildar designation entries, and the IGOD Indore sub-district page updated 23 Dec 2026 that explicitly cites LGD and lists ten names. The original Government Press Gazette PDF and individual LGD codes/current jurisdiction mapping remain unverified; therefore the legally verified current tehsil count remains null. The ten Revenue Subdivision candidates remain a separate layer, and no one-to-one equivalence is inferred.

## Indore administrative hierarchy validation gate
Retrieve current Revenue/GAD creation/allocation orders and LGD code exports for the ten best-supported tehsil candidates and the ten separately listed Revenue Subdivisions. Retain the five-count 2019/2021 pages as historical snapshots. Do not infer one-to-one equivalence or office parentage from similar labels; legal roster confirmation remains pending original Gazette PDF and current Revenue evidence.


## Indore ten-tehsil roster correction — 23 December 2026

The former “5 vs 10” conflict is now interpreted as a stale-page metadata/data problem, not as evidence that only five tehsils currently exist.

- Madhya Pradesh Gazette No.52 Part I (published 28 Dec 2018) reproduces Revenue notification F-1-49/2018/VII/6 dated 17 Dec 2018 under section 13(2) of the MP Land Revenue Code. It alters five existing Indore tehsil boundaries, creates five new tehsils (Kanadia, Bicholi Hapsi, Malharganj, Khudel and Rau) effective 01 Jan 2019, and renames the remaining Indore tehsil Juni Indore. Headquarters stated for the five new tehsils: Kanadia, Bicholi Hapsi, Chhota Bangarda (Malharganj), Kajipalasia (Khudel), Rau.
- The official Indore Tehsil page lists ten names. Its own footer is 22 Mar 2020.
- The official District Officers Directory updated 16 Oct 2026 shows ten SDM and ten Tehsildar designation entries matching the ten-name roster. Only aggregate counts are stored; no names or phone numbers.
- The Demography page's “5 Revenue Tehsils” value is from a page with footer 08 Aug 2019, not 30 Jul 2026. The prior date extraction was wrong and is now corrected with a separate evidence claim.
- The 2021 Collector-forwarded District Environment Plan also preserves an older five-tehsil table and an inconsistent ten-tehsil narrative (nine names visible). Keep it as a historical snapshot, not current roster evidence.

The project therefore records 10 as the best-supported published/operational roster count, while the final legal sign-off field remains null because the original Government Press MP Gazette PDF was not downloaded directly. The Gazette text is currently reviewed via an archive transcription. Individual LGD sub-district codes, Patwari Halka/village jurisdictions, and exact tehsil/subdivision boundary crosswalks remain pending; same-name subdivisions are not automatically merged with tehsils.


## Gazette-notified Indore tehsil jurisdiction schedule — 23 December 2026

A ten-row historical jurisdiction schedule is now structured from the archived text of MP Gazette No.52 Part I, notification F-1-49/2018/VII/6, dated 17 Dec 2018, published 28 Dec 2018 and effective 01 Jan 2019. It records five new tehsils and the boundary changes/transfers out of Mhow, Sanwer, Depalpur and Hatod. For the five newly created tehsils it records the source schedule's Revenue Inspector Circle / Patwari Halka components and reported totals; where a transfer is a specific village within a Patwari Halka (Pigdamber within Mhow PH 3), that exception remains explicit.

This is a transcription from an archival Gazette text source, not a direct original Government Press MP PDF download. Every row preserves original_govtpress_pdf_retrieved=false and lgd_crosswalk_status=pending. These are historical notified schedule elements, not current map polygons or current revenue-record certification. Before using for official jurisdiction, verify the original GovtPress Gazette PDF and reconcile to current LGD sub-district codes, RI Circles, Patwari Halkas, villages and current Revenue orders. Same-name Revenue Subdivisions are not automatically merged with Tehsils.


## Indore Gazette boundary-transfer and revenue source audit — 23 December 2026

### Gazette-notified 2019 transfers
- Structured historical schedule: 10 rows total, covering five newly created tehsils and five prior tehsils whose limits were altered.
- Five new tehsils: Kanadia, Bicholi Hapsi, Malharganj, Khudel and Rau; effective 01 Jan 2019 under notification F-1-49/2018/VII/6.
- New-tehsil rows contain 14 RIC / Patwari Halka component entries. Gazette-reported totals across the five are 83 Patwari Halkas and 161 villages.
- Rau includes Mhow PH 3 only for village Pigdamber; do not treat all villages in Mhow PH 3 as transferred.
- These values are historical Gazette schedule totals transcribed from a third-party archive. They are not current live counts or present-day cadastral polygons. Original Government Press MP PDF remains not retrieved directly; evidence grade stays S until original PDF validation.

### Official Revenue source surfaces
- Indore Revenue Department page (last updated 25 Feb 2022) reports 10 Sub-Divisions, 46 RI Circles and 335 Patwari Halkas. It links an online-search-only Revenue Contacts Directory searchable by village, Patwari Halka and subdivision. These are historical page values, not current certified totals; no complete machine-readable export was captured.
- Official Tehsil Wise Dhaaranadhikaar page (last updated 04 Oct 2021) lists eight tehsil-specific PDF links: Juni Indore, Kanadiya, Malharganj, Rau, Depalpur, Mhow, Sanwer and Hatod. Bicholi Hapsi and Khudel are not linked on this index. This is a public document-link coverage gap, not proof those tehsils or their records do not exist. Do not ingest personal landholder details from linked revenue PDFs into the public Observatory.
- Existing ten tehsil / ten subdivision lists remain separate layers. Similar names do not automatically create legal equivalence or one-to-one parent links.

### Current project data-quality boundary
- Gazette schedule: 10 rows, 5 new units, 5 prior-unit boundary changes, 14 incoming RIC/PH components, 83 PH and 161 village schedule totals.
- Revenue Department page snapshot: 46 RI Circles and 335 PH, dated 25 Feb 2022; not live.
- Dhaaranadhikaar PDF link index: 8 of 10, dated 04 Oct 2021; incomplete.
- LGD sub-district codes captured: 0. Current PH / village-to-LGD map reconciliation remains pending.
- Original Government Press Gazette PDF retrieved directly: false.
- Data-quality flags: 14.
- Automated CAPTCHA bypass or scraping of interactive personal-data directories is prohibited. Use an approved official export or authorised data request.

### Deployment state
The Git repository currently contains the source-watch and validation workflows. No Cloudflare Pages deployment workflow, verified Pages project or live hosted dashboard URL was found in the repository audit. The dashboard code and JSON datasets are in GitHub, but hosted public MVP deployment is not yet verified or complete. Keep static-only Cloudflare Pages as the approved deployment direction; do not substitute another host or add Workers/Functions without a separate architecture decision and user approval.

### Exact next execution point
1. Retrieve the original Government Press MP Gazette PDF for F-1-49/2018/VII/6 and verify all schedule rows against the archival transcription.
2. Obtain an authorised current Revenue export/register for the ten tehsils, RIC circles, Patwari Halkas and village mappings; reconcile Gazette historical transfers to current units and LGD codes. Keep personal names/mobile/landholder details out of the public dataset.
3. Resolve whether the Bicholi Hapsi and Khudel Dhaaranadhikaar PDFs are available from an official source or are simply omitted from the 2021 link index.
4. Complete a pre-deployment static-site security/accessibility check, then configure Cloudflare Pages static-only through its approved account/project path. No public deployment is claimed until the live URL and deployed commit are verified.


## LGD bulk-access execution note — 23 December 2026

The OGD catalogue exposes a monthly Sub-Districts CSV resource; an exact data.gov.in file URL has been identified through a secondary download-link path. The file has not been retrieved in this execution environment, so no records or LGD codes have been imported. A Generate API Key control is visible on the API details page. The access route is a lead, not an accepted data feed. Acceptance remains: authorised retrieval, validated file response and schema, SHA-256, date/version, duplicate/uniqueness checks, then exact Indore code match. Do not import third-party mirror samples.


## Dated judicial baseline for Phase 1 department reconciliation

An official MP High Court common order delivered 20 May 2025 (Neutral Citation 2025:MPHC-IND:13414, paragraph 11) describes 47 Secretariat Departments under the Business (Allocation) Rules. This is useful dated legal-context evidence but does not reproduce the complete Schedule and is not a current Dec 2026 master count. Keep it distinct from 47 portal navigation links and other directory/audit counts. The authoritative current count remains null until the consolidated GAD Schedule and all effective amendments are reconciled.


## GAD Rules-chain correction — February 2024

The third-party GAD Rules index separately lists a Business (Allocation) Rules amendment as No.30 dated 12 Feb 2024. Its linked Google Drive preview is sign-in blocked; contents remain unverified. The PHME merger reference F-1-5/2020, also dated 12 Feb 2024, is a separate document corroborated by the department's 2023-24 report. Keep both records distinct and retrieve both primary instruments before updating the legal entity crosswalk or Schedule.


## Business (Allocation) Rules version chain: source-linked metadata status

The 06 Oct 2023 base compilation now has source-linked amendment index records for No.30 (12 Feb 2024), No.110 (22 Mar 2024), No.197 (10 Jul 2024), Nos.280 and 279 (26 Sep 2024), and No.317 (18 Nov 2024), plus Gazette No.369 (30 Dec 2025). The 2024 pages are third-party indexes with embedded Google Drive previews whose PDF contents were not extracted. Their dates/numbers are metadata only; no Schedule effects can be inferred. Primary Gazette/GAD PDFs and a line-by-line Schedule diff remain the Phase 1 acceptance blocker.


## Gazette No.157 inclusion and legal scope pending

The GAD Gazette index lists No.157 dated 19 Jun 2025 under the title "Amendment to Madhya Pradesh Government Business (Allocation) Rules". It is now added to the State-wide amendment chain as third-party title/date/number metadata. A related GAD circular GAD/2/0012/2024 dated 08 Jul 2025 refers to Parliamentary Affairs work-allocation rules published in that Gazette. Retrieve both primary texts and compare the exact Schedule provisions, affected Parliamentary Affairs functions and effective date; do not infer content from titles.


## Railway-project work-allocation instrument — source discovery

A third-party GAD circular index lists GAD/2/0008/2024 dated 12 Jul 2024 with the title "Amendment in the work-allotment rules for works related to Railway projects". It is recorded as a separate related instrument, not merged into No.197 dated 10 Jul 2024. The Drive preview is sign-in blocked; no institutional ownership, approval route or legal effect may be inferred until the original signed GAD document and any Gazette/Schedule are obtained.


## Exact retrieval pointers for the Business (Allocation) Rules amendment chain

Repository source records now store exact Google Drive preview URLs for the 06 Oct 2023 base compilation, each six 2024 amendments, and Gazette No.157 dated 19 Jun 2025. The preview links return a sign-in wall; no PDF bytes/checksums or substantive Schedule diffs have been retrieved. A duplicated No.30 source/claim pair has been consolidated to the canonical ID pair. The separate 12 Jul 2024 Railway-project GAD circular has its own preview pointer and remains a distinct instrument. Legal hierarchy updates remain blocked on primary text acquisition.


## Latest amendment-chain correction through June 2026

The GAD Gazette index includes No.239 dated 26 Aug 2025 and No.154 dated 12 Jun 2026, both titled as amendments to the State-wide Business (Allocation) Rules. Both are now in the version register with exact Drive preview URLs; their bodies remain sign-in blocked and Schedule changes are unverified. The last identified title-level Schedule amendment is 12 Jun 2026.

Gazette No.372 dated 04 Dec 2026 is a separate notice issued under the Rules, not assumed to be an amendment. GAD/2/0012/2024 dated 07 Jan 2026 is a related follow-up circular referring to Gazette No.369. Both are stored outside the amendment sequence until their original texts determine their precise legal role.


## Ministerial charge / portfolio layer separated from the institution registry

Gazette No.372 dated 04 Dec 2026 has been read in the archive rendering. It applies Rule 4 and assigns charge to the Chief Minister / Ministers of State (Independent Charge), partially modifying GAD notifications dated 30 Dec 2023 and 14 Jul 2026. Its observed table entries are now captured in a separate ministerial_portfolio_assignments dataset and dashboard table. This is not a department creation/merger/renaming or a change to the Business (Allocation) Rules Schedule; portfolio validity after the Gazette date is not reverified. Original Government Press PDF/checksum remains a verification task.


## Verified text deltas for Business (Allocation) Rules amendments No.239 / No.154

Gazette No.239 (26 Aug 2025, notification GAD-2-0003-2025-GAD-I-01(GAD)) has a complete operative page image available: it removes two old entries from the Revenue Department's directorates/offices list and establishes Commissioner, Land Resource Management at serial 08, plus replaces the related office-establishment entry. These are Schedule-location changes only; no general abolition or predecessor/successor relationship is inferred. The Commissioner, Land Resource Management is a subordinate commissionerate candidate under Revenue Department and is later referenced by an official Assembly ministerial answer dated 09 Dec 2026.

Gazette No.154 (12 Jun 2026, notification GAD/2/0021/2024/GAD-I-01(GAD)) has only its first page image reviewed; eight policy subjects in the Finance Department Schedule are transcribed. The complete amendment extent is not yet verified. Both records retain original Government Press PDF/checksum and exact effective-date caveats. The complete GAD Rules version chain is still incomplete.


## Office Schedule lifecycle tracking

The Revenue Schedule changes in Gazette No.239 are now represented as three separate office lifecycle events, not just a text delta: two removals from the Department's Schedule list and one added Commissionerate entry. This supports institutional/office registry reconciliation while avoiding unsupported assumptions about general abolition, transfer, or legal succession. Continue to acquire sanctioned establishment orders and current office charts before filling the operational hierarchy.


## Gazette No.157 Parliamentary Affairs Schedule text observed

Gazette No.157 dated 19 Jun 2025 page 313 replaces the Schedule heading Forty-Eight—Parliamentary Affairs Department and the entries related to it. The visible subsection (अ) lists 11 policy subject areas concerning Assembly sessions, legislative business coordination, government time, party/whip liaison, select committees, committees and bodies, consultative committees, ministerial assurances, private member Bills/resolutions, Cabinet secretariat support and interdepartmental advice. Only page 313 is available; remaining Schedule sections, commencement and original GovtPress PDF/hash are still pending.

The related GAD forwarding letter of 08 Jul 2025 is now read from its image; exact reference GAD/2/0012/2024-GAD-1-01(GAD). It asks for necessary action and website upload but does not prove completion. Keep it as a linked circular, not another amendment. Parliamentary Affairs Department is now a schedule-grounded candidate, not yet a fully GAD-reconciled current master entity.


## Gazette No.369: cross-department legal responsibility matrix and workflow research

Gazette No.369 (30 Dec 2025) is transcribed as 48 numbered Schedule amendments across 48 department headings. The common change is BNSS Section 218 prosecution sanction against public servants; Home adds BNSS Section 217 prior permission for specified BNS offences against the State; Law and Legislative Affairs receives broader criminal-law/procedure and BNS/BNSS/BSA Schedule changes; Backward Classes/Minorities Welfare has two part-specific edits; Clause 46 is explicitly Hindi-version-only.

The normalized clause matrix is data/legal_function_allocation_matrix.json. A statewide statutory workflow discovery hypothesis is recorded, not as a confirmed workflow gap. Before designing automation, obtain current SOPs, competent-authority/delegation orders, approved forms, actual eOffice routing, and anonymized aggregate process metrics. AI may assist completeness, statutory-reference suggestions and tracking in a secure approved environment, but must never decide or grant/refuse sanction, sign, approve or dispatch.


## CLRM office identity and establishment lifecycle

The 27 Oct 2025 Revenue Department order F-3-3/2022/सात/4 formally integrates the Commissioner Land Records and Principal Revenue Commissioner departmental-head offices into the single CLRM office, effective immediately. The two prior departmental-head office components are retained as historical records and linked to the current office from 27 Oct 2025. The 04 Sep No.300 cancellation and separate 08 Sep No.299 correspondence/seal order are distinct from each other and from the formal integration order.

Annexure 1 shows 22 categories and 210 regular-post positions (110 + 100); Annexures 2/3 remain unobtained. Assembly Q&A separately reports 343 sanctioned Assistant Grade III posts (257 direct, 86 promotion), while Annexure 1 row21 shows 69. Do not conflate until scope definitions are reconciled. Later Gazette headings and operative authority wording remain separate fields.


## Parliamentary Affairs Schedule-to-workflow validation track

The 11 policy subjects visible on Gazette No.157 page 313 are mapped to candidate workflow families in `data/department_workflow_hypotheses.json`. This is a research bridge from legal mandate to process discovery, not a claim about current departmental operations. The next acceptance evidence is: current organisation chart and branch ownership, approved SOPs and forms, current Assembly procedural rules/delegations, eOffice/system routing, record classification/retention, and authorised non-personal aggregate throughput/pendency/rework data.

All 11 hypotheses remain unverified and no workflow gap or benefits are claimed. AI support, if later validated, must be confined to approved secure retrieval, completeness, metadata, reminders, draft comparison and read-only reporting. Constitutional, legislative, political, committee appointment, ministerial assurance, Government-position and Cabinet decisions stay human-controlled.


## Next execution sequence after Parliamentary Affairs discovery

1. Validate the 11 No.157 Parliamentary Affairs workflow hypotheses in CI; keep them discovery-only until SOPs, branch ownership, actual eOffice/system routing and authorised aggregates are obtained.
2. Continue legal version-chain research with the six 2024 amendments: No.30, No.110, No.197, Nos.279/280 and No.317. Retrieve page images/primary text, transcribe only complete visible operative provisions, and preserve unknown continuation/effective-date states.
3. Retrieve the full remaining pages of No.154 Finance Gazette, then verify No.239/No.154/No.157/No.369 and original Government Press files/checksums.
4. Reconcile all schedule changes and related orders into the legal department/office timeline before setting an authoritative department count.
5. Only after mandate/structure reconciliation, continue current organisation chart, office/branch/process/system/tender inventory and evidence-backed automation opportunity validation.


## Corrected PHME merger evidence chain

No.30 is no longer treated as separate from the PHME merger/name-change reference. Gazette page 59 shows the Rule 2/Schedule replacement; the official department report cites the closely matching GAD file reference dated 12 Feb 2024, and the third-party circular index describes the same merger with a 13 Feb 2024 index date. Treat as the same underlying GAD instrument unless the original signed PDF demonstrates otherwise. Do not infer a second merge event or add a separate department count.


## MSME startup and incubation support workflow validation

Gazette No.110 dated 22 Mar 2024 adds Schedule serial 14 for State assistance to startup/incubation centres, promotion and related infrastructure development/management. This is a legal allocation of policy subject matter. It does not establish a current assistance scheme, eligibility, active application route, implementing branch, approval hierarchy or measured workflow gap.

Validation must obtain the current Startup Policy and amendments, formal scheme guidelines, MSME department organisation chart, branch-wise SOPs and delegation/financial powers, official forms/registers, current portals/eOffice routing, and authorised aggregate throughput/decision/monitoring metrics. AI support, if validated, is limited to secure metadata, completeness, reminders and aggregate tracking. Eligibility, beneficiary selection, funding, sanction, payment, procurement and infrastructure decisions stay with competent humans.


## Verified legal Schedule change — Gazette No.197 / Railway-project allocation

Gazette No.197 (10 Jul 2024) has been transcribed from page 393 image: deletes Transport Department policy serial 6 (content unknown) and inserts PWD Department serial 10 for new railway-line proposals/construction and Railway Department coordination. The related 12 Jul GAD/2/0008/2024 circular is treated as the same strongly correlated instrument family, not an additional amendment; its role/date relation remains unresolved. Current railway-project process, nodal branch, approval authority, eOffice routing and performance data must be separately obtained before proposing automation.


## Legal version-chain page-image research: Nos.279, 280 and 317

The first-page Schedule subjects have now been transcribed from page images:
- No.279 (26 Sep 2024): Animal Husbandry and Dairy Department, three policy subjects.
- No.280 (26 Sep 2024): Energy Department, four policy subjects.
- No.317 (18 Nov 2024): Bhopal Gas Tragedy Relief and Rehabilitation Department, three policy subjects.

The Schedule rows are provisional page-level evidence only. Retrieve full original Government Press files, continuation pages, complete Schedule sections and commencement clauses before legal consolidation. Current workflows, branch owners, schemes, eOffice systems and performance must be researched separately. The 2024 Animal Husbandry and Dairy heading is not replaced in the master by the reported 2026 cabinet name until the signed 2026 notification is found.



## Product-goal clarification and parallel intelligence engines — 24 December 2026

The complete product charter and functional specifications are in docs/README.md.

The project is not only a department registry. It has two parallel intelligence engines sharing the same entity/evidence backbone:
- Operational Automation Intelligence: map day-to-day and periodic internal processes across eligible departments, HODs, offices, corporations, nigams, boards, PSUs, authorities, commissions, missions and societies; record current systems; validate gaps; compare process and technology options.
- Technology Tender Intelligence: daily best-effort public discovery of IT, AI, automation, software and technology-bearing procurement; issuer resolution; official status/corrigenda verification; entity-wise digest and cross-links.

The interactive AI workbench and Mini-DPR Studio are decision/output layers, not independent sources of truth. AI must be evidence-grounded, schema-constrained and human-reviewed.

### Parallel sequencing

A. Continue Phase 1 entity registry reconciliation as the institutional backbone.

B. In parallel, finalise tender source permissions, source registry, technology taxonomy, tender lifecycle and issuer/entity links. Source activation remains blocked until source-specific terms/robots review.

C. Expand operational process discovery from entity-level hypotheses into task-level process records and existing-system crosswalks. Do not promote candidate use cases to validated gaps without process-owner evidence.

D. Design and implement the AI analyst, review queue and DPR composer only behind a safe server-side/provider-neutral boundary. No browser-embedded secrets or confidential government data in the public research service.

E. Connect the dashboard to real validated records. Do not use fabricated records to make the UI appear populated.

### Additional acceptance gates

- Tender lifecycle and status must be rechecked against the official detail page and latest corrigendum.
- Every tender/opportunity links to canonical entity IDs and evidence.
- AI extraction preserves source spans and cannot publish facts directly.
- A generated Mini-DPR marks every unknown and labels the output Draft for review.
- Daily digests report checked, skipped, failed and stale sources, not only discoveries.
- No AI model integration is called complete until grounding, schema, security, privacy, accessibility and failure-mode tests pass.


## Manual tender intake: cloud execution bridge

The safe public-source intake path is now implemented as a CSV/JSON CLI and source review register. Next, expose it through a manual GitHub Actions workflow that reads only files under `intake/inbox/`, validates the path, runs the CLI, and stores output as short-retention workflow artifacts. Do not commit candidate output to the main tender dataset; no source activation or official lifecycle promotion is allowed. This bridges manually viewed public notices while source-owner automated access permission remains unresolved.

After this, evaluate documented official APIs/exports/feed options by source. Build daily scans only for endpoints explicitly permitted and technically validated. Do not use CAPTCHA/session bypass or undocumented endpoints.


## Cloud candidate-intake workflow delivered — 24 December 2026

The manual cloud bridge is implemented and CI-tested. A user can commit a CSV/JSON notice under `intake/inbox/`, invoke Actions → Manual Tender Candidate Intake, and download candidate/review/summary artifacts retained for seven days. The action validates the input path, has read-only repository permission and never commits/publishes records. This is a manual research bridge, not a daily crawler or AI extraction service.

Acceptance recorded at Run #126: validator pass, 124 automated tests pass, JavaScript syntax pass. Next practical test is a human-reviewed real public tender notice. Automated source discovery remains blocked until source-specific permission/API/export and robots rules are established.


## Procurement-source access research refinement — 24 Dec 2026

Official interface research has distinguished:
- MP Tenders organisation/classification search (CAPTCHA-gated) from individual detail pages.
- CPPP public human search (organisation/location/category) from the XML publisher upload process (authenticated inbound metadata publication, not a read API).
- CPPP's reported GeM bid cross-listing (June 2025) as a dated duplicate-detection signal, not evidence of universal MP use or API permission.

No crawler is enabled. Next investigate a documented read-only official export/feed/API or written source-owner permission, and verify source-specific robots/terms. Preserve manual intake until then.


## Latest source-access audit gate — 24 Dec 2026

Run #128 passed after the procurement-source research update. The project must now avoid conflating three different capabilities:
1. MP Tenders organisation/classification search forms: CAPTCHA-gated human search.
2. CPPP public FAQ search: human search route; no unattended permission inferred.
3. CPPP XML facility: authenticated publisher-side metadata upload, not a public read API.

The CPPP June 2025 newsletter reports GeM bids are also surfaced on CPPP, which can support cross-source duplicate checking but is only a dated integration signal. Automated monitoring remains disabled for all three sources. Next execution is to run manual intake on a genuine notice and pursue documented source-owner read access/feed permission.


## Source-owner permission request

Use `docs/PROCUREMENT_DATA_ACCESS_REQUEST_TEMPLATE.md` to request a supported public read-only API/feed/export or written permission from MP Tenders/NIC, CPPP/GePNIC and GeM. The template is not sent and does not imply permission. A human-authorised project representative must review/send it through the official channel and record the response and conditions in the source assessment registry. Do not activate a crawler until permission and robots/terms gates are satisfied.


## Final execution handoff — 24 December 2026

Latest accepted CI checkpoint is Run #130 SUCCESS on the tender-source access-request template commit. The request template is ready for human review but has not been sent. No source permission has been obtained. Next:
1. Send the appropriate request through official source-owner channels after review.
2. Run the manual cloud intake with an actual publicly viewable tender notice.
3. Keep candidate/review/published lifecycle separate; no unreviewed candidate enters the canonical dataset.
4. Continue all-MP entity and process discovery in parallel.
5. Implement the AI analyst only after an approved provider/hosting/privacy/evaluation choice.


## Statewide system-backed process coverage — 24 December 2026

The Operational Automation Engine now adds evidence from the NIC MP State Profile (September 2026): eUttar, Chief Secretary Office MIS, eCabinet and CM Dashboard. Six published workflow observations and three unresolved system-relationship records are registered. Do not build duplicate applications for legislative replies, Cabinet papers/meeting support, executive monitoring or meeting management until current application/module maps and system-of-record boundaries are confirmed.

Next priority: obtain authorised current SOP/module maps and role/approval/integration boundaries; then select one genuinely non-duplicative, low-risk process for validation using non-sensitive aggregate data. Do not infer savings or current metrics from unspecified-period profile figures.


## Acceptance record — statewide system/process increment

The September 2026 NIC system/process baseline was accepted at main HEAD `9091b51ec4335fac8b2120e43d9f34306d7e8f12`, GitHub Actions Run #134 SUCCESS. Validation: 108 sources, 130 tests and JavaScript syntax checks. The next work is owner-authorised current SOP/module/integration validation and full legal-entity/process coverage, not duplicate app development.


## Measurement / evidence layer acceptance — 24 December 2026

Run #136 accepted the coverage presentation increment. All eight system-coverage observations now render with their publication date/precision, source link, reported metrics/units, evidence provenance and caveat. This prevents mixed-period metrics from being interpreted as a common Dec 2026 baseline. Next: build a reusable owner-validation packet and evidence checklist, then validate one non-duplicative workflow using authorised non-personal aggregate information.


## System-owner validation instruments — 24 December 2026

Delivered the next dependency from the accepted statewide coverage checkpoint:
- A four-system owner-validation request covering eUttar, Chief Secretary Office MIS, eCabinet and CM Dashboard.
- A six-process owner-evidence checklist with process-specific questions and a common verification gate.
- Explicit mapping of the three unresolved system overlaps and no-duplicate-build conditions.
- Regression tests for coverage, evidence state, privacy exclusions and unsent request status.

This is a documentation and governance deliverable only. The draft has not been sent, no owner has responded, and no current process/SOP or integration detail has been independently validated.

Next sequence:
1. Authorised sender reviews and routes the request through verified official channels.
2. Maintain separate response tracking for each system and overlap; no assumed product identity.
3. Validate each process with current owner-confirmed SOP and non-sensitive aggregate measures.
4. Keep the entity registry and tender-source access work moving in parallel.
5. Only then shortlist one non-duplicative workflow for a measured, low-risk validation study.


## Six process-owner worksheets instantiated — 24 December 2026

The reusable checklist is now instantiated into six source-linked worksheets for the six canonical statewide process observations. Each worksheet includes the published baseline, known unknowns, owner-specific validation questions, linked source/claim/system IDs and an explicit no-gap decision state.

The worksheets do not upgrade evidence or create opportunities. All six retain `verified_gap=false`, current volume unknown where not sourced, and owner confirmation pending. The three system-identity/overlap questions remain unresolved.

Next: seek authorised owner confirmation through the draft request after human review; in parallel continue the legal entity master registry and procurement source-permission work.


## Phase 1 — partial Schedule-linked master candidate reconciliation — 24 December 2026

Delivered:
- A 56-row crosswalk for every e-Service selector label.
- 47 direct candidate matches against the 48 No.369 Schedule amendment rows; two PHME legacy aliases to one canonical entity; separate partial evidence for Energy, BGTRR, Parliamentary Affairs and historical Animal Husbandry.
- 42 missing Schedule-linked candidate entities added; all 48 No.369 heading identities represented as candidates, not verified master entities.
- Forest and Panchayat explicitly unmatched in the reviewed amendment subset (not absent); GAD Personnel remains a functional-unit candidate.
- Official Government Press Gazette search interface recorded as a public source-discovery route; disabled/manual-review-only.

The legal master remains open because the complete consolidated Schedule, original Gazette PDFs/checksums and applicable commencement clauses are still pending. Keep the authoritative count null.

Next dependency: use the official Gazette search portal to retrieve source documents; then reconcile the full current Schedule and GAD orders before any candidate is promoted. Continue IGOD subordinate institution reconciliation and tender-source permission research in parallel.


## Official Gazette source-access gate — 24 December 2026

The Government Press Terms of Use and Hyperlink Policy pages were reviewed; both are effectively placeholders last updated 15 Nov 2018. They provide no operative unattended-download/API permission conditions. Continue individual human-reviewed public-document retrieval only; seek written/source-owner clarification before automated access.


## Zero-cost toolchain decision and IGOD reconciliation increment — 24 December 2026

The project execution stack is now formally no-TinyFish and no-paid-browser-agent: native web search/open for discovery and manual review, Python standard-library scripts for deterministic processing, GitHub as canonical storage, GitHub Actions for bounded tests/builds, and GitHub Pages for delivery. See `docs/ZERO_COST_RESEARCH_AND_INGESTION_STACK.md`.

Delivered:
- Rechecked IGOD Commissions / Committees: 7 named results, page last updated 23 Dec 2026, inspected 24 Dec 2026.
- Reconciled all seven category memberships to page order; added Staff Selection Commission as a raw directory membership candidate.
- Recomputed audit: 136 raw memberships; 114 listed URLs / 114 unique normalized domains; 22 missing URLs; no exact normalized name duplicates in the first pass.
- Retained Others at 30/40 and Districts at 25/55 as partial extraction, rather than fabricating missing memberships.
- Added cross-file tests for observation/claim/source consistency and audit counts.

Next: obtain the remaining IGOD names through reliable public page results, then map each raw membership to the existing candidate registry with distinct parent/unit/ownership/jurisdiction/system relationship types. Do not promote directory categories to legal classifications.


## IGOD strict name/alias crosswalk — 24 December 2026

Delivered a 136-row strict crosswalk from raw IGOD directory memberships to the current 67-record entity candidate registry. Matching uses only normalized exact registered aliases, not fuzzy matching. Initial result: zero exact entity-name matches, one alias candidate (historical Principal Revenue Commissioner office), and 135 no-safe-name-match rows. Every row explicitly prohibits automatic merging or legal-form/parent inference. Schema, data-validator checks and tests added.

Next: review the Revenue Commissioner/CLRM historical alias and continue manual primary-source classification of boards, statutory bodies, institutions, portals, offices and missions.


## IGOD parent-to-child directory mapping pilot — 24 December 2026

Delivered a manually reviewed PRD department profile (IGOD organization ID 10113) with three category totals and four named children across linked pages. Created separate department profile observation and directory relationship records. Three known category membership IDs are reused; one child, Swachh Bharat Mission (Gramin), remains a detail-page-only row because the global Others capture is incomplete. All four edges are explicitly directory-only and do not establish legal parentage, ownership, supervisory control or legal personhood.

Next: find and review additional department profile URLs, create a coverage ledger, and repeat the same source-evidence pattern without inferring missing relationships.


## IGOD departmental profile discovery queue — 24 December 2026

Created a 56-candidate discovery work queue derived from the existing e-Service selector list. One PRD profile is found/reviewed; 55 profile URLs are not yet located. The queue does not infer absence or legal master status. Continue profile discovery only through stable source-backed IGOD URLs.


## IGOD parent category-link discovery expansion — 24 December 2026

Delivered: 14 additional organization IDs and 71 child entries across department-linked IGOD category pages; 71 new directory-only relationship records; queue now 1 direct profile, 14 link-resolved IDs, 41 not yet located. Bio Diversity/Bio Technology and Housing/Environment headings remain unassigned to one selector candidate.

Next: directly retrieve the 14 root pages where possible, resolve two unassigned headings, and continue the remaining 41 profile discoveries. Preserve legal parentage and ownership as unknown.


## Unmatched IGOD directory headings — 24 December 2026

Two additional IGOD department headings are now separately tracked outside the 56-selector mapping. Bio Diversity and Bio Technology remains unmatched; Housing and Environment remains ambiguous between Urban Development and Housing and Environment selector candidates. Next: search original GAD establishment/reorganisation records and directly retrieve the profile root pages before creating any crosswalk edge.


## IGOD relationship membership reconciliation — 24 December 2026

Completed a strict 75-edge to raw-membership comparison: 67 existing membership links; one unique suffix-only match candidate still pending manual review; seven detail-only names without safe matches. Next: review the suffix candidate and investigate the seven detail-only entries without creating new membership/legal-entity records.


## Digital service anti-duplication inventory — 24 December 2026

Created 14 name-based IGOD digital service/platform discovery leads. Exact-name comparison against current digital-system observations and coverage found no duplicates. Do not infer deployment, ownership, employee workflow use or opportunity status. Next: obtain official descriptions and authorised owner validation before adding capabilities or use cases.


## Priority system candidate owner validation — e-Mandi — 24 December 2026

e-Mandi is now the highest-priority system for owner validation because the current official homepage exposes office/employee-role login routes and the historical NIC/Board manual documents employee/Secretary workflows. Next, obtain current owner confirmation of operating department/board, module list, current SOP/version, active role families (not employee identities), authorised aggregate volumes, data classification, and official access/API terms. Do not propose new AI until native workflow capability and verified gaps are known.

e-Uparjan remains a public procurement dependency and Safari remains a citizen booking dependency. Neither is promoted as an internal-workforce opportunity on current evidence.


## IGOD combined Housing and Environment label — 24 December 2026

Captured the combined IGOD label, its six child entries and the category-link paths resolving to organization ID 4556. Because the selector inventory lists separate Urban Development and Housing and Environment candidates, no one-to-one identity mapping was made. Keep parent null and both candidates visible until GAD allocation/organisation documents resolve it.


## Current IGOD directory relationship baseline — 24 December 2026

Accepted baseline: 17 department/profile-label observations, 82 child edges and 82 membership reconciliation rows. Seventy-five edges map to one selector candidate; six remain under the unresolved combined Housing and Environment label; one remains under the unmatched Bio Diversity and Bio Technology label. Keep canonical parent IDs null for the seven unresolved edges. The department selector discovery queue remains at 1 direct, 14 link-resolved and 41 not yet located. Next research should locate additional profiles through official category links and reconcile the two combined/unmatched labels against GAD and current allocation instruments.

Latest CI run #309 passed with 114 registered sources and 189 tests.


## IGOD department index refresh and profile-retrieval gate — 24 December 2026

Reopened the official IGOD Madhya Pradesh Departments listing on 24 December 2026. It displayed **54 Results** and the footer showed **Last Updated: Dec 24, 2026**. Added a new dated observation and V1 evidence claim (`OBS-IGOD-DEPARTMENTS-54-20261224`, `CLM-IGOD-MP-DEPARTMENTS-54-20261224`) and refreshed the source's `last_verified_at`.

Interpretation controls:
- The 54 is an IGOD directory-result count, not the authoritative GAD department count and not the 56-row e-Service selector count.
- The page rendering exposed only a portion of the result set; the complete 54-name inventory was not captured in this retrieval.
- Fourteen previously resolved organization IDs were attempted through direct IGOD root URLs. The current retrieval channel returned an inaccessible response for those URLs. This is a tool-access limitation, not evidence that the profiles or departments do not exist.
- No direct-profile status, legal parent, ownership, legal form or effective date was promoted. The discovery queue remains 1 reviewed profile, 14 link-resolved profiles and 41 not yet located; the 82 directory edges remain unchanged.
- The official IGOD About page describes a government-website directory and says its content is a collaborative effort. IGOD remains discovery evidence, not a substitute for GAD/Gazette instruments.

Next execution: retrieve a complete result-name set through additional stable official page results or permitted page navigation; then resolve profile IDs and primary-source legal/administrative links without guessing. Keep the authoritative department count null until the consolidated GAD Schedule and commencement instruments are verified.


## eMANDI/eANUGYA HR, Payroll and Attendance coverage — 24 December 2026

NIC Madhya Pradesh State Profile (September 2026, printed pages 32–33) reports integrated eMANDI/eANUGYA for APMC sale from gate entry through final ANUGYA permit; eMANDI in 259 APMCs; HR module in 259 Mandi offices, seven divisional offices and 13 technical division offices; HR dashboards/reports; Mandi Board Upasthiti App in Division/Technical Wings; and Payroll Module developed/implemented for MPSAMB.

Payment Gateway Integration and Finance Management System are under development. Rollout to all 301 Sub-APMCs and AGRMARKET 2.0 / CRISP integrations are work items, not completed deployment.

Canonical records added: `CLM-NIC-MP-EMANDI-HR-PAYROLL-COVERAGE-2026-09`, `SYS-COVERAGE-EMANDI-NIC-2026-09`, `SYSOBS-MP-EMANDI-EANUGYA-2026-09`. The existing e-Mandi lead and P1 owner-validation queue were updated; no new opportunity was created. The owner-validation request remains unsent. Four Secretary-manual process hypotheses remain historical-only; current SOP, active employees, role permissions, process volumes, current integration and December 2026 status are unverified.

Next execution: owner/module boundary verification using public documentation first; then compare current SOP, aggregate coverage and planned upgrades before considering any GovAI improvement. Do not design parallel HRIS, payroll, attendance or mandi transaction tooling until this anti-duplication gate is passed.

## MP HR system inventory and cross-system boundary research - 24 December 2026

Added two public-system records: Madhya Pradesh eHRMS and SPARROW/APAR/IPR. eHRMS portal content is last updated 25 Jul 2022; it historically reports deployment in PRD, Civil Supplies Corporation, NHM, Health Directorate and Revenue etc. with more than one lakh employees onboarded. NeGD India Stack Local lists MPSeDC as implementing agency. NIC MP's SPARROW page, last updated 05 Feb 2025, reports rollout to 10 departments; the Feb 23 2026 Assembly transcript separately reports 26 departments and about 34,000 APAR submitters but is uncorrected/not for publication. Preserve dates and denominators; current Dec 2026 status remains not verified.

Added three cross-system relationships: eHRMS and eMANDI HR/Payroll/attendance; eHRMS and generic eOffice eServiceBook/PIMS/eLeave references; eHRMS and SPARROW ACR/APAR/IPR. These are possible functional overlaps, not identity or proof of duplicate records. All six relationships are visible in the dashboard review table; each requires owner/system-of-record confirmation.

A P1 cross-system owner-validation queue item and unsent draft are prepared. No contact was made. The next research candidate is validation of HR system-of-record and module boundaries; only a measurable owner-confirmed gap can become an opportunity. No HR platform replacement, AI copilot, integration or savings claim is approved.

## Attendance system-of-record and ownership boundary increment - 24 December 2026

Added two public-system observations: SARTHAK GIS Attendance Management System and MandiBoard Upasthiti App. The eHRMS observation now includes its historical video-manual attendance module (attendance configuration, application, configuration update and employee-data update). The eMANDI observation already records NIC's September 2026 report of the Mandi Board Upasthiti App in Divisional/Technical Wings.

NeGD India Stack Local names MPSEDC as SARTHAK developer and implementing agency and reports around 1.10 lakh active users, 55 districts and 1,090+ government offices. Metric cutoff, denominator methodology and actual connected HRMS instances are not stated. The same page says state solution content is gathered from States and/or online. These remain publisher-reported values, not independently audited current coverage. SARTHAK API capability does not prove integration with MP eHRMS.

The MandiBoard Upasthiti manual displays 06/09/2024, credits MPSC NIC (Bhopal), and describes employee/HO/HR logins, geo-tagging, selfie/eye-blink attendance, location display, reports and daily working-hour count. No employee/location/biometric values are stored. Its exact identity with the app named in the NIC eMANDI profile remains unresolved.

Added three relationship records: eHRMS and SARTHAK attendance/interoperability; eMANDI and MandiBoard Upasthiti product identity; SARTHAK and MandiBoard Upasthiti population/attendance scope. The full relationship inventory is now nine. Do not procure or build a new attendance, HRMS, payroll or employee-tracking platform before owners confirm actual deployed modules, populations, system-of-record, integration and privacy/security controls.

SPARROW source metadata corrected: NIC MP page footer displays 04.12.2026; its ten-department figure has no stated measurement cutoff. A separate 23 Feb 2026 uncorrected Assembly transcript reports 26 departments and about 34,000 ACR submitters. Do not compare or average without denominator/definition reconciliation.

The cross-system owner-validation queue remains draft-only and unsent. No opportunity or savings claim was approved.


## System responsibility crosswalk and departmental eHRMS implementation evidence - 24 December 2026

Added data/system_responsibility_observations.json with seven source-linked system rows: eHRMS, SARTHAK, MandiBoard Upasthiti, eMANDI/eANUGYA, SPARROW, Department Enquiry System and the eOffice reference layer. Each row separates policy, administrative and process owner from application developer, implementation agency, hosting/operator, data controller and record authority. Each field states what is published and what remains unresolved. No legal owner or current assignment is inferred.

Added the Department Enquiry System as a separate public-system observation. Its portal describes disciplinary case documentation and roles for Nodal Officer, Disciplinary Officer, Delinquent Officer and Inquiry Officer; its footer credits CoE MPSEDC as designer/developer. It shares the hrms.mp.gov.in domain with eHRMS, but product ID, shared identity/database, legal record authority and current deployment are unresolved. A new relationship ID blocks duplicate disciplinary case-system proposals until validated.

The 03 Feb 2026 Social Justice Directorate letter provides a department-specific eHRMS adoption snapshot: 640 officer/employee records registered in 52 districts and one FY 2025-26 annual property declaration uploaded (Panna) by that date. The denominator and active-user measure are absent. This is not statewide adoption rate, not an ACR filing count and not a verified workflow gap.

The 08 Feb 2021 S&T order reproduced on the official CPCT portal says MAP_IT assets/projects/agreements/MOUs/mandates were transferred to MPSEDC. The original signed order remains pending. This helps understand legacy MAP_IT attribution versus CoE MPSEDC on the eHRMS Video Manual, but does not assign policy owner or data-controller status.

Next execution: validate current cross-system authority and record-custody matrix with original GAD orders, official system ownership orders, entity/department coverage and owner-authorised aggregates. No new HRMS, disciplinary case, attendance, leave, APAR or payroll application is approved.
## CCA Rule 30A and Department Enquiry portal compliance-readiness increment - 24 December 2026

Registered Gazette No.62 dated 09 Mar 2026 and the three separate legal controls: discretionary video-conference permission under Rule 14(7), alternative service modes under substituted Rule 30, and Rule 30A electronic departmental-portal processing for a particular department/class. The Gazette text reviewed does not enumerate covered classes or identify the designated portal. The direct GovtPress PDF remains a retrieval gap; the text is recorded from a Gazette archive mirror.

The Department Enquiry System was extended using its 2024 onboarding manual and public Nodal Officer roster. Manual role topology: one Department Admin per department; one Nodal Officer per department; one or more Disciplinary Authorities at department-authorised office levels. Public roster on 24 Dec 2026: 52 displayed rows, 40 appointment-awaited, 11 non-placeholder populated and one Test placeholder; no page-specific last-updated date. This is not a legal department count, verified appointment list, active-use audit or non-compliance finding.

Added 20 explicit controls in data/department_enquiry_compliance_controls.json. Every control requires owner confirmation and remains not_verified; duplicate_build_decision remains retain_existing_portal_pending_assessment. Dashboard and validator are being aligned to this dataset. A dedicated P1 validation queue entry SYS-OWNER-VALIDATION-DE-CCA-RULE30A-2026-12 and unsent draft docs/DEPARTMENTAL_ENQUIRY_RULE_30A_COMPLIANCE_VALIDATION.md are now present.

Next milestone: obtain original GovtPress Gazette PDF and the 16 Mar 2026 GAD forwarding circular; identify Rule 30A covered department/classes and formal portal designation; validate end-to-end stage coverage and Rule 30 / Rule 14 controls with authorised owners and non-identifying aggregates. No portal replacement, AI adjudication, legal action, notices or Government contact is authorised.


## Pre-Rule 30A portal-adoption evidence and product-identity gate — 24 December 2026

A third-party archive page reproduces GAD circular F 11-05/2021/1-10 dated 30 Apr 2024. It cites GAD circular 425/1840713/2022/3/1 dated 26 Apr 2024 and says all departments were to bring pending departmental enquiry cases online on the portal created for that purpose by 30 Apr 2024, with all DE proceedings thereafter to be conducted only on that portal. The attached PDF is sign-in gated. The portal product/application ID is not in the accessible excerpt, and actual department onboarding was not verified.

The 26 Apr 2024 circular is metadata-only because its attachment is unread. A separate 14 Jul 2023 GAD index entry references CCA Rule 10 amendment and show-cause notice via an online portal; its body is unread. These antecedents are not proof that the 2023/2024 portal is the current hrms.mp.gov.in Department Enquiry System.

Added historic policy observations POL-MP-DE-PORTAL-IMPLEMENTATION-2024-04-30 and POL-MP-DE-RULE10-ONLINE-SCN-INDEX-2023-07-14, plus DE-CCA-21 in the 21-control compliance matrix. Next validation must reconcile (a) 2023 online Rule 10 SCN process, (b) 2024 pending-case portal and all-DE-action instruction, (c) current Department Enquiry System product identity, and (d) 2026 Rule 30A covered classes and portal designation. The 30 Apr 2024 circular's MAP_IT technical-assistance label is treated as historic and must be reconciled with the 2021 MPSeDC successor order. No current support owner is inferred.


## Latest accepted checkpoint — 24 December 2026, 17:12 IST

The accepted main branch now holds 136 sources, 160 evidence claims, 13 digital systems, 11 coverage observations, 10 unresolved system relationships, 12 policy observations, 7 system responsibility rows, 3 owner-validation queues and 21 Department Enquiry compliance controls. All 21 DE controls are not_verified and all source/claim references resolve. The new DE-CCA-21 records the historic 30 Apr 2024 GAD portal-only departmental-enquiry instruction; 26 Apr 2024 circular and 14 Jul 2023 Rule 10 online-SCN entry remain metadata/attachment retrieval gaps. These historic instructions are not evidence of current product identity or compliance. CI #395 passed dataset validation, 208 tests and JavaScript syntax.


## Current delivery status — 25 December 2026
- Phase 0 scaffold: COMPLETE.
- Phase 1 registry: IN PROGRESS; 86 canonical entity candidates and 56 department selector candidates, but current legal master count and full parentage remain unverified.
- Phase 2 public dashboard MVP: DEPLOYED and accessible read-only at https://mp-govai-opportunity-observatory.vercel.app/ ; not final statewide coverage.
- Phase 3 systems/process inventory: IN PROGRESS; 31 system observations and 6 process observations, with owner validation gaps.
- Phase 4 tender intelligence: candidate dataset populated with 12 records; lifecycle/document verification incomplete.
- Phase 5 source monitoring: NOT ENABLED; manual review only pending source-specific permissions.
- Phase 6 opportunity inventory: 5 hypotheses; 0 validated opportunities.
- Phase 7 Mini-DPR: draft/prototype capability exists; not a fully connected AI generator or approved DPR workflow.
- Phase 8 statewide coverage/pilot dossier: NOT COMPLETE.

The next release sequence is dashboard-first (audit current UI, data binding, truthful statuses and evidence freshness), then bounded parallel coverage expansion for Finance, Urban Development, MSME/Industry and Agriculture, while procurement issuer coverage proceeds in parallel. Do not rebuild the dashboard from scratch or spend cycles deep-diving one isolated institution without a statewide coverage payoff.


## Corrective programme status — AI/database/backend (25 December 2026)

The current static dashboard is not the target AI-powered ecosystem. The database/API, AI/RAG assistant and agent runtime are not implemented. The user's live data-visibility complaint remains an open functional defect. Treat the following as new critical phases, not optional polish:

- Phase 2A: production browser data-loading diagnostics and fix.
- Phase 2B: dedicated database + API + secure server-side configuration, after confirming a zero-cost viable platform.
- Phase 2C: evidence-grounded bilingual AI copilot, retrieval and evaluation.
- Phase 2D: orchestrated agent workflows, source ingestion/review and AI-assisted Mini-DPR.

Full acceptance criteria: `docs/ORIGINAL_OBJECTIVE_VS_IMPLEMENTATION_AUDIT_2026-12-25.md`.


## Execution update — 25 December 2026, database foundation and AI/API implementation

This section supersedes earlier checkpoint statements that no dedicated database exists. A dedicated Neon PostgreSQL 17 project has now been provisioned:
- Project: `bold-cake-45013752`; region AWS Asia Pacific (Singapore); default branch `br-frosty-pine-brnh1o9a`; database `mp_govai`; role `govai_app`.
- Schema: `govai`; 15 relational tables. Migration: `migrations/001_initial_schema.sql`.
- SQL-verified seed counts: 86 institutions, 49 aliases, 16 relationships, 246 sources, 216 evidence claims (211 linked to source records), 31 system observations, 15 process observations, 12 tender candidates and 5 opportunity hypotheses.
- All 246 sources remain disabled; zero unattended monitors are enabled. Tender rows are candidates, not all verified active/awarded. Opportunities remain hypotheses. No employee PII or confidential Government data was imported.
- Private pooled connection is stored as encrypted Vercel `DATABASE_URL`; never expose it in GitHub or browser code.

### Backend and AI status
- GitHub contains `api/health.js`, `api/assistant.js`, root `package.json`, the AI Research Assistant workspace and visible per-dataset health diagnostics.
- The assistant API retrieves records from PostgreSQL, logs AI runs and rejects citation IDs outside the retrieved evidence set.
- Vercel config values: `AI_PROVIDER=gemini`, `AI_MODEL=gemini-3.5-flash-lite`. Private `AI_API_KEY` is still missing, so actual model inference is not active.
- Gemini free tier is the zero-new-subscription candidate, subject to model/account/quota eligibility. Google states that free-tier prompts/responses may be used to improve products; send public research data only. Never send employee, confidential, case-level or non-public Government data.

### Production deployment gate
- Latest Vercel production deployment remains at commit `98e24d06372729e316087c2676b9025683bd2d31`, before the API files and Assistant UI.
- Live `/api/health` on that older deployment returned 404. Current GitHub `main` has newer code but has not yet reached production. Do not call the assistant operational.
- A first Neon Function experiment failed to load its unbundled PostgreSQL dependency and was deleted. The chosen backend is the repository's Vercel Node API plus Neon PostgreSQL.

### Exact next execution point
1. Verify GitHub Actions for current HEAD.
2. Deploy current GitHub `main` to Vercel and verify exact deployed SHA, data-health panel and `/api/health`.
3. Add the Google AI Studio key as private Vercel `AI_API_KEY` (never paste it into GitHub or browser code), then redeploy.
4. Run Hindi/English evidence-grounding tests; verify citations, source links, AI run logs, rate limits and failure states.
5. Add a reproducible JSON-to-PostgreSQL sync script and reconciliation tests, then expand hybrid retrieval and agent workflows.

Until deployment and key gates pass, describe the database as provisioned and seeded, API as implemented in GitHub, and AI inference as key-pending. Do not claim a live AI assistant or complete statewide Observatory.


---

# Canonical product-goal alignment — 25 December 2026

**Controlling product specification:** [docs/PRODUCT_GOAL_BASELINE_V2_2026-12-25.md](docs/PRODUCT_GOAL_BASELINE_V2_2026-12-25.md)

The phase sequence above is now interpreted as one integrated delivery programme, not disconnected research loops:

1. **Primary mission:** statewide Government Operations, Existing-System and AI Automation Intelligence across all eligible MP ministries/departments, HODs/directorates/field offices, corporations, nigams, boards, mandals, PSUs, authorities, commissions and other public bodies.
2. **Connected procurement mission:** capture the permitted public tender universe, classify all tenders by category/subcategory, and provide a technology-bearing lens for IT/software/ERP/AI/cloud/cybersecurity/network/GIS/IoT/hardware and technology components embedded in non-IT tenders.
3. **Unified experience:** cross-linked institution, process, system, vendor, tender, evidence and opportunity records; global search; contextual AI; self-explanatory Hindi-first interface; universal tooltips; sorting/filtering/pagination; in-platform document and tender experience; source-linked Mini-DPR.
4. **Collection architecture:** bounded parallel source workers, source-policy gates, incremental capture, deduplication, evidence extraction, run ledger, human review and versioned publication. Frontend parallel fetch and CI validation are not source collection.
5. **AI architecture:** real server-side provider/retrieval integration, grounded citations, contextual explanations and tested domain workflows. Provider-not-configured means AI is not live.
6. **Release discipline:** distinguish implemented, CI-tested, deployed, runtime-tested, data-verified and owner-validated. No feature is complete from code presence alone.

### Priority correction

Do not spend further cycles deepening one narrow legal/process thread unless it unblocks a specific registry or automation decision. Execute independent bounded workstreams in parallel: (A) institutional coverage, (B) existing systems/processes, (C) procurement universe, (D) source access and ingestion, (E) dashboard UX acceptance, (F) AI retrieval/evaluation. Reconcile outputs through canonical entity/source/system/process/tender IDs.

### Product completion gates

Use the Definition of Done in Product Goal Baseline v2. In particular, do not claim complete dashboard, automatic data collection, maximum-parallel ingestion, complete tender coverage, one-stop document access or full AI functionality until the relevant runtime, source-policy, coverage and user-experience acceptance tests pass.


---

# Master execution plan — 25 December 2026

The detailed phase-by-phase execution order, current built-vs-missing inventory, dependencies, parallel workstreams, acceptance tests, status vocabulary and exact restart point are governed by [Master Execution & Completion Plan v1](docs/MASTER_EXECUTION_AND_COMPLETION_PLAN_V1_2026-12-25.md).

**Immediate restart checkpoint:** Phase 1 — Production deployment and data integrity gate. Verify the exact Vercel project/alias/deployed SHA, production APIs and static datasets, reconcile Neon counts with repository JSON (including 246 vs 251 source count), confirm AI provider state privately, and browser-test current production before starting broad new feature work.
