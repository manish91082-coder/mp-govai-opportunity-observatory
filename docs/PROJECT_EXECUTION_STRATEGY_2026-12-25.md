# MP GovAI Opportunity Observatory — Project Execution Strategy and Anti-Drift Roadmap

**Version:** 1.0  
**Date:** 25 December 2026  
**Status:** Approved execution baseline for continuation in this repository  
**Jurisdiction:** Government of Madhya Pradesh, India  
**Canonical repository:** https://github.com/manish91082-coder/mp-govai-opportunity-observatory  
**Canonical branch:** `main`

---

## 1. Executive goal lock

Build a continuously updated, evidence-led intelligence and proposal workbench for the Government of Madhya Pradesh that covers:

1. **Operational automation intelligence:** identify and map the complete eligible State Government institutional universe; understand its mandates, internal day-to-day and periodic processes, employee role families, existing systems, control boundaries and evidenced operational friction; compare non-AI and AI-enabled improvement options; and promote only owner-validated opportunities.
2. **Technology procurement intelligence:** discover publicly accessible technology-bearing procurement notices issued by eligible MP Government organisations; preserve issuer identity, official source, notice lifecycle, deadlines, corrigenda, award/status and demand signals; and connect those signals to existing-system and opportunity research.
3. **Decision and proposal layer:** connect institutions, processes, systems, tenders and evidence in a Hindi-first interactive dashboard and governed AI workbench; generate source-linked Concept Notes and preliminary Mini-DPR drafts with explicit unknowns, costs, risks, human approvals and verification states.

The Observatory is the **independent research, discovery, procurement-intelligence and proposal workbench**. It is not the Government's production employee assistant and is not an official Government portal. The future MP GovAI Operational Workforce Platform remains a separate, separately approved programme.

### Non-negotiable scope

- Jurisdiction is Madhya Pradesh only.
- Public MVP research is limited to public sources and expressly approved non-sensitive material.
- No employee personal data, individual case records, confidential government files, credentials, private contracts or restricted datasets.
- No production integration with e-Office, eHRMS, IFMIS, SPARROW, departmental MIS, NIC/MPSeDC systems or government networks.
- No automated approvals, signatures, payments, procurement actions, tender submissions or official communications.
- No replacement software proposal until current systems, capabilities, owner, integrations and operating boundaries are assessed.
- No official emblem, seal, government domain or implied government endorsement without authorisation.

## 2. Current verified baseline — 25 December 2026

The following counts are read from the current repository's JSON registries, not inferred from dashboard labels.

| Area | Current repository state | Interpretation |
|---|---:|---|
| MP e-Service department labels | 56 | Directory candidates, not a certified legal department total |
| Entity registry | 67 | Candidates/observations of mixed legal and institutional status; not all canonical legal entities |
| Office registry | 1 | Statewide office/HOD/directorate hierarchy is very incomplete |
| Canonical relationship registry | 3 | Does not include the separate IGOD directory-only relationship dataset |
| District candidates | 55 | Source-linked geographic directory candidates |
| Division candidates | 10 | Source-linked geographic directory candidates |
| District–division relationship candidates | 55 | 53 officially reported; 2 contradictory and unresolved |
| IGOD department/profile observations | 17 | 1 directly retrieved profile, 14 profile IDs resolved through directory links, 2 unresolved parent labels |
| IGOD department-directory child edges | 82 | Directory taxonomy only; not proof of legal parentage or ownership |
| Department workflow hypotheses | 11 | All discovery-only, not verified processes or gaps |
| Statewide published process observations | 6 | Partial source-described workflows; not current owner-verified SOPs |
| Indore process-surface observations | 9 | Historical/manual-derived research candidates; deployment not verified |
| Opportunity hypotheses | 5 | All unverified; none is a confirmed workflow gap |
| Confirmed opportunity registry | 0 | Correctly empty pending owner validation |
| Digital-system observations | 13 | Public system research inventory |
| System-coverage observations | 11 | Dated, source-specific reported coverage |
| System-overlap relationships | 10 | Unresolved or possible overlaps; anti-duplication gates |
| System-responsibility observations | 7 | First-pass responsibility matrix, not complete owner confirmation |
| Department/system crosswalk rows | 11 | Partial |
| Registered sources | 136 | All currently disabled and manual-review-only |
| Tender taxonomy | 18 categories | Classifier taxonomy exists |
| Verified tender records | 0 | Correctly empty |
| Tender document records | 0 | Correctly empty |
| Validated process registry | 0 | Research observations must not be silently promoted to validated processes |
| GitHub Actions | Run #398 SUCCESS | Validates current pre-roadmap HEAD, not product completion |
| Latest pre-roadmap HEAD | `7de269d44ac324f0e3ba1e4e483ae41cfbd29b14` | Commit on `main`; subsequent roadmap commit will supersede it |
| Branch protection | Disabled | Governance-hardening backlog item |
| Hosted live deployment | Not verified | Cloudflare Pages is a candidate, not a live deployment |
| AI provider/backend/RAG | Not connected | No functioning production-style AI copilot is claimed |

