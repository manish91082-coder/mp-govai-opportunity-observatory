# Operational Automation Intelligence — Functional Specification

**Status:** Canonical discovery and data specification  
**Version:** 1.0 · 24 December 2026

## 1. Objective

Discover, describe and validate practical improvements to recurring internal work across the complete eligible Madhya Pradesh Government institutional universe. The goal is not to attach an AI label to every department. The goal is to determine, process by process, whether work should be eliminated, simplified, standardised, routed through an existing platform, automated deterministically, analysed, or assisted by AI.

Coverage must progress from department to subordinate entity, office, function, process, task and role family. A department-level generic use-case list is not sufficient.

## 2. Process discovery unit

Each process record should capture, where evidence exists:

- Stable process ID; department/entity/office IDs; legal parent and reporting relationship.
- Function/mandate and process name.
- Process owner role/family and participating roles; never named employees in the public dataset.
- Trigger, frequency (daily/weekly/monthly/quarterly/annual/event-driven), case or transaction volume and as-of date.
- Inputs, output/record, source documents, channels and systems of record.
- Ordered steps, hand-offs, queues, approvals, review points, exception paths and escalation/SLA.
- Current system capabilities, vendor/owner where public, rollout/coverage/version evidence and integration/API evidence.
- Data classification, personal/sensitive-data indicator and retention constraints.
- Evidence IDs, source IDs, dates, grades, reviewer, contradictions and next review.
- Baseline measures when authorised: median/P90 time, volumes, backlog age, return/rework, first-pass completeness, SLA performance and cost per accepted output.

Do not infer workload from staff strength, old public claims or the existence of a portal. A public training manual is evidence that a resource exists, not proof of current operational adoption.

## 3. Cross-government process taxonomy

Use this shared taxonomy across ministries, departments, HODs and public entities:

| Process family | Candidate tasks to investigate |
|---|---|
| Correspondence and inward/outward | Receipt registration, classification, routing, reminders, draft replies, dispatch register and closure evidence |
| E-file and records lifecycle | File creation, indexing, noting support, document comparison, movement visibility, records classification, retention and transfer/handover |
| Rules and institutional knowledge | Search current Acts/Rules/Gazettes/circulars/SOPs, effective-date comparison, clause extraction and source-grounded answers |
| Meetings and decisions | Agenda packs, minutes drafts, action owners, due dates, dependency tracking and closure evidence |
| HR/personnel administration | Service-book checklists, leave/roster administration, training records, APAR completeness and transfer/handover checklists |
| Budget and finance | Budget-note preparation, bill preflight, reconciliation, expenditure variance, utilisation reporting and audit-trail collation |
| Procurement and contracts | Requirement completeness, public tender extraction, corrigenda tracking, bid-calendar/checklist preparation, contract milestone and AMC reminders |
| Legal and legislative support | Case-law/source retrieval, hearing calendars, affidavit/document completeness, legislative question/reply tracking and rule-change alerts |
| Audit, inspection and compliance | Audit evidence packs, observation/action trackers, inspection schedules, compliance deadlines and exception triage |
| Projects and public works | Milestone reports, estimate/BOQ consistency checks, progress evidence, quality-photo triage and contractor-bill preflight |
| Assets, facilities and inventory | Asset registers, stock reconciliation, maintenance tickets, warranty/AMC dates, fleet and facility logs |
| Field operations | Visit plans, inspection checklists, field report summarisation, work assignment tracking and exception escalation |
| Grants, schemes and institutional assistance | Internal file completeness, utilisation-document checklists, monitoring reports and pending-action tracking; no eligibility or benefit decision |
| MIS, statistics and data quality | Duplicate/missing-value checks, inter-report reconciliation, data lineage, dashboard refresh and narrative reports |
| Interdepartmental coordination | Dependency registers, request/reply tracking, common data definitions and SLA/pendency views |
| Training and capability | Training calendars, attendance aggregates, learning-material retrieval, skills-gap reporting and completion evidence |
| Translation, voice and accessibility | Hindi-English translation, transcription, dictated first drafts, captions and accessible summaries |
| Cybersecurity and AI governance | Public policy/source tracking, model/API inventory, risk register, exception reporting and audit-readiness |
| Institutional memory and handover | Decision chronology, approved knowledge capture, role handover checklist and retention-aware archives |

These are process families to investigate, not claims that each workflow exists in each entity.

## 4. Departmental and sector discovery map

The initial sector map must cover, at minimum, the following government domains. It is a discovery index, not a substitute for the GAD legal registry.

