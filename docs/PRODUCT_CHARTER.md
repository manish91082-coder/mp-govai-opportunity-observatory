# MP GovAI Opportunity Observatory — Product Charter

**Document status:** Canonical product-intent clarification  
**Version:** 1.0  
**Date:** 24 December 2026  
**Jurisdiction:** Government of Madhya Pradesh, India  
**Canonical repository:** https://github.com/manish91082-coder/mp-govai-opportunity-observatory

## 1. Mission

Build a continuously updated, evidence-led, AI-assisted government operations and technology opportunity intelligence workbench for Madhya Pradesh.

The Observatory must discover and organise two connected classes of information across the State Government's administrative universe:

1. **Where can internal government operations be improved or automated?** Identify recurring day-to-day and periodic back-office work across departments, directorates, HODs, offices, field formations, corporations, nigams, boards, mandals, PSUs, authorities, commissions, missions, societies and other eligible state-controlled/public institutions. Map how the work is performed, what systems already exist, where verified friction or control gaps may exist, and which non-AI or AI-assisted intervention is appropriate.
2. **Where is the Government procuring technology?** Discover and monitor publicly accessible IT, software, AI, automation, digitisation, cloud, data, cybersecurity, hardware, telecom, GIS, IoT and other technology-bearing tenders. Present them daily by issuing department and organisation, preserve their official lifecycle and documents, identify technology demand signals, and connect relevant records to existing systems and opportunity research.

An interactive dashboard and governed AI workbench sit above these two intelligence engines. They allow a reviewer to search, compare, investigate, understand and turn selected, evidence-supported findings into a source-linked Concept Note or Mini-DPR.

The Observatory is a **research, opportunity-discovery, procurement-intelligence and proposal workbench**. It is not the Government's production employee assistant and is not an official Government of Madhya Pradesh portal.

## 2. The two intelligence engines and the decision layer

### Engine A — Operational Automation Opportunity Intelligence

Maintain a structured map from institution → mandate/function → process → task/role family → existing system → evidence → opportunity hypothesis → solution options → validation decision.

The target is complete, source-backed coverage of the eligible MP Government institutional universe, not a pre-filled list of generic AI use cases. The unit of analysis is a real process/task, not merely a department name.

The engine must cover:
- Day-to-day, weekly, monthly, quarterly, annual and event-driven work.
- Secretariat/back-office, HOD/directorate, district/division, field-office and institutional operations.
- Administrative, financial, legal, HR, procurement, audit, records, assets, projects, inspection, reporting, coordination and management processes.
- Process simplification and non-AI automation as well as RPA, workflow, analytics, ML, document intelligence, GenAI and permission-controlled agentic AI.

### Engine B — Technology Tender and Procurement Intelligence

Maintain a structured, dated and re-verifiable record of public technology procurement across eligible MP Government issuers.

The engine must:
- Discover new and changed notices from an approved public-source allowlist.
- Classify technology-bearing tenders, including technology components embedded inside non-IT categories.
- Resolve issuing organisation to the canonical entity registry wherever evidence permits.
- Extract scope, deliverables, eligibility, deadlines, corrigenda, security, hosting, SLA, integration, payment and award information when publicly available.
- Recheck official status and latest corrigenda before presenting a tender as active or closing soon.
- Produce a daily department-wise and organisation-wise digest with source links and confidence/status labels.
- Connect tender demand signals to existing-system research and relevant operational opportunity records without claiming that a tender is an invitation for an unrelated unsolicited proposal.

### Decision layer — AI Workbench, Interactive Dashboard and Mini-DPR Studio

The dashboard must cross-link institutional entities, workflows, systems, public tender records, evidence and proposal drafts. AI assists with discovery, extraction, classification, comparison, evidence-grounded explanation and draft writing. Deterministic validators and human reviewers retain authority over what becomes verified/published.

## 3. Institutional coverage

The canonical registry must reconcile and progressively cover:

