# Execution Checkpoint — 24 December 2026 (continuity-aligned)

## Canonical repository
- https://github.com/manish91082-coder/mp-govai-opportunity-observatory
- Branch: main · Public
- Phase 1 directory candidates, initial taxonomy reconciliations and Health Department merger crosswalk are committed.
- Validate current commit via GitHub Actions after each update.

## Business (Allocation) Rules version register
- Added data/rules_version_register.json with the base compilation and seven amendment entries identified in the public index.
- The 30 Dec 2025 Gazette No.369 was opened and the combined Public Health and Medical Education Schedule heading was extracted.
- The full original consolidated Rules/Schedule as at 23 Dec 2026 has not yet been obtained. The amendment index is a research lead, not a complete consolidated legal text.
- The 4 Dec 2026 Gazette No.372 updates portfolio assignments under Rule 4; it is not treated as a full Schedule roster.
- Authoritative master department count remains null.

## Phase 1 registry and merger work
- 56 e-Service selector labels retained as source candidates, not a GAD-certified total.
- IGOD: 54 department results; 15 directorate/commissionerate results.
- MP portal: 47 visible navigation links.
- CAG: 55 departments in an audit context for year ended 31 Mar 2023.
- Counts are non-comparable taxonomies; no master count asserted.
- Old Public Health and Family Welfare / Medical Education labels mapped to canonical candidate MP-DEPT-HEALTH_MEDICAL, supported by department Administrative Report 2023-24 and Gazette No.369 dated 30 Dec 2025.
- Added ten subordinate entity candidates from that report.
- Added historic organisational observations: 13 Additional Directors, 24 Senior Joint Directors, 21 Deputy Directors and 52 CMHOs. Not current staffing numbers.
- Internal inconsistency: report says eight Director positions but enumerates nine; count remains null.
- Original GAD merger circular and original Government Press Gazette PDF still need retrieval.

## MP Government portal navigation crosswalk
- All 47 visible MP Government portal navigation links (nine sector headings) crosswalked to 47 distinct e-Service selector candidate IDs.
- Mapping distribution: 13 same-label, 30 normalized label variants, two legacy health labels merged into the combined successor, two possible alias matches requiring GAD Schedule review.
- Nine selector candidates are not visible in this menu snapshot: Tribal Affairs, Cottage and Village Industries, New and Renewable Energy, Denotified/Nomadic Tribes Development, Overseas Indian, MSME, Anand, GAD Personnel and Public Assets Management.
- This is not proof those entities do not exist or are absent from other government records.

## Next
1. Obtain original GAD merger circular and exact effective date.
2. Obtain current consolidated Business (Allocation) Rules/Schedule and amendments.
3. Reconcile 56 service selector labels to current GAD departments.
4. Expand every department's HOD, directorates, attached/subordinate units, statutory bodies, PSUs, boards, authorities, missions and societies.


## 2026 Cabinet-approved changes awaiting legal instrument — 23 December 2026
NDTV MPCG (17 Mar 2026) and Times of India (18 Mar 2026) reported that the Madhya Pradesh Cabinet approved (a) renaming the Animal Husbandry and Dairy Development Department and its directorate to Cow Husbandry and Animal Husbandry Department / Directorate, and (b) moving allocation of the Madhya Pradesh Stores Purchase and Service Procurement Rules from MSME to Finance Department.
The original GAD Schedule amendment/Gazette and commencement dates have not yet been retrieved. Both changes are recorded as cabinet_approved_notification_pending. The old e-Service animal husbandry label is preserved and provisionally crosswalked to a canonical candidate. The procurement change is limited to allocation/administration of the Rules; it does not prove that all tender issuers, procurement operations or MP eProcurement administration moved to Finance. Do not mark either change legally effective until the original instrument is obtained.

## IGOD category discovery snapshot
130 raw memberships captured across nine non-department categories: 15 directorates/commissionerates, 4 attached/subordinated offices, 6 commissions/committees (stale page), 9 statutory/autonomous bodies, 25 boards/undertakings, 7 PSUs/JVs/companies/societies, 24 academies/institutions, 5 schemes/programmes/missions/applications and 25 visible Others entries out of 40 results. Districts page shows 55 results; first 25 names captured. Counts are non-additive, category labels may overlap, and raw memberships are not canonical entities. Parent links/legal form remain unresolved. 

## QA status
Latest pending commit will be validated by GitHub Actions with 18 structural tests, including category count and capture-completeness rules, crosswalk integrity, Cabinet-approval-not-effective guardrails and no inferred legal parentage.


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

This is a 2021 historical administrative plan, not a current sanctioned office chart or legal roster. Its table's five-Revenue-Tehsil count and the 2019 Indore Demography page's five-tehsil count are historical snapshots, not the best-supported present operational roster. The best-supported operational candidate roster is ten names, corroborated by the 2018 Gazette archive transcription effective 01 Jan 2019, the District Officers Directory updated 16 Oct 2026 with ten SDM and ten Tehsildar designation entries, and the IGOD Indore sub-district page updated 23 Dec 2026 that explicitly cites LGD and lists ten names. The original Government Press Gazette PDF and individual LGD codes/current jurisdiction mapping remain unverified; therefore the legally verified current tehsil count remains null. The ten Revenue Subdivision candidates remain a separate layer, and no one-to-one equivalence is inferred.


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


## Indore LGD source name-level cross-check — 23 December 2026

The NIC/MeitY IGOD Indore Sub-Districts page lists all 10 names in the existing Indore tehsil roster and explicitly identifies LGD as its source. Name-level cross-check: 10/10. No individual LGD code is rendered on the page, so LGD codes captured remains 0 and all ten code fields remain null. This is corroborating directory evidence, not completed code or boundary validation.

The OGD LGD catalogue shows the Ministry of Panchayati Raj as contributor, update date 22 Dec 2026 and Catalog API / Zip Download links. The page carries a sandbox disclaimer and no data bytes have been retrieved or validated. The catalogue is therefore an access-route lead only; it is not an imported source dataset. LGD and OGD sources remain disabled pending terms/manual review.

Next: retrieve the original Government Press Gazette PDF; verify the OGD dataset in a production/non-sandbox route and checksum the actual file; capture ten unique LGD sub-district codes; crosswalk codes to current RI Circles, Patwari Halkas and village records without conflating historical Gazette text with present geometry.


## OGD Sub-Districts CSV link located; data not imported — 23 December 2026

The OGD catalogue shows a monthly Sub-Districts CSV resource and catalog update date 22 Dec 2026. Its API details page displays "Generate API Key". A data.gov.in CSV file URL was identified via a third-party page's "Download original dataset file" link. Retrieval from this execution environment failed before bytes were received (DNS resolution failure); this does not establish server unavailability. The third-party mirror's record count and sampled data were not imported.

Current state: resource URL identified; CSV fetch unsuccessful; no response bytes; no checksum; schema not validated; imported rows 0; LGD codes captured 0/10. All ten roster code fields remain null. Sandbox warning and terms review remain in force; the API key route has not been activated.

Next: retry from a permitted network/runtime or authorized API route; validate original bytes, checksum, schema and metadata; only then extract Indore codes. Retrieve Government Press Gazette original PDF via a verifiable official route, not a guessed URL.


## Latest execution checkpoint — Schedule text deltas No.239 / No.154, 23 Dec 2026

- No.239: complete operative Gazette page image 477 reviewed; exact notification GAD-2-0003-2025-GAD-I-01(GAD); Revenue Schedule removes serial 05 Commissioner, Land Records and Survey & Settlement and serial 07 Principal Revenue Commissioner; adds serial 08 Commissioner, Land Resource Management; replaces the linked office-establishment serial 01. No abolition/transfer/predecessor relationship inferred. No express commencement clause visible. Original Government Press PDF/hash pending.
- Land Resource Management Commissionerate: separate subordinate office candidate under Revenue Department. Official MP Assembly proceedings 09 Dec 2026 refer to Commissioner, Land Resource Management, Gwalior and order No.789/स्था.1/21/2026 dated 12 Jul 2026. No employee personal data stored.
- No.154: first page (Gazette p.307) reviewed; notification GAD/2/0021/2024/GAD-I-01(GAD); eight Finance Department policy subjects transcribed; remaining pages/complete Schedule extent unknown; original PDF/hash pending.
- New structured file: data/rules_schedule_amendments.json; schema, validation, regression tests and dashboard view added.
- Department count and consolidated 2026 Schedule remain null/incomplete.


## No.154 follow-up instruction captured

- Related GAD letter reference: GAD/2/0021/2024/GAD-101-(GAD); circular index date 19 Jun 2026; image digital-signature timestamp 18 Jun 2026 18:37:28.
- Addressed to Under Secretary (Establishment), GAD; forwards Gazette notification dated 12 Jun 2026 for necessary action and asks to upload it to website.
- Classified as a transmission/publication instruction linked to Gazette No.154, not a separate Schedule amendment. Website upload/compliance remains unverified.
- Original signed PDF/hash pending.


## Revenue office Schedule-history checkpoint — 24 Dec 2026

- Added three office history events from Gazette No.239: serial 05 removed (Commissioner, Land Records and Survey & Settlement), serial 07 removed (Principal Revenue Commissioner), serial 08 added (Commissioner, Land Resource Management).
- No office abolition, transfer, legal successor, or exact effective date is inferred from Schedule deletion alone.
- The new Commissioner, Land Resource Management event links to the existing Revenue office record and retains the 09 Dec 2026 Assembly corroboration.
- Added `office_schedule_history.json`, schema, validator, tests and dashboard table.
- Run #65 passed all 83 structure tests and JavaScript syntax after correcting the No.154 follow-up circular test wording.
- The attempted direct PDF download of Gazette No.154 failed before receiving bytes due runtime DNS resolution; the Gazette page-image preview remains the evidence basis for eight policy subjects. This does not establish that Google Drive or Government Press is unavailable.


## Gazette No.157 Parliamentary Affairs Schedule — latest text delta

- Gazette No.157, 19 Jun 2025, page 313 image read.
- Schedule heading: Forty-Eight—Parliamentary Affairs Department; heading and related entries are replaced.
- 11 policy subjects are transcribed under visible subsection (अ).
- Only page 313 observed; no closing signature, continuation/full document extent, commencement or GovtPress PDF/hash verified.
- GAD forwarding circular date 08 Jul 2025, exact ref GAD/2/0012/2024-GAD-1-01(GAD), sends Gazette notification for necessary action and requests website upload. Upload not confirmed.
- Parliamentary Affairs Department added as a schedule-heading-supported canonical candidate. Full GAD master reconciliation/count remains null.
- No157 removed from eOffice policy-control observations because it is a Business (Allocation) Rules schedule amendment, not an eOffice rollout policy.


## Gazette No.369 cross-department matrix — latest checkpoint

- Full archive-rendered Gazette No.369 / 30 Dec 2025 text read: 48 numbered Rule 2 Schedule clauses, 48 department headings, printed pages 737 and 738(1)–738(26), 528 extracted lines.
- Common allocation: BNSS Section 218 sanction of prosecution against public servants under Special/Other Acts.
- Home Department clause 2: additional BNSS Section 217 prior permission for BNS Sections 196/197/299 offences and conspiracy against the State, plus Section 218 entries for General and Police.
- Law and Legislative Affairs clause 18: BNS/BNSS criminal-law/procedure scope and Part B BNS/BNSS/BSA references; Section 217/probation exclusions are explicit.
- Clause 36 includes both Backward Classes Welfare and Minorities Welfare subparts.
- Clause 46 is explicitly a Hindi-version-only change.
- Data: rules_schedule_amendments.json contains the No.369 row with 48 clauses; legal_function_allocation_matrix.json contains 48 normalized rows; statewide_legal_workflow_hypotheses.json contains one discovery-only hypothesis.
- Competent signatory, internal delegation, actual workflow, forms, eOffice routing and workflow gap are unverified. AI is prohibited from deciding/granting/refusing sanction or signing/approving/dispatching.
- Original Government Press copy/checksum remains preferred and is not independently verified.