**Immediate implication:** the largest programme gap is the statewide institutional graph and its coverage of offices, HODs, attached institutions and public bodies. The repository has 56 department label candidates and 67 entity records, but only one office record and three canonical relationship records. The directory-only IGOD edges are useful discovery evidence but cannot substitute for legal parentage, ownership or reporting relationships.

## 3. Drift and unnecessary-processing audit

### Finding

No mission-level drift is identified. Recent department registry, IGOD, eOffice/eHRMS/SPARROW, eMANDI, Department Enquiry, statutory-control and procurement-access research all relate to the agreed Observatory mission.

There is, however, an execution-concentration risk: the Department Enquiry / Rule 30A thread received unusually deep attention relative to the rest of the State's institutional universe. It is relevant, but it must not become the programme's centre of gravity.

### Decision

- Keep Department Enquiry as one bounded internal-workflow/system-validation workstream.
- Do not continue repeating searches for the same inaccessible circular or Gazette attachment.
- The DE/CCA matrix remains useful and must retain its 21 controls as `not_verified` until authoritative evidence and owner confirmation are available.
- Time-box each inaccessible-source investigation to two materially different permitted routes. After that, record the blocker, preserve the evidence gap, and move the critical path forward through other official sources or workstreams.
- Phase 1 registry completion is the critical path. System/process coverage and procurement-intelligence preparation run in parallel.
- Research observations, workflow hypotheses, validated processes, confirmed gaps and approved opportunities are separate record states. Never promote one state to another merely to make a dashboard look complete.

### Unnecessary-processing rules

1. Do not recreate Phase 0, the repository, dashboard scaffold, schemas or prior source lists.
2. Do not re-count or re-capture a source taxonomy unless a new dated observation or material change is available.
3. Do not create a new dataset where an existing canonical registry can be extended safely.
4. Do not research an isolated system or workflow without an explicit link to an institution, process, system, evidence claim and anti-duplication decision.
5. Do not spend repeated cycles on a source whose attachment is inaccessible; mark it blocked with the attempts and alternate route.
6. Do not enable unattended crawling, bypass CAPTCHA/session controls, or infer access permission from a public page.
7. Do not claim completeness, current deployment, legal identity, current volume, cost, savings or workflow gap without evidence and date.
8. Every research increment must close a named gap in registry coverage, system/process understanding, procurement intelligence, evidence quality or decision readiness.

## 4. Remaining delivery roadmap

The workstreams below are deliberately connected. They are not independent mini-projects.

### Workstream A — Master Government Entity Registry (critical path)

**Objective:** establish a defensible current registry of departments, portfolios, HODs, directorates, commissionerates, attached/subordinate offices, districts, divisions, field formations, corporations, boards, nigams, PSUs/JVs, authorities, commissions, statutory/autonomous bodies, missions, societies and other eligible State-controlled/public institutions.

**Execution sequence**
1. Acquire and reconcile the complete current Government Business (Allocation) Rules Schedule and every relevant amendment, commencement clause, department creation/merger/rename instrument and GAD reorganisation order.
2. Keep legal department identity, cabinet portfolio assignment, HOD/directorate hierarchy, ownership, reporting, audit grouping and geographic jurisdiction as separate relationship types.
3. Complete the 56-label selector crosswalk without treating selector counts as legal counts.
4. Resolve the 41 not-yet-located IGOD department profile queue entries through permitted official discovery; retrieve profile pages directly where possible.
5. Resolve the two unmatched IGOD parent labels and the seven currently unresolved directory parent edges without forced matches.
6. Expand `offices.json` and `relationships.json` from the current one-office/three-relationship baseline using official orders and organisation pages.
7. Reconcile 55 district candidates and ten divisions; resolve the two contradictory division relationships using current Revenue/GAD primary evidence.
8. Add legal form, parent, owner/shareholding, effective dates, aliases, geography, source claims and confidence only when the relevant evidence supports them.

**Acceptance:** every canonical legal identity and relationship is source-linked, dated and reviewable; unknowns remain null/pending; duplicate and contradiction audits pass; no department total is asserted until the complete current legal Schedule is verified.

### Workstream B — Existing-system and operational-process intelligence

**Objective:** map the systems already performing government work before recommending additional automation.

**Coverage waves**
- Wave 1: General Administration / Secretariat operations; Finance / treasury / budget / procurement; Revenue / land and district administration.
- Wave 2: Agriculture and allied departments; Public Works, Water Resources, Narmada Valley and PHED; Urban Administration and local-body administration.
- Wave 3: Health, medical education, school and higher education, technical education and workforce/training.
- Wave 4: Home, police, jail, transport, labour, social justice, tribal welfare, food/civil supplies and other departments.
- Wave 5: State corporations, boards, PSUs, authorities, commissions, universities, missions and societies after legal identity/ownership is established.

