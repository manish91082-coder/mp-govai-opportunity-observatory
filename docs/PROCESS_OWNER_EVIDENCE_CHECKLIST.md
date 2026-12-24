# MP GovAI Opportunity Observatory — Process-Owner Evidence Checklist

**Document ID:** GOVAI-PROCESS-VALIDATION-01  
**Prepared:** 24 December 2026  
**Status:** Reusable validation instrument; no process owner has yet completed it  
**Applies to:** Six statewide published-process observations linked to four public system observations

## 1. Purpose

Use this checklist only after the relevant system owner confirms the application/module identity and the process owner is authorised to describe the process. The unit of validation is one process or workflow, not a department-wide generic use case.

The current six records originate from public descriptions in the NIC Madhya Pradesh State Profile (September 2026) and related public system references. They are research observations, not current SOPs, process-owner confirmations or verified automation gaps.

**Current evidence status:** all six remain observation-only, current workflow not verified, current volume unknown and `verified_gap=false`.

## 2. Validation protocol

For each process, record the answer, evidence reference, document owner, publication/effective date, retrieval date, scope and reviewer. Do not convert a verbal recollection into a verified fact without a dated, attributable confirmation. When evidence conflicts, preserve both claims and record the contradiction; do not silently choose one.

Use these statuses:

| Status | Meaning |
|---|---|
| PUBLISHED_OBSERVATION | Public source describes a system/process surface |
| OWNER_CONFIRMED | Authorised owner confirms the statement and scope, with date |
| DOCUMENT_VERIFIED | Current approved SOP/manual/order reviewed and version recorded |
| PARTIALLY_VERIFIED | Only some steps/roles/periods have supporting evidence |
| NOT_PUBLISHED | The reviewed source does not publish the detail |
| NOT_DISCLOSED | Owner says the detail cannot be shared |
| NOT_MAINTAINED | Owner confirms no such record/metric is maintained |
| CONFLICTING_EVIDENCE | Sources disagree and require reconciliation |
| STALE | Evidence is outside the agreed freshness/review period |
| VALIDATION_PENDING | No sufficient confirmation yet |

Evidence grades: **V1** primary official source / order / gazette; **V2** attributable official operational confirmation or authorised record; **S** credible secondary evidence; **I** analytical inference; **U** unverified / confirmation required. A public directory/profile can support a published-observation record; it does not automatically verify the current internal SOP.

## 3. Identity and authority gate

- [ ] Confirm the organisation and competent process/system owner.
- [ ] Record the exact system name, application/product identifier, module name and version/release.
- [ ] Record whether the system is production, pilot, announced, retired, migrated or unknown, with an as-of date.
- [ ] Distinguish the administrative owner, process owner, technical owner, records custodian and data owner.
- [ ] Confirm the scope: department, Secretariat, statewide, district, field office or other.
- [ ] Record parent/subordinate relationships separately from reporting, ownership, audit grouping and geographic jurisdiction.
- [ ] Obtain the official document/reference proving the owner's mandate or delegated responsibility, where needed.
- [ ] Do not infer an owner from a public helpdesk/support contact alone.

## 4. End-to-end process map

For one process, document:

| Field | Required evidence |
|---|---|
| Process ID / title | Stable identifier and plain-language name |
| Trigger | Event, calendar, session, request or statutory deadline |
| Frequency | Per case, daily, weekly, monthly, quarterly, annual or event-driven; source/date |
| Start and end | Exact event that opens and closes the workflow |
| Steps | Ordered stages, hand-offs, queues and decision points |
| Role families | Initiator, preparer, reviewer, competent approver, monitor and record custodian; designation only |
| Inputs | Data/document categories, origin and required format |
| Outputs | Record/document/status produced and authoritative location |
| Exceptions | Incomplete, returned, revised, rejected, escalated, cancelled, reopened and overdue states |
| Controls | Segregation of duties, maker-checker, approval, signature, audit and retention controls |
| Existing systems | Product/module IDs, capability, owner, deployment evidence and boundary |
| Interfaces | System-of-record, source/consumer, documented API/file/manual exchange and direction |
| Baseline | Metric definition, period, denominator, unit, extraction date and owner |
| Risks | Data classification, privacy, cyber, legal, safety and rights-impact |
| Evidence | Source/claim IDs, exact document/version/page or official confirmation reference |
| Validation | Reviewer, decision, limitations and next review date |

Do not request example case files to populate these fields. Use synthetic examples only for explaining a workflow; never label them as observed operational records.

## 5. Six-process validation matrix

### P1. Assembly question submission, departmental response and reply compilation

**Record:** `PROC-STATE-EUTTAR-QUESTION-REPLY-2026-09`  
**System observation:** `SYSOBS-MP-EUTTAR-2026-09`

Confirm:

