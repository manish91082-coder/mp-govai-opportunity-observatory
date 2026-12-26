# MP GovAI Opportunity Observatory

**Independent research prototype. Not an official Government of Madhya Pradesh platform and not endorsed by any public authority.**

Hindi-first evidence-led observatory for research into Madhya Pradesh government administrative entities, internal employee processes, existing public-sector systems, public procurement and responsible automation opportunities.

## Canonical source of truth
This Git repository is the single canonical working location for code, data, schemas, source registers, workflows and continuity:
https://github.com/manish91082-coder/mp-govai-opportunity-observatory

Update tracked files in place. Do not create recurring ZIP exports or duplicate ChatGPT Library project files. ChatGPT Memory is not project-file storage.


## Recovered product goal — two intelligence engines

The Observatory has two primary engines: (1) operational automation opportunity discovery across all eligible MP Government departments, offices and state-controlled/public institutions; and (2) daily public IT/AI/automation/technology tender intelligence by issuing department and organisation. An interactive, evidence-grounded AI workbench connects both engines to a source-linked Concept Note / Mini-DPR Studio.

Canonical detailed specifications:
- [Product and delivery documentation](docs/README.md)
- [Product Charter](docs/PRODUCT_CHARTER.md)
- [Operational Automation Intelligence](docs/OPERATIONAL_AUTOMATION_INTELLIGENCE.md)
- [Technology Tender Intelligence](docs/TECHNOLOGY_TENDER_INTELLIGENCE.md)
- [AI Workbench and Dashboard](docs/AI_WORKBENCH_AND_DASHBOARD.md)
- [Mini-DPR Studio](docs/MINI_DPR_STUDIO.md)
- [Continuity Audit, 24 Dec 2026](docs/CONTINUITY_AUDIT_2026-12-24.md)
- [Procurement Source Access Audit](docs/PROCUREMENT_SOURCE_ACCESS_AUDIT_2026-12-24.md)
- [Procurement Data Access Request Template](docs/PROCUREMENT_DATA_ACCESS_REQUEST_TEMPLATE.md)
- [Manual Tender Candidate Intake](docs/TENDER_CANDIDATE_INTAKE.md)

Implementation status correction (26 Dec 2026): the earlier 25 Dec corrective audit is historical and superseded in part. The current production deployment has a live Neon-backed health API and live entity/tender read APIs; health currently reports 86 institutions, 16 relationships, 251 sources, 216 evidence claims, 31 systems, 15 process observations, 12 tender candidates, 5 opportunity hypotheses and 0 enabled source monitors. The AI provider remains provider_not_configured; no live model inference is available. The dashboard is not feature-complete or statewide-data-complete. See the current continuity ledger and Master Execution & Completion Plan for accepted checkpoints and open gates.

## Public MVP scope
Research internal government operations and employee-support opportunities using public or expressly approved non-sensitive evidence. No employee PII, confidential government data, credentials, private contracts, production government integrations, official approvals, signatures, payments or tender submissions. Citizen-facing services are excluded from this phase.

## Phase 1 registry baseline
- MP e-Service: 56 department-related selector labels, retained as source candidates, not a certified GAD master count.
- IGOD: 54 department results; 15 directorate/commissionerate results.
- MP Government portal: 47 visible sector-navigation links.
- CAG Report No.6/2025: 55 departments in audit context for year ended 31 March 2023, with a tax-department grouping footnote.
- These are different taxonomies and must not be merged or averaged.
- Health merger correction: the e-Service labels for Public Health and Family Welfare and Medical Education are crosswalked to one canonical Public Health and Medical Education Department using the official 2023-24 department administrative report and Gazette No.369 dated 30 Dec 2025. They are not counted as two current departments.
- The 2023-24 department report is used as a worked hierarchy case; its offices and post counts are historical until 2026 confirmation.

## Latest Energy sector existing-systems baseline — 25 Dec 2026
- Five existing-system observations added: MPMKVVCL Oracle ERP, MPMKVVCL internal application catalogue, MP SLDC scheduling/commercial portal, MPERC e-Filing, and the shared MPOnline consumer gateway.
- Three documented process candidates added: utility ERP cross-functional scope, SLDC scheduling/DSM and MPERC petition filing.
- Six new source records and six evidence claims; all sources remain disabled/manual-review-only.
- Digital system observations: 18; process hypotheses: 7; sources: 164; evidence claims: 189.
- No current live deployment, process volume, integration, workflow gap, savings or automation opportunity is asserted. Existing-system-first remains mandatory.
- Next: reconcile ERP and application catalogue against current contracts/owner inventory, map three DISCOM interfaces, verify SLDC ABT/WBES architecture and current procedure, and clarify MPERC physical-filing transition.

## Latest Energy sector baseline — accepted 25 Dec 2026
- Five existing-system observations added: MPMKVVCL Oracle ERP, internal application catalogue, SLDC scheduling/commercial portal, MPERC e-Filing and MPOnline consumer gateway.
- Three documented process candidates are stored separately in `data/energy_sector_process_baseline.json`. The fixed four-record historical e-Mandi registry `data/system_process_hypotheses.json` remains unchanged.
- Six new source records and six evidence claims; all sources remain disabled/manual-review-only.
- Counts: digital system observations 18; Energy process baseline 3; historical e-Mandi hypotheses 4; sources 164; evidence claims 189; entities 86; relationships 16.
- GitHub Actions Run #455 SUCCESS; 222 tests passed, dataset validation and JavaScript syntax passed.
- No current live deployment, process volume, integration, workflow gap, savings or automation opportunity is asserted.

## Three-DISCOM cross-system baseline — 25 Dec 2026
- Central MPMKVVCL: Oracle ERP/module responsibility evidence, internal application catalogue and 2025 Oracle ATS tender.
- East MPPoKVVCL: 2026 ERP operation, maintenance and modernization tender TS 1759 (₹21.90 crore as displayed; delivery/award not verified).
- West MPPaKVVCL: 2026 IT application licences/services TS 1934, Oracle ATS TS 1978, Data Centre/IT/WAN support TS 1976 and MPPMCL KfW system-strengthening consultant tender.
- Added `data/discom_cross_system_reconciliation.json`: 3 DISCOM profiles, 6 procurement records and 5 inter-system handoffs. Sources remain disabled/manual-review-only.
- Backend interfaces, system-of-record, vendor awards, live status and process gaps remain unverified. `data/tenders.json` remains empty pending tender-document/lifecycle validation.

## DISCOM tender intelligence — 25 Dec 2026
- Six MPTenders-indexed candidates added to `data/tenders.json`: Central Oracle ERP ATS; East ERP O&M/modernization; West IT application licences/services, Oracle ATS, Data Centre/WAN support; MPPMCL KfW project implementation consultant.
- All six remain pending/unknown with review_status=needs_more_evidence. Direct detail-page opens returned expired-session/unauthorised-access responses; no CAPTCHA/session bypass was attempted.
- GitHub Actions Run #474 SUCCESS; 224 tests passed, dataset validation and JavaScript syntax passed.