## Current execution checkpoint — CLRM integration recorded, 24 Dec 2026

- Formal Revenue Department integration order: F-3-3/2022/सात/4, dated 27 Oct 2025, immediate effect.
- Integrates two departmental-head offices: Commissioner Land Records and Principal Revenue Commissioner into one CLRM office.
- September distinction: 04 Sep No.300 cancels cited 03 Sep No.299 under स्था.एक./पृ.वि.; separate 08 Sep No.299 under स्था.एक./पुलि. directs CLRM correspondence/seal naming.
- Annexure 1: 22 regular-post categories, 110 + 100 = 210 sanctioned office-structure positions; row21 Assistant Grade III = 69.
- Assembly Q&A 04 Dec 2025: 343 sanctioned Assistant Grade III cadre posts, 257 direct and 86 promotion, State-level roster as of Oct 2025. The 343 and Annexure 1 69 are separate, unreconciled measures.
- Annexures 2/3 cited in main order but not obtained; no surrendered-post total or redesignation list claimed.
- Prior office records retained as historical component entities, linked to CLRM effective 27 Oct 2025.
- Later Gazette designation wording tracked separately by heading, operative authority and signatory.
- Original Government-hosted signed order/checksum and complete organogram/field office chart remain pending.


## Parliamentary Affairs workflow discovery checkpoint — 24 Dec 2026

- Gazette No.157 page 313: 11 visible policy subjects under the Parliamentary Affairs Department Schedule heading.
- 11 one-to-one workflow hypotheses created in `data/department_workflow_hypotheses.json`.
- Current workflow, branch ownership, competent authority, SOP/forms, eOffice routing and gap all explicitly not verified.
- No.157 continuation/full Schedule and original Government Press PDF/hash remain pending.
- Sensitive political/constitutional/committee/Cabinet decisions are explicitly prohibited from AI decision-making; public dataset contains only non-personal function metadata.
- Next: obtain current organisation chart, branch-wise SOPs, Assembly procedure manuals, delegation orders, eOffice/system routing maps and authorised aggregate baseline metrics. Reject any proposal already covered by current native systems or without measured need.


## Current checkpoint — 24 Dec 2026, after Parliamentary Affairs workflow map

- Run #80: SUCCESS, 95/95 structure tests, dataset validation and JS syntax.
- New commit after Run #80: 1a7c5a2 added 11 No.157 Parliamentary Affairs workflow hypotheses, schema, validator, tests and dashboard.
- Follow-up safety correction commit: 9630160 adds explicit human-only approval/issuance guard for Ministerial Assurance workflow.
- A CI run on the follow-up commit is the current acceptance point; do not describe the new workflow-hypothesis change as CI-passed until that run completes.
- Existing evidence boundaries remain: page 313 only for No.157; No.154 first page only; No.239 complete visible page but original PDF/hash pending; No.369 complete archive text but original Government Press copy/hash pending.


## No.30 / PHME cross-source reconciliation — 24 Dec 2026

- Gazette No.30, 12 Feb 2024, page 59 image reviewed: Rule 2 and Schedule visible PHFW-to-PHME replacement.
- Gazette image reference transcribed as F-1-05-2020-एक (1).
- Official PHME Administrative Report 2023-24 cites F-1-5/2020/एक (1) dated 12 Feb 2024 and records the merger/name-change.
- Third-party circular index describes the same merger under F 1-5/2020, indexed 13 Feb 2024.
- Treat as one strongly correlated GAD instrument; not two legal changes. Exact reference normalization and one-day index date discrepancy pending original signed PDF.
- Low-confidence first deleted old entry is retained literally, not normalized.
- Only page 59 observed. Full notification, continuation, original GovtPress PDF/hash and commencement clause remain pending; effective_from stays null.


## MSME startup/incubation policy function checkpoint — 24 Dec 2026

- Gazette No.110 page 219, notification GAD-2-0001-2024-GAD-1-01-(GAD), read from image.
- Adds Schedule serial 14 under MSME Department: State assistance to startup/incubation centres, promotion and related infrastructure development/management.
- Complete operative text and Under Secretary signature visible on the observed page; original Government Press PDF bytes/hash and commencement clause pending.
- MSME department candidate linked to legal Schedule evidence.
- One separate discovery-only workflow hypothesis added; current schemes, eligibility, process, branch owner, delegation, budget, systems and metrics remain unverified. No gap or benefits asserted.


## No.197 railway-related allocation checkpoint — 24 Dec 2026

- Gazette page 393, No.197 dated 10 Jul 2024, GAD ref GAD-2-0008-2024-GAD-1-एक-(GAD), image reviewed.
- Transport Department policy serial 6 deleted; its wording is not available from the observed page.
- PWD Department policy serial 10 added for proposals/new railway-line construction and coordination with Railway Department for construction works.
- GAD circular GAD/2/0008/2024 indexed 12 Jul 2024 is linked as a strongly correlated instrument family due shared reference root and same subject. Two-day date difference and circular role unresolved; do not count it as a separate Schedule amendment.
- No function transfer from Transport to PWD is claimed; legal effective date null; original Government Press Gazette PDF/hash and signed circular PDF pending.


## New legal Schedule evidence checkpoint — 24 Dec 2026

- Gazette No.279 page 557: Animal Husbandry and Dairy Department, 3 visible policy subjects.
- Gazette No.280 page 559: Energy Department, 4 visible policy subjects.
- Gazette No.317 page 633: Bhopal Gas Tragedy Relief and Rehabilitation Department, 3 visible policy subjects.
- Exact notification refs: GAD/2/0005/2024/GAD-1-01(GAD), GAD/2/0006/2024/GAD-1-01(GAD), GAD/2/0010/2024/GAD-1-01(GAD).
- All are first-page image observations only; original Government Press PDF/hash, continuation and commencement pending.
- No workflow gaps or current service/system statuses are inferred.


## Parliamentary Affairs existing-system crosswalk — 24 Dec 2026

- e-VidhanSabha is reported implemented in NIC's July 2025 State Profile, printed p.41: MLA notice workflow, routing to concerned departments for replies, session Q&A booklet compilation, MLA portal, SMS/email integration; 54 departments onboarded reported.
- Metrics recorded with period-basis caveat; current Dec 2026 status remains not verified.
- Official Vidhan Sabha Secretariat RTI Manual (2022), 17th revised Assembly Rules of Procedure (2023) and public branch-directory evidence added.
- MP Vidhan Sabha Secretariat added as a separate legislature-secretariat entity, not the Executive Parliamentary Affairs Department.
- Added 11-row No.157 existing-system crosswalk. Zero confirmed gaps; duplicate checks mandatory.
- Do not build duplicate MLA notice/reply/Q&A automation before current e-Vidhan capability is checked.
- CI on this update is the acceptance gate.


## PA institutional-unit and NeVA chronology checkpoint — 24 Dec 2026

- CAG AMG-V page, last updated 05 Jul 2023, states Parliamentary Affairs was independently established in MP in 1986 for Legislature–Government coordination and timely replies; original establishment notification not retrieved.
- CAG-linked one-page PDF records four audit-unit rows: Principal Secretary (Apex/PS); Under Secretary Parliamentary Affairs Bhopal (DDO 514801002); Under Secretary (Accounts) MP Vidhan Sabha Bhopal (DDO 514802001, Directorate); Pandit Kunjilal Dubey Rashtriya Sansadiya Vidyapeeth Bhopal (Non_Treasury). Registered as audit-unit candidates only; legal reporting hierarchy/current status not verified.
- NIC March 2025 profile p.7: NeVA implementation initiated; Vidhan Sabha questions, assurances and calling-attention plus IT support described.
- NIC March 2025 profile p.9: eVidhan app audience stated as all Legislative Members and all 56 Department Officials; not active users or 56 departments onboarded.
- NIC July 2025 profile p.41: e-VidhanSabha implemented; 54 departments onboarded reported.
- March/July project names/status/audience retained separately; no 56-vs-54 reconciliation. Current Dec 2026 operation and module identity remain unverified.



## Product-goal continuity and latest verified head — 24 Dec 2026

- Canonical product goal: two intelligence engines (operational automation opportunity discovery + daily technology tender intelligence) with an interactive AI workbench and source-linked Mini-DPR Studio. See docs/PRODUCT_CHARTER.md.
- Raw full transcript/export files for “MP Govt Automation 1” and “MP Govt Automation 2” were not located in the available Library search. Available continuity documents and screenshots were reconciled with live GitHub. Do not claim verbatim transcript review.
- Current main HEAD: 7b783ab7236ad4fd045871795077ada2becdc5be.
- Current accepted CI: Run #105 SUCCESS; 105 tests, data validator and JavaScript syntax checks passed.
- 103 source records registered; zero enabled.
- Tender base dataset has zero records; confirmed opportunities base dataset has zero records. Hypotheses are separate and remain discovery-only.
- Static dashboard views exist; AI copilot/RAG, tender lifecycle crawler and functioning AI Mini-DPR generator are not yet implemented.
- No live Pages deployment, AI provider connection or government integration is verified.
- Main branch is unprotected; deployment and branch-protection work require their own verified setup and governance review.

### Exact next execution sequence

1. Keep Phase 1 master government entity reconciliation active.
2. Align tender, process, system, entity and evidence schemas and foreign-key/reference checks.
3. Establish the public technology tender source allowlist and source-specific terms/robots review; keep every unreviewed source disabled.
4. Build tender discovery/extraction as candidate records with source spans, version history and official status rechecks.
5. Expand operational process discovery and existing-system crosswalks by department/entity.
6. Implement the evidence-grounded AI analyst and human review queue using a server-side/provider-neutral integration; public data only.
7. Connect validated records to the dashboard and implement the Mini-DPR Studio with explicit unknowns and Draft for review status.
8. Validate each delivery through automated tests and update the repository checkpoint with the exact commit/run.

No source monitoring or external integration is enabled by this documentation update.


## Tender taxonomy implementation increment — 24 Dec 2026

**Starting HEAD:** e8bf6bdd36f64105bd22084478f130495b757753.  
**Scope:** controlled technology tender taxonomy and offline candidate classification only.

Delivered:
- `data/tender_taxonomy.json`: bilingual controlled categories covering direct technology procurement and technology embedded in sector tenders.
- `schemas/tender-taxonomy.schema.json`: taxonomy record contract.
- `schemas/tender.schema.json`: stricter tender contract for issuer mapping, lifecycle, technology classification, source lineage, evidence and review.
- `scripts/classify_tenders.py`: deterministic offline candidate classifier; no web access or procurement-status verification.
- `scripts/validate_data.py`: taxonomy and tender relationship checks.
- `tests/test_structure.py`: positive, embedded-signal, negative and governance-boundary classifier tests.
- `docs/TENDER_TAXONOMY_RULES.md`: operating rules and limitations.

No source was enabled. No tender record was fabricated. This increment is complete only after the commit's GitHub Actions validation run succeeds.


## Tender dashboard integration — 24 Dec 2026

**Starting HEAD:** e0b1989cc2b04d7e4e6b2eeb55516f86ff1a233d  
**Scope:** Connect taxonomy and future records to the existing Tender Intelligence UI.

Delivered:
- Frontend loader now loads `data/tender_taxonomy.json`.
- Tender filters: free-text, issuer/entity, technology category and lifecycle state.
- Tender table displays issuer/entity resolution state, technology category, latest known deadline, lifecycle, last verified date and official source.
- Source monitoring health shows registered procurement sources and whether terms/access review permits monitoring.
- Reset control added; tender search state is separate from entity search state.
- Empty state explicitly states that no ingested records is not proof that no tender exists.

No tender sources were enabled and no active tender records were fabricated. AI tender summarisation and scheduled source crawling remain future increments.


## Operational automation explorer integration — 24 Dec 2026

**Starting HEAD:** ac8e5670678766ae80d9694994d590729b521712  
**Scope:** Connect existing public research hypotheses and process-source observations to the interactive dashboard without promoting them to verified gaps.