For each institution, capture:
- Mandate/function and source.
- Day-to-day, weekly, monthly, quarterly, annual and event-driven tasks.
- Role families and responsibility boundaries, not named staff.
- Inputs, outputs, forms/registers, steps, hand-offs, approvals, exceptions and escalation paths.
- Existing application/system, module, owner/operator, implementation agency, deployment scope, version, interfaces and source date.
- Legal, data, cyber, records-retention, human-approval and procurement constraints.
- Aggregate baseline requirements and candidate KPIs, marked `data_required` until authorised.

Compare process redesign, native system configuration, deterministic rules, workflow/RPA, BI, classical ML, document intelligence, GenAI and agentic assistance. Select the least complex fit. A public process description is not proof of current local SOP or a verified gap.

**Acceptance:** each process observation is linked to an institution and source; owner-validated records are distinct from historical/manual-derived observations; every opportunity has an existing-system/duplicate check and measurable baseline plan.

### Workstream C — Technology tender intelligence

**Objective:** operate the second intelligence engine without unlawful or fragile collection.

1. Retain MP Tenders as the primary MP tender source candidate.
2. Retain GeM and CPPP as conditional supplementary sources only when issuer eligibility/applicability and permitted access method are evidenced.
3. Keep all 136 sources disabled/manual-review-only until source-specific terms, robots/access policy, rate limits and permitted fields are established.
4. Use the existing path-confined manual CSV/JSON candidate-intake workflow for public notices when a human can lawfully inspect the official notice.
5. Preserve source URL, issuing organisation as published, raw notice text/metadata, retrieval time, corrigendum versions, lifecycle uncertainty and evidence spans.
6. Resolve the issuer against the entity registry, but retain a null candidate where legal identity is unclear.
7. Never describe a stale or unverified candidate as active, closing soon, awarded or cancelled.
8. Seek written access clarification where an automated feed/API/export is not documented. Do not bypass CAPTCHA or session controls.

**Acceptance:** source-specific access decisions are recorded; candidates are human-reviewed; verified tender records are separate from candidate/review artifacts; daily digests show checked/skipped/blocked/failed/stale coverage and never claim to be exhaustive where sources are unavailable.

### Workstream D — Dashboard, evidence centre and AI workbench

**Objective:** make the two engines usable by decision-makers and technical reviewers.

- Maintain a Hindi-first responsive dashboard with an English toggle.
- Provide verified coverage indicators, visible data-as-of dates, stale badges and evidence-confidence labels.
- Connect institution → process → system → evidence → tender → opportunity → proposal.
- Provide Minister/Chief Secretary/Secretary/HOD/technical reviewer views without changing legal access rights.
- Implement source-grounded search, extraction, summarisation, comparison and draft writing only after a provider-neutral architecture, approved data boundaries, evidence citations and evaluation tests are in place.
- The deterministic Concept Note / Mini-DPR composer may remain available, but missing facts must be shown as unknown or data-required. Do not claim a functioning AI/RAG backend until one is actually connected and tested.
- Narrated demos must be illustrative, transcript-first and explicitly distinguish documented current process from hypothetical workflow.

**Acceptance:** every displayed factual statement is traceable to a source/claim; demo and generated draft outputs carry a clear illustrative/draft status; accessibility, security, performance and evidence-traceability gates pass.

### Workstream E — Executive proposals and pilot dossier

**Objective:** convert only validated opportunities into decision-ready proposals.

Each Concept Note / Mini-DPR must include:
- Problem and process evidence.
- Current-system capability and anti-duplication comparison.
- As-is / to-be workflow and human approvals.
- Solution alternatives and options appraisal.
- Scope, exclusions, architecture, integrations and data requirements.
- Privacy, cybersecurity, records retention, legal basis and AI-risk controls.
- Implementation plan, procurement route, operating model and exit strategy.
- Cost/TCO/benefits only when supported by measured or explicitly labelled assumptions.
- Baseline, target KPI, measurement method, risk and decision required.

**Acceptance:** an opportunity cannot be called confirmed or pilot-ready until an authorised process owner validates the current workflow, evidence and baseline; Government deployment or contact requires separate explicit authorisation.

## 5. Next execution programme

### Sprint 1 — Re-establish trustworthy execution baseline

1. Commit this strategy document and link it from README.
2. Refresh README, CONTINUITY and EXECUTION_CHECKPOINT so they agree on the latest verified research checkpoint, current live HEAD and workflow run.
3. Retain one canonical operational continuity file; Library v0.1–v0.5 and ZIP copies are historical only.
4. Add no new dashboard feature during this housekeeping increment.

### Sprint 2 — Registry gap-closure batch (next substantive build)

**Priority 1:** official current GAD Business (Allocation) Rules Schedule and amendment chain.  
**Priority 2:** resolve the 56 selector labels and remaining legal identity conflicts.  
**Priority 3:** expand legal/institutional entities, HODs, offices and parent/reporting relationships.  
**Priority 4:** resolve district/division contradictions and build the statewide geographic hierarchy.  
**Parallel bounded task:** continue DE-CCA-21 portal-identity evidence only through distinct permitted primary-source routes; if source attachments remain inaccessible, mark blocked and continue the registry critical path.

