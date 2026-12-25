# MP GovAI Opportunity Observatory — Product Goal Baseline v2

Date: 25 December 2026. Status: Canonical consolidated product goal and acceptance baseline.

## 1. Original mission

Build a public, Hindi-first, evidence-grounded intelligence observatory to discover, map and analyse where and how Madhya Pradesh Government institutions can improve internal operations through process reform, better use of existing systems, technology modernisation and AI-enabled automation.

Coverage: all current MP Government ministries/administrative departments and portfolios; HODs, directorates, commissionerates, attached/subordinate offices and field formations; eligible state-owned/controlled corporations, nigams, boards, mandals, PSUs, authorities, commissions, statutory/autonomous bodies, missions, societies and other public institutions. Legal identity, ownership/control, parentage, reporting, audit grouping and geography are distinct relationship types.

For every institution, answer: what is its mandate and function; what recurring internal processes does it perform; what systems/vendors/capabilities already exist; how do roles, tasks, inputs, outputs, handoffs, approvals and exceptions work; what evidenced friction or modernisation question exists; what is the least-complex improvement; and what evidence, owner validation, baseline, risk and approval are needed? The core unit is institution → function → process → task/role → existing system → evidence → improvement hypothesis → validation. AI is a means to improve operations, not a generic list of use cases.

## 2. Two connected intelligence engines

### A. Government operations, existing-system and AI automation intelligence (primary mission)

Map internal administrative, financial, HR, procurement, legal, audit, records, asset, project, inspection, maintenance, planning, reporting, coordination and management work across Secretariat, HOD, directorate, corporation/PSU, board, district, division and field-office levels.

For each candidate process: record public evidence and dates; distinguish facts, official descriptions, secondary reports, hypotheses and unknowns; identify existing systems and capabilities first; map human approvals and exceptions; compare SOP/process reform, existing-system configuration, integration, rules/workflow, RPA, BI/analytics, ML, document AI, GenAI and permission-controlled agentic AI; explain why the least-complex suitable option is preferred; estimate benefits only with defensible baselines; keep candidate, owner-validated, approved, piloted and deployed statuses distinct.

A missing public system listing, old manual or tender does not prove an operational gap.

### B. Government tender and technology procurement intelligence (connected secondary mission)

Capture the permitted public procurement universe, not only IT-labelled tenders. Classify all tenders by category/subcategory and add a technology-bearing flag plus component tags. Provide a technology lens for IT, software, ERP, AI, automation, digitisation, cloud, data centre, cybersecurity, networking, telecom, GIS, IoT, hardware, systems integration, IT manpower, AMC, licences, training and technology components embedded in non-IT works/services.

Preserve issuer categories and add Observatory classification separately. Resolve issuers to canonical entities only with evidence. Capture notice/reference/value/scope/eligibility/dates/corrigenda/documents/clarifications/status/award/AOC when public. Preserve versions; distinguish unknown, published, amended, extended, cancelled, awarded and closed. Produce daily issuer/entity/category digests only to the extent source coverage supports them. Tender demand is a research signal, not proof of a process gap.

One-stop target: records, extracted text, summaries, document versions and comparisons are readable inside the Observatory. External official URLs remain provenance/fallback references, not the normal place users must go to understand a record. Respect copyright, source terms and redistribution limits; where document hosting is not permitted, show allowed metadata/extracts and controlled references.

## 3. Unified decision layer

Cross-link institutions, mandates, functions, processes, tasks, roles, systems, vendors, tenders, evidence, opportunities and proposal drafts. Required workspaces: statewide overview; institution directory/profiles; system/vendor/capability inventory; process maps; automation/modernisation opportunities; full tender register with category and technology filters; evidence/source freshness/review centre; global search; relationship exploration; Hindi-first AI assistant; contextual explanations; source-linked Concept Note/Mini-DPR; versioned reports.

## 4. AI-first experience