Delivered:
- Automation explorer combines 5 Indore hypotheses, 11 Parliamentary Affairs hypotheses, 1 MSME hypothesis and 1 statewide legal-workflow hypothesis (18 total).
- Adds scope/entity and research-state filters, evidence/source counts, current-system overlap, candidate AI support, first research/validation action, required data, human decision controls and candidate metrics.
- Adds a process observation table displaying 9 historical/public-source process surfaces, workflow descriptions, role families, unknown volumes, research-only status and source links.
- Adds regression tests to enforce 18 discovery-only hypotheses, zero confirmed workflow gaps and nine research-only process observations.

This view is an evidence inventory, not a claim that these workflows are currently deployed or that an operational gap has been confirmed. The canonical process dataset remains empty pending process-owner validation and normalised process records.


## Source register correction — 24 Dec 2026

The procurement source register now contains 105 total public source records, including three official procurement portal candidates:
- MP Tenders — primary MP portal candidate.
- GeM — supplementary/conditional source; confirm MP issuer applicability.
- CPPP — supplementary source; confirm MP issuer publication.

All three remain `enabled=false`, `terms_review_status=pending_manual_review`, `monitoring_mode=manual_review_only`. No automated daily tender fetch is running. The Automation Explorer summary layout is aligned to the existing metrics CSS and the statewide legal hypothesis now reports its underlying Schedule department-reference count, not the count of entities matched in the partial directory.


## Mini-DPR Studio implementation — 24 Dec 2026

**Code commit:** d48a78027d73c85d45b8ba47a342e7378c347c5b  
**Markdown line-break correction:** cebc68cd373b2ef554e93569398377355375aadf  
**CI at first implementation:** Run #112 SUCCESS; corrected-line-break commit #113 validation pending at checkpoint write.

Delivered:
- Selectable source-linked input from 18 existing discovery hypotheses.
- Concept Note and preliminary Mini-DPR modes.
- Output sections for scope, problem/function, evidence limitations, current systems, options, first validation, data requirements, human controls, prohibited AI actions, candidate KPIs, costs/benefits, procurement, rejection conditions and source register.
- Mini-DPR extends with architecture/integration questions, planning-only stages, TCO headings and outcome measurement.
- Markdown download and browser print/save-to-PDF.

Important boundary: deterministic structured generation only. No AI model/provider/backend is connected. Drafts are marked Draft for review, preserve the underlying discovery status, and do not claim that gaps are confirmed or that costs/savings have been measured.


## Procurement source access and manual tender-intake checkpoint — 24 Dec 2026

**Scope:** safe bridge from manually viewed public tender notices to structured candidate records; no crawler activation.

### Source access decision
- MP Tenders is the primary MP portal candidate. Indexed official status search presents CAPTCHA; direct research-session access may return session/unauthorised errors. The official disclaimer's direct-link permission does not establish bulk extraction permission.
- GeM is supplementary only when MP issuer applicability is evidenced.
- CPPP is supplementary only when an MP Government issuing authority is identified.
- For all three sources, robots status and permission for automated monitoring remain unverified/not established. All remain `enabled=false`, `manual_review_only`.
- No CAPTCHA, login, session, private endpoint or bidder credential bypass is permitted.

### Delivered in this increment
- CSV/JSON manual candidate intake tool: `scripts/ingest_tender_candidates.py`.
- Intake regression suite: `tests/test_tender_intake.py`.
- Structured procurement source assessments: `data/procurement_source_assessments.json` with schema.
- Dedicated source-access audit: `docs/PROCUREMENT_SOURCE_ACCESS_AUDIT_2026-12-24.md`.
- Tender schema allows `last_verified_at=null` for an unverified candidate.
- Validator enforces source references, source assessments, controlled taxonomy, entity-link boundaries and unknown/pending lifecycle semantics.

### Import safety behavior
- Input must refer to a registered source and contain a title, issuer as published and HTTPS detail URL hosted on that registered source.
- Classifier provides candidate category labels only.
- Unresolved entity IDs remain null; directory-only matches remain candidates.
- Raw portal status/date text is preserved. Current status remains unknown, verification pending, last verified null and evidence IDs empty until human review.
- Duplicates and technology no-match records go to review queue.
- The CLI writes candidate/review artifacts only. It never writes to `data/tenders.json` or publishes to the dashboard.

### Acceptance gate
This increment is not complete until the GitHub Actions validation run on the resulting commit passes. No live source monitoring or tender ingestion is claimed.


## Tender intake CLI acceptance and cloud handoff — 24 Dec 2026

- Commit: `ef9b6c76677302669c6c44b1bda1154cdaa2b8dc`.
- GitHub Actions Run #123: SUCCESS.
- Manual CSV/JSON importer `scripts/ingest_tender_candidates.py` added.
- Regression tests added in `tests/test_tender_intake.py`: registered-source and host validation, direct/embedded tech classification, unresolved/candidate issuer handling, duplicate queue, raw status/date preservation, and CSV/JSON loaders.
- Source access assessments and schema added for the three procurement portals; all remain disabled/manual-only.
- Tender schema now allows null `last_verified_at` for pending records.
- Canonical `data/tenders.json` remains unchanged/empty; importer produces candidates and review queue only.

### Next execution point
Add the manual cloud workflow: commit the public-notice CSV/JSON under `intake/inbox/`, select Actions → Manual Tender Candidate Intake, and download candidate/review artifacts. It must be read-only, path-confined and never publish automatically. Then validate the workflow in CI before using it.


## Manual cloud intake workflow accepted — 24 Dec 2026

- Latest HEAD: `36ee489d28f670d3c0fb207b2d2c974ecd998109`.
- GitHub Actions Run #126: SUCCESS — validator passed, 124 automated tests passed, JavaScript syntax checks passed.
- Active workflow: `.github/workflows/manual-tender-intake.yml` (Actions → Manual Tender Candidate Intake).
- Input must be a CSV/JSON file under `intake/inbox/`; path traversal and non-CSV/JSON paths are rejected.
- Workflow uses repository read-only permission, pinned checkout/upload actions, and uploads candidate/review/summary artifacts for 7 days.
- No repository output commit, no modification to `data/tenders.json`, no automatic dashboard publication.
- Workflow contract tests validate expression interpolation, path confinement and absence of write permission.
- Actual manual dispatch with a real tender notice has not been run; no live tender record is claimed.
- MP Tenders, GeM and CPPP remain disabled for automatic monitoring because source-specific terms/robots/API/export permission has not been established.

### Next step
Run the workflow using a human-reviewed, publicly viewed official notice placed under `intake/inbox/`. Review the artifact; only a separately approved human-reviewed commit may populate the canonical tender dataset. In parallel, continue source permission/API research and entity registry reconciliation.


## Official procurement interface research refinement — 24 Dec 2026

- MP Tenders exposes organisation/classification search routes; indexed forms show CAPTCHA. Individual indexed tender pages can be stale and require official detail/latest-corrigendum recheck.
- CPPP public FAQ documents human search by organisation, location/city and product category.
- CPPP XML guide is publisher-side authenticated bulk metadata upload, not a read/download API.
- CPPP June 2025 newsletter says GeM bids also appear on CPPP, a dated cross-source signal useful for deduplication, not an issuer or automated-access authorisation.
- All procurement portals remain manual-review-only; robots and unattended access permission are not established.
- Source assessments and access-audit document updated. No tender records created or crawler enabled.


## Latest audited state — 24 Dec 2026 (Run #128)

- Main HEAD: `32eacb819452f7b5c73da98d7ab656cc203ef431`.
- CI Run #128: SUCCESS — data validator, 124 automated tests and JavaScript syntax checks passed.
- The Manual Tender Candidate Intake workflow is active, read-only and path-confined to `intake/inbox/`; it produces seven-day workflow artifacts only.
- The workflow has not yet been manually dispatched against a real public tender notice; `data/tenders.json` remains empty.
- The latest source audit distinguishes MP Tenders CAPTCHA-gated search, CPPP public human search, CPPP publisher-side XML upload and the dated GeM-to-CPPP cross-listing statement. No approved automated read feed/API or robots permission has been established; all three portals remain disabled.
- AI model/provider/RAG and live daily tender crawler are not implemented. Mini-DPR remains deterministic, source-linked and draft-only.

### Next step
Run the manual intake workflow with a genuinely public official tender notice after human inspection. Review candidate/review artifacts. Only a separate human-reviewed publication change may populate the canonical dataset. Continue source access permission research and full MP Government entity/process coverage.


## Source-owner permission request template prepared — 24 Dec 2026

- Added `docs/PROCUREMENT_DATA_ACCESS_REQUEST_TEMPLATE.md`.
- It requests only a documented read-only API/feed/export or written permission for limited public metadata access, with source-specific questions for MP Tenders, CPPP and GeM.
- It requests rate limits, permitted fields, attribution, retention, permitted update frequency and support contact.
- It excludes private/bidder credentials, non-public bid material, CAPTCHA/session bypass and all write/approval/bid-submission actions.
- **Not sent:** the template is a project artifact only; it is not a request, approval or access grant.
- The next external dependency is an authorised source-owner response. Keep all procurement sources disabled until then.


## Final handoff checkpoint — 24 Dec 2026

- Accepted repo checkpoint: `f3a3df75716393593e2f4456a9b6d0c631bfb775`.
- CI Run #130: SUCCESS (data validation, 124 automated tests, JavaScript syntax checks).
- Public procurement source-owner access-request template prepared but not sent.
- Manual tender intake CLI and read-only cloud workflow are implemented and tested; no actual public tender notice has yet been processed, and canonical tender dataset is empty.
- MP Tenders/CPPP/GeM remain disabled for unattended monitoring; no documented automated read permission/API/export currently established.
- User-facing Mini-DPR composer is deterministic, source-linked and draft-only; no LLM or AI provider connected.
- Full project scope and next handoff are in `docs/PRODUCT_CHARTER.md`, `docs/OPERATIONAL_AUTOMATION_INTELLIGENCE.md`, `docs/TECHNOLOGY_TENDER_INTELLIGENCE.md`, `docs/AI_WORKBENCH_AND_DASHBOARD.md`, `docs/MINI_DPR_STUDIO.md` and `docs/CONTINUITY_AUDIT_2026-12-24.md`.

Next: obtain a permitted public tender feed/API/export or written access conditions; manually trial the intake workflow with a real official notice; continue full MP entity and process discovery in parallel.


## Statewide existing-system/process baseline — 24 Dec 2026

- Added 3 official source records and 6 evidence claims from the September 2026 NIC State Profile, Sidhi government directory and MP eCabinet public landing page.
- Added 4 statewide digital system observations and 4 dated system-coverage rows.
- Added 6 statewide process observations and 3 system relationship/anti-duplication records.
- Added schemas, validator rules, tests and dashboard tables.
- All new system owners remain unmapped to canonical legal entities; current Dec 2026 usage, SOPs, role matrices, volumes and integrations remain unverified.
- No workflow is promoted to a confirmed gap. No person or confidential government records are stored.

### Next execution point
Obtain an authorised current system/module catalogue, role/SOP and integration map. Resolve eUttar/e-Vidhan identity, CS Office MIS/eCabinet boundary and CM/CS monitoring/meeting overlap before designing new automation. Continue legal entity reconciliation and tender-source permission track in parallel.


## Accepted statewide systems/process checkpoint — 24 Dec 2026

- Accepted HEAD: `9091b51ec4335fac8b2120e43d9f34306d7e8f12`.
- GitHub Actions Run #134: SUCCESS.
- Validator: 108 registered sources; validation passed with no fabricated entity/tender/opportunity totals.
- Test suite: 130 tests passed.
- JavaScript syntax: app.js and data.js passed.
- Four statewide system observations, four NIC system-coverage rows, six process observations and three unresolved system-relationship records are versioned and dashboard-integrated.
- All new records preserve unknowns and no-duplicate rules. None is a confirmed operational gap or current Dec 2026 usage audit.