Each batch must add/revise source and claim records, update the appropriate canonical registry and crosswalk, add validator/regression tests where rules change, and pass CI.

### Sprint 3 — Multi-portfolio operational coverage

Create a balanced sample across the first five department clusters before deep-diving further into any one cluster. Prefer recurring back-office processes with publicly documented source material, clear existing-system boundaries and measurable aggregate KPIs. Keep sensitive or constitutional decisions out of automation.

### Sprint 4 — Tender candidate operations

Use the existing manual intake workflow on official public notices, verify entity resolution and lifecycle fields, and prepare source-owner permission requests. Do not activate automated source monitoring without documented permission.

### Sprint 5 — Integrate and release the decision workbench

Connect the validated registries, source freshness, system map, opportunity review, tender intelligence and Mini-DPR Studio. Complete QA, accessibility, security, hosting and executive demonstration checks.

### Sprint 6 — Evidence-backed proposal portfolio

Prepare a balanced portfolio of validated quick wins, medium-scale improvements and strategic projects across departments. No invented cost/savings and no duplicate platform proposals.

## 6. Governance, technology and operating constraints

- **Canonical storage:** this GitHub repository only. Do not create recurring ZIP exports or parallel Library copies as project state.
- **Cloud-first, zero-cost/open-source-first:** use GitHub repository, GitHub Actions and static hosting where free-tier terms and limits permit. Do not add a paid scraping vendor or TinyFish; use official public sources and the existing manual review/intake route unless a permitted feed/API is established.
- **Hosting:** Cloudflare Pages remains a static-only candidate. No Workers, Pages Functions, D1 or R2 in the public MVP. No live deployment claim until account-authorised setup and URL/build verification.
- **Automation:** scheduled jobs are best-effort, not real-time or exhaustive. Provide manual dispatch, run ledger, last-success/last-failure and source-specific skipped/blocked states.
- **Source policy:** official allowlist, no CAPTCHA/session/authentication bypass, same-host/approved access, conservative rate limits, source snapshots/hashes, human review and permission evidence.
- **Security:** public repository contains only code and public, non-sensitive research. Never commit secrets, personal employee data, case records, restricted documents or unpublished contracts.
- **Branch governance:** main is currently unprotected. Evaluate branch protection and review requirements as a separate repository-governance task; do not assume protection exists.
- **Language:** Hindi-first interface and outputs, with English toggle and preservation of official names/terminology.
- **Traceability:** every meaningful commit must state the project objective, source/evidence added, datasets affected, tests/acceptance result and next checkpoint.

## 7. Anti-drift release gate

Before accepting any increment, ask:

1. Which of the two intelligence engines or the decision layer does this serve?
2. Which specific institutional coverage, process/system, tender, evidence or proposal gap does it close?
3. Is there an official/public source and a claim-level trace?
4. Have existing systems and overlap been checked?
5. Are legal identity, current deployment, role ownership, workflow gap and costs correctly labelled as verified, reported, hypothesis or unknown?
6. Does the increment preserve privacy, source policy and human authority?
7. Did automated validation and regression tests pass?
8. Does it advance statewide coverage rather than deepen one isolated workflow without proportional value?

If an increment cannot answer these questions, it is research backlog only and must not displace the critical path.

---

## 8. Research update from 25 December 2026 — bounded source outcome

The latest Rule 30A / 2024 Department Enquiry source check produced the following result:

- The MP Government Press website exposes individual Gazette issue PDFs through its official host, and a Gazette issue dated 17 April 2026 was discoverable there. This confirms an official issue-file route exists; it does **not** verify the target Gazette No.62 or its contents.
- Search of the official Government Press domain did not surface the 09 March 2026 Gazette No.62 / GAD Notification F 6-2-0002-2026-GAD-3-I or a readable 16 March 2026 GAD forwarding circular.
- A third-party GAD circular index lists circular 425/1840713/2022/3/1 dated 26 April 2024 and a 30 April 2024 technical-assistance instruction that references it. The visible listing excerpt does not establish the portal's product/application identity, and the attached documents were not obtained as original signed Government PDFs.
- A third-party Acts & Rules index lists the 06 October 2023 Business (Allocation) Rules compilation and links amendments up to 30 December 2025. This is a discovery index, not a complete official consolidated Schedule as of December 2026.
- Gazette No.372 dated 04 December 2026 is recorded separately as a Rule 4 ministerial charge/portfolio assignment instrument. It is not, by itself, the current legal master list of departments.

**Decision:** do not declare the target documents absent and do not infer legal or operational compliance. Mark original-document retrieval as unresolved. Do not repeat identical search attempts. Continue the registry critical path using other permitted primary evidence and return to the target documents only through a materially different official route or an authorised supply.

### Discovery URLs (not all are primary legal evidence)