- [ ] Whether eUttar is the current product/module for the published workflow and its exact relationship to e-VidhanSabha/NeVA.
- [ ] Session calendar, notice types, cut-off triggers and authoritative receipt timestamp.
- [ ] Secretariat receipt/scrutiny, department routing, nodal role, directorate/field-office hand-off and return/revision path.
- [ ] Designation-level maker, reviewer, competent approver and digitally signing officer roles; no employee names.
- [ ] Current reply states, due-date/SLA rules, extension and escalation rules.
- [ ] Authoritative record, compiled booklet/output and retention/archival owner.
- [ ] Permitted aggregate counts with session/reporting period and clear denominator.
- [ ] Existing capability and duplication check before any proposed assistance.

### P2. Assembly assurances, attention motions and Zero Hour modules

**Record:** `PROC-STATE-EUTTAR-ASSURANCE-MODULES-2026-09`  
**System observation:** `SYSOBS-MP-EUTTAR-2026-09`

Confirm:

- [ ] Whether Ashwasan, Dhyanakarshan and Zero Hour are distinct modules, workflow types or linked applications.
- [ ] Current owner and responsible Secretariat/department role families.
- [ ] Trigger, registration, assignment, response, review, closure and overdue/escalation stages for each type.
- [ ] Whether each type has a distinct SOP and current data dictionary.
- [ ] Existing reminders, status dashboards and reporting already available.
- [ ] Permitted aggregate measures and their period/denominator.
- [ ] No parallel legislative tracking proposal until module scope is established.

### P3. Departmental CS-Monit reply and Chief Secretary Office monitoring

**Record:** `PROC-STATE-CS-MONIT-REPLY-2026-09`  
**Systems:** `SYSOBS-MP-CS-OFFICE-MIS-2026-09`, `SYSOBS-MP-CM-DASHBOARD-2026-09`

Confirm:

- [ ] Whether CS-Monit is a system, module, reporting workflow or a named process.
- [ ] Which platform owns the authoritative monitoring item and reply.
- [ ] Trigger/source of the monitoring request, routing, departmental nodal roles, review and closure stages.
- [ ] Whether CM-Monit consumes the same record, has a distinct workflow or duplicates a report view.
- [ ] Due-date, reminder, escalation and exception rules.
- [ ] Report lineage, refresh cadence, source-of-record and cross-system identifiers.
- [ ] Aggregate pendency/turnaround measures, with definitions and reporting periods.
- [ ] No new monitoring dashboard until the CM/CS data boundary is verified.

### P4. Departmental meeting request and approval with Chief Secretary Office

**Record:** `PROC-STATE-CS-MEETING-REQUEST-APPROVAL-2026-09`  
**Systems:** `SYSOBS-MP-CS-OFFICE-MIS-2026-09`, `SYSOBS-MP-CM-DASHBOARD-2026-09`

Confirm:

- [ ] Requesting role, receiving office and designation-level approving authority.
- [ ] Request fields, minimum notice, calendar/availability and priority rules.
- [ ] Scrutiny, clarification, approval/rejection, reschedule and cancellation lifecycle.
- [ ] Agenda/document handling, attendance record and action-point capture, where publicly disclosable.
- [ ] Relationship to CM Dashboard Meeting/CM Timeline and other calendar systems.
- [ ] Record custodian, retention, audit trail and current reporting.
- [ ] Aggregate request/approval measures, if authorised, with clear period and denominator.
- [ ] No duplicate meeting-management product proposal before the overlap is resolved.

### P5. Cabinet agenda/document sharing and meeting-day support

**Record:** `PROC-STATE-ECABINET-AGENDA-MEETING-2026-09`  
**Systems:** `SYSOBS-MP-ECABINET-2026-09`, `SYSOBS-MP-CS-OFFICE-MIS-2026-09`

Confirm only at a non-sensitive process level:

- [ ] Current component identity and owner for e-Cabinet Portal, CS Office Portal, Meeting Day Management System and Waiting Lounge Information System.
- [ ] Boundary between eCabinet and CS Office MIS Cabinet Decisions Archival System.
- [ ] High-level agenda lifecycle stages, administrative role families and meeting-day support responsibilities.
- [ ] Which platform is the authoritative record for agenda status, final decision record and archive, if safe to disclose.
- [ ] Interfaces, record identifiers and retention/records-management owner, without requesting Cabinet content.
- [ ] Whether any AI feature is officially approved, what purpose/data class it covers and what controls apply.
- [ ] Aggregate operational metrics only where the owner confirms they are safe to disclose.
- [ ] No Cabinet papers, deliberations, restricted annexures or confidential decision content.

### P6. CM Office workflow portfolio: monitoring, cases, meetings and correspondence

**Record:** `PROC-STATE-CM-DASHBOARD-WORKFLOW-PORTFOLIO-2026-09`  
**Systems:** `SYSOBS-MP-CM-DASHBOARD-2026-09`, `SYSOBS-MP-CS-OFFICE-MIS-2026-09`

Confirm each named area separately; do not assume one uniform workflow:

- [ ] CM-Monit.
- [ ] Meeting / CM Timeline.
- [ ] CM Relief Fund.
- [ ] CM Ghoshna.
- [ ] CM file movement and Document Management.
- [ ] CM Visit and letters/correspondence to Government of India/departments.