Next: get current NIC/system-owner catalogues, SOPs, process role matrices, integration maps and approved non-personal aggregate metrics; resolve three system identity/overlap questions before selecting any new automation.


## Coverage evidence UI accepted — 24 Dec 2026

- Latest HEAD: `30478417b991a9a396535b6039ba93031463daf6`.
- GitHub Actions Run #136: SUCCESS — 108 sources validated, 131 tests passed, app.js/data.js syntax passed.
- Coverage summary is now data-driven across all 8 source-linked snapshots, showing source, date precision, reported metrics/units, provenance, current status and caveats.
- No hard-coded statewide live KPI is asserted; old Assembly statement, NIC July 2025 and NIC September 2026 profile remain separately dated.

Next step: prepare official owner-validation packet and a reusable process-owner evidence checklist; seek current SOP/module/role/integration maps and authorised aggregate metrics. Keep the request as a draft until an authorised sender reviews it.


## System-owner validation packet delivered — 24 Dec 2026

- Added `docs/SYSTEM_OWNER_VALIDATION_REQUEST_TEMPLATE.md` for eUttar, Chief Secretary Office MIS, eCabinet and CM Dashboard.
- Added `docs/PROCESS_OWNER_EVIDENCE_CHECKLIST.md` covering all six statewide process observations, source grades/statuses, workflow evidence fields, role/approval mapping, metric definitions, privacy and decision gates.
- Added `tests/test_system_owner_validation.py` with regression checks for four systems, six process IDs, three unresolved anti-duplication relationships, unsent status and restricted-data exclusions.
- Updated documentation index and continuity/project-plan/changelog records.
- The request remains a draft and is **not sent**. No owner response, current SOP, access grant, integration map or new process validation is implied.
- All six processes remain observations; `verified_gap=false`; no opportunity or savings claim is created.

Next: authorised human review and routing of the request through verified official channels. In parallel, maintain the six-process evidence checklist and continue legal entity registry and procurement-source permission research. Do not design a duplicate workflow until each relevant system boundary is resolved.


## Six process validation worksheets delivered — 24 Dec 2026

- Added `docs/STATEWIDE_PROCESS_VALIDATION_WORKSHEETS.md` with one pre-filled worksheet for each canonical process observation.
- Each worksheet is traceable to its existing process ID, system IDs, source IDs and evidence claim IDs.
- The worksheets separate published-source facts from current owner-confirmation requirements, SOP/role uncertainty, unknown volumes and unresolved system boundaries.
- Added `tests/test_statewide_process_validation_worksheets.py` to validate the six process records, source/claim crosswalks, three overlap IDs, unverified gap status and data-minimisation rules.
- No process owner has been contacted; zero confirmations, zero newly verified SOPs and zero confirmed gaps are claimed.

Next: human-authorised official request routing, then evidence-led owner responses and process-specific record updates. Do not populate current workflow/volume/approval fields from inference.


## Acceptance record — owner-validation instruments and six process worksheets — 24 Dec 2026

- Functional/content commit: `86999837ce04b325b007caea5925659284395a83`.
- GitHub Actions Run #141: **SUCCESS**.
- Data validator: 108 registered sources; no fabricated entity/tender/opportunity totals.
- Automated tests: **143 passed**.
- JavaScript syntax checks: `assets/js/app.js` and `assets/js/data.js` passed.
- Added system-owner request, six-process checklist worksheets and corresponding regression coverage.
- Request is draft-only/not sent; zero owner confirmations, zero newly verified SOPs, zero confirmed workflow gaps.
- Three system-overlap relationships remain unresolved and continue to block duplicate-build proposals.

Next: authorised human review/routing of the request, while continuing Phase 1 legal entity reconciliation and procurement source-permission research. Preserve all unknowns until attributable dated evidence is received.


## Phase 1 partial department registry crosswalk delivered — 24 Dec 2026

- Added a 56-row crosswalk from MP e-Service department-related labels to Schedule evidence and candidate entities.
- 47 direct selector-to-No.369 candidate matches; two PHME legacy labels map to one canonical PHME candidate; three additional headings mapped from Nos.280/317/157; one historical No.279 Animal Husbandry heading preserved with the 2026 rename still pending.
- Forest and Panchayat remain unmatched in the reviewed amendment subset, not treated as absent. GAD-Personnel remains a functional-unit candidate.
- Added 42 candidate entities so all 48 No.369 Schedule identities are present in `entities.json`; no candidate is promoted to verified.
- Registered the official Government Press Gazette search portal and its displayed 23 Dec 2026 last-updated date. It remains disabled/manual-review-only; original individual PDF retrieval and automated access permission are not established.
- Added crosswalk schema, validator checks and regression tests.
- `registry_reconciliation.status=OPEN_NOT_RECONCILED`; `authoritative_master_department_count=null`; full current consolidated Schedule remains pending.

Next: retrieve/checksum original Government Press PDFs, verify commencement, obtain the complete current consolidated GAD Schedule, and resolve the two unmatched labels plus Personnel unit through primary orders. In parallel continue public entity parentage and procurement-source permission research.


## Accepted Phase 1 department registry crosswalk — 24 Dec 2026

- Data commit: `f974cca564f70b5127ee366b600574ceaea809a3`; documentation clarification commit: `0a8ceeeb35da402c319cb89cfdbaf4893687c0ac`.
- GitHub Actions Run #144: **SUCCESS** — 109 registered sources, **152 automated tests passed**, both JavaScript syntax checks passed.
- Added the 56-row e-Service selector evidence crosswalk and 42 new Schedule candidate entities; all 48 No.369 Schedule identities are represented as candidates.
- Direct matches: 47; PHME legacy aliases: 2 to one canonical entity; additional partial headings: Energy (No.280), BGTRR (No.317), Parliamentary Affairs (No.157); historical Animal Husbandry heading: No.279; unresolved labels: Forest and Panchayat; GAD-Personnel remains a functional-unit candidate.
- Official Government Press Gazette search page recorded as a source-discovery interface. It remains disabled/manual-review-only; no individual original PDF, API, export or unattended-access permission is yet established by that observation.
- Registry remains `OPEN_NOT_RECONCILED`; authoritative master department count remains null. The current consolidated Schedule, original Government Press PDF checksums and commencement clauses remain pending.
- No external request was sent, no procurement source enabled, no verified master entities added from directory evidence alone.

Next: retrieve and checksum original Government Press Gazette PDFs starting with Nos.369 and 30; obtain the complete current consolidated Schedule; resolve Forest/Panchayat and GAD-Personnel using primary GAD records; continue subordinate institution crosswalk and procurement source-permission tracks in parallel.


## Gazette portal terms review — 24 Dec 2026

- Official Terms of Use and Hyperlink Policy pages inspected; both contain no substantive policy text and show last updated 15 Nov 2018.
- No API/export or unattended-access permission is established by the pages.
- Portal remains disabled/manual-review-only. This does not mean access is prohibited; permission status remains unknown.


## Zero-cost stack and IGOD directory refresh — 24 Dec 2026

- TinyFish is not used. Canonical architecture: native web search/open for source discovery and manual page review; Python standard-library processing; GitHub repository; GitHub Actions for deterministic validation; GitHub Pages for static dashboard delivery.
- Full policy, source-gate and cost controls: `docs/ZERO_COST_RESEARCH_AND_INGESTION_STACK.md`.
- IGOD Commissions / Committees now has a current snapshot of 7 named entries (page footer 23 Dec 2026; inspected 24 Dec 2026). The older 6-entry capture is superseded.
- IGOD raw memberships: 136; website URLs: 114; unique normalized domains: 114; records without website URL: 22. Duplicate audit does not establish distinct legal entities.
- IGOD Others: 30/40 named rows; IGOD Districts: 25/55 named rows. Both extraction statuses remain partial.
- State District Portal's separate 55 geography candidates remain in `data/district_directory_candidates.json`; do not confuse this with the incomplete IGOD 55-record membership snapshot.
- Added regression tests for current Commission count, evidence linkage, audit consistency and partial-coverage flags.

Next: complete approved/manual IGOD pagination, then entity-to-directory crosswalk and parentage verification. Keep Gazette and procurement automated fetching disabled until the source-permission gate passes.


## IGOD strict entity crosswalk — 24 Dec 2026

- Added `data/igod_entity_crosswalk.json`, one row for each of 136 IGOD raw memberships, compared against 67 existing entity candidates.
- Strict deterministic normalized alias matching only: 0 exact entity-name matches, 1 exact registered-alias candidate, 135 no-safe-name-match rows.
- The one candidate links the IGOD Principal Revenue Commissioner label to a historical office alias, requiring manual review against the 2025 CLRM reorganisation.
- No automatic merge, legal-form inference or parent inference is permitted. Added crosswalk schema, validator checks and tests.


## CI acceptance — 24 Dec 2026

- Commit: `72104c87366403880146a527eac86b369b4b9443`.
- GitHub Actions run #172: **SUCCESS**.
- Dataset validation: PASS; registered sources: 109.
- Automated tests: **160 PASS**.
- JavaScript syntax: `assets/js/app.js` PASS; `assets/js/data.js` PASS.
- Older baseline assertions were updated after the IGOD directory refresh; this run is the accepted green checkpoint.


## IGOD department-profile parentage pilot — 24 Dec 2026

- Profile reviewed: Panchayat and Rural Development Department, IGOD organization ID 10113.
- Visible category counts: Boards 1; Schemes/Programmes 2; Others 1; total 4 child entries.
- Names checked through linked category pages: Madhya Pradesh Rural Road Development Authority; Madhya Pradesh Rajya Aajeevika Forum; Panchayat Darpan 2.0; Swachh Bharat Mission (Gramin).
- Added 1 department profile observation and 4 directory-only relationship candidates with source-linked evidence. Three existing membership IDs reused; Swachh Bharat Mission retained as a profile-only child because it is not in the first 30 captured global Others rows.
- Legal parentage, operational control, ownership, legal personhood and effective dates remain unverified. No new entity or legal classification created.
- Added 5 regression tests, two schemas and validator reference/scope checks. Full design note: `docs/IGOD_DEPARTMENT_PARENTAGE_RESEARCH_2026-12-24.md`.


## IGOD profile discovery queue — 24 Dec 2026

- 56 e-Service department candidates represented once each.
- 1 detail profile found and reviewed (Panchayat and Rural Development Department, IGOD ID 10113).
- 55 profile URLs remain not yet located. No non-existence inference.
- Added validator and three tests to keep the queue complete and the unknown state explicit.


## Final validation — 24 Dec 2026

- Run #200: **SUCCESS**.
- Registered sources: 110; data validation PASS.
- Automated tests: **167 PASS**.
- JavaScript syntax checks: both app.js and data.js PASS.
- Includes the IGOD department-detail relationship pilot and 56-candidate profile discovery queue.
- Parent candidate validation intentionally references `data/departments.json`; no legal entity promotion is required for a directory parent candidate.


## IGOD profile-link expansion — 24 Dec 2026

- 14 additional IDs resolved from department-linked category URLs; 71 child names recorded.
- Added 71 directory-only relationship records; total: 75 including PRD's original four.
- 67 edges reuse existing raw membership IDs; 8 profile-detail-only children remain outside the global membership count.
- Profile queue: 1 direct, 14 link-resolved, 41 not yet located.
- Two unmatched headings (Bio Diversity/Bio Technology and Housing/Environment) remain unmapped rather than forced.


## Unmatched IGOD heading register — 24 Dec 2026

- Two additional IGOD department headings are outside the 56-selector crosswalk: Bio Diversity and Bio Technology (ID 799), Housing and Environment (ID 4556).
- Linked child counts: 1 and 6 respectively. Root profile pages were not directly retrieved.
- Housing and Environment has two selector hypotheses but no canonical mapping. Both records remain unassigned.
- Separate data file, evidence claim, JSON Schema, validator guard and regression tests added.