- MP Government Press: https://govtpress.mp.gov.in
- Official Gazette issue-file example, 17 April 2026: https://govtpress.mp.gov.in/uploads/gazette/2026-04-17-16-part-1.pdf
- IndianEmployees GAD circular index: https://www.indianemployees.com/circular/department/mp-general-administration/16
- IndianEmployees Departmental Enquiry circular index: https://www.indianemployees.com/circular/category/mp-departmental-enquiry-prosecution-penalty
- IndianEmployees Business (Allocation) Rules index: https://www.indianemployees.com/acts-rules/department/mp-general-administration
- MP Tenders: https://mptenders.gov.in/nicgep/app

**This strategy document does not authorise any government contact, procurement action, external submission, production integration or new software purchase.**


---

## 9. Accepted execution update — 25 December 2026

### Geographic registry increment completed

Pandhurna → Jabalpur and Maihar → Rewa were the two unresolved district–division rows at the start of the 25 Dec batch. The official division home/list pages and official district pages now corroborate both relationships.

Canonical updates:
- Added/updated official source and evidence records in `data/sources.json` and `data/evidence_claims.json`.
- Populated the two district candidate parent links in `data/district_directory_candidates.json`.
- Updated the two relationship rows in `data/district_division_relationships.json` to `officially_reported` / `source_linked_candidate`.
- Effective dates remain null. The data is an official directory-level relationship, not proof of the legal commencement date or a substitute for a Revenue/GAD order.

**Current geographic state:** 55 rows, 55 officially reported directory relationships, zero contradictory rows, zero unassigned parents.

### CI and regression correction

The first run after the two relationship changes failed because the previous validator and test explicitly required 53 parent assignments and two conflict-pending assignments. The underlying data change was supported; the acceptance rule had become stale.

The validator now:
- checks each relationship against the district and division candidate registries;
- checks names against the registry records;
- checks primary source and claim IDs, plus any supporting source/claim IDs;
- checks that assigned parents match both the candidate parent and the district registry;
- permits assigned records only with an `officially_reported` or `verified` status and a source-linked/verified relationship status;
- preserves null parent links only for explicitly contradictory/pending records.

The regression suite now checks these cross-registry invariants and specifically protects the Pandhurna/Maihar effective-date caveat. It no longer hard-codes a 53/2 distribution.

- Run #410 SUCCESS: hardened validator and geographic regression tests passed.
- Run #412 SUCCESS: IGOD freshness dataset refresh passed.
- Run #413 SUCCESS: final data/test checkpoint `8065ee1872a505c35299d33efb4976828841f7cb`; dataset validation, full structure suite and JavaScript syntax checks passed.

### IGOD current snapshot

The NIC-hosted IGOD Departments listing was rechecked on 25 Dec 2026. It displayed 54 results and its footer said “Last Updated: Dec 24, 2026”. The official Directorates / Commissionerates category displayed 15 results and its footer said “Last Updated: Dec 23, 2026”. The department observation now carries its 25 Dec retrieval and 24 Dec displayed update date.

These figures are non-additive and distinct from the 56 MP e-Service selector labels. Neither IGOD nor e-Service category counts certify the current legal GAD department roster. The raw 136 IGOD institutional memberships remain unclassified for legal form and parentage unless a separate primary source proves them.

### Current statewide critical gaps

- 56 MP e-Service selector candidates; 54 IGOD department-directory results.
- 67 entity candidate/observation records; `offices.json` contains one record and `relationships.json` contains three.
- 55 district candidates and ten division candidates, with the directory-level division relationship rows now reconciled.
- 56 IGOD profile queue entries: 14 IDs resolved from category links, one profile directly reviewed, 41 not located.
- 11 workflow hypotheses, six statewide process observations, nine Indore process observations and five opportunity hypotheses; no confirmed gaps/opportunities.
- 13 system observations, 11 system-coverage observations and ten system-relationship observations; owner and overlap questions remain.
- 138 sources remain disabled/manual-review-only; tender records remain zero.

### Next batch — legal and institutional registry completion

1. Retrieve the complete original Madhya Pradesh Government Business (Allocation) Rules, 06 Oct 2023, and the full Schedule, then reconcile all amendment instruments through 25 Dec 2026. Do not treat third-party index pages as primary instruments.
2. Treat Gazette No.369 (30 Dec 2025) as a 48-clause amendment matrix, not as the complete department Schedule. Gazette No.154 (12 Jun 2026) currently has only its first Finance Schedule page read; obtain the full instrument and extent. Gazette No.372 (04 Dec 2026) is a ministerial portfolio assignment under Rule 4, not the legal department master.
3. Resolve Forest and Panchayat & Rural Development, which have no direct matches in the reviewed amendment matrix, using the base Rules Schedule and current primary GAD evidence. Do not infer absence.
4. Obtain GAD confirmation on whether the e-Service Personnel label is an internal functional unit; keep it outside the separate-department count until confirmed.
5. Preserve the two legacy PHME labels as one successor candidate and keep the Animal Husbandry/Cow Husbandry rename pending its operative notification.
6. Work through the 56-entry IGOD profile queue; resolve the 14 known profile IDs through permitted direct review and locate the other 41 only where stable official profiles exist.
7. Expand institutional offices/HODs/attached offices/boards/PSUs/authorities with source-linked parentage and legal-form fields. Keep unknowns null.
8. Continue balanced multi-portfolio process/system research and manual-only tender intake. Keep DE-CCA bounded and parallel.