- Administrative departments and cabinet portfolios, using current GAD orders and the Government Business (Allocation) Rules as primary legal anchors.
- Departments' HODs, directorates, commissionerates, attached offices, subordinate offices and field formations.
- Divisions, districts, tehsils, development blocks and relevant local bodies when their administrative/state relationship is established.
- State-owned/controlled corporations, nigams, boards, mandals, undertakings, PSUs/JVs, authorities, commissions, statutory/autonomous bodies, universities/institutions, missions, societies and development agencies.
- Separate institutions that interact with a department but do not legally sit under it. Parentage, reporting, ownership, audit grouping and geographic jurisdiction must remain distinct relationship types.

“Every ministry” is to be operationalised as the complete, current MP administrative department and portfolio universe plus all eligible subordinate and state-controlled/public entities. A directory's displayed count is not a legal master count. Preserve source taxonomies separately until legal identity, aliases and relationships are reconciled.

## 4. Users and outputs

Primary decision/review personas:
- Minister and portfolio-level leadership.
- Chief Secretary and cross-department coordination offices.
- Principal Secretary / Secretary and departmental leadership.
- HOD, directorate, commissionerate and office leadership.
- Technical, architecture, cybersecurity, NIC/MPSeDC and interoperability reviewers.
- Finance, procurement, legal, audit and programme-management reviewers.

The prototype's persona views change the information emphasis, not access rights or legal authority.

Expected outputs:
- State coverage and research-health overview.
- Searchable government entity directory and organisation graph.
- Department/organisation profile.
- Day-to-day process and automation opportunity catalogue.
- Existing system/vendor/capability map.
- Daily public technology tender digest and tender detail.
- Evidence centre, source freshness and reviewer queue.
- AI-assisted research summaries and comparison views.
- Narrated illustrative workflow demonstration.
- Source-linked Concept Note and Mini-DPR drafts.

## 5. Core product principles

1. **Evidence before claims.** Every factual statement carries source, publisher, publication date, retrieval/as-of date, scope and verification state.
2. **No invented completeness.** Unknown department counts, entity relationships, staffing, costs, volumes, AI deployments, tender values or savings remain unknown.
3. **Existing-system-first.** Compare current NIC, MPSeDC/state, departmental, central-platform and vendor capabilities before proposing a duplicate.
4. **Process before technology.** Compare doing nothing, SOP/process redesign, existing-system configuration, deterministic rules, workflow, RPA, analytics/ML and AI. Choose the least complex suitable option.
5. **Hypothesis is not a gap.** Public research can identify a candidate; a current process owner and authoritative operational evidence are needed to validate an actual gap.
6. **Human accountability.** AI may retrieve, summarise, classify, check, draft, remind and recommend. It cannot take official decisions or act as an authorised officer.
7. **Freshness is visible.** Last scanned, last verified, next review and stale/failure states are distinct.
8. **Daily does not mean real-time or exhaustive.** Daily monitoring is a best-effort scan of permitted sources; failures and blind spots must be displayed.
9. **Hindi-first, bilingual.** Hindi is the default interface language; English toggle and preservation of official names/terms are required.
10. **No government endorsement claim.** Clearly label the public prototype as independent research; no official emblem, seal or .gov.in domain without authorisation.

## 6. Two strictly separate deployment tracks

### Track A — Public Research Observatory

The current MVP is a public-information-only research prototype. It may contain official public records, source metadata, public tender data, aggregate non-identifying figures, research hypotheses and synthetic demonstrations.

It must not contain employee PII, confidential/restricted government information, credentials, private contracts, internal files or unpublished procurement material. It must not connect to government networks or systems, use government credentials, submit bids, approve/sign/pay/dispatch, or perform production write actions.

### Track B — Future Government Operational Workforce Platform

Any future employee-facing operational assistant or live workflow automation is a separate programme requiring a government sponsor, competent approvals, lawful procurement, approved hosting, identity and access control, data-owner permission, security assessment, privacy/legal review, audit, retention, incident response, support and exit arrangements.