## Latest CI acceptance — 24 Dec 2026

- Run #236: **SUCCESS** — 110 registered sources validated.
- Tests: **170 PASS**.
- JS syntax checks: app.js PASS, data.js PASS.
- Dataset includes 15 profile observations (1 direct, 14 link-resolved), 75 directory-only relationships and two separately tracked unmatched IGOD department headings.
- Profile discovery queue: 1 direct, 14 link-resolved, 41 not yet located.
- No legal parentage or current GAD department total inferred.


## IGOD child membership audit — 24 Dec 2026

- 75 relationship edges reconciled against raw membership snapshot.
- 67 existing links, 1 trailing-state-suffix candidate pending review, 7 unmatched detail-only records.
- No auto-merge or legal identity inference. Seven unmatched remain outside raw membership totals.


## IGOD digital service discovery leads — 24 Dec 2026

- 14 directory-named portal/platform/registry leads captured separately.
- Exact-name comparison against 7 digital-system observations and 8 coverage observations found no matches.
- Internal workforce use, intended audience, owner, deployment and capabilities remain unverified. No opportunity promotion.


## CI acceptance — 24 Dec 2026

- GitHub Actions #259: **SUCCESS**.
- Sources validated: 110; automated tests: **176 PASS**.
- JavaScript syntax: app.js PASS, data.js PASS.
- Fourteen portal/platform candidates are registered as discovery leads only; no internal-workforce or deployment claim.


## e-Mandi / e-Uparjan / Safari evidence refinement — 24 Dec 2026

- e-Mandi: current role-login surface + historical NIC employee/Secretary manual; P1 owner-validation candidate, current active use unknown.
- e-Uparjan: six-stage public procurement chain documented; Aadhaar-linked/bank data excluded.
- Safari booking: current citizen booking and 2026-27 rulebook surface; out-of-scope internal-workforce dependency only.
- Added four sources/claims, candidate metadata enrichment, schema/test updates. No verified opportunities created.


## e-Mandi process discovery — 24 Dec 2026

- Four manual-derived process candidates created; all retain current deployment/use/volume/SOP/gap as unknown and remain unapproved.
- eMandi owner-validation queue: one P1 draft, not sent, no contact made.
- Draft template: `docs/EMANDI_SYSTEM_OWNER_VALIDATION_TEMPLATE.md`.
- Added data schemas, validator controls and tests for no PII storage and no opportunity promotion.


## Combined Housing and Environment label — 24 Dec 2026

- Added IGOD organization ID 4556 and six children across four categories.
- Parent remains unresolved between Urban Development and Housing and Environment selector candidates.
- Six child relationships are recorded with canonical parent null; all six existing membership IDs reused.
- Validator/schema now explicitly support unresolved parent alternatives without forcing a canonical department identity.


## Accepted IGOD parentage checkpoint — 24 Dec 2026

- Department/label observations: 17 (1 root page directly retrieved; 14 selector profiles resolved from category-list links; 2 non-matching combined labels).
- Directory edges: 82. 75 map to one selector candidate; 7 retain null parent (6 multi-candidate Housing and Environment; 1 no-selector-match Bio Diversity and Bio Technology).
- Membership reconciliation: 82 rows. Existing global membership IDs are reused where exact matches exist; unmatched detail-only cases remain explicit.
- Selector profile queue: 56 rows; 1 direct, 14 category-link-resolved, 41 not yet located.
- Run #309: SUCCESS. 114 sources validated, 189 tests passed, both JS syntax checks passed.
- No legal master department total asserted; no legal parentage/ownership/control promoted from IGOD taxonomy alone.


## Programme-level audit and anti-drift checkpoint — 25 Dec 2026

- Canonical strategy: `docs/PROJECT_EXECUTION_STRATEGY_2026-12-25.md`.
- Last pre-roadmap HEAD verified: `7de269d44ac324f0e3ba1e4e483ae41cfbd29b14`; Run #398 SUCCESS. The substantive data checkpoint before continuity refresh was Run #397 on `c669d41a49302509a8f61f0601c1823ad5090fda`.
- Audit: no mission-level drift. Department Enquiry/Rule 30A is relevant but over-concentrated relative to the statewide mission; retain it as a bounded parallel workstream.
- Critical gap: entity graph coverage. Current `departments.json` 56 candidates, `entities.json` 67 records, `offices.json` one record, `relationships.json` three records; geography candidates 55 districts/10 divisions with two contradictory district-division relationships.
- Additional inventory: 17 IGOD department/profile observations, 82 directory-only child edges, 11 department workflow hypotheses, six statewide process observations, nine Indore process observations, five opportunity hypotheses, 13 system observations, 11 coverage observations, ten system relationship rows, seven responsibility rows and 11 department/system crosswalk rows.
- All 136 sources remain disabled/manual-review-only; all 21 DE/CCA controls remain not_verified; tender taxonomy 18; tender records zero; validated process and confirmed opportunity registries empty.
- Official Government Press search did not surface the target Gazette No.62 / 09 Mar 2026 GAD notification or a readable 16 Mar 2026 forwarding circular. Third-party listings provide discovery leads only, not original legal evidence. Original retrieval remains unresolved.
- Exact next execution: Phase 1 Master Government Entity Registry gap-closure batch; DE-CCA-21 remains bounded/parallel and may not block statewide registry expansion. Follow the six-sprint sequence and anti-drift release gate in the canonical strategy document.
- No Government contact, external submission, new integration, production pilot or automated source monitoring was initiated by this checkpoint.


## Accepted project checkpoint — 25 Dec 2026

- Strategy and anti-drift roadmap: `docs/PROJECT_EXECUTION_STRATEGY_2026-12-25.md`.
- Last accepted data/test commit: `8065ee1872a505c35299d33efb4976828841f7cb`; Actions Run #413 SUCCESS (dataset validation, structure tests and JS syntax all passed).
- Geographic registry: Pandhurna → Jabalpur and Maihar → Rewa reconciled as officially reported directory relationships using current official division/district pages. Current count: 55/55 assigned, zero contradictory, zero unassigned. Do not infer legal effective dates; `effective_from` stays null pending Revenue/GAD instrument.
- CI failure #406/#407 cause: hard-coded 53/2 expectations. Fixed by evidence-backed cross-registry validation and corresponding regression tests. Run #410 SUCCESS.
- IGOD freshness: 54 Departments results, page updated 24 Dec 2026; retrieved 25 Dec. Distinct from 56 e-Service selector candidates. Directorates/Commissionerates directory has 15 results, last updated 23 Dec. Current directory page counts are not legal master counts.
- Data snapshot: 138 sources, 162 evidence claims, 67 entity candidates, one office record, three canonical relationship records, 55 districts, ten divisions, 136 raw IGOD memberships; 56 IGOD department profile queue entries (14 IDs resolved, one direct profile review, 41 not located).
- Operational data remains research-only: 11 departmental workflow hypotheses, six statewide process observations, nine Indore process observations and five opportunity hypotheses; no validated processes or confirmed opportunities. Tender taxonomy 18; verified tender records zero. All 136+ source register entries remain disabled/manual-review-only; all 21 DE/CCA controls remain not_verified.
- **Next execution:** Phase 1 legal/institutional registry gap closure: current full Business (Allocation) Rules Schedule and amendment chain; Forest and Panchayat unmatched schedule reconciliation; GAD Personnel unit classification; pending Animal Husbandry rename; direct IGOD profile queue retrieval; expansion of offices/HODs/subordinate bodies. Balance process/system and tender intelligence; do not let DE-CCA dominate the statewide mission.
- No government contact, tender submission, procurement, live production integration or deployment initiated.


## Phase 1 legal chronology increment — 25 Dec 2026

- 06 Oct 2023 is a compilation cut-off label, not a proven original promulgation date; PDF bytes not retrieved.
- Gazette No.372 (04 Dec 2026) references GAD-4-0002-2023-GAD-I-01(GAD)-1696 dated 30 Dec 2023 in a Rule 4 portfolio context. Gazette No.396 on that date is a probable index match; original PDF pending. Not a Schedule amendment.
- Third-party 2014 circular index records F 1-06/2014/एक(1), citing Gazette No.378 of 25 Aug 2014 for Biodiversity → Forest and Bio-Technology → Science & Technology allocation change. Historical metadata only; Forest is not promoted to current legal Schedule match.
- Panchayat & Rural Development remains unresolved.
- Updated Rules register, sources, evidence claims, Forest crosswalk and tests. Current sources 140; claims 164; authoritative department count null; complete current Schedule unverified.


## Phase 1 issue-metadata refinement — 25 Dec 2026

- Gazette No.378 (25 Aug 2014): catalogue title says “Omission of Biodiversity and Biotechnology Department”; embedded file name 1410665432-2014-08-25-378.pdf. Separate GAD circular index dated 04 Sep 2014 F 1-06/2014/एक(1) says merger into Forest / Science & Technology. PDFs unread, exact operative change unresolved.
- Gazette No.396 (30 Dec 2023): issue metadata title confirms ministerial portfolio assignment; embedded file 2023-12-30-Ex-396_compressed.pdf. Gazette No.372 independently cross-references a Rule 4 GAD notification dated 30 Dec 2023. No.396 remains a separate Rule 4 order, not a Schedule amendment.
- Both Drive previews are sign-in gated. No PDF bytes or legal operative text was read.
- Current data: 141 sources, 165 evidence claims. Forest remains unresolved/current canonical ID null; Panchayat unresolved; legal department count null.


## Official Government Press Rules archive discovery — 25 Dec 2026

- Official Government Press sitemap identifies a distinct Acts & Rules archive at https://govtpress.mp.gov.in/rules.
- Page-level footer Last Updated: 08 Jul 2025; separate from the /gazette interface, whose page last updated 24 Dec 2026.
- Title-search controls are visible; no submitted exact-title result or individual Business (Allocation) Rules PDF was retrieved by this inspection. No absence inferred.
- Registered SRC-MP-GOVTPRESS-ACTS-RULES-ARCHIVE and CLM-MP-GOVTPRESS-RULES-ARCHIVE-OBSERVED-2026-12-25.
- Sources 142; claims 166. All manual-only. Authoritative department count remains null.
- Next: manually search exact Hindi/English Rules title on /rules, then original Gazette No.378/2014 and No.396/2023 separately on /gazette. Capture PDF URL, byte length, page count and SHA-256; transcribe operative provisions and commencement only after reading.


## Phase 1 — Gazette No.309 department-name cross-reference — 25 Dec 2026

- Gazette No.309, dated 11 Nov 2025, Forest Department notification FOR/5/0003/2024-Sec-2-10 (FOR), refers to Forest Department in the State Biodiversity Board Chairperson entry and Panchayat and Rural Development Department in its ex-officio membership list.
- Added source `SRC-MP-GAZETTE-FOREST-PANCHAYAT-REFERENCE-2025-11-11-309` and claim `CLM-MP-GAZETTE-FOREST-PANCHAYAT-REFERENCE-2025-11-11-309`.
- Linked claim to the two selector candidates and both legal Schedule crosswalk rows. Neither row has been promoted to a current Schedule match.
- Source count 143; claim count 167; original Gazette No.309 Government Press PDF/checksum not retrieved. Archive-mirror reproduced text only.
- Next: trace the State Biodiversity Board's 11 Apr 2005 base notification and Forest administrative relationship separately; continue obtaining original Gazette No.378 and the complete 06 Oct 2023 Rules Schedule. No authoritative department count asserted.


## CI acceptance — Gazette No.309/2025 reference increment — 25 December 2026
- Data commit: `8cef323ee11a5db0c84937c0c624935a5f137676`; Run #421 SUCCESS.
- Documentation/continuity commit: `f667912edcc8335394adfb5bc4d42a2335bbd4d2`; Run #422 SUCCESS.
- Both runs passed dataset validation, all structure tests, and JavaScript syntax checks.
- Current repository source count: 143; evidence claims: 167. Gazette No.309 claim is linked to Forest and Panchayat selector and Schedule crosswalk records, while both remain directory candidates / unresolved Schedule matches.