No government communication, procurement, external submission, new integration, live deployment or paid scraping purchase is authorised by this roadmap.


---

## 10. Phase 1 legal chronology increment — 25 December 2026

The 06 Oct 2023 indexed document is a compilation “as amended up to” that date, not a proven original promulgation date. Its Google Drive preview required sign-in/returned Loading; underlying bytes were not inspected.

Gazette No.372 (04 Dec 2026) directly cites GAD notification GAD-4-0002-2023-GAD-I-01(GAD)-1696 dated 30 Dec 2023 as a Rule 4 portfolio instrument. Gazette No.396 is a probable third-party index match for this order, but original issue PDF is pending. Keep this outside Schedule amendments.

A third-party GAD circular index records a 04 Sep 2014 circular F 1-06/2014/एक(1) citing Gazette No.378 dated 25 Aug 2014 for Biodiversity → Forest and Bio-Technology → Science & Technology allocation-rule changes. This is a historical Forest lead, not proof of the current 2023 Schedule heading. Its canonical crosswalk remains null/unresolved pending the original No.378 and complete current Schedule. Panchayat & Rural Development also remains unresolved.

### Next sequence
1. Retrieve and inspect the full 06 Oct 2023 Rules compilation or official Government Press equivalent.
2. Retrieve Gazette No.378 and the 04 Sep 2014 GAD circular to validate Forest historical wording.
3. Retrieve Gazette No.396 to confirm whether it is the GAD Rule 4 order cited by No.372.
4. Inspect the complete Schedule for the exact Forest and Panchayat headings and reconcile all effective amendments.
5. Keep the authoritative legal department count null until the complete current Schedule is verified.


---

## 11. Gazette issue-metadata refinement — 25 December 2026

Gazette No.378/2014's issue detail title is “Omission of Biodiversity and Biotechnology Department”. A distinct GAD circular index describes merger of Biodiversity into Forest and Bio-Technology into Science & Technology. Both underlying PDFs remain unread; the wording difference must not be resolved by inference. Forest remains a historical lead only, not a current legal Schedule match.

Gazette No.396/2023's issue detail page confirms the issue date and ministerial charge/department allocation title. Gazette No.372 independently cites a 30 Dec 2023 Rule 4 GAD notification. The exact No.396 printed notification text is still unread, so it remains a separate Rule 4 portfolio record, not a Schedule amendment.

Both Drive previews require sign-in/return Loading; no PDF bytes, page count or checksum retrieved. Sources now 141 and evidence claims 165.

### Next execution point
Obtain the original No.378 and No.396 PDFs through a permissible accessible route or Government-hosted copy, then transcribe operative provisions and notification references. For the base Rules and Panchayat, retrieve the complete 06 Oct 2023 compilation/current consolidated Schedule before updating legal identities. Do not make a department-count assertion yet.


---

## 12. Official Government Press Acts & Rules archive route — 25 December 2026

The official Government Press sitemap links to a distinct Acts & Rules archive at https://govtpress.mp.gov.in/rules, separate from the Gazette search page at /gazette. The Rules archive shows title-search controls and a Last Updated footer of 08 Jul 2025. The footer is page-level freshness only.

This route is registered as SRC-MP-GOVTPRESS-ACTS-RULES-ARCHIVE. Claim CLM-MP-GOVTPRESS-RULES-ARCHIVE-OBSERVED-2026-12-25 records its interface and limitations. The public indexed rendering did not expose a submitted Business (Allocation) Rules result and no individual PDF was retrieved. Do not infer absence.

Manual title searches:
- मध्यप्रदेश शासन कार्य (आवंटन) नियम
- Government Business (Allocation) Rules
- कार्य आवंटन नियम

Next, submit these searches manually on /rules, inspect the result and attachment. Separately search /gazette for No.378/2014 and No.396/2023. For each PDF, capture URL, byte length, page count, SHA-256, operative pages and commencement clause. Keep access manual-only and do not infer unattended permission.


---

## 13. Gazette No.309/2025 departmental name references — 25 December 2026

Gazette (Extraordinary) No.309 dated 11 Nov 2025, Forest Department notification FOR/5/0003/2024-Sec-2-10 (FOR), amends Rule 9 of the Madhya Pradesh Biological Diversity Rules, 2004 and the 11 Apr 2005 State Biodiversity Board notification. Its reproduced text names:
- Forest Department in the Additional Chief Secretary/Principal Secretary Chairperson entry for the State Biodiversity Board; and
- Panchayat and Rural Development Department in the Additional Chief Secretary/Principal Secretary ex-officio member entry.

