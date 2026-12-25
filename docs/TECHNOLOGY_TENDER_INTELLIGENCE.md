# Technology Tender Intelligence — Functional Specification

**Status:** Canonical product specification  
**Version:** 1.0 · 24 December 2026

## 1. Objective

Create a best-effort daily intelligence service for publicly accessible procurement notices issued by eligible Madhya Pradesh Government departments and organisations where the scope contains IT, AI, automation, software, digital or material technology components.

The required view is department-wise and organisation-wise, not a flat national tender list. A user should be able to answer: which MP entity issued it, what technology is being procured, what is required, which dates/status apply, which official documents support the record, and whether it connects to an existing system or an opportunity already being researched.

A tender is a procurement record, not proof of an approved unrelated project, a vendor award, or an invitation for an unsolicited proposal.

## 2. Public-source hierarchy

1. **MP eProcurement / MP Tenders** — primary source for MP tender notices, issuing organisation, NIT/RFP/BOQ, corrigenda, dates, official lifecycle and award/AOC information where published.
2. **Official department/HOD/PSU/corporation/board/authority procurement pages** — issuer-specific discovery and cross-check.
3. **GeM** — conditional source only where the relevant MP entity is eligible/onboarded and use is supported by applicable rules, MoU, onboarding or departmental instructions. Never assume universal applicability.
4. **CPPP / Central Public Procurement Portal** — supplementary discovery for an MP entity that actually publishes there; verify issuing authority.
5. **Official budget, work plans, annual procurement plans, sanction orders, annual reports and public project/IT policy pages** — contextual demand signals, not substitutes for the actual tender record.
6. **CAG and Assembly material** — public audit/oversight signals for research context; not automatically proof of a current tender or an unmet gap.

Initial source candidates already identified in the project include:
- https://mptenders.gov.in/nicgep/app
- https://gem.gov.in
- https://eprocure.gov.in/eprocure/app

Each source must have its own terms/robots/access review, retrieval method, rate limit, last checked date and enablement decision. The current source register contains 105 records, including three official procurement portal candidates: MP Tenders (primary MP source), GeM (conditional/supplementary) and CPPP (supplementary for identified MP issuers). All three are disabled with source-specific terms/access review pending. Do not activate a source merely because it is listed.

## 3. Technology taxonomy

Detect both direct IT procurement and technology content embedded in non-IT tenders:

- AI, ML, GenAI, NLP, computer vision, speech and decision-support solutions.
- Automation, RPA, workflow/BPM, e-Office, DMS, case/file management and process digitisation.
- ERP, CRM, HRMS, finance, MIS, departmental applications, portals and mobile/web development.
- Data engineering, integration, API gateways, master data, analytics, BI, data warehouses and reporting.
- Cloud, hosting, SaaS/PaaS/IaaS, data centre, disaster recovery, backup and managed infrastructure.
- GPU, HPC, servers, storage, virtualisation and specialised compute.
- Cybersecurity, SOC/SIEM, VAPT, source-code audit, IAM, endpoint, DLP and security operations.
- Networking, SWAN, connectivity, telecom, messaging, SMS, WhatsApp Business, RCS, IVR, chatbot and voice systems.
- GIS, mapping, remote sensing, drones, IoT, sensors, digital twins and field technology.
- Digitisation, scanning, OCR, archival, records conversion and indexing.
- IT PMU, technical consultancy, system integration, API implementation, programme management and architecture services.
- Technical manpower, helpdesk, O&M, AMC, warranty and service contracts.
- IT hardware, peripherals, kiosks, equipment and endpoint devices.
- Training, capacity building and adoption services for digital/technology systems.
- Technology components in non-IT works, health, education, agriculture, utilities, transport, urban infrastructure and other sector tenders.

Each record should carry one or more controlled categories and the original title/description excerpt used for classification.

## 4. Daily intelligence pipeline