## MPSBB institutional graph increment — 25 Dec 2026

- Added the statutory State Biodiversity Board as `MP-BODY-STATE-BIODIVERSITY-BOARD`, entity_type `board`, parent candidate Forest Department.
- Added Forest and Panchayat as entity candidates in `entities.json`, preserving `directory_candidate` / GAD reconciliation pending state.
- Added relationship `REL-MP-FOREST-DEPT-TO-STATE-BIODIVERSITY-BOARD` (`statutory_autonomous_body_of`, officially reported, effective_from null).
- Official MP Forest-hosted 2021 MPSBB publication self-describes the Board as a “Statutory and Autonomous Body of Forest Department, Govt. of M.P.”
- Official MPSBB RFP No. MPSBB/2280 dated 04 Oct 2024 says the Board constitution notification was issued 11 Apr 2005 and identifies MPSBB/Forest jointly as PIA and technical-support agencies. Original notice not reproduced.
- Government of India NBA-hosted MP Biological Diversity Rules, 2004: 17 Dec 2004, Gazette S.No.562, Notification F.1-2/2003/LVII, Department Biodiversity & Biotechnology, Section 63(1). Separate from the 11 Apr 2005 Board notification F 1-2-2002-LVII cited in Gazette No.309/2025.
- NBA Annual Report 2005–06 page 45 lists F.1-2/2003/LVII dated 17 Dec 2004 as MP Board establishment reference. Retained as a document identity discrepancy pending original 2005 notice.
- Counts: sources 147; claims 171; entities 70; institutional relationships 4; offices 1; 56 department selector and Schedule crosswalk rows unchanged.
- Data commit d5e2284c; test correction 03121718; Run #425 SUCCESS (216 tests, dataset validation and JavaScript syntax passed).
- Board effective_from remains null; original 2005 notice not retrieved; Forest and Panchayat remain unmatched in the Business (Allocation) Schedule; authoritative department count null.


## MPSBB effective date and report reconciliation — 25 Dec 2026

- MPSBB `effective_from` now set to `2005-04-11` as **officially reported**.
- NBA Annual Report 2008–09 p44 explicitly says MPSBB constituted w.e.f. 11 April 2005.
- Official MP Forest-hosted MPSBB Quiz/Leadership Book 2019 p33 and official MPSBB RFP 2024 p5 state the constitution notification date was 11 April 2005.
- Gazette No.309/2025 cites the original Board notification `F 1-2-2002-LVII` dated 11 Apr 2005 and publication in the Extraordinary Gazette on that date.
- Original 2005 notification PDF remains unretrieved; exact operative clause/page/hash pending. Board effective date is marked officially reported, not original-document-verified.
- NBA AR 2004–05 p31 says Chairman not yet notified and associates `F.1-2/2003/LVII` dated 17 Dec 2004 with the 2004 Rules. NBA AR 2005–06 p45 repeats this reference in a table anomaly; NBA AR 2008–09 p32 is explicitly an SBB Rules table. Keep all report entries as written; do not conflate them with the 11 Apr 2005 constitution notice.
- Source count 150; evidence claims 174; entities 70; relationships 4; offices 1.
- Board-to-Forest affiliation edge effective_from stays null; the date of affiliation is not separately established.


## Accepted MPSBB effective-date reconciliation — 25 December 2026
- Data/evidence commit: `d3476ae55c7566e241dc67ea0e911832268cbc08` (sources 150; claims 174; entities 70).
- Test correction commit: `3b5ef41ae6053e86f96f4cdd31ba8e821643932c`.
- GitHub Actions Run #430: SUCCESS on the corrected head; 217 tests passed, dataset validation and JavaScript syntax passed.
- Board `MP-BODY-STATE-BIODIVERSITY-BOARD.effective_from=2005-04-11` is officially reported by NBA Annual Report 2008–09 p44, MP Forest-hosted MPSBB 2019 publication p33, MPSBB RFP 2024 p5 and Gazette No.309/2025's cited original notification/date.
- Original 11 Apr 2005 Gazette PDF and operative clause remain unretrieved. Board-to-Forest relationship `effective_from` remains null. Forest/Panchayat Business (Allocation) Schedule status remains unresolved.


## MPSBB office address graph increment — 25 Dec 2026

- Added Board-issued correspondence office candidate `MP-OFFICE-STATE-BIODIVERSITY-BOARD-CORRESPONDENCE`, linked to MPSBB Board entity and Forest Department.
- MPSBB Corrigendum No.1, No./MPSBB/RFP/2024/3221, 25 Oct 2024, reports address: Fourth Floor, B-38, Vikas Bhawan, Zone-1, M.P. Nagar, Bhopal-462011.
- NBA Madhya Pradesh Board profile separately labels E-Block, Ground Floor, Wan Bhawan, Tulsi Nagar, Bhopal-462003 as “Secretary Address”; no visible page update date. Preserve as unresolved alternate directory observation.
- No separate second physical office, relocation, closure or exclusivity inferred. Office effective_from null.
- Added office identity observation with formal_office_establishment=false and immediate_effect=null.
- No named officers, phone numbers or personal contact data stored.
- Counts: sources 152; claims 176; entities 70; relationships 4; offices 2; office identity timeline 15.
- Data commit d6b34214; corrected test head 5a5e3a7e; Run #435 SUCCESS with 219 tests.
- Next: attempt further current MPSBB Board-issued confirmation of the address discrepancy; then expand office/HOD/directorate graph by department clusters. Keep unverified address/relocation facts unresolved.


## Finance Department HOD/directorate graph increment — 25 December 2026

### Official departmental source
The official DoPPFI “About Us” page identifies DoPPFI as a Head of Department office under Finance and states that Finance Department is the administrative department controlling five Directorates:
1. Directorate of Treasuries and Accounts.
2. Directorate of Financial Management and Information System.
3. Directorate of Institutional Finance.
4. Directorate of Local Fund and Audit.
5. Directorate of Pension Provident Fund and Insurance.

Source `SRC-MP-FINANCE-DOPPFI-ABOUT-US`; claim `CLM-MP-FINANCE-FIVE-DIRECTORATES-OFFICIAL-2024`. Page footer: Last Updated 12 Dec 2024. This is a departmental self-description snapshot, not a current 2026 sanctioned organogram or legal establishment order.

### Canonical graph additions
Added five directorate candidate entities:
- `MP-HOD-FINANCE-DTA`
- `MP-HOD-FINANCE-DFMIS`
- `MP-HOD-FINANCE-DIF`
- `MP-HOD-FINANCE-LFA`
- `MP-HOD-FINANCE-DOPPFI`

Added five `administrative_department_controls_directorate` relationships from `MP-DEPT-FINANCE`. All effective dates remain null. No incumbents, personal contact details or sanctioned staffing data were added.

### IGOD classification discrepancy preserved
IGOD Finance profile/category links (directory snapshot last updated 24 Dec 2026) show:
- Directorates: Institutional Finance, DoPPFI, Small Savings and State Lotteries.
- Attached / Subordinated Offices: Registrar, Firms and Societies.
- Boards / Undertakings: Directorate of Treasuries & Accounts, Madhya Pradesh Stock Exchange Limited.

The Finance departmental website lists DTA among its five directorates, but IGOD categorises DTA under Boards / Undertakings. IGOD does not show DFMIS or Local Fund and Audit among the Finance child categories reviewed, while it shows Small Savings and State Lotteries as a directorate not in the five-item Finance website list. This may reflect differing taxonomies, dates or scope; do not infer legal form or silently harmonise. Finance root IGOD profile was not directly retrieved. Source claim `CLM-IGOD-FINANCE-DIRECTORY-CLASSIFICATION-2026-12-24`.

### Current counts and acceptance
- Entities: 75; relationships: 9; offices: 2; office identity timeline: 15.
- Sources: 153; evidence claims: 178.
- Data commit: `165025cebd39dfb964b9840b3ba371274742e67b`.
- GitHub Actions Run #437: SUCCESS; 220 tests passed, dataset validation and JavaScript syntax passed.

### Exact next execution point
Obtain the Finance Department's current (2026) organogram or authenticated establishment/administrative orders for the five directorates, and reconcile DTA / Small Savings / DFMIS / Local Fund and Audit against IGOD category differences. Then expand the same evidence-first pattern to Energy and Agriculture clusters, while keeping corporate PSUs, statutory regulators, directorates and attached offices as distinct entity classes.


## Energy Department / power-sector institutional graph increment — 25 December 2026

### Department boundary
Energy Department already exists as `MP-DEPT-ENERGY`; New and Renewable Energy Department remains a separate department candidate. This increment expands the Energy Department power-sector graph without merging those two departments.

### Registered evidence (all sources disabled / manual review only)
- `SRC-MP-ENERGY-DEPARTMENT-PORTAL`: Energy Department portal displays links to MPPMCL, MPPGCL, MPPTCL and East/Central/West DISCOM portals; footer Last Updated 25-Dec-2026. The /en route redirected to an Error Page; treat the rendered links as sector association only.
- `SRC-CAG-MP-DISCOM-ADMIN-CONTROL-2024`: CAG Report No.4 of 2024 explicitly states MPPMCL is holding company of three DISCOMs and the holding company plus three DISCOMs are owned by GoMP and under Energy Department administrative control.
- `SRC-CAG-MP-SPSE-POWER-COMPANIES-2025`: CAG Report No.4 of 2025 Appendix 1.1(a) lists MPPGCL, MPPTCL, three DISCOMs, MPUVN and MPPMCL among Government Companies. Audit period ended March 2023.
- `SRC-MP-ENERGY-ESD-PORTAL`: official Electricity Inspectorate/MPOnline portal states its legal basis and lists examination, installation/NOC and high-voltage permission services.
- `SRC-MPERC-FORMATION`: MPERC formation page reports constitution by Gazette notification on 20 Aug 1998 and deemed continuation under the 2000 State Act and Electricity Act 2003.

### Added entity candidates (11)
Seven Government-company/PSU candidates: MPPMCL, MPPGCL, MPPTCL, East DISCOM, Central DISCOM, West DISCOM and MPUVN.
Other institutional candidates: Chief Engineer (E/S) and Chief Electrical Inspector; Madhya Pradesh Electricity Inspectorate; MPERC; State Load Despatch Centre, Jabalpur.

All are discovery candidates grounded in the cited source scopes. The two Inspectorate labels are not merged pending identity verification. SLDC is not assigned to MPPTCL or any department as legal parent. MPERC is a separate statutory regulator and is not placed under Energy Department merely because of IGOD directory placement.

### Added relationships (7)
- Energy Department administrative control over MPPMCL and three DISCOMs (4 edges), based on CAG Report No.4 of 2024.
- MPPMCL holding-company relationship to three DISCOMs (3 edges), based on the same CAG statement.
- No direct Energy Department administrative-control edge is asserted for MPPGCL, MPPTCL or MPUVN in this increment. Official portal links and CAG company inventory do not independently prove that relationship.

### Public service catalogue observation
The Electricity Inspectorate portal lists supervisory/wiremen examinations, HV/EHV installation and DG registration/NOC, chartered electrical safety engineer examination and above-33KV erection permission. These are service-catalogue observations only. No employee/citizen case data was accessed; no workflow gap or automation opportunity is confirmed.

### Acceptance
- Entities: 86; relationships: 16; sources: 158; evidence claims: 183.
- Data commit: `7febf976ee1052dcd56bbb224688c80bfcae26a9`.
- Test correction commit: `279c2f5a75f8585d7c65b46d6c7bbe89d3a52008`.
- GitHub Actions Run #440: SUCCESS; 221 tests passed; dataset validation and JavaScript syntax passed.

### Exact next verification point
Retrieve the original 2005 restructuring/transfer Gazette and 2012 MPPMCL holding-company notification; current company incorporation/shareholding records; current Energy Department organogram and CEI establishment/control order; identity reconciliation between Chief Electrical Inspector and Electricity Inspectorate; and Grid Code/SLDC operator evidence. Then map existing systems and process surfaces across the power-sector entities before any automation hypotheses.