- General Administration, Personnel, Cabinet/coordination, Parliamentary Affairs and Public Service Management.
- Home, Police, Prisons, prosecution and emergency/disaster management.
- Finance, Treasury, Commercial Taxes, Budget, Planning, Economics and Statistics.
- Revenue, land administration, registration interfaces, district/division/tehsil/field offices.
- Industry, Investment Promotion, MSME, Cottage/Village Industries, startups/incubation, minerals and public enterprises.
- Energy, Renewable Energy, Power utilities, Water Resources, Narmada Valley, PWD and Public Health Engineering.
- Agriculture, Horticulture, Food Processing, Cooperation, Fisheries, Animal Husbandry and allied field institutions.
- Health, Medical Education, AYUSH, public health institutions and health corporations.
- Urban Development, Housing, municipalities and other eligible state-linked local bodies.
- Panchayat and Rural Development, rural engineering, development agencies and field formations.
- School Education, Higher Education, Technical Education, Skill Development and Employment.
- Forest, Environment, Pollution Control and other natural-resource institutions.
- Labour, Social Justice, Tribal Affairs, SC, OBC/Minority, Women and Child Development, Bhopal Gas Relief and rehabilitation institutions.
- Transport, Aviation, Tourism, Culture, Sports, Religious Trusts, NRI/Overseas Indian and other public institutions.
- Science and Technology, IT/e-Governance, Public Asset Management, state data/IT organisations and digital infrastructure entities.

For each department, expand into its actual directorates, HODs, attached/subordinate bodies, offices and public entities after legal/parentage verification. Keep similar names, audit-unit membership, geographic jurisdiction, budget control and legal parentage as separate relationship concepts.

## 5. Department-specific starting hypotheses

The following are starting hypotheses to validate, not confirmed gaps:

- GAD/Personnel: rules and circular retrieval, e-file summarisation, note/draft support, meeting/action tracker, service-book and APAR completeness checklists.
- Home/Police/Prisons: restricted-environment SOP retrieval, roster/logistics, inventory, court-date and administrative-file checklists. No profiling, surveillance targeting, guilt, arrest, bail, punishment or liberty decisions.
- Finance/Treasury/Commercial Tax: budget-note drafts, bill preflight, reconciliations, expenditure variance, audit packs and statute retrieval. No sanction, payment release, tax adjudication or recovery decision.
- Revenue: hearing/calendar, document completeness, rules retrieval, map/document comparison and relief-file preparation. No title, mutation, possession or compensation decision.
- Industry/MSME/Cottage Industries: investor/project file tracking, incentive-claim completeness, licence/approval status, cluster/training records, startup/incubation programme administration and infrastructure project monitoring. No allotment or subsidy sanction.
- Minerals: lease/auction file checklists, public dispatch/royalty anomaly triage and inspection/lab records. No autonomous grant/cancellation.
- Energy/Utilities: asset maintenance, outage summaries, safety checklists and PPA milestone tracking. No grid switching or safety-critical control.
- Agriculture/Allied sectors: seasonal task planning, stock/procurement reports, inspection records, vaccine/feed/fry logistics and alert triage. No benefit denial or medical/veterinary treatment.
- Cooperation/Labour: audit schedules, society returns, inspection registers and statutory checklist preparation. No election determination, penalty or benefit denial.
- Health/Medical Education/AYUSH: rosters, equipment/drug stock, capacity summaries, accreditation and research documentation. No diagnosis or treatment.
- Urban Development/Local Bodies: works, property/asset, contract, fleet and maintenance queues; public procurement anomaly triage is an investigative lead, not a finding of misconduct.
- PWD/Water/Narmada/PHED: works progress, BOQ/estimate checks, quality evidence triage, bill preflight, reservoir/irrigation reports and maintenance job tracking. No payment or physical dam/gate control.
- Education/Skills: inspection files, training diaries, equipment, grant and accreditation documentation. No automated student or employee ranking/punitive action.
- Panchayat/Rural Development: work/asset registers, audit readiness, field reports and project monitoring. No automated wage/benefit denial.
- Planning/Statistics: survey quality, MIS consistency, indicators, forecasts and traceable narrative reports.
- PR/Parliamentary Affairs/Law: approved brief drafts, question/assurance tracker and case-law retrieval. No auto-publication, Cabinet/House decision, final legal advice or fabricated authority.
- Tribal/SC/BC-Minority/Social Justice/WCD/rehabilitation: internal file completeness, grants/hostels/inspection and court-response support under enhanced sensitivity controls. No entitlement, child-protection or rights-impact decision.
- Tourism/Culture/Religious Trusts/Sports: asset, venue, grant, event, maintenance and utilisation reporting. No automatic property or religious decision.
- Science/Technology/Public Asset Management: API/model inventory, AI-risk/security registers, SLA/exception reporting and asset/lease/maintenance registers.

## 6. Solution alternatives to compare

For every problem compare, at minimum:

1. No change / retain current process.
2. Remove unnecessary steps or clarify SOP/delegation.
3. Improve configuration or adoption of an existing system.
4. Deterministic rules/checklist/validation.
5. Workflow/BPM/routing/SLA automation.
6. RPA only where legacy interface/no suitable API makes it appropriate.
7. Data integration, master-data quality and interoperability.
8. BI/analytics/classical ML.
9. Document AI/OCR/classification/extraction.
10. Search/RAG and GenAI drafting/summarisation/translation.
11. Tool-using agentic AI with permission checks and human approval.