Approved source registry → scheduled/manual discovery → tender URL and issuer capture → official detail/document fetch → metadata and document fingerprint → technology classification → entity resolution → lifecycle/status verification → corrigendum/version comparison → existing-system/opportunity cross-link → deterministic validation → AI-assisted summarisation → human review queue → published record → daily digest.

Daily monitoring is best-effort. The system must publish scan coverage and failures alongside findings. If nothing changes, say “no changes detected in monitored sources”; never claim that no government tender or change occurred.

## 5. Tender lifecycle

Use distinct lifecycle states:

- discovered
- published
- pre-bid
- clarification
- corrigendum/amendment
- bid open
- deadline extended
- technical evaluation
- financial evaluation
- awarded / AOC published
- cancelled
- retendered
- withdrawn
- expired / closed
- unknown

A search snippet, aggregator label or old record is not sufficient to call a tender active. Recheck the official detail/status page and latest corrigendum. Store original and revised dates separately. If official status cannot be rechecked, set unknown or stale; do not infer from deadline alone.

## 6. Required tender data

Minimum fields:
- Stable tender ID and original portal reference number.
- Issuing entity ID, issuer name as published, organisation chain and entity-resolution confidence.
- Original title, description, technology categories and extracted scope.
- Official portal/detail URL and URLs for NIT, RFP, BOQ, corrigenda, annexures and award/AOC.
- Publish date, pre-bid date, clarification date, original deadline, revised deadline and opening date.
- Current status, status checked timestamp, last verified timestamp and record freshness.
- Tender type, procurement method and eligible source/portal context.
- Estimated value, EMD, fee and contract duration only when disclosed.
- Eligibility summary, technical scope, deliverables, integrations and deployment/hosting expectations.
- Data residency, security, privacy, audit and SLA clauses where present.
- Payment milestones, warranty, O&M/AMC, support and exit clauses where present.
- Awardee/AOC only where officially public; cancellation/retender reason only where the source states it.
- Evidence/source IDs, source document hashes and document version history.
- Technology classifier output, confidence, reviewer state and correction history.

Undisclosed values remain null / “not disclosed”. Never hallucinate a tender value, bidder, awardee, closing date, eligibility condition or cancellation reason.

## 7. Entity-wise and department-wise outputs

The Tender Intelligence dashboard and daily digest must support:
- Statewide overview.
- Administrative department.
- HOD/directorate/commissionerate.
- Corporation/nigam/board/mandal/PSU/JV.
- Authority/commission/society/mission and other eligible public entity.
- Technology category and subcategory.
- Tender lifecycle status.
- Publication, deadline and status-check date ranges.
- New today, updated today, corrigendum today, deadline soon, awarded, cancelled, retendered, expired, stale and status unknown.
- Issuer and organisation-chain confidence, with unresolved entities placed in a reconciliation queue.

Daily digest sections:
1. New technology tenders discovered.
2. Existing tenders with changed deadline/status/corrigendum/documents.
3. Closing soon, with exact official deadline and source verification timestamp.
4. Awards/AOC published.
5. Cancelled/retendered/withdrawn notices.
6. Entity/issuer not yet resolved.
7. Source failures, skipped sources and stale records.
8. Technology demand summary by department and organisation.
9. Potential links to existing systems or operational opportunity research, labelled as analysis rather than official intent.

## 8. AI assistance in the tender engine

AI may:
- Classify tender text into technology categories.
- Extract scope, deliverables, qualifications, dates and clauses with source spans.
- Summarise complex RFPs and corrigenda.
- Compare amendment versions and explain changed fields.
- Identify possible issuer aliases and duplicate notices.
- Flag similar existing systems, vendors or past tenders for human review.
- Generate an analyst summary and bid-readiness checklist for independent user review.
- Suggest links to an opportunity or concept note where evidence supports a relationship.

AI must not:
- Treat extraction as a verified fact without source validation.
- Invent scope, amounts, eligibility or deadlines.
- Recommend bypassing procurement law or imply a tender-free route.
- Register, log in, submit bids, contact authorities, pay fees, submit EMD or execute procurement actions.
- Infer misconduct, failure or guilt from cancellation, retendering or anomaly flags.