AI must be embedded in relevant workspaces, not confined to a chat tab:
1. Universal hover/focus tooltips on meaningful controls, metrics, fields, statuses, charts and terms; click/keyboard opens purpose, interpretation, source, limitations and next action.
2. Contextual AI explanation of the current page and selected record.
3. Hindi/English transcript-first guided walkthroughs, optional narration, pause/stop, no autoplay.
4. Global natural-language research assistant across entities, systems, processes, tenders and evidence.
5. AI summaries, tender document extraction, corrigendum comparison, system-overlap detection, process-mapping assistance and option comparison.
6. Grounding: cite evidence IDs, publishers, dates and verification state; separate fact/hypothesis/unknown; treat retrieved content as untrusted data; no AI publication/status promotion without governed review.

A configured provider or responsive chat box is not enough. Every advertised AI workflow requires tested retrieval, citations, schema validation, failure handling, Hindi/English evaluation, hallucination and prompt-injection tests. Never invent tender facts, savings, process volumes or legal status.

## 5. UX requirements

Appropriate tables/lists require ascending/descending sort, visible sort state, stable tie-breaking, field search, multi-filters/date ranges, reset, total/filtered counts, pagination, explanations, loading/empty/error/stale states and permitted export. Every metric needs definition, scope, denominator, as-of date and source. Charts need textual equivalents. Responsive and keyboard-accessible UI is mandatory.

## 6. Collection and bounded parallel architecture

Target pipeline: Source Registry/Access Policy → bounded parallel collectors → source snapshot/document → parser/extractor → normalisation/deduplication → evidence/entity resolution → deterministic validation + AI candidate analysis → human review → canonical database/GitHub snapshot → dashboard/AI retrieval.

Source registry records publisher, URL, access mode, terms/permission evidence, rate limits, attribution, schedule, last/next check, owner and failure state. Workers require concurrency caps, timeouts, bounded retries/backoff, idempotency, checkpoint/resume, review/dead-letter queues, incremental/hash change detection and honest run logs. AI extraction is a candidate, not a verified fact. Preserve source-specific provenance when deduplicating. Separate discovered, fetched, parsed, candidate, reviewed, verified and published states.

GitHub is canonical for code, schemas, tests, continuity and reproducible reviewed public data snapshots. Database runtime needs versioned migrations, import/export, backup, reconciliation and recovery. Browser parallel JSON loading is not source collection; CI is not a collector; manual CSV intake is not automated tender monitoring. Maximum practical parallelism means bounded resilient throughput, never unlimited polling or CAPTCHA/session/access-control bypass.

## 7. Online source universe

Continue enriching the existing data/sources.json; do not create a disconnected second source list. Procurement decisions remain in data/procurement_source_assessments.json; toolchain constraints remain in docs/ZERO_COST_RESEARCH_AND_INGESTION_STACK.md.

Source families:
- Institutional: MP Government portal/navigation; MP e-Service; IGOD MP directories; GAD Business (Allocation) Rules/Schedule/amendments/orders; Government Press Gazette and Acts & Rules; department/HOD/directorate/commissionerate official sites; annual/administrative reports, organisation charts and CAG contextual reports.
- Systems/technology: NIC MP; MPSeDC; state data-centre/cloud/network/cybersecurity/digitisation sources; department/PSU/board application catalogues, IT policies, RFPs, manuals and public system documentation; MPOnline/central platforms as existing dependencies where relevant.
- Procurement: MP eProcurement/MP Tenders primary state discovery candidate; GeM and CPPP supplementary subject to issuer applicability and access permission; official department/corporation/board/PSU/authority tender pages; notices, corrigenda, pre-bid clarifications, RFP/BOQ/technical attachments and AOC/award where public and reusable.
- Process/evidence: official manuals, SOPs, rules, circulars, audit/performance/annual reports, budget/outcome documents, public dashboards and official process descriptions; suitable public RTI disclosures/datasets; vendor documentation only as capability claims, not deployment proof.

## 8. Scope and boundaries

Primary target is internal/back-office and institutional operations. Citizen transaction services and beneficiary decisions may be mapped as dependencies, not treated as the primary automation target.

The public Observatory is a public-information-only research/proposal workbench. Exclude employee PII, confidential/restricted records, credentials, private contracts and unpublished procurement. No government network/production integration, official write actions, bid submission, approval, signature, payment, dispatch or legal/eligibility/enforcement decisions.

