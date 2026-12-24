# Mini-DPR Studio — Functional Specification

**Status:** Canonical generation requirements; deterministic structured draft composer is implemented in the public MVP; no AI provider/backend is connected  
**Version:** 1.0 · 24 December 2026

## 1. Purpose

Generate a compact, decision-ready, source-linked draft project report from selected entity, process, opportunity, current-system and public tender/policy records. The draft should help an authorised reviewer decide whether to request validation, commission a detailed study, examine a sandbox or develop a formal project proposal.

It is not an official DPR, sanction, procurement opinion, bid document or government submission.

## 2. Inputs

Required:
- Department/entity and verified/candidate legal identity.
- Mandate/function and office scope.
- Process/workflow record or clearly labelled discovery hypothesis.
- Problem statement and supporting evidence IDs.
- Current process and existing systems/capability crosswalk.
- Alternative solutions and non-duplication review.
- Data classification, risks, human approval points and prohibited actions.
- Source IDs, publication/retrieval dates, evidence grade and record versions.

Optional:
- Public tender/RFP references and extracted technology requirements.
- Public budget/policy/sanction context.
- Official aggregate process volumes and baseline values.
- User-supplied non-sensitive assumptions, clearly separated from verified facts.

Never prompt for employee PII, credentials, internal files or confidential/restricted government information in the public Observatory.

## 3. Output types

1. **Executive Brief:** one to two pages for a quick leadership discussion.
2. **Concept Note:** concise statement of problem, current state, options, proposed first test and decision requested.
3. **Mini-DPR:** structured preliminary project proposal with scope, workflow, architecture, controls, implementation, cost headings, KPIs, risks and procurement review points.
4. **Detailed DPR readiness pack:** only a checklist and gap list until process-owner validation, authorised data, baselines, security review and cost research exist.

## 4. Mandatory Mini-DPR structure

1. Title, version, date, draft status and selected entity.
2. Executive summary and exact decision requested.
3. Department/entity profile, mandate and institutional context.
4. Evidence-backed problem statement and source ledger.
5. As-is process, roles, inputs, outputs, steps, hand-offs and exception paths.
6. Current digital system, NIC/MPSeDC/vendor capability and duplication analysis.
7. Validated gap or explicitly labelled hypothesis; reasons the proposal may be rejected.
8. Alternatives appraisal: no change, process redesign, existing-system enhancement, rules/workflow, RPA, analytics/ML, GenAI and agentic AI.
9. Proposed to-be workflow and human review/approval points.
10. Functional and non-functional requirements.
11. Architecture, interoperability, APIs, data flow and system-of-record boundaries.
12. Data classification, privacy, cybersecurity, AI governance, audit and retention.
13. Prohibited actions, human accountability, escalation and exception handling.
14. Implementation phases, milestones, dependencies, acceptance tests and rollback/exit.
15. Roles, RACI, change management, training and operating model.
16. Cost model: discovery, design, software/licence, compute/hosting, integration, digitisation, security audit, training, O&M, support, DR, taxes and exit/portability.
17. Benefits, baseline, KPI formulas, measurement method and evaluation design.
18. Procurement/legal route research status; tender/contract references where relevant. No tender bypass claim.
19. Risk register, mitigations, assumptions, exclusions and unresolved questions.
20. Annexes: workflow map, evidence register, entity/system crosswalk, tender references and source/version list.

## 5. Generation controls

- Every factual claim must be traceable to repository evidence.
- Hypothesis-derived content is visually labelled as hypothesis.
- Missing employee strength, transaction volume, current system configuration, API, costs, budget, baseline or legal advice remains “Data required” / “Not obtained”.
- No AI-invented savings, ROI, project duration, vendor, contract, tender value or workforce total.
- Costs must state whether they are not estimated, planning estimates or vendor-quoted, with date and basis.
- Tender records may provide procurement context but do not establish an invitation to submit an unsolicited proposal.
- Procurement routes remain research notes requiring competent finance/procurement/legal review.
- Output status defaults to “Draft for review”.
- Generation, editing and export are versioned; source snapshot and model/workflow version are recorded.
- No automatic submission, email to officials, bid participation, payment, sanction or official signature.

## 6. Review checklist before export

- Correct entity and parent relationship.
- Current mandate and applicable rules.
- Evidence dates and source integrity.
- Current-system capability and overlap.
- Problem/process-owner validation status.
- Feasibility and alternatives.
- Security/privacy/data class and human controls.
- Cost assumptions and baseline availability.
- Procurement and legal caveats.
- KPI measurement plan and explicit decision requested.

## 7. Export and persistence

MVP exports should include print-ready HTML/PDF and Markdown/JSON. DOCX may follow after template and rendering tests. Browser-local drafts require export/import and data-loss warnings; do not promise cross-device or secure server persistence until implemented.


## 8. Current public-MVP implementation

The Concept Note / Mini-DPR Studio now provides a deterministic, client-side, source-linked draft composer over the repository's 18 discovery hypotheses. A user can select a hypothesis and generate either a Concept Note or preliminary Mini-DPR. The draft includes:
- Selected record ID, entity/scope and discovery status.
- Problem/function context and evidence limitations.
- Existing-system capability and overlap notes.
- Candidate solution options and first validation action.
- Data required, human controls and prohibited actions.
- Candidate KPIs, explicitly without baseline values or savings claims.
- Cost/benefit and procurement caveats.
- Claim/source register references and original public source URLs.
- For Mini-DPR: architecture questions, planning-only stages, TCO headings and acceptance/measurement plan.

The generated draft can be printed/saved as PDF through the browser or downloaded as Markdown. It is always marked “Draft for review”. Records remain unverified hypotheses where the source data says so.

This is **not AI composition**. There is no connected model provider, server-side retrieval service or AI backend. It uses structured repository records and a deterministic template so that the public MVP can produce a traceable first draft without fabricating missing data. AI-assisted summarisation and drafting remain a future, provider-neutral, server-side integration subject to public-data-only, provenance, security, evaluation and human-review gates.