Recommend the least complex reliable option that meets the verified need. Do not use GenAI where conventional workflow or process redesign is safer, cheaper and more auditable.

## 7. Opportunity lifecycle and status vocabulary

Keep discovery, verification and approval separate:

- DISCOVERY_HYPOTHESIS_ONLY
- PUBLIC_EVIDENCE_SUPPORTED
- CURRENT_SYSTEM_CHECK_REQUIRED
- PROCESS_OWNER_VALIDATION_REQUIRED
- BASELINE_DATA_REQUIRED
- DUPLICATION_OR_OVERLAP_REVIEW
- VALIDATED_GAP_CANDIDATE
- REJECTED_DUPLICATE_OR_NO_NEED
- DEFERRED_INSUFFICIENT_EVIDENCE
- READY_FOR_CONCEPT_NOTE
- DRAFT_CONCEPT_NOTE
- DRAFT_MINI_DPR
- DEPARTMENT_REVIEW_PENDING
- CLOSED_OR_SUPERSEDED

A status such as VALIDATED_GAP_CANDIDATE requires documented current-process evidence, existing-system comparison and process-owner validation. It is not a Government approval.

## 8. Opportunity evaluation

Evaluate using transparent evidence and criteria, not an opaque AI score:

- Operational impact and recurrence.
- Evidence strength and source freshness.
- Current-system capability and duplication risk.
- Feasibility, API/integration availability and technical complexity.
- Data sensitivity, rights impact and safety risk.
- Human accountability and reversibility.
- Adoption/change-management burden.
- Total cost of ownership, including integration, compute, support, security and exit.
- Measurability and availability of a baseline.

Any ranking must display criteria, missing data and why a candidate is ranked. Do not invent baseline, workforce, cost or savings values.

## 9. Minimum workflow record

Each workflow/hypothesis must link to:
- Entity, parent entity and office scope.
- Statutory/administrative function and source.
- Process ID, steps, role families and process owner status.
- Trigger/frequency/volume and baseline status.
- Current system IDs, capabilities, owner/vendor, deployment evidence and overlap.
- Problem statement and evidence IDs.
- Solution alternatives and recommended first test.
- Data requirements/classification, integration dependencies and risk tier.
- Human review/approval points and prohibited AI actions.
- Candidate KPIs, cost status, procurement/legal status.
- Confidence, verification state, reviewer, version and next review date.

## 10. Acceptance gates

A published opportunity record is accepted only when:
- It is attached to a valid/candidate entity without inventing legal parentage.
- The process and problem are distinguished from the proposed solution.
- Existing system capability/overlap has been reviewed.
- Every material factual claim has traceable source/date and appropriate grade.
- Missing process-owner evidence, baseline, API, cost or approval data are explicit.
- Human-only actions and prohibited decisions are recorded.
- AI output is treated as a candidate until a human verifies it.


## 11. Statewide system-backed process discovery — September 2026 NIC baseline

The September 2026 NIC Madhya Pradesh State Profile describes four pre-existing statewide system surfaces now captured in the Observatory:
- eUttar — Vidhan Sabha Questions Reply Management System.
- Chief Secretary Office MIS.
- eCabinet.
- Chief Minister Office CM Dashboard.

These are evidence-backed system observations, not proof of current December 2026 activity, authorised integrations or internal role-level SOPs. Six published-system process observations are stored in `data/statewide_process_observations.json`; three unresolved system-relationship observations are stored in `data/system_relationship_observations.json`.

### Anti-duplication decisions

1. Do not develop another MLA question/reply system until NIC confirms whether eUttar and e-VidhanSabha are the same product, module family or successor.
2. Do not develop a Cabinet archive/meeting portal until the CS Office MIS Cabinet Decisions Archival System and eCabinet component boundary is documented.
3. Do not develop a new monitoring/meeting dashboard until CM Dashboard CM-Monit/Meeting Timeline and CS Office MIS CS-Monit/Meeting Management boundaries and data lineage are established.

The NIC profile reports all 56 departments onboarded to eUttar and CS Office MIS. It reports 100% online signed replies via eUttar since 2016, 1,40,210+ questions across 49 sessions and an estimated ₹50 lakh annual saving. These are publisher-reported figures; period denominators and independent audit are not supplied. CM Dashboard workflow registration totals also have no stated metric period. Do not use them as current backlog, efficiency or savings baselines.

Every new statewide process record remains observation-only: current December 2026 usage is not independently verified; role matrix/current SOP and integration boundaries are not published in the reviewed profile; current case volume/backlog/turnaround is unknown; verified_gap=false.

### Next validation packet

Seek current system/module inventory, product identity map, owner/role matrix, SOP, approved data fields, system-of-record/integration map and non-identifying aggregate status measures from NIC and respective system owners. Do not request Cabinet papers, personal employee rows, confidential CM/CS monitoring records or credentials through the public Observatory.