## Energy sector existing systems and process baseline — 25 December 2026

### Objective and boundary
After the Energy Department power-sector institutional graph, the next increment maps existing systems and documented process surfaces before any automation opportunity is proposed. Existing-system-first: no replacement ERP, grid-control platform or regulatory petition system is proposed.

### Official source observations registered
- `SRC-MP-MPMKVVCL-ERP-INITIATIVES` / claim `CLM-MP-MPMKVVCL-ERP-MODULES-2010`: MPMKVVCL company page reports Oracle ERP since 1 July 2010 across HR, Finance and Accounts, Project, Supply Chain including Procurement and Inventory; data centre/NOC and MPLS connectivity. Current production status, modules, integrations and vendor contract are not verified.
- `SRC-MP-MPMKVVCL-INTERNAL-APPS` / claim `CLM-MP-MPMKVVCL-INTERNAL-APP-CATALOGUE-2026`: public internal-use catalogue lists AMR Cell-MIS, BI-Dashboard, I-SHMS, Inspection Portal, MDAS, MIS, NGB, CRMS, PRAYAS, RAPDRP, RMTL Management System, SAUBHAGYA and others. Active status, owner, integration and authoritative-record roles remain unverified.
- `SRC-MP-SLDC-PORTAL-SCHEDULING-COMMERCIAL` / claim `CLM-MP-SLDC-PORTAL-CAPABILITIES-2026`: SLDC public portal exposes scheduling, declared capacity, requisitions, injection/drawal schedules, STOA, state energy account, DSM, wind/solar DSM, REC, meter-interface reports and SEM data.
- `SRC-MP-SLDC-OPERATING-PROCEDURE-2024` / claim `CLM-MP-SLDC-SCHEDULING-PROCESS-2024`: 2024 procedure describes day-ahead scheduling, real-time revisions, implemented schedules and ABT meter data for weekly DSM/RE/reactive-energy accounts. Current procedure revision and actual performance are not verified.
- `SRC-MPERC-EFILING-PORTAL-2024` / claim `CLM-MPERC-EFILING-LAUNCH-AND-PHYSICAL-TRANSITION-2024`: MPERC states e-Filing launched 15 Aug 2024; physical petition filing continued during transition until further instructions. Later transition order/status is not verified.
- `SRC-MP-MPEB-CONSUMER-PORTAL` / claim `CLM-MP-DISCOM-CONSUMER-PORTAL-CAPABILITIES-2026`: MPOnline distribution gateway exposes bill/payment/account/history/grievance services for three DISCOMs. This is consumer-facing and explicitly not classified as internal workforce automation.

### Machine-readable additions
- Five digital system observations added to `data/digital_system_observations.json`.
- Three documented process candidates added to `data/system_process_hypotheses.json`: MPMKVVCL cross-functional ERP scope; SLDC scheduling/DSM; MPERC petition e-Filing.
- Six source records and six evidence claims added. All sources remain disabled and manual-review-only.
- Test added to ensure no process volumes, confirmed gaps or automation approvals are fabricated.

### Interpretation / anti-drift controls
- Do not recommend replacement of MPMKVVCL ERP; first reconcile current Oracle modules and the internal-app catalogue.
- Treat SLDC scheduling as critical infrastructure. Any later AI is advisory only, human-authorised and isolated from live grid dispatch.
- MPERC adjudication remains with authorised Commission actors; no legal-decision automation.
- Consumer gateway is a public service surface, not an internal employee system.
- No employee/consumer data, credentials, case files, live telemetry or operational grid data were accessed.
- No process volume, process gap, efficiency saving or automation opportunity is validated in this increment.

### Counts after data increment
Digital system observations: 18; process hypotheses: 7; sources: 164; evidence claims: 189. The canonical entity/relationship counts remain 86 and 16.

### Exact next execution point
Reconcile MPMKVVCL ERP and application catalogue with current tenders/contracts and current owner-issued inventory; identify authoritative systems and interfaces across all three DISCOMs. For SLDC, obtain current ABT/WBES software architecture, operator roles and current Grid Operating Procedure revision, without accessing live grid systems. For MPERC, retrieve post-launch directions clarifying whether physical petition filing continues. Then prepare a cross-system responsibility and handoff map. Only after this owner-validated baseline may process-gap assessment and opportunity scoring begin.


### CI acceptance and dataset-boundary correction — 25 December 2026
- First validation attempt Run #451 was blocked because the three Energy process records had been appended to `system_process_hypotheses.json`, a dataset intentionally reserved for exactly four historical e-Mandi hypotheses. This also revealed that its candidate IDs must resolve through the IGOD digital-service lead registry.
- Corrected without changing the four e-Mandi records: moved the three Energy process candidates into the dedicated `data/energy_sector_process_baseline.json` dataset, linked to the five Energy system observations and six evidence claims.
- Updated the public-system observation regression test to include the five new Energy-sector systems.
- Run #454 exposed the expected-name allowlist in that regression test; corrected the allowlist.
- Run #455: SUCCESS; 222 tests passed; dataset validation and JavaScript syntax passed.
- Final counts: digital system observations 18; Energy process baseline 3; e-Mandi historical system process hypotheses remain exactly 4; sources 164; evidence claims 189; entities 86; relationships 16.
- Final accepted test commit: `1aad42d617dd721052b39505970f563466b17590`.


## Three-DISCOM cross-system reconciliation — 25 December 2026

### Scope executed
Completed a public-evidence comparison of Central (Bhopal), East (Jabalpur) and West (Indore) distribution companies. The comparison separates (a) documented application/system surfaces, (b) official procurement signals, (c) consumer-facing service channels and (d) unverified backend interfaces. It does not treat tender metadata as proof of deployment.

### Central DISCOM — MPMKVVCL
- Existing Oracle ERP description covers HRMS, Project, Purchase, Inventory and Finance; official company page also describes ERP and internal applications.
- 2018 ERP Utilization Circular assigns module accountability to business sections and states IT support/modification role; current applicability must be revalidated.
- 2025 official tender `2025_MKVVC_412613_1` seeks five-year Oracle licence ATS for ERP.
- Official internal application catalogue includes AMR Cell-MIS, BI-Dashboard, I-SHMS, Inspection Portal, MDAS, MIS, CRMS, PRAYAS, RAPDRP, RMTL, ERP, Grievance Monitoring, Inward-Dispatch, Legal Monitoring, Maintenance Dashboard and Web SCADA.
- Consumer-facing surfaces include MPCZ portal and UPAY; integration to ERP/CRM/payment ledger is unknown.

### East DISCOM — MPPoKVVCL
- Official 2026 tender `2026_PKVVC_539545_1` / TS 1759 describes operation, maintenance and modernization of the Jabalpur ERP; displayed value ₹21.90 crore.
- This proves a procurement requirement, not the existing ERP product/version, modules, award, delivery or current production status.
- Consumer-facing channels listed by MPERC include MPOnline and Nidan; backend complaint/CRM interface remains unknown.

### West DISCOM — MPPaKVVCL
- Official 2026 tender TS 1934 / `2026_MPPKV_476990_2` covers software licences and services for IT applications under RDSS; exact application inventory not published in the indexed record.
- TS 1978 / `2026_MPPKV_511095_1` covers Oracle Annual Technical Support.
- TS 1976 / `2026_MPPKV_510518_1` covers three-year Data Centre, IT/non-IT components and WAN support.
- MPPMCL tender `2026_MPPMC_502619_1` seeks an implementation consultant for a KfW-funded system-strengthening project involving West DISCOM; design/integration status not verified.
- Consumer-facing channel listed by MPERC is Urjas; its interface with billing/CRM and field-work systems is unknown.

### Cross-system handoff map
Five handoffs documented in `data/discom_cross_system_reconciliation.json`:
1. Consumer payment channel → DISCOM bill/payment ledger and payment aggregator.
2. 1912/web/mobile/written complaint → DISCOM complaint and field-operation handling.
3. DISCOM Level-1 complaint → ECGRF → Electricity Ombudsman → MPERC non-compliance route.
4. DISCOM schedules/meter data → SLDC scheduling, implemented schedules and DSM/energy accounts.
5. MPPMCL project governance/consultant → West DISCOM system-strengthening and operational handover.

For all five, backend interfaces, reconciliation controls, ownership and actual performance remain unverified. Consumer-facing workflows are mapped as dependencies, not included as new citizen-service automation scope.

### Machine-readable additions and evidence controls
- Added `data/discom_cross_system_reconciliation.json`: three DISCOM profiles, six procurement evidence records and five cross-system handoffs.
- Added eight source records and eight claims across the tender notices, MPMKVVCL ERP 2018 circular and MPERC grievance guide.
- Counts now: entities 86; relationships 16; digital system observations 18; Energy process baseline 3; sources 172; evidence claims 197; system relationships 10; system responsibility observations 7.
- All newly registered sources remain disabled/manual-review-only. No vendor award, live integration, system-of-record, SLA performance, saving, process gap or production deployment has been inferred.
- `data/tenders.json` remains empty: the tender metadata is retained as cross-system research evidence, not yet imported as validated tender records with verified lifecycle/documents.

### Exact next execution point
1. Retrieve official tender documents/corrigenda/AOC and record award lifecycle for East TS 1759, West TS 1934/1978/1976, Central TS 1137 and MPPMCL KfW consultant tender; preserve unknown if documents inaccessible.
2. Build an application-to-owner-to-contract crosswalk for each DISCOM, beginning with the MPMKVVCL internal application catalogue and current East/West procurement scopes.
3. Map billing, CRM/grievance, payment gateway, AMR/MDAS, ERP finance, SCADA and SLDC interfaces only from official documentation or owner-authorised aggregate evidence.
4. Prepare a shared-vs-DISCOM-specific capability matrix and identify owner validation questions. No automation opportunity scoring until current systems, process owners and handoffs are validated.


### Technology tender engine — DISCOM procurement candidates added, 25 December 2026
- Six official MPTenders-indexed candidates were added to `data/tenders.json`: East TS 1759 ERP O&M/modernization; West TS 1934 IT application licences/services; West TS 1978 Oracle ATS; West TS 1976 Data Centre/IT/WAN support; Central TS 1137 Oracle ERP ATS; MPPMCL KfW system-strengthening implementation consultant.
- All six are explicitly `current_status=unknown`, `verification_status=pending`, `last_verified_at=null`, `classification_status=candidate_rule_based_unreviewed`, and `review_status=needs_more_evidence`. No award or lifecycle status is inferred.
- Official indexed search results supplied metadata. Direct MPTenders detail-page opens during this review returned expired-session/unauthorised-access responses; no CAPTCHA/session bypass, login or undocumented endpoint was attempted. Tender documents, corrigenda and AOC are not retrieved.
- CI Run #474 SUCCESS; 224 tests passed; dataset validation and JavaScript syntax passed.
- `data/tenders.json` now has six pending candidates, not six verified/active tenders.