## 9. Opportunity cross-linking

Tender records should link, when justified, to:
- Canonical issuing entity and parent department.
- Public system/vendor records.
- Related technology categories and capabilities being procured.
- Prior tenders/AMC/renewals from the same issuer.
- Relevant internal operational process research.
- Candidate opportunities and Mini-DPR drafts.

The relationship must have a reason, evidence and confidence. Procurement demand may reveal a capability being bought; it does not prove a gap in a different process.

## 10. Acceptance gates

- Official detail page and latest corrigenda support any active/closing-soon claim.
- Issuer, dates and status are traceable.
- Documents are linked and versioned; no bulk republication of copyrighted documents.
- AI extractions preserve source spans and remain pending until reviewed.
- Source access complies with terms, robots and rate limits; no CAPTCHA/login bypass.
- Daily report discloses sources checked, skipped, failed and stale.
- Cross-links do not invent entity parentage, procurement intent or opportunity gaps.
- No bid submission or official procurement action is automated.


## 11. Source-access gate and manual candidate intake — 24 December 2026

Current access review does not establish permission for unattended crawling of MP Tenders, GeM or CPPP. MP Tenders indexed status search presents CAPTCHA/session controls; its direct-hyperlink disclaimer is not crawler permission. GeM and CPPP remain conditional supplementary sources with source-specific automation and issuer attribution review outstanding.

The repository provides a manual CSV/JSON intake tool for publicly obtained notices. It validates the registered source and host, preserves issuer/title/raw date/status values, applies the offline candidate classifier, leaves official lifecycle unknown and verification pending, and routes duplicates/no-matches to human review. It does not modify the canonical tender dataset or publish a candidate.

The access register is `data/procurement_source_assessments.json`; the audit narrative is `docs/PROCUREMENT_SOURCE_ACCESS_AUDIT_2026-12-24.md`. A source can move to automated monitoring only after documented robots/terms/access permission or a permitted official export/API is established.


## 12. Manual GitHub Actions intake

A manual, read-only GitHub Actions workflow accepts a public CSV/JSON file committed under `intake/inbox/`. The workflow path-checks the file, invokes `scripts/ingest_tender_candidates.py`, and uploads candidate/review JSON artifacts for seven days. It uses read-only repository permissions and never updates `data/tenders.json`.

Detailed instructions and the blank CSV template are in `docs/TENDER_CANDIDATE_INTAKE.md` and `templates/tender-intake-template.csv`. This is a manual cloud intake, not automated daily source monitoring.


## 13. Additional source discovery findings

- MP Tenders has separate organisation and classification search pages; indexed forms show CAPTCHA. Individual indexed tender detail pages are not a substitute for current detail/corrigendum rechecks.
- CPPP's public FAQ documents human search by organisation, location/city and product category. Its XML upload guide is a publisher-side authenticated metadata-upload process, not a public read API.
- CPPP's June 2025 newsletter states GeM bids are also displayed on CPPP. Treat this only as a dated cross-source/duplicate-detection signal, not as proof of issuer applicability or GeM API permission.
- These findings do not change the automated access decision: all three procurement sources stay manual-review-only until the appropriate source-specific permission/feed/API and robots conditions are established.


## MP power-sector utility coverage bridge — 25 December 2026
MPERC's official Important Links page lists seven power-sector utilities. `data/p1_power_sector_crosswalk.json` links five IGOD P1 memberships to canonical entity records by explicit official-name variants, and then links their system/tender observations by canonical owner/issuer IDs.
Current snapshot: 15 system observations linked to four P1 memberships; 9 tender records linked to five P1 memberships. Paschim Kshetra DISCOM is a regulator-roster-listed utility with three tender records but no matching P1 IGOD membership. Do not infer absence of systems for East DISCOM or legal ownership from the crosswalk.