## Statewide Energy ecosystem architecture baseline — 25 Dec 2026
- Research scope covers MPPGCL, MPPTCL, MPPMCL, MP SLDC and the three DISCOMs.
- Public evidence records MPPGCL Project e-Genco (Oct 2024 historical status), MPPTCL SAP ECC to S/4HANA with RISE migration procurement, SCADA staffing and Sarni SCADA upgrade tenders, MPPMCL internal application catalogue, and SLDC 2024 scheduling/ABT/AMR/energy-accounting procedure.
- Machine-readable baseline: `data/energy_ecosystem_architecture_baseline.json` (7 entities, 6 system rows, 4 process records, 7 cross-entity handoffs, 5 pending procurement candidates).
- All awards, current deployments and interfaces remain unverified; no process gaps/savings or automation approvals inferred. No live grid/OT access.

## Business (Allocation) Rules version control
A separate rules-version register tracks the 06 Oct 2023 compiled Rules index and later amendments listed through Gazette No.369 dated 30 Dec 2025. It is an incomplete version chain, not a consolidated 2026 Schedule. Gazette No.372 dated 4 Dec 2026 is a ministerial charge assignment under Rule 4, not by itself a full department roster. The authoritative department count remains null.

## Directory navigation crosswalk
The MP Government portal displays 47 visible departmental links grouped in nine sectors. A manually reviewed label-level crosswalk maps these 47 links to 47 unique e-Service selector candidates. Nine e-Service labels are not visible in that navigation snapshot: Tribal Affairs, Cottage and Village Industries, New and Renewable Energy, Denotified/Nomadic Tribes Development, Overseas Indian, MSME, Anand, GAD Personnel and Public Assets Management. This does not prove non-existence or legal department status. Two possible alias matches remain for GAD Schedule review.

## Dynamic update model
Official source allowlist → manual/scheduled metadata scan → hash/change detection → candidate review → human evidence verification → versioned JSON commit → static-site deployment. Updates are not real-time; discovered changes are not automatically verified facts.

## Evidence rules
V1 official primary; V2 official operational confirmation; S secondary; I inference/proposal; U pending. Every claim retains source, publisher, date, scope and verification state. Unknown remains unknown.

## Technology
Static HTML/CSS/JavaScript and versioned JSON. Cloudflare Pages is the static-hosting candidate. No Workers, Pages Functions, D1 or R2 in MVP. GitHub Actions validates data and runs tests. Source watch is manual-only until each source is approved for terms/robots and lawful access.

## Security
This repository is Public. Commit only code and public, non-sensitive research. Never commit secrets, credentials, personal employee data, restricted documents or unpublished government contracts.

## Current status