Any future government employee/workforce automation platform is a separate programme requiring sponsor, lawful procurement, approved hosting, data-owner authority, IAM, security/privacy/legal approvals, audit, retention, incident response and human accountability.

## 9. Evidence maturity and measures

Maturity states: discovered → captured → parsed → candidate → evidence_supported → owner_validated → approved_for_pilot → piloted → deployed. A tender does not prove a process gap; a public catalogue does not prove current deployment; a manual does not prove current practice.

Measure eligible institution coverage and verified identity/relationship; entity-to-function/process/system/evidence links; process evidence and owner-validation throughput; existing-system overlap; opportunity funnel by maturity; tender source/issuer/category coverage, checked/skipped/blocked/failed, freshness, document/corrigendum completeness, duplicates and lifecycle verification; collection throughput/failures/retries; AI citation precision, factuality, Hindi/English task success and unsupported-claim rate; UI/accessibility/performance/deployment acceptance. Never claim statewide completeness or “all tenders” without a defined denominator, time window, source universe and limitations.

## 10. Integrated delivery sequence

P0 Product contract: this baseline controls product intent; align Charter, README, Plan, AI workbench and continuity; use one status vocabulary; separate public Observatory from future operational platform.

P1 Dashboard usability/production truth: verify deployment alias, commit, APIs and datasets; browser-test all views; add universal tooltips, global search, sorting/filtering/pagination, detail patterns, responsive/accessibility.

P2 Institution/system intelligence: reconcile all eligible departments, HODs, directorates, corporations, nigams, boards, mandals, PSUs, authorities, commissions and bodies; build institution-system-vendor profiles; expand bounded sector batches; map processes, roles, approvals and exceptions.

P3 Procurement intelligence: classify the permitted tender universe by all categories, with technology-only lens and embedded technology tags; establish source-specific access paths, document/version handling, lifecycle/corrigendum tracking and in-platform tender experience.

P4 Parallel ingestion: orchestrator, source workers, run ledger, checkpoint/resume, dedupe, change detection, review queues and daily coverage report; schedule only approved sources.

P5 Real AI: provider-neutral server-side adapter, approved-data retrieval, citations, contextual explanations, summaries and domain workflows; Hindi/English, prompt-injection, unknown, failure and cost evaluations. Unavailable AI must be labelled disabled.

P6 Opportunity/Mini-DPR: link institution, process, systems, evidence and tender signals; compare reform/configuration/integration/automation/AI; source-linked drafts expose assumptions, missing inputs, risks and review gates.

P7 Statewide coverage/pilot readiness: expand against verified eligible denominator; produce entity-wise dossiers; recommend pilots only after owner validation and formal authority.

Parallelise independent institution, systems, procurement, source-policy, UX and AI evaluation workstreams using canonical IDs/schemas. Each stream must deliver bounded outputs; avoid duplicate research and repeated audits without decision-changing deliverables.

## 11. Definition of done

A release passes only when: CI data/code validation succeeds; deployed runtime matches tested commit; browser tests cover navigation/loading/search/sort/filter/details/error/empty/stale/responsive; records carry provenance/as-of/verification; AI workflows are tested or visibly disabled; source collection respects access decisions and exposes a truthful run ledger; tender data/documents are in-platform to the permitted extent; database migration/export/backup/recovery are tested; no restricted data/secrets leak; coverage/gaps are reported against denominators.

## 12. Current reality snapshot — 25 December 2026

Production health reports 86 institutions, 16 relationships, 251 sources, 216 evidence claims, 31 systems, 15 process observations, 12 tender candidates, 5 opportunity hypotheses and 0 enabled source monitors. These are inventory counts, not complete coverage.

The repository has seven dashboard workspaces and static JSON loading. Live entity/tender API code and UI panels are committed, but production deployment and route-level runtime verification must be confirmed separately. Production health reports AI provider not configured. Thus source collection is not active, maximum-parallel ingestion is not running, tender intake is not a complete unattended collector, real contextual AI is unavailable, and universal tooltips/sort/document experience are not accepted. The product is neither feature-complete nor statewide-data-complete. Refresh this snapshot from live repo, workflows, deployment and database evidence before each status claim.