## Statewide Energy ecosystem architecture baseline — 25 December 2026
- Expanded from the three-DISCOM comparison to the end-to-end Energy value chain: MPPGCL (generation), MPPTCL (transmission/STU), MPPMCL (power-management/holding-company context), MP SLDC (system operation) and all three DISCOMs.
- Official MPPGCL Oct 2024 tariff filing reports Project e-Genco: ERP contract with Accenture signed 11 Mar 2022; implementation began Apr 2022; go-live/module handholding was underway in Oct 2024; MPSDC colocation data centre installed/commissioned; email and VC functional; WAN by BSNL, LAN by Takyon, Deloitte as PMC; Generation Control Centre reported yet to be implemented. This is a historical snapshot, not current Dec 2026 confirmation.
- MPPTCL official procurement trail identifies SAP ECC to SAP S/4HANA with RISE migration (original tender 2026_MPPTC_496243_1 and later tender/corrigendum record 2026_MPPTC_533652_1). Award, contract, migration and go-live remain unverified.
- MPPTCL tender 2026_MPPTC_483722_1 concerns two outsourced computer operators for EE SCADA Bhopal; this is staffing support evidence, not SCADA architecture evidence.
- MPPGCL tender 2026_MPPGC_530872_1 concerns 400kV SCADA upgrade/integration at Sarni; award, commissioning and OT architecture remain unverified.
- MPPMCL official site lists ERP, E-Mail, E-Office, IT Helpdesk, LMS, DMS, E-Learning, MPEPM and Load Forecast links; application owners, current production state and interfaces are not verified.
- SLDC Operating Procedure effective 1 Apr 2024 documents day-ahead requisitions, real-time revisions, implemented schedules, ABT 15-minute meter data, AMR transfer/email fallback, SLDC validation, SEA, DSM and reactive accounts. Current revision and application platforms are not reverified.
- MPERC MPEGC Revision III, 2024 establishes statewide responsibilities and information exchange across SLDC, STU, generators, distribution licensees and users.
- Added 8 sources, 8 claims, 4 system observations, 3 Energy process records and 5 tender candidates. Added `data/energy_ecosystem_architecture_baseline.json`: 7 entities, 6 system inventory rows, 4 process records, 7 cross-entity handoffs and 5 procurement candidates.
- All new sources disabled/manual-review-only; all 5 tender candidates pending/unknown; no awards, current deployments, system interfaces, process gaps, savings or automation approvals inferred.
- No live SCADA/EMS/OT/grid systems, telemetry, credentials, employee or consumer data accessed. No AI proposed in dispatch/protection controls.
- Previous Energy process dataset test updated to allow expansion beyond the original 3 records; all process volumes remain unknown, gaps not assessed and automation approvals false.
- Exact next step: obtain owner-authorised aggregate current-state inventories and award/contract/acceptance evidence for e-Genco, SAP migration, SCADA upgrades, MPPMCL apps and SLDC AMR/ABT/SEA/DSM. Build app-owner-contract-interface crosswalk before any opportunity scoring.


# Latest execution checkpoint — 25 December 2026

- Current dashboard: public read-only static MVP at https://mp-govai-opportunity-observatory.vercel.app/ ; production deployment READY. Main views: Overview, Government Entities, Tenders, Opportunities, Evidence Centre, Mini-DPR Studio. This is not the completed statewide intelligence ecosystem; AI backend and unattended source monitoring are not connected.
- Latest accepted data commit: `29f6016ff8521993bb6da0de73b8ce5a6b033dab`; this commit reconciles source relationship metrics after MPERC roster addition. Latest dashboard deployment commit: `5a51d8b37dffa0cdbb13873f9bb4e455c757f8d5`.
- CI Run #622: SUCCESS (dataset validation, structure tests, JavaScript syntax).
- Data: 246 sources, 216 claims, 86 entity candidates, 56 department selector candidates, 31 system observations, 6 process observations, 12 tender records/candidates, 5 opportunity hypotheses, 0 validated opportunities.
- P1: 67 IGOD memberships; five MPERC-backed official-name variant links to power-sector canonical candidates; 15 system observations linked to four memberships; 9 tender records linked to five memberships. Paschim Kshetra DISCOM remains an MPERC-roster-only gap in P1 membership taxonomy, despite three tender records.
- Legal registers: 18 rule-version register objects/entries as structured (including base and instrument records); 10 identified Business (Allocation) Schedule amendments; 21 CCA/Department Enquiry controls, all not_verified; procurement rules allocation from MSME to Finance is cabinet-approved but implementing notification/effective date pending. Full consolidated current Schedule not yet verified; authoritative current department count remains null.
- Online resources: 246 records in `data/sources.json`; all resource access is governed by per-record status. No unattended source monitoring approved. See `docs/CHAT_THREAD_HANDOFF_2026-12-25.md` for complete resource/rules map.
- Immediate next action: audit/fix the existing dashboard's view-to-dataset mapping and stale copy, then build out Finance, Urban Development, MSME/Industry and Agriculture coverage in parallel bounded batches. Do not restart P1 discovery or the Power sector research already completed.


## Corrective status — full AI ecosystem gap (25 Dec 2026)

Current site is static HTML/CSS/JS + 76 repository JSON files. No database, backend/API, LLM, RAG, chat assistant or agent runtime is connected. Mini-DPR is deterministic template output; voice demo is browser SpeechSynthesis. The user reports live data not visible; browser-level failure is not yet reproduced and must be fixed before new feature work. No matching dedicated Neon/Supabase MP GovAI database was found. Full audit: `docs/ORIGINAL_OBJECTIVE_VS_IMPLEMENTATION_AUDIT_2026-12-25.md`.

Next exact action: diagnose live browser JSON requests and make dataset loading failures visible; then settle the database/backend architecture before AI implementation. No cosmetic chatbot or claim of AI functionality.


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


### Validation addendum — Execution 22 accepted (26 December 2026)
- Main-branch validation run `51965904315` completed SUCCESS on commit `ff2f8d4d4a6de45c548c2b828f992e9f2dbece61`.
- Dataset validation passed: 272 registered sources; no fabricated entity/tender/opportunity totals.
- Deterministic evidence-quality snapshot matched; 237 claims had exact registered source-URL matches; 0 broken relationship foreign keys; 5 older sources remain explicitly unlinked; 0 automated sources enabled.
- Structure suite: 325 tests passed, including new DMLI checks; JavaScript syntax checks passed.
- DMLI has one candidate entity and one P1 profile; formal parentage/establishment order remain unverified. Five procurement leads remain pending, all non-technology goods; they are not counted as IT/AI tenders or awards.
- MedLEaPR/MedSakshya remains explicitly attributed to Directorate of Health Services per NIC sources, not DMLI.
- Current main SHA at validation: `ff2f8d4d4a6de45c548c2b828f992e9f2dbece61`.


### Phase 1 execution checkpoint 23 — Directorate of Sainik Welfare (26 December 2026)
- Added P1-DSW-001 and entity candidate MP-HOD-HOME-SAINIK-WELFARE, matched to IGOD-MP-DIRECTORATES-005. CAG AMG-II identifies Directorate Sainik Welfare, Bhopal as a Directorate and district DSWOs as DDOs under HOME audit group; this is accounting/audit classification, not a signed administrative parentage order. parent_entity_id remains null.
- NIC April 2026 documents mSainik / m-Sainik Kalyan and Sainik Kalyan Portal as Directorate services developed by NIC MP State Centre, with profile, scheme, eligibility, application approval and SMS features. Existing system recorded; no replacement proposed; runtime, APIs, adoption and security not audited.
- KSB Guide Book 2025 Appendix AC reports 24 Zila Sainik Boards covering 55 districts, 17 Sainik Rest Houses and 71,733 ESM/war widows/widows as of 30-Jun-2025. Captured 24 office/jurisdiction rows as dated reference only; current district reorganisation and sanctioned roster remain to verify. KSB says guidebook is reference only, not legal authority.
- Added seven owner-unvalidated workflow hypotheses covering mSainik SLA/exception monitoring, scheme-rule versioning, employment sponsorship, fund reconciliation, district service equity, rest-house operations and Employment Exchange handoffs. No beneficiary PII ingested.
- Procurement discovery: TenderShark lists GEM/2026/B/7941804 for taxi hiring, a non-technology service, status unknown pending official GeM check. Tenderkart lists UPS and multifunction-printer AOC leads but no bid IDs/official award records in accessible result; kept as research leads, not tender records or verified IT awards.
- Added one mSainik system observation, one secondary tender record, six source records, seven evidence claims, source/entity/system/tender relationships and five regression tests. Source monitors remain disabled; no government contact or system access attempted.
- Next: IGOD-MP-DIRECTORATES-006 Directorate of Small Savings and State Lotteries. Keep DSW reporting order, current district roster, scheme orders, mSainik authorised technical walkthrough and GeM UPS/MFP reference resolution open.


### Validation addendum — Execution 23 accepted (26 December 2026)
- GitHub Actions run `51970855057` completed SUCCESS on commit `ee6fbaf32e04685d37945efc94d8ddab8e37500c`.
- Dataset validation passed with 278 registered sources; deterministic evidence-quality audit matched; 330 structure tests passed; JavaScript syntax checks passed.
- Evidence snapshot: 244 claims, 273 source-relationship records, 19 tender records, 0 broken relationship references, 5 sources retained without explicit relationship, 3 duplicate exact-URL groups retained without auto-merge, and 0 automated source monitors enabled.
- P1 now has 7 evidence profiles. Sainik Welfare is a unique entity candidate with one linked existing mSainik system observation, seven workflow hypotheses and one secondary tender record. Parentage and official establishment order remain unverified.
- The taxi tender remains `pending` / `unknown` until official GeM verification. UPS/MFP AOC leads remain secondary discovery only, not verified technology awards.
- Latest validated code/data commit: `ee6fbaf32e04685d37945efc94d8ddab8e37500c`.


### Phase 1 execution checkpoint 24 — Directorate of Small Savings and State Lotteries (26 December 2026)
- Added P1-DSSL-001 and candidate entity MP-DIR-SMALL-SAVINGS-LOTTERIES, linked to IGOD-MP-DIRECTORATES-006. MPHC 2019 roster places the named Directorate under Finance; IGOD 2026 places it in Finance's Directorates category. Parentage remains unverified because the DoPPFI 2024 self-description of five Finance directorates omits it and no current signed GAD/Finance order or organogram was retrieved.
- Key identity/function discrepancy captured: Department of Posts SB Order 06/2022 generic SOP assigns ASLAAS-5 indent and issue roles to Directorate of Small Savings/DSSOs or prescribed authorities; its MP-specific Annexure-B lists Directorate of Institutional Finance as the MP contact/address for PSD Bhopal. Do not merge/equate DSSF and DIF without a signed current order.
- Documented the 2022 ASLAAS-5 process: half-yearly indent, PSD printing/supply, DSSO issue to MPKBY agents; the SOP lists 15 January and 15 July indent dates. This is a dated published process, not verified current MP execution. No agent/depositor personal data was accessed.
- Boundary set: DEA Budget Division administers the central Small Savings Schemes and NSSF matters in its 2025-26 Annual Report. MP Directorate research is limited to verified state-level office/agent-support functions; central scheme policy is not attributed to it.
- State Lottery title is not treated as proof of an active lottery or current legal status. Current repeal/operative state law, rules, notifications, schemes and competent authority remain unverified.
- No institution-specific digital system or technology tender was verified in this pass. Added three official sources, four evidence claims, four source/entity/IGOD relationships, two unvalidated workflow hypotheses, and six regression tests. Source monitors remain disabled; no government contact or system access attempted.
- Next: resolve DSSF/DIF role and legal parentage from current GAD/Finance records; validate district MPKBY/DSSO process and whether a digital system exists; verify lottery law and current activity; continue with IGOD-MP-DIRECTORATES-007 Directorate of Technical Education.


### Validation addendum — Execution 24 accepted (26 December 2026)
- GitHub Actions run `51978148981` completed SUCCESS on code/data commit `ce25391e72169a94a12f638e0777a92131964ee9`.
- Dataset validation passed with 281 registered sources; deterministic evidence-quality audit matched; 336 structure tests passed; JavaScript syntax checks passed.
- Evidence snapshot: 248 claims, 276 source-relationship records, 19 tender records, 0 broken relationship references, 5 sources retained without explicit relationship, 3 duplicate exact-URL groups retained without auto-merge, and 0 automated source monitors enabled.
- P1 now has 8 profiles. DSSF has one unique entity candidate, four linked evidence-source relationships, one documented 2022 ASLAAS-5 process, two unvalidated workflow hypotheses, no institution-specific digital system or verified technology tender, and no verified legal parentage. DSSF/DIF equivalence remains unresolved.
- Latest validated code/data commit: `ce25391e72169a94a12f638e0777a92131964ee9`.