This is a dated, gazetted reference to both names. It is **not** a Business (Allocation) Rules amendment and does not establish the exact Schedule heading, department creation, commencement or legal master count. The claim is linked to the two existing e-Service selector candidates and their legal Schedule crosswalks, but neither crosswalk is promoted. Original Government Press PDF/checksum remains unverified; the current text comes from an archive mirror.

Next, trace the 11 Apr 2005 State Biodiversity Board notification and the Forest administrative relationship separately; continue the No.378/2014 and complete 06 Oct 2023 Rules Schedule retrieval. Keep the two questions (gazetted department-name reference vs Schedule allocation) separate.


### CI acceptance for Gazette No.309/2025 reference increment — 25 Dec 2026
- Data commit `8cef323ee11a5db0c84937c0c624935a5f137676`: Run #421 SUCCESS.
- Documentation commit `f667912edcc8335394adfb5bc4d42a2335bbd4d2`: Run #422 SUCCESS.
- Dataset validation, structure tests and JavaScript syntax checks passed on both commits.


---

## 14. MPSBB statutory Board institutional graph — 25 December 2026

A new statewide institutional node was added, supported by official MP Forest-hosted Board publications and an official MPSBB RFP.

### Board identity and Forest relationship
- The 2021 MPSBB BABSC publication describes the Board as a “Statutory and Autonomous Body of Forest Department, Govt. of M.P.”
- MPSBB RFP No. MPSBB/2280 dated 04 Oct 2024 identifies MPSBB and MP Forest Department jointly as the Project Implementation Agency and technical-support agencies; it reports the Board constitution notification as issued 11 Apr 2005.
- The institutional graph now contains entity `MP-BODY-STATE-BIODIVERSITY-BOARD`, entity type `board`, parent candidate `MP-DEPT-FOREST`, and relationship `REL-MP-FOREST-DEPT-TO-STATE-BIODIVERSITY-BOARD`.
- Forest and Panchayat selector candidates were added as candidate entity nodes so the statewide entity graph can represent them without promoting them to a verified legal department master.

### Notification identity discrepancy
- The 2004 Biological Diversity Rules are a separate instrument: 17 Dec 2004, Gazette S.No.562, Notification F.1-2/2003/LVII, Biodiversity & Biotechnology Department, under Section 63(1).
- MPSBB's 2024 RFP reports the Board constitution notification date as 11 Apr 2005.
- Gazette No.309/2025 cites an 11 Apr 2005 Board notification F 1-2-2002-LVII and modifies the Board's membership composition.
- NBA Annual Report 2005–06 page 45 lists F.1-2/2003/LVII dated 17 Dec 2004 in its State Biodiversity Board establishment table; this is the same reference/date as the Rules notification. Retain as a documentary identity discrepancy until the original 11 Apr 2005 notice is read.

### Governance limits
The Board is a separate Board entity, not a department, directorate or office. Its reported Forest Department affiliation is source-backed, but no effective_from date is asserted. Original Board notification remains outstanding. This entity graph update does not settle Forest/Panchayat Business (Allocation) Schedule placement and does not change the authoritative department count.

### Next execution
Obtain the original 11 Apr 2005 Board constitution/composition notification No. F 1-2-2002-LVII. Capture Gazette serial, printed pages, operative text, issuing department, commencement and SHA-256. Reconcile the Annual Report 2005–06 reference discrepancy. Continue original Gazette No.378/2014 and full current Business (Allocation) Schedule retrieval in a separate legal workstream.


---

## 15. MPSBB constitution date confirmed by converging official reports — 25 December 2026

### Evidence convergence
The Board's establishment date can now be recorded as officially reported 11 April 2005:
- NBA Annual Report 2008–09 p44 explicitly says MPSBB was constituted w.e.f. 11 April 2005.
- Official MP Forest-hosted MPSBB Biodiversity Quiz/Leadership Book 2019 p33 separates 17 Dec 2004 Rules notification from 11 Apr 2005 Board-constitution notification.
- Official MPSBB RFP No. MPSBB/2280 dated 04 Oct 2024 p5 reports that its constitution notification was issued on 11 Apr 2005.
- Gazette No.309/2025 quotes a separate original notification `F 1-2-2002-LVII` dated and published in the MP Extraordinary Gazette on 11 Apr 2005.

### Annual-report references: no longer merged into one supposed notice
- NBA AR 2004–05 p31 says the Chairman was “Not yet notified”; its Activities text labels `F.1-2/2003/LVII` dated 17 Dec 2004 with the 2004 Rules. p20 likewise shows this reference.
- NBA AR 2005–06 p45 has an “SBB notified establishment” table which lists that same 17 Dec 2004 Rules reference for MP; preserve this as a historical report-table anomaly.
- NBA AR 2008–09 p32 is a Rules-notification table, listing F-1-2-2002-L VII dated 17 Dec 2004; p44 independently states Board constituted w.e.f. 11 Apr 2005. Do not use the p32 Rules table as the Board effective-date record.

### Registry treatment
MPSBB entity `effective_from` is now `2005-04-11` with `effective_date_status` explicitly labelled officially reported. Original 2005 Gazette text remains pending, so the exact operative provision, printed pages and hash are not independently checked. The Board-to-Forest affiliation edge effective date remains null.

