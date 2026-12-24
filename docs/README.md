# Product and Delivery Documentation

This directory contains the canonical product specification for the MP GovAI Opportunity Observatory. The GitHub repository remains the single source of truth.

## Read in this order

1. [Product Charter](PRODUCT_CHARTER.md) — mission, scope, users, two intelligence engines and non-negotiable boundaries.
2. [Operational Automation Intelligence](OPERATIONAL_AUTOMATION_INTELLIGENCE.md) — how the Observatory discovers, validates and prioritises back-office automation opportunities across the MP Government institutional universe.
3. [Technology Tender Intelligence](TECHNOLOGY_TENDER_INTELLIGENCE.md) — daily, department/entity-wise discovery and verification of IT, AI, automation and technology procurement.
4. [AI Workbench and Interactive Dashboard](AI_WORKBENCH_AND_DASHBOARD.md) — dashboard experience, AI-assisted workflow, agents, evidence-grounded chat and technical integration boundaries.
5. [Mini-DPR Studio](MINI_DPR_STUDIO.md) — concept-note and Mini-DPR generation requirements and quality gates.
6. [Zero-cost Research and Ingestion Stack](ZERO_COST_RESEARCH_AND_INGESTION_STACK.md) — approved no-TinyFish, no-paid-browser-agent operating model and source-permission gates.
7. [IGOD Entity Crosswalk — first strict pass](IGOD_ENTITY_CROSSWALK_2026-12-24.md) — 136 raw memberships mapped against the existing entity registry without fuzzy or automatic merges.
8. [Unmatched IGOD department headings](../data/igod_unmatched_department_heading_reconciliation.json) — two extra directory headings retained outside the selector crosswalk.
8. [IGOD Child-to-Membership Reconciliation](../data/igod_relationship_membership_reconciliation.json) — 75 edges audited against raw directory memberships without fuzzy auto-merges.
8. [IGOD Digital Service and Platform Discovery Leads](../data/igod_digital_service_candidates.json) — 14 portal/system discovery leads retained for anti-duplication, without assuming internal use or deployment.
8. [IGOD Department Detail Parentage Research — 24 December 2026](IGOD_DEPARTMENT_PARENTAGE_RESEARCH_2026-12-24.md) — one source-verified department profile and four child-directory edges, explicitly not legal parentage.
9. [Continuity Audit — 24 December 2026](CONTINUITY_AUDIT_2026-12-24.md) — recovered intent, actual implementation status, limitations and exact handoff point.

## Canonical project files

- [README](../README.md)
- [CONTINUITY](../CONTINUITY.md)
- [EXECUTION_CHECKPOINT](../EXECUTION_CHECKPOINT.md)
- [PROJECT_PLAN](../PROJECT_PLAN.md)
- [CHANGELOG](../CHANGELOG.md)
- [Architecture decision record](../ARCHITECTURE.md)
- [Source policy](../SOURCE_POLICY.md)
- [Security policy](../SECURITY.md)

## Authority and change control

These documents express the recovered product intent and approved research-prototype scope. They do not certify that every described feature has already been implemented. Implementation state must always be read from the latest Git commit, data records, tests, workflow runs and verified deployment state. When a requirement changes, update the relevant specification and CHANGELOG in the same logical change. Do not silently alter project scope.

- [Procurement Source Access Audit — 24 December 2026](PROCUREMENT_SOURCE_ACCESS_AUDIT_2026-12-24.md) — per-portal access status and safe operating boundary.

- [Manual Tender Candidate Intake](TENDER_CANDIDATE_INTAKE.md) — CSV/JSON intake and the cloud workflow.

- [Procurement Data Access Request Template](PROCUREMENT_DATA_ACCESS_REQUEST_TEMPLATE.md) — prepared source-owner request for documented read-only API/export permission; not sent.

- [Statewide System and Process Baseline — 24 Dec 2026](STATEWIDE_SYSTEM_AND_PROCESS_BASELINE_2026-12.md) — NIC-backed system inventory, six workflow observations and anti-duplication gates.

- [Statewide System-Owner Validation Request](SYSTEM_OWNER_VALIDATION_REQUEST_TEMPLATE.md) — draft request for current, non-sensitive owner confirmation of four statewide systems; not sent.
- [Process-Owner Evidence Checklist](PROCESS_OWNER_EVIDENCE_CHECKLIST.md) — repeatable six-process validation worksheet and acceptance gates.

- [Statewide Process Validation Worksheets](STATEWIDE_PROCESS_VALIDATION_WORKSHEETS.md) — six pre-filled, source-linked worksheets that preserve current unknowns and owner-validation gates.

- [Master Department Registry Reconciliation — 24 Dec 2026](MASTER_DEPARTMENT_REGISTRY_RECONCILIATION_2026-12-24.md) — 56-label evidence crosswalk, 48 No.369 Schedule clauses and unresolved legal-master gates.