For each area, confirm the system/module owner, purpose, trigger, role families, source-of-record, output, status lifecycle, external system dependencies and reporting lineage. Identify which areas are outside the public Observatory research scope. Use only non-personal aggregate counts already authorised for disclosure. No beneficiary, grievance, relief-fund, case or confidential monitoring records should be requested or copied.

## 6. Common control, legal and data-quality checks

- [ ] Current SOP/order/manual version and effective date verified.
- [ ] All factual steps linked to source IDs, claim IDs or dated owner confirmation.
- [ ] Officially reported behaviour distinguished from current observed behaviour.
- [ ] Published role family distinguished from confirmed current responsibility.
- [ ] System owner distinguished from process owner and record custodian.
- [ ] Current status and process volume have an explicit as-of date.
- [ ] Aggregate metrics include period, numerator, denominator, unit, definition and extraction source.
- [ ] Missing data are marked unknown/not published/not disclosed, never silently imputed.
- [ ] Personal data and sensitive case examples are excluded or appropriately minimised.
- [ ] Data classification, retention, access and approved processing channels are understood.
- [ ] Human approval/signature/statutory authority remains with the authorised officer.
- [ ] Existing system capabilities and three cross-system overlaps have been checked.
- [ ] The lowest-complexity viable alternative is evaluated before AI.
- [ ] The process owner has reviewed the written process map and acknowledged its limitations.

## 7. Decision gate: when may a candidate become a validated gap?

A candidate may progress only when all applicable gates are met:

1. **Identity:** relevant entity, owner, application and module are unambiguous enough for the proposed scope.
2. **Current process:** process steps and role hand-offs are supported by a current authorised SOP or attributable owner confirmation.
3. **Existing capability:** current system/module and integration boundary have been checked.
4. **Evidence:** material claims have source/date/scope and any contradiction is resolved or explicitly retained.
5. **Operational friction:** a specific problem is demonstrated by attributable evidence or a process-owner-confirmed observation; missing documentation alone is not proof of a gap.
6. **Baseline:** a measurable baseline exists or the record explicitly says baseline is unavailable and no benefit estimate is made.
7. **Risk and controls:** data class, legal basis, privacy, cyber, safety, rights impact and human approval points are documented.
8. **Alternatives:** process redesign, existing-system configuration, deterministic workflow and other lower-complexity choices are compared before AI.
9. **Review:** a named institutional role (not a personal name in the public dataset) has validated the process description through an authorised channel.

Until then, keep `verified_gap=false`, `verification_status=not_verified` or the appropriate pending status, and do not create a confirmed opportunity or promise savings.

## 8. Blank process-owner response worksheet

Copy this block for each process. Do not populate it with personal/case-level information.

- Process ID:
- Process owner organisation / designation:
- System owner organisation / designation:
- System/application/module and version:
- Confirmation date and channel:
- Process scope and as-of date:
- Current SOP/manual/order title, version, effective date and reference:
- Trigger and frequency:
- Start and end conditions:
- Steps and hand-offs:
- Role families (designation only):
- Inputs and outputs (data categories only):
- Exceptions/return/escalation states:
- Approval/signature/authorisation points:
- System-of-record and interfaces:
- Current aggregate measures (period / numerator / denominator / unit / definition / source):
- Data classification and retention:
- Existing capability / overlap:
- What remains unknown or not disclosable:
- Owner corrections to the Observatory's public observation:
- Validation status:
- Reviewer role and date:
- Next review date:

## 9. Evidence and change-control record

The public repository should retain only the minimum permitted non-sensitive evidence metadata. For every accepted correction, update the corresponding data record, source/evidence claim, schema/validator/tests if needed, dashboard interpretation and continuity log in one logical change.

Do not store meeting recordings, Cabinet content, employee rows, credentials, confidential documents or unrestricted production exports in this repository. Any restricted formal exchange must remain in the official channel designated by the data owner; the public Observatory should record only a permitted reference and status.

**Current status:** six process observations remain research-only. This checklist is ready for authorised use but has not been completed or submitted to any process owner.


## 10. Canonical system-relationship IDs for crosswalk review

Use these exact registry keys when recording the outcome of the overlap questions. Do not close or merge a relationship on name similarity alone.

| Relationship ID | Systems | Required proof before resolution |
|---|---|---|
| `SYSREL-EUTTAR-EVIDHAN-IDENTITY-2026-12` | eUttar ↔ e-VidhanSabha / NeVA | Current product/module identity, naming/version history and owner confirmation |
| `SYSREL-CS-OFFICE-MIS-ECABINET-2026-12` | CS Office MIS ↔ eCabinet | Cabinet archive authority, component boundary, record identifiers and interface/retention ownership |
| `SYSREL-CM-DASHBOARD-CS-MONIT-MEETINGS-2026-12` | CM Dashboard ↔ CS Office MIS | CM-Monit/CS-Monit and CM Timeline/Meeting Management mapping, source-of-record and report lineage |

Until the required proof is recorded, retain the relationship's unresolved status and the corresponding no-duplicate-build rule.