**As-of baseline: 25 December 2026.** Canonical repository: [manish91082-coder/mp-govai-opportunity-observatory](https://github.com/manish91082-coder/mp-govai-opportunity-observatory), branch `main`. Latest Energy/power-sector graph data commit: `7febf976ee1052dcd56bbb224688c80bfcae26a9`; test correction commit: `279c2f5a75f8585d7c65b46d6c7bbe89d3a52008`; Run #440 SUCCESS (221 tests, dataset validation and JavaScript syntax passed).

The goal remains two connected intelligence engines plus the evidence-grounded dashboard, AI workbench and Concept Note / Mini-DPR decision layer. See [Project Execution Strategy](docs/PROJECT_EXECUTION_STRATEGY_2026-12-25.md).

**Current research inventory (not completeness claims):**
- MP e-Service: 56 department-related selector labels; discovery candidates, not a certified GAD legal master.
- IGOD Departments listing: 54 results, page footer Last Updated 24 Dec 2026.
- Canonical entity registry: 86 records, including five Finance directorate candidates and 11 Energy/power-sector candidates.
- Institutional relationships: 16, including seven Energy power-sector edges: four explicit Energy administrative-control relationships to MPPMCL and three DISCOMs, plus three MPPMCL holding-company edges.
- Energy graph: seven Government-company candidates (MPPMCL, MPPGCL, MPPTCL, three DISCOMs, MPUVN); two Inspectorate/CEI candidates retained separately; MPERC is a separate statutory regulator; SLDC is an unresolved entity candidate. No direct Energy administrative-control edge is asserted for MPPGCL, MPPTCL or MPUVN in this increment.
- Finance graph: five directorate candidates; current 2026 organogram and IGOD classification mismatch unresolved.
- Sources: 158; evidence claims: 183. All sources remain disabled and manual-review-only.
- No new validated process, confirmed workflow gap, or confirmed opportunity is claimed in this increment.

**Execution control:** keep legal entity, administrative control, holding-company ownership, directory membership and service-portal association as separate relationship types. Do not treat IGOD category labels or website links as proof of legal form or direct parentage.

## 2026 Cabinet-approved changes awaiting legal instrument — 23 December 2026
NDTV MPCG (17 Mar 2026) and Times of India (18 Mar 2026) reported that the Madhya Pradesh Cabinet approved (a) renaming the Animal Husbandry and Dairy Development Department and its directorate to Cow Husbandry and Animal Husbandry Department / Directorate, and (b) moving allocation of the Madhya Pradesh Stores Purchase and Service Procurement Rules from MSME to Finance Department.
The original GAD Schedule amendment/Gazette and commencement dates have not yet been retrieved. Both changes are recorded as cabinet_approved_notification_pending. The old e-Service animal husbandry label is preserved and provisionally crosswalked to a canonical candidate. The procurement change is limited to allocation/administration of the Rules; it does not prove that all tender issuers, procurement operations or MP eProcurement administration moved to Finance. Do not mark either change legally effective until the original instrument is obtained.

## IGOD category discovery snapshot
130 raw memberships captured across nine non-department categories: 15 directorates/commissionerates, 4 attached/subordinated offices, 6 commissions/committees (stale page), 9 statutory/autonomous bodies, 25 boards/undertakings, 7 PSUs/JVs/companies/societies, 24 academies/institutions, 5 schemes/programmes/missions/applications and 25 visible Others entries out of 40 results. Districts page shows 55 results; first 25 names captured. Counts are non-additive, category labels may overlap, and raw memberships are not canonical entities. Parent links/legal form remain unresolved. 


Correction dated 23 Dec 2026: direct opening of the IGOD Schemes / Programmes / Missions / Applications category shows 15 results, not the earlier partial capture of five. All 15 visible labels are now captured. Raw IGOD membership total is 130, not 120. This count remains directory memberships, not unique legal entities.

## IGOD duplicate audit — first pass, 23 December 2026
Across 130 raw membership rows, normalized display-name exact duplicates: 0; listed website domains: 108, unique domains: 108, repeated domains: 0; 22 records have no listed website. Two possible relationship cases are queued: Gwalior/Sagar divisional commissioners (distinct geographic offices; do not merge) and Environment Surveillance Centre vs MP Pollution Control Board (possible component/parent relationship, verify). This is not proof of 130 unique legal entities; semantic aliases, parent/subordinate relationships and legal status remain open.

## IGOD Others continuation update — 23 December 2026
Five additional named memberships were captured from the IGOD continuation URL organizations_more/25/5: Madhya Pradesh Police; Madhya Pradesh State Agricultural Marketing (Mandi) Board; Madhya Pradesh State Employment Guarantee Council (MGNREGA); Madhya Pradesh Warehousing and Logistics Corporation; MP Online Limited Citizen Services Portal. Others capture is now 30/40, with 10 records still outstanding. Total raw memberships are 135. The first-pass duplicate audit covers all 135 records; this is still not a unique legal-entity count.

## Geographic directory baseline — 23 December 2026
The official Government of Madhya Pradesh District Portal lists 55 districts and 10 divisions. The registry now contains all 55 district directory candidates and all 10 division candidates. The first 25 districts cross-match with IGOD's first visible group; 30 more are supplied from the State Portal list. “Khandwa” on the State Portal corresponds to IGOD's “Khandwa (East Nimar)” label and is kept as one candidate with a source-name variant. District-to-division parentage is not inferred; parent_division_id remains null until division-wise official orders/maps are reviewed. Current Revenue Department district creation/renaming effective dates also remain to be verified.


## District-to-Revenue-Division relationship layer — 23 December 2026
The 55 districts now have 55 source-linked relationship candidates across the 10 official divisional websites. 53 parent_division_id links are source-linked; two remain null due to conflicting official pages:
- Pandhurna: Jabalpur Division home page lists it as the ninth district; its separate About Division page still says eight and omits it.
- Maihar: Rewa Division's dedicated Divisional Districts page lists it among six districts; the division home page contains an older five-district narrative omitting it.
For both, candidate_parent_division_id is populated but parent_division_id remains null pending current Revenue/GAD primary order verification. No effective dates are inferred. Division pages provide the source membership evidence, not legal commencement dates.


## Authoritative geography source and Indore hierarchy pilot — 23 December 2026

### LGD as the standard-location-code spine
The Ministry of Panchayati Raj Local Government Directory (LGD) describes itself as a unified authoritative directory for land/revenue, rural and urban local-government geography, with standardized codes for districts, sub-districts, villages, development blocks, local bodies and wards. Its landing page showed data updated 23 Dec 2026 at 16:00 IST. The public sub-district, development-block and village lookup pages display CAPTCHA. The project will not bypass CAPTCHA or automate challenge solving; use official downloadable reports/exports or an approved state/LGD access route. No Madhya Pradesh LGD code dataset has yet been ingested.

### Administrative restructuring freeze
An indexed official Madhya Pradesh Assembly answer states the Administrative Unit Reorganisation Commission was constituted by Revenue Department Gazette dated 12 Mar 2024, its term was extended to 12 Mar 2027 by Revenue Department order dated 18 Mar 2026, and boundary changes were frozen from 31 Dec 2025 for Census 2027. The full Assembly page and original Gazette/order are still pending direct retrieval. Current unit proposals must not be presented as implemented boundary changes.

### Indore pilot dataset
24 source-listed unit candidates are stored: 10 Revenue Tehsil labels, 10 Revenue Subdivision labels and 4 Development Block labels. Their source page timestamps vary (2019, 2020, 2022 and 2026). The 10 tehsil names are historical candidates only: the Tehsil page (last updated 22 Mar 2020) lists 10; the Demography page (last updated 30 Jul 2026) says 5 Revenue Tehsils and 10 Revenue Subdivisions. The current verified Revenue Tehsil count is therefore null. The older tehsil/subdivision name crosswalk contains ten label matches only; it creates no administrative equivalence or parent links.

The Indore Subdivision & Blocks page (last updated 16 Aug 2019) lists 10 subdivisions and four development blocks. The Revenue Department page (last updated 25 Feb 2022) lists ten subdivisions, 46 RI Circles and 335 Patwari Halkas. The Demography page (last updated 30 Jul 2026) reports 10 Revenue Subdivisions, 5 Revenue Tehsils, 312 Gram Panchayats, 9 ULBs, 676 Revenue Villages and 621 Development Villages. A 2019 Tehsil & Village table lists five rows whose counts sum to 677. These historical page snapshots are not combined; current LGD codes and Revenue/Panchayat orders are required.

### Existing digital system observation
The Indore GIS official district page (last updated 16 Mar 2026) publicly describes a GIS system and links to indoregis.mp.gov.in, including spatial layers for roads, drinking water, sewerage, land use, government assets, schools, hospitals and public infrastructure. The dataset records it as a publicly described system only. Employee workflow use, integrations, live refresh, vendor/contract and security controls remain unverified.


## Indore eOffice and role-family evidence layer — 23 December 2026

### eOffice resource catalogue
The District Administration Indore eOffice page (last updated 13 Jan 2022) publishes training tutorials for eOffice basics, Login/Logout, Letter Panji, File Creation, Part File and DFA; implementation artefacts for pre-implementation checklist, system configuration, email forms, Employee Master Data format, digitisation process and file movement; and eFile manuals for receipts, digitisation, file process and options. This establishes a public resource catalogue, not current deployment, adoption, active users, coverage or integration. Linked files have not yet been reviewed. The digital-system observation marks employee use, integrations, vendor, security and live refresh as not verified.

### Role-family directory aggregates
The Indore District Officers directory (last updated 16 Oct 2026) has 10 SDM designation rows, 10 Tehsildar designation rows and 4 Janpad Panchayat CEO designation rows. Only aggregate role-family counts are stored. Names and contact details are excluded. These counts are directory listings, not sanctioned strength, filled posts or employee headcount, and do not resolve the current 5-vs-10 Revenue Tehsil conflict.

### Process-surface research candidates
Four process surfaces are registered from the eOffice public resource catalogue: Letter Panji, eFile receipts, eFile digitisation and file movement. Workflow steps have not been extracted from manuals; roles are not mapped; transaction volume is unknown; and every row has status research_candidate_only. No automation opportunity is recommended until manuals, current routing/retention rules and actual deployment are reviewed.



## eOffice manual content review — supersedes earlier unextracted-step note (23 December 2026)
The four linked historical manuals/process formats have now been inspected, including relevant page screenshots. The four Indore eOffice process-surface records have been upgraded from title-only catalogue topics to manual-described steps:
1. Incoming letter receipt / Letter Panji: scan to PDF, Browse & Diarise, upload, mandatory metadata, Generate or Generate & Send, recipient routing, send-back, file attachment, dispatch and movement tracking.
2. Physical file digitisation/eFile migration: arrange and paginate notesheets/correspondence, separate scans, PDF and grayscale/black-white 150–200 dpi specification, naming/folders, FTP upload, source→destination mapping, Verify Details and finalise.
3. Notesheet/draft approval: Green/Yellow note persistence semantics, quick noting/reference, draft creation, preview/edit/approval; approved Word draft converts to non-editable PDF.
4. File movement/dispatch: CRU or self-dispatch, follow-up/no-follow-up, movement history, Send Back, file/receipt attachment and detach controls.

Manual references and claims are attached to each row. These are historical manual-described flows, not verified current Indore operations. Exact current role assignments and approval matrix remain unverified; generic manual-described roles are recorded, process volume remains unknown, and every item remains research_candidate_only. The manual page was last updated 13 Jan 2022 and linked documents are legacy resources; current deployment/version/SOP/access controls need confirmation.

Security/privacy guardrails: the receipts manual says the ministry demo site is for practice only and formal documents must not be uploaded there. Legacy manuals include credential-like examples and screenshots with example user identifiers; none are copied or used. The page's “Employee Master Data Base Format” link opens a file titled “Sample Email Account Format”; only the label/filename mismatch and sensitive field categories are recorded. No employee rows, names, phone numbers, email addresses, DOBs, logins or credentials are stored. Two additional data-quality flags cover legacy manuals and sensitive examples.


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



## Statewide eOffice/KMS/SPARROW coverage baseline — 23 February 2026

The Madhya Pradesh Legislative Assembly proceedings PDF dated 23 February 2026 (printed pp.133–134) contains a ministerial statement by the Minister of State (General Administration):
- Departmental circulars dated 9 Jan 2025 and 16 Jan 2025 were cited as directing government work, files and correspondence through eOffice at Mantralaya, district, division, HOD and office levels.
- Reported eOffice/eFile rollout: 56 Mantralaya departments, 276 HODs, 10 divisions and 55 districts.
- Reported usage/output: approximately 60,000 eFile users and approximately 8 lakh eFiles created.
- KMS: more than 2.61 lakh files digitised/uploaded for 41 Mantralaya departments.
- SPARROW: 26 departments using the application; about 34,000 employees submitting APARs online.

Critical source-quality caveat: the official Assembly PDF repeatedly labels itself "अशोधित / प्रकाशन के लिए नहीं" (uncorrected / not for publication). These are dated ministerial statement figures, not an audited data export and not a December 2026 live status. The circulars dated 9/16 Jan 2025 have not yet been independently retrieved. No Indore-specific active-user count, office-by-office coverage, current version or role/module permission matrix is provided. Accordingly the project records them as official reported snapshots, with current Dec 2026 status not_verified and Indore office-specific active users null.

This changes the research baseline: state-level eOffice implementation is no longer an unknown. It is reported across all 55 districts, 10 divisions, 56 Mantralaya departments and 276 HODs as of the 23 Feb 2026 Assembly statement. The unresolved question is now the exact current Indore office coverage, active usage, module configuration, workflow state reporting and authorised aggregate baseline.



## eOffice statewide mandatory signature controls and Indore rollout evidence — 23 December 2026

### Primary GAD circular (14 February 2025)
GAD circular F 11-16/2021/01/09, issued 14 February 2025 and digitally signed, is addressed to all MP department Secretaries, HODs, Divisional Commissioners and Collectors. It states that digital signatures are necessary on eFiles for security/confidentiality and directs clerical assistants and senior officers at every level to use DSC/eSign and write their own opinion/note before forwarding; a Blank Note is explicitly prohibited. The annex identifies Aadhaar-based eSign and DSC-based signing and says a draft must be approved before the signing authority applies eSign. This is a statewide procedural mandate, not evidence that each Indore office is currently compliant.

### Earlier rollout circulars (evidence grades kept separate)
- 9 January 2025 GAD/55/01/0002/2024: a third-party mirror reports training, MPSEDC scanning/digitisation support, no physical files at the Chief Secretary's Office after 6 Jan, HOD target 31 Jan, district target 31 Mar and EMD update within 7 days. Original signed PDF not retrieved; these are secondary-reported deadlines, not proof of completion.
- 16 January 2025 GAD/55/01/0002/2024: third-party index provides title/date for HOD/district/division rollout; embedded Drive preview did not load. The 14 Feb primary circular references it, but no substantive instruction is inferred until the original is read.

### Indore-specific secondary preparation report
Agniban, 16 March 2025, reports preparation for Collectorate/Commissioner Office eOffice file handling from 1 April 2025, two training groups for 22 clerical staff, government email ID preparation and Zila Panchayat CEO as district nodal officer. This is secondary evidence of preparation/planned go-live, not proof that the system went live as planned, covered all district offices or remains active in December 2026. Current official post-go-live verification is still required.

### AI governance boundary
The AI system can provide search, summarisation, drafting assistance, completeness checks and read-only analytics in an authorised secure environment. It must never create/forward a Blank Note, apply an officer's DSC/eSign, perform Aadhaar authentication, collect/store Aadhaar/OTP/TOTP/biometrics/DSC PIN/private keys, approve drafts, sign, dispatch, or act as the competent authority. A human officer must write their own opinion/note and make the authorised approval/signature action.


## Indore historical administrative hierarchy baseline — 23 September 2021

A Collector-forwarded Indore District Environment Plan hosted on the MP Pollution Control Board website carries Collector letter no. 2474/Steno/21 dated 23 Sep 2021. It reports:
- Table: 10 Revenue Subdivisions, 5 Revenue Tehsils, 312 Gram Panchayats, 9 Nagar Palika/Nagar Parishad, 676 Revenue Villages and 621 Development Villages.
- Narrative: says “10 tehsils” but visibly names only nine (Indore, Mhow, Sanwer, Depalpur, Hatod, Kanadiya, Bicholi Hapsi, Khudel, Rau).
- Historical role structure: Collector/DM heads district; SDMs placed at block level; Tehsildars as revenue officers in tehsils; CEO Zila Panchayat at district level; Janpad Panchayat offices at tehsil level under Janpad CEO.

This is a 2021 historical administrative plan, not a current sanctioned office chart or legal roster. The 5-Revenue-Tehsil table count is also reported by the latest Indore Demography page dated 30 Jul 2026, so the Observatory now displays “latest published official count = 5” with its date/source, but keeps “legally verified current count” null until current Revenue/GAD notification and LGD codes establish the roster. The ten historical tehsil labels are not merged with the ten revenue subdivisions.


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


## Indore LGD name-level cross-check — 23 December 2026

The NIC/MeitY IGOD Indore Sub-Districts page now displays all ten roster names and labels LGD as its source (10/10 name matches). Individual LGD code values are not displayed: code capture remains 0/10 and the current jurisdiction crosswalk remains pending. The OGD catalogue shows an LGD download/API route updated 22 Dec 2026, but its page includes a sandbox warning and the dataset bytes have not been validated. This is a route for further verification, not imported data.


## Mini-DPR Studio status — 24 December 2026

A deterministic, source-linked Concept Note / preliminary Mini-DPR composer is now implemented for the 18 discovery hypotheses. It supports record selection, structured sections, evidence/source references, explicit missing-data and human-control caveats, Markdown export and browser print/save-to-PDF. It is not AI-generated: no AI model/provider/backend is connected yet. Drafts remain research documents, not official or approved DPRs.


## Procurement-source access refinement — 24 December 2026

MP Tenders organisation/classification search forms are CAPTCHA-gated. CPPP public human search is documented, but the CPPP XML upload guide is for authenticated publisher-side metadata publication, not a reader API. CPPP's June 2025 newsletter reports GeM bid cross-listing. These findings do not authorise automated collection; MP Tenders, GeM and CPPP remain disabled pending source-specific permission.


## Statewide existing-system baseline — 24 December 2026

The Operational Automation Engine now includes a dated NIC September 2026 baseline for eUttar, Chief Secretary Office MIS, eCabinet and the CM Dashboard. Six published-system process observations and three unresolved system-overlap records are wired into the research dashboard. These are not current December 2026 usage audits or confirmed gaps. The project will not build duplicate question/reply, Cabinet, meeting or monitoring systems until NIC/owners provide current module and integration maps. See `docs/STATEWIDE_SYSTEM_AND_PROCESS_BASELINE_2026-12.md`.


## Latest accepted operational automation increment — 24 December 2026

Latest accepted main HEAD: `9091b51ec4335fac8b2120e43d9f34306d7e8f12`; GitHub Actions Run #134 SUCCESS. The repository now registers 108 sources, four additional statewide systems (eUttar, Chief Secretary Office MIS, eCabinet, CM Dashboard), six statewide system-backed process observations and three explicit unresolved system-overlap/anti-duplication records. Dataset validation passed, 130 automated tests passed and both JavaScript files passed syntax checks.

All new processes remain public-system observations only: current Dec 2026 usage, workflow owner, SOP, roles, active volume and integrations are unverified; no confirmed gap or new system proposal is asserted.


## Latest accepted checkpoint — 24 December 2026

Main HEAD `30478417b991a9a396535b6039ba93031463daf6`; GitHub Actions Run #136 SUCCESS. Validation reports 108 registered sources, 131 automated tests passed and both JavaScript syntax checks passed. The system coverage view now displays eight dated snapshots with source, publication precision, evidence status and interpretation caveats; it no longer presents the February 2026 Assembly transcript as the sole source or a live statewide KPI.


## Latest research increment — eMANDI/eANUGYA coverage and anti-duplication — 24 December 2026

NIC Madhya Pradesh State Profile (September 2026, printed pages 32–33) reports eMANDI in 259 APMCs; HR module in 259 Mandi offices, seven divisional offices and 13 technical division offices; MPSAMB Payroll; and Mandi Board Upasthiti App rollout in Division/Technical Wings. Payment Gateway and Finance Management System are listed as under development; rollout to 301 Sub-APMCs and AGRMARKET 2.0 / CRISP integrations are work items, not completed deployment.

The canonical data includes evidence claim `CLM-NIC-MP-EMANDI-HR-PAYROLL-COVERAGE-2026-09`, coverage observation `SYS-COVERAGE-EMANDI-NIC-2026-09`, and system record `SYSOBS-MP-EMANDI-EANUGYA-2026-09`. The existing discovery lead and owner-validation queue were updated. Existing HR/payroll/attendance/transaction functionality creates a strict anti-duplication gate; no new opportunity was promoted. The four older Secretary-manual workflow hypotheses remain historical-only. Current owner, SOP, role permissions, active usage, security, integrations and December 2026 status remain unverified.

See [Project Continuity](CONTINUITY.md) and [Statewide System / Process Baseline](docs/STATEWIDE_SYSTEM_AND_PROCESS_BASELINE_2026-12.md).


Validation note: the latest data increment preserves the repository's strict interpretation contract: all public-source system entries leave employee workflow usage and integrations as `not_verified`, while dated NIC implementation coverage remains separately recorded. The e-Mandi discovery lead retains its exact current role-link / historical-manual caveat, and the September 2026 coverage precision remains month-only.

Validation coverage now includes the eMANDI NIC snapshot in both the statewide September-profile coverage inventory and the public digital-system observation inventory; strict employee-usage/integration unknowns remain unchanged.

Source register, statewide-system baseline and the e-Mandi owner-validation draft have now been aligned with the NIC September 2026 evidence pages 32–33; external validation remains a draft and has not been sent.

## MP HR system overlap checkpoint - 24 December 2026

The public system inventory now records eHRMS and SPARROW separately. eHRMS portal content is last updated 25 July 2022; NeGD India Stack Local lists MPSeDC as implementing agency. NIC MP's SPARROW implementation note is last updated 5 February 2025 and reports 10 departments; the later Feb 2026 Assembly statement reports 26 departments and about 34,000 APAR submitters in an uncorrected transcript. These dated claims are retained separately.

The system-overlap review now has six relationships, including eHRMS with eMANDI HR, eHRMS with eOffice eServiceBook/eLeave references, and eHRMS with SPARROW ACR/APAR. They are possible functional overlaps, not proof of identity, duplicate records or integration. No new HR platform or AI opportunity is approved. A cross-system owner-validation packet is drafted but not sent; it requests aggregate and role-level evidence only.

See the [HR system owner-validation draft](docs/MP_GOVT_HR_SYSTEMS_OWNER_VALIDATION_TEMPLATE.md) and [Statewide system baseline](docs/STATEWIDE_SYSTEM_AND_PROCESS_BASELINE_2026-12.md).

## Attendance stack and source-date correction - 24 December 2026

The system inventory now records 12 digital-system observations and 9 possible identity/integration/functional-overlap relationships. Three attendance-related records were added or expanded:

- **SARTHAK:** NeGD India Stack Local says MPSEDC developed it and names MPSEDC as implementing agency; reports about 1.10 lakh active users, 55 districts and 1,090+ government offices. The entry gives no metric cut-off or denominator methodology and does not identify which HRMS instances are connected. Treat these as publisher-reported directory values, not an independent current audit.
- **eHRMS attendance module:** the historical eHRMS video-manual index lists attendance configuration, applying attendance, configuration updates and employee-data updates. Its footer date is 25 July 2022; current use/deployment remains unverified.
- **MandiBoard Upasthiti:** the eAnugya-hosted manual (displayed update date 06/09/2024) identifies an Android attendance app developed by MPSC NIC (Bhopal), with geo-tagging, selfie/eye-blink attendance, reports and working-hour count. No biometric, image, location or employee-level values are stored. Its exact identity as the Mandi Board Upasthiti App in NIC's eMANDI profile remains a crosswalk question.

MPSEDC's institutional affiliation under the Department of Science and Technology is supported by the 2025 Semiconductor Policy; that policy-specific nodal role does not establish MPSEDC/DoST as the business-policy owner or data controller for eHRMS/SARTHAK.

**SPARROW correction:** the NIC MP webpage footer now displays Last Updated 04.12.2026, not 05 Feb 2025. Its body still reports ten departments but gives no metric cut-off. A separate Assembly transcript dated 23 Feb 2026 reports 26 departments and about 34,000 ACR submitters and is marked uncorrected/not for publication. These are source-specific, potentially non-comparable figures; do not average or treat either as a verified Dec 2026 active count.

No new attendance solution or verified opportunity is approved. The next gate is a role-level system-of-record / attendance event / correction / leave / tour / payroll hand-off map across eHRMS, SARTHAK, eMANDI HR and MandiBoard Upasthiti.
See the HR system owner-validation draft and Statewide system baseline.


## System responsibility crosswalk and Department Enquiry boundary - 24 December 2026

The canonical inventory now has 13 digital-system observations, 10 system-coverage observations, 10 unresolved identity/integration/functional-overlap relationships, 126 disabled/manual-review-only sources and 148 evidence claims. A seven-system first-pass responsibility crosswalk separates policy owner, administrative owner, process owner, application developer, implementation agency, host/operator, data controller and record authority. Current legal owner/assignment remains unverified where public sources do not establish it.

The official CPCT portal reproduces a Science and Technology Department order dated 08 Feb 2021 stating that MAP_IT was dissolved and its assets, projects, agreements, contracts, MOUs and mandates transferred to MPSEDC. The original signed order has not been retrieved. The eHRMS Video Manual credits CoE MPSEDC while an older home-page footer still displays MAP_IT. This is an institutional-transfer clue, not proof that MPSEDC owns every application's policy or data.

A signed Social Justice Directorate letter dated 03 Feb 2026 reports 640 officer/employee records registered in eHRMS across 52 districts and one FY 2025-26 annual property-return upload from Panna by that date. It gives no workforce denominator or active-user measure. This is not statewide adoption rate and not an ACR submission count.

The separately named Department Enquiry System is recorded as an existing internal disciplinary-enquiry tool. Its product identity and shared data boundary with eHRMS remain unresolved. Do not propose a new disciplinary case system.
## CCA Rules electronic departmental enquiry controls - 24 December 2026

Madhya Pradesh Gazette (Extraordinary) No.62 dated 09 March 2026, GAD Notification F 6-2-0002-2026-GAD-3-I, amends the MP Civil Services (CCA) Rules, 1966: Rule 14(7) permits the Inquiring Authority to allow video-conference appearance; substituted Rule 30 lists personal service, registered/speed post or official-email service as alternatives; new Rule 30A requires all procedures for departmental inquiry/disciplinary proceedings for employees of a particular department or class to be conducted electronically through a departmental portal. The Gazette text reviewed does not name the portal or enumerate the covered classes; the GovtPress original PDF still needs retrieval and the current legal entry is transcribed from a Gazette archive mirror.

The existing Government Department Enquiry System is the first portal to assess, not automatically a Rule 30A compliance certificate. Its 2024 onboarding manual describes one Ministry-level Department Admin and one Nodal Officer per department, plus one or more Disciplinary Authorities at authorised office levels. The public Nodal Officer roster retrieved 24 Dec 2026 showed 52 rows: 40 appointment-awaited, 11 non-placeholder populated and one Test placeholder. The roster has no page-specific last-updated date. This is a role-readiness signal only, not a legal department count, proof of appointments, active use or a non-compliance finding.

A 21-point control matrix is stored at data/department_enquiry_compliance_controls.json; all 21 controls remain not_verified. A separate P1 owner-validation queue entry is SYS-OWNER-VALIDATION-DE-CCA-RULE30A-2026-12, draft-only, not contacted and not approved to send. The dedicated draft is docs/DEPARTMENTAL_ENQUIRY_RULE_30A_COMPLIANCE_VALIDATION.md. No replacement portal is proposed; no disciplinary records or personal data are ingested.

A second third-party index (SRS Govt row 913) independently lists the 16 Mar 2026 GAD CCA amendment circular as F-6-2/0002/2026-GAD-03-01. This is bibliographic corroboration only; the circular attachment remains unread and no implementation instructions are inferred.


## 2023–2024 Department Enquiry portal antecedents — 24 December 2026

A third-party archive page reproduces GAD circular F 11-05/2021/1-10 dated 30 Apr 2024, citing GAD circular 425/1840713/2022/3/1 dated 26 Apr 2024. Its visible body says all departments were to bring pending departmental enquiry cases online on the portal created for those cases by 30 Apr 2024, and all departmental enquiry proceedings were to be conducted only on that portal. The linked Drive PDF is sign-in gated; the product name/ID is not in the accessible excerpt. It refers to MAP_IT technical assistance; this is historic attribution and must be reconciled with the 2021 MAP_IT-to-MPSeDC transfer.

The 26 Apr 2024 circular is confirmed by index metadata and attachment preview only; its body is unread. No specific deadline or time limit is inferred from it. A 14 Jul 2023 index entry lists GAD circular एफ-6-1-2022-3-एक as concerning CCA Rule 10 amendment and show-cause notices through an online portal; the circular body is unread and the product identity remains unknown.

New historic policy observations are POL-MP-DE-PORTAL-IMPLEMENTATION-2024-04-30 and POL-MP-DE-RULE10-ONLINE-SCN-INDEX-2023-07-14. New compliance control DE-CCA-21 validates the prior administrative portal instruction and historic-to-current product continuity. All controls remain not_verified; no current compliance or 2024 rollout completion is claimed.


## Latest accepted repository checkpoint — 24 December 2026, 17:12 IST

Current counts: 136 sources; 160 evidence claims; 13 digital-system observations; 11 system-coverage observations; 10 unresolved system relationships; 12 statewide policy-control observations; 7 system-responsibility rows; 3 owner-validation queues; 21 Department Enquiry compliance controls. All 136 sources remain disabled/manual-review-only. All 21 DE controls remain not_verified. GitHub Actions #395 passed dataset validation, 208 tests and JavaScript syntax checks.

## Energy tender lifecycle and MPPMCL application owner reconciliation — 25 Dec 2026
- MPPTCL original SAP tender 2026_MPPTC_496243_1 is marked retendered on the official portal; separate snap-bid 2026_MPPTC_533652_1 remains a distinct record. No AOC/award verified.
- MPPGCL project monitoring official tender ID: 2026_MPPGC_838981_1.
- MPPMCL official website publishes nine application links; app-by-app owner, contract and integrations are pending.
- Machine-readable app inventory: `data/mppmcl_application_owner_inventory.json`. All nine records are research observations only; no login or private data access.


## Public dashboard MVP v1
The current static dashboard is a read-only, Hindi-first public research interface. It reads the repository's JSON datasets directly and presents the available institutional directory candidates, public system observations, process research, opportunity hypotheses, tender candidates and evidence. It does not claim complete statewide coverage, confirmed operational gaps, live tender monitoring, AI-backed analysis or Government endorsement.

- Public deployment is intended through the Vercel Hobby plan linked to this repository.
- Data refresh is currently Git commit/manual research driven. No source monitor is enabled.
- Confirmed opportunity registry remains distinct from discovery hypotheses.
- Dashboard counts preserve source taxonomy boundaries; they are not added into an invented total.
- This dashboard is the primary user-facing deliverable. Research expansion should continue in parallel only where it fills a visible coverage or verification gap.


## Public MVP deployment
- Live production dashboard: https://mp-govai-opportunity-observatory.vercel.app/
- Hosting: Vercel Hobby team; Git-linked to this repository's `main` branch for automatic production deployments on pushes.
- Latest dashboard commit at launch: `47bb32c803c5358fc44cfa1354b41bb492af6919`; deployment reached READY.
- Production custom project domain is public: password protection is off and Vercel SSO protection is limited to Preview deployments. Preview URLs remain protected.
- Static read-only frontend; public JSON datasets only. No AI backend, no government integration, no automated source monitoring or citizen/employee transactions.
- Public deployment is independent research, not an official MP Government portal or endorsement.


## Online resource inventory in the public dashboard
The canonical online resource catalogue is `data/sources.json`. At the 25 Dec 2026 dashboard-first checkpoint it contains 182 registered resource records spanning official directories, government portals, Gazette/legal sources, department and institution sites, digital system/app catalogues, manuals, regulatory/audit material and tender notices. All 182 remain manual-review-only; 0 are enabled and 0 have approved automated-access terms. The Evidence Centre now exposes a searchable public resource directory, category summaries and direct publisher links. Search supports resource title, publisher, URL, host, scope, source ID and source type. The UI displays up to 50 matches at a time. This is an inventory, not proof that every URL is currently live or that unattended collection is permitted.


## Source relationship crosswalk — 25 December 2026
Added `data/source_relationships.json`, a deterministic relationship layer for all 182 registered sources. Joins use only explicit entity.source_ids, exact evidence-claim source URL matches, system observation source_claim_id through exact claim URL, and tender source_id / issuer entity ID. No fuzzy-name or inferred legal-parent relationship is created.
- 45 sources linked to at least one entity, system or tender.
- 125 sources have evidence-claim links but no direct entity/system/tender relationship.
- 12 sources have no explicit relationship yet and are queued for controlled reconciliation.
- 61 entities, 29 system observations and 12 tender records linked.
- 207 claim links retained.
The Evidence Centre now supports related institution/system/tender search and displays relationship counts. These are traceability links, not proof of legal ownership or current system operation.


## Statewide entity evidence coverage matrix — 25 December 2026
Added `data/entity_coverage.json` for 86 canonical entity records, joined by exact entity IDs to the 56 e-Service department candidates, 56-row Schedule crosswalk, 56-entry IGOD department profile research queue, source relationship crosswalk, system observations, tender issuer IDs and workflow hypotheses.
- Entity types include 55 department records plus directorates, attached offices, PSUs, boards, commissions, authorities and other entity candidates.
- 61 entities have linked source records; 7 have system observations; 6 have tender records; 2 have department workflow hypotheses.
- 54 entity records have department Schedule crosswalk links. The Schedule crosswalk still does not certify the complete current department master.
- IGOD queue: 15 profile IDs resolved from category links, 41 not located, only 1 profile directly reviewed. A resolved profile ID is not a reviewed profile or legal parentage finding.
The Government Entities page now shows a statewide evidence-coverage matrix and summary. All coverage is a research snapshot; missing links are not evidence of non-existence.


## IGOD directory membership → entity identity reconciliation — 25 December 2026
Added `data/igod_membership_entity_crosswalk.json` for all 136 raw IGOD directory memberships. Matching is limited to case/punctuation/whitespace-normalized exact equality against `entities.json` names and aliases; the existing IGOD child-relationship reconciliation IDs are attached as a separate dimension.
- 2 unique exact-name candidates: Principal Revenue Commissioner and Chief Engineer (E/S) / Chief Electrical Inspector. Both remain review-pending and are not auto-linked as legal identities.
- 0 ambiguous exact matches; 134 memberships have no exact match to the current 86-record entity registry.
- 75 memberships appear in the existing child-directory relationship reconciliation. That directory placement does not establish legal parentage or ownership.
- No entities were auto-created; no parent links or legal forms were inferred from IGOD categories.
The Government Entities page now exposes match status beside each raw membership and displays the category-level reconciliation summary. The earlier UI badge of 135 was a stale display label and has been corrected to 136.


## IGOD identity reconciliation triage — 25 December 2026
The 136-membership crosswalk now carries a review-order priority, based only on the source directory category, not legal form or ownership:
- P1: 67 directorate/attached-office/commission/statutory-body/board/PSU/company/society memberships.
- P2: 54 academies/institutions and other mixed directory entries.
- P3: 15 schemes/programmes/missions/applications, to prevent programme or portal labels from being mistaken for independent institutions.
This priority is a research queue order, not a finding that every directory row is a legal entity. The Government Entities dashboard displays the P1 queue size.


## P1 institution verification queue and website source registration — 25 December 2026
Added `data/p1_institution_verification_queue.json` for all 67 P1 candidates. The queue separates IGOD listing, website URL presence, entity-name matching, child-directory relationship edges, legal identity, parentage and primary-source verification.
- 56/67 candidates have an official website URL listed by IGOD; 11 do not.
- Registered all 56 IGOD-listed website URLs as separate records in `data/sources.json` (total source inventory: 238). Each is `manual_review_only`, `terms_review_status=pending_manual_review`, `enabled=false`; URL registration is not direct availability/content verification.
- `data/source_relationships.json` now contains 238 records and 56 exact website-to-IGOD-membership links. 12 resources remain without an explicit relationship; existing entity/system/tender and evidence-claim metrics are preserved.
- P1 queue: 67 directory-only candidates; 2 exact-name identity candidates; 0 legal parentage verified; 0 establishment instruments or current organisation charts verified.
The Government Entities dashboard now displays the P1 queue with official-site links, IGOD category evidence, exact entity-match status, related directory edges and verification state. Search uses the existing entity search field. No scraping, automated monitoring, fuzzy matching, legal inference or Government-system connection was enabled.


## P1 institutional technology-coverage matrix — 25 December 2026
Added `data/p1_institution_coverage.json` for all 67 P1 IGOD memberships. The matrix joins only unique exact-name candidate entity IDs to system owner IDs, tender issuer IDs and explicit workflow entity IDs. No fuzzy-name joins or parentage inference are used.
- 67 P1 memberships; 56 have an IGOD-listed website URL; 2 have unique exact-name entity candidates.
- 0 P1 memberships currently have an exact entity-ID link to a system observation, tender record or workflow hypothesis. This is a current canonical-data linkage gap, not proof that the institutions have no systems, tenders or workflows.
- Government Entities P1 table now shows Systems and Tenders counts alongside identity and verification status. Counts remain zero unless explicit exact entity-ID joins exist.
Next execution should resolve the P1 entity candidates through primary establishment/parentage evidence and improve tender issuer coverage across the 67 candidates; do not create guessed links or duplicate entity records.


## P1 primary-source expansion and stale-directory exception — 25 December 2026
Added seven source records and seven evidence claims to the canonical registries (source inventory: 245; evidence claims: 215). Sources include Madhya Pradesh Forest Department / MPSFRI institutional link index, National Biodiversity Authority's Madhya Pradesh State Biodiversity Board profile, MP Forest Department MFP Federation publication, TRIFED member-federation directory, MPUVNL's official 2024 RFP notice, SEBI's 9 June 2015 MPSE exit order, and a secondary mirror of the 1995 Backward Classes Commission Act.
- Five P1 candidates now have alternate official website URL candidates linked from Government documents/directories: Ecotourism Development Board, Rajya Van Vikas Nigam, State Biodiversity Board, Minor Forest Produce Federation and Urja Vikas Nigam. These URLs are not represented as directly availability/content-verified.
- Seven P1 candidates have additional source/claim references; all sources remain manual-review-only, disabled and pending terms review.
- Important stale-directory exception: IGOD lists Madhya Pradesh Stock Exchange Limited. SEBI's 9 June 2015 order allowed its exit as a stock exchange and directed a name change and cessation of 'Stock Exchange' wording. The P1 record now carries a lifecycle review alert; do not treat it as an operating recognised stock exchange. Current corporate existence and Government ownership/control remain unverified.
- P1 dashboard now exposes alternate evidence links and lifecycle alerts. The primary-source review is still incomplete for the remaining missing website entries and legal parentage.


## MP power-sector institutional and technology crosswalk — 25 December 2026
Added `data/p1_power_sector_crosswalk.json` using the Madhya Pradesh Electricity Regulatory Commission's official Important Links utility roster. It identifies seven MP power-sector utilities and reconciles five IGOD P1 directory memberships to canonical entity records using documented official-name/abbreviation variants. The source is a regulator directory, not an incorporation or shareholding instrument.
- Five IGOD P1 membership rows now connect to five canonical power utility entity records without overwriting the original exact-name-match status or asserting legal parentage.
- Four of those memberships have 15 linked system observations (10 Power Management, 2 Central DISCOM, 1 Generation, 2 Transmission); East DISCOM has no system observation linked in this dataset.
- Five P1 memberships connect to 9 technology tender records (Power Management 1, Transmission 4, Generation 2, East DISCOM 1, Central DISCOM 1).
- The MPERC roster also lists Paschim Kshetra DISCOM and Urja Vikas Nigam. Paschim DISCOM has 3 existing tender records but no matching membership in the current 67-row IGOD P1 queue. It is retained as an external roster-only coverage gap, not inserted as a fabricated IGOD membership.
- Current tender lifecycle and award statuses remain unchanged; this crosswalk does not claim a contract was awarded or that any system is operational merely because a procurement or observation record exists.


## Current dashboard delivery status — 25 December 2026

Current reality (25 Dec 2026): a public, read-only static dashboard MVP is deployed at https://mp-govai-opportunity-observatory.vercel.app/ with six main views. The repository contains 12 tender candidate/records (not all verified active/awarded), five opportunity hypotheses and zero validated opportunities. Source monitoring is disabled/manual-review-only; no AI backend/RAG is connected; Mini-DPR Studio is a draft/prototype, not a fully connected AI generator. This is an MVP, not completed statewide coverage.

See `docs/CHAT_THREAD_HANDOFF_2026-12-25.md` for exact continuity, rules, resources and next execution point.


## Corrective architecture audit — 25 December 2026

The current website is only a static research prototype, not the complete AI/database-backed ecosystem. Read the [original objective vs implementation audit](docs/ORIGINAL_OBJECTIVE_VS_IMPLEMENTATION_AUDIT_2026-12-25.md) before further implementation. The user's reported data-loading defect is still open. Vercel is the current static host; earlier Cloudflare Pages statements are historical/contradictory and must be reconciled.


## Current execution update — 25 December 2026

The previous static-only status has been superseded in part. A dedicated Neon PostgreSQL 17 database is provisioned and seeded: 86 institutions, 49 aliases, 16 relationships, 246 sources (0 enabled), 216 evidence claims (211 source-linked), 31 system observations, 15 process observations, 12 tender candidates and 5 opportunity hypotheses. The `govai` schema has 15 tables. The private database URL is stored as encrypted Vercel `DATABASE_URL`.

GitHub `main` now contains per-dataset loading diagnostics, an AI Research Assistant workspace, `api/health.js` and `api/assistant.js` with Gemini support and citation-ID validation. Vercel has `AI_PROVIDER=gemini` and `AI_MODEL=gemini-3.5-flash-lite`; private `AI_API_KEY` is still missing. Current production deployment remains at old SHA `98e24d06372729e316087c2676b9025683bd2d31`, before these API/UI changes, and live `/api/health` returns 404 on that old release. The assistant is not live until a new deployment and key configuration pass. See `CONTINUITY.md` for the exact checkpoint.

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


## Canonical product goal and completion criteria

The authoritative integrated mission, institutional scope, operational-automation engine, all-category procurement engine, AI-first dashboard requirements, online source universe, bounded parallel ingestion design and definition of done are maintained in [Product Goal Baseline v2](docs/PRODUCT_GOAL_BASELINE_V2_2026-12-25.md). This baseline governs future scope and status claims.


## Master execution and completion plan

The authoritative step-by-step delivery plan, built/missing inventory, dependencies, parallel workstreams, acceptance tests and next execution checkpoint are in [Master Execution & Completion Plan v1](docs/MASTER_EXECUTION_AND_COMPLETION_PLAN_V1_2026-12-25.md).