Do not merge this future production architecture into the public static prototype. Do not imply that public research records establish authority to connect to e-Office, eHRMS, IFMIS, SPARROW, departmental MIS, NIC/MPSeDC platforms or any government network.

## 7. Success measures

Measure coverage and quality, not vanity totals:
- Percentage of eligible entities with verified legal identity, parent/relationship and source.
- Percentage of entities with a mandate/function profile and current-system review.
- Processes mapped with source-backed roles, steps, inputs, outputs, hand-offs and approval points.
- Candidate hypotheses screened, rejected as duplicates, deferred for evidence, validated by process owners or converted to proposal drafts.
- Tender source coverage, successful daily checks, status freshness, document/corrigendum completeness and issuer/entity resolution.
- Evidence completeness, contradiction resolution and stale-record rate.
- DPR completeness, traceability, missing-data disclosure and human review outcomes.
- Functional, accessibility, security, source-policy and deployment acceptance results.

Do not manufacture a statewide “AI readiness score” or savings percentage. Any score must expose its criteria, evidence coverage, missingness and limitations.

## 8. Current implementation reality

This charter defines the recovered target, not a claim that all features are already live. Latest implementation state verified on 24 December 2026:
- A static Hindi-first dashboard exists with Executive Overview, Entity Registry, Tender Intelligence, Automation Explorer, Evidence Centre and Concept Note / Mini-DPR Studio.
- Entity, Gazette, legal allocation, system crosswalk, process/hypothesis and evidence datasets exist; statewide legal/entity reconciliation remains incomplete.
- Tender engine has an 18-category bilingual taxonomy, deterministic offline candidate classifier, stricter tender schema and issuer/category/lifecycle filters.
- Three procurement portal candidates are registered (MP Tenders, GeM and CPPP), but all remain disabled pending source-specific terms/access and issuer-applicability review. Tender records remain empty; daily tender fetching is not live.
- Automation Explorer aggregates 18 discovery hypotheses and 9 source-derived process observations. All remain unverified/research-only; no confirmed workflow gap is recorded. Canonical processes/opportunities tables remain empty pending normalisation and process-owner validation.
- Mini-DPR Studio has a deterministic, source-linked Concept Note / preliminary Mini-DPR composer for the 18 hypotheses, with Markdown export and browser print/save-to-PDF. It is not AI-generated.
- Source registry contains 105 records. The source watcher performs conservative metadata/hash checks only; it is not a tender lifecycle crawler or AI extraction service.
- No AI model/provider backend, RAG copilot, government system integration, authorised pilot or verified live hosted dashboard deployment is connected.

These distinctions are mandatory in all future status reporting.


## 9. Manual tender intake implementation update — 24 December 2026

A read-only GitHub Actions workflow now accepts manually obtained public tender metadata from `intake/inbox/` and produces candidate/review artifacts for seven days. It does not publish to the dashboard, modify the canonical tender dataset, or fetch any procurement portal. The three procurement sources remain disabled for automated monitoring. This does not satisfy the daily automated tender update objective; it is a safe interim intake mechanism while source permissions and official data feeds are established.


## 10. Canonical consolidated product-goal baseline — 25 December 2026

The controlling integrated product scope, original mission, two intelligence engines, AI-first user experience, source universe, bounded parallel ingestion architecture, maturity model, delivery sequence and definition of done are consolidated in [Product Goal Baseline v2](docs/PRODUCT_GOAL_BASELINE_V2_2026-12-25.md).

The primary mission is Government Operations, Existing-System and AI Automation Intelligence across the complete eligible MP Government institutional universe: ministries/departments, HODs/directorates/field offices, corporations, nigams, boards, mandals, PSUs, authorities, commissions and other eligible public bodies. The procurement engine is connected and supporting: collect the permitted procurement universe, classify all tenders by category, and provide a technology-focused lens including technology components embedded in non-IT tenders.

The baseline supersedes fragmented interpretations where they conflict, while preserving prior research and evidence. It does not claim feature or data completeness. The public Observatory remains separate from any future government production workforce-automation platform.