### Next
Retrieve the original Gazette Extraordinary of 11 Apr 2005, notification `F 1-2-2002-LVII`, and record the operative constitution provision and page/hash. The Business (Allocation) Schedule investigation remains separate; Forest/Panchayat are still unresolved there.


### Accepted MPSBB date-reconciliation increment — 25 Dec 2026
- Official publications now corroborate MPSBB constitution effective date as 11 Apr 2005: NBA AR 2008–09 p44, MP Forest-hosted MPSBB Quiz/Leadership Book 2019 p33, MPSBB RFP 2024 p5, plus Gazette No.309/2025 citation to Notification F 1-2-2002-LVII published in the MP Extraordinary Gazette 11 Apr 2005.
- Entity `MP-BODY-STATE-BIODIVERSITY-BOARD.effective_from` is set to `2005-04-11` with explicitly `officially_reported` status; original 2005 notification PDF remains unread.
- NBA AR 2004–05 p31 says Chairman not yet notified and uses the 17 Dec 2004 F.1-2/2003/LVII reference for the 2004 Rules. NBA AR 2005–06 p45 table entry retained as anomaly. NBA AR 2008–09 p32 table is explicitly SBB Rules; p44 separately says Board constituted w.e.f. 11 Apr 2005.
- Data commit d3476ae5, test correction 3b5ef41a, Run #430 SUCCESS; 217 tests and dataset validation / JS syntax pass.
- Original 2005 Gazette PDF/operative clause still pending. Board–Forest relationship effective date remains null; Forest/Panchayat Allocation Schedule crosswalks remain unresolved.


---

## 16. MPSBB correspondence-office address evidence and office graph increment — 25 December 2026

The canonical office registry had one row. A Board-issued corrigendum and NBA's official Board directory now provide an additional office-address evidence case.

### Address observations
1. MPSBB Corrigendum No.1, No./MPSBB/RFP/2024/3221 dated 25 Oct 2024, shows the Board letterhead correspondence address at Makhan Lal Chaturvedi University, Fourth Floor, B-38, Vikas Bhawan, Zone-1, M.P. Nagar, Bhopal-462011.
2. NBA's Madhya Pradesh profile separately labels E-Block, Ground Floor, Wan Bhawan, Tulsi Nagar, Bhopal-462003 as the “Secretary Address”. Its displayed page has no visible update date.

### Data treatment
- One office candidate was added for the Board-issued Vikas Bhawan correspondence address.
- The NBA Wan Bhawan record remains an alternate directory address observation; not added as a second office.
- The office record is linked to MPSBB Board with Forest as parent department.
- A date-stamped office identity observation records the 25 Oct 2024 letterhead address. It explicitly does not establish office formation or relocation.
- No named officials or personal contact details have been stored.

### Acceptance and limits
Sources 152; claims 176; entities 70; relationships 4; offices 2; office timeline events 15. Run #435 SUCCESS: 219 tests, dataset validation and JS syntax passed. The address conflict remains unresolved; office effective_from remains null. The Board's 2005 effective date remains officially reported; original constitution notice pending.

### Next
Use a further current MPSBB Board-issued order/publication to resolve whether Vikas Bhawan is the current sole correspondence office and whether Wan Bhawan is a separate/older Secretariat location. If no current explicit source exists, retain both as observations. Continue office/HOD/directorate coverage across other high-priority department clusters rather than over-processing this one Board.


---

## 17. Finance Department HOD/directorate graph increment — 25 December 2026

### Evidence and decision
The official DoPPFI website identifies itself as an HOD office under Finance Department and says Finance Department controls five Directorates. Page footer: Last Updated 12 Dec 2024. Record the five directorates as officially reported candidates, not a 2026 legally verified organogram.

### Five new nodes
- Treasuries and Accounts
- Financial Management and Information System
- Institutional Finance
- Local Fund and Audit
- Pension Provident Fund and Insurance (DoPPFI)

Five administrative-control relationship edges connect each node to Finance Department. Effective dates remain null; no HOD incumbents or personal details stored.

### Directory conflict
IGOD's Finance category lists Institutional Finance, DoPPFI and Small Savings/State Lotteries under Directorates; DTA is listed under Boards/Undertakings; Registrar Firms and Societies under Attached/Subordinated Offices. Finance's own 2024 page includes DTA in its five-directorate list and does not include Small Savings in those five. DFMIS and Local Fund and Audit are not shown in the Finance IGOD child categories reviewed. Keep the difference unresolved; do not treat IGOD categories as legal form.

### Acceptance
Entities 75; relationships 9; sources 153; claims 178. Run #437 SUCCESS: 220 tests, dataset validation and JS syntax passed. Data commit `165025cebd39dfb964b9840b3ba371274742e67b`.

### Next
Retrieve a current 2026 Finance organogram or formal administrative order; resolve the five directorate list and IGOD differences. Then continue to Energy and Agriculture departmental graphs.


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
