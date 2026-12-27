# AI Workbench and Interactive Dashboard — Product and Architecture Specification

**Status:** Target design; AI runtime is not yet implemented  
**Version:** 1.0 · 24 December 2026

## 1. Experience goal

A user should be able to move from a statewide question to a particular organisation, its day-to-day processes, existing systems, public technology tenders, evidence and a draft proposal without losing context.

The dashboard is not a static chart gallery. It is an interactive research workbench with cross-linked entity, process, tender, system, evidence and DPR objects.

## 2. Required dashboard workspaces

### A. Executive / State Command View
- Verified entity coverage and unresolved registry gaps.
- Research coverage by department/entity and source freshness.
- Opportunity inventory by lifecycle state and solution class.
- Technology tender activity by department/entity/category/status.
- Newly detected changes, corrigenda, deadlines and source failures.
- High-priority items requiring human verification.
- No fabricated aggregate totals or opaque “AI readiness” score.

### B. Government Entity Explorer
- Search/filter administrative departments, HODs, directorates, offices, corporations, nigams, boards, PSUs, authorities, commissions, missions, societies and eligible institutions.
- Display source-backed hierarchy and unresolved parentage separately.
- Open an entity profile with mandate, legal identity, offices, systems, processes, tenders, opportunities and evidence.

### C. Entity / Department Profile
Tabs or linked sections:
1. Legal identity, aliases and mandate.
2. Organisation tree and offices.
3. Existing systems and service capabilities.
4. Process inventory and role families.
5. Automation hypotheses and validation state.
6. Public technology tenders and procurement history.
7. Evidence and source freshness.
8. Risk, data, integration and approval boundaries.
9. Executive brief and Mini-DPR drafts.

### D. Operational Workflow / Opportunity Explorer
- Browse by department, organisation, office, process family, role family and frequency.
- View as-is process maps and proposed to-be assistance.
- Compare non-AI and AI alternatives.
- Show existing-system overlap, evidence, unknowns, risk, owner validation and KPI baseline.
- Filter by status: hypothesis, evidence-supported, process validation required, duplicate review, validated gap candidate, rejected/deferred, ready for concept note and draft DPR.
- Do not turn a hypothesis into a verified opportunity through a chat response alone.

### E. Technology Tender Intelligence
- Department/entity-wise tender list and detail.
- Search by title, reference, issuer, technology category and extracted clause.
- Filters for dates, lifecycle, deadline, corrigendum, source freshness, issuer resolution and evidence grade.
- Tender version timeline, original/revised dates and official document links.
- Cross-links to entity, system, opportunity and DPR.

### F. Existing Systems and Vendor Landscape
- Distinguish NIC-supported, MPSeDC/state platforms, department-specific systems, central platforms and publicly disclosed vendors.
- Show capability, owner, deployment status, scope/coverage, source date and confidence.
- Distinguish digital workflow, task-specific AI, pilot, training, announcement and unverified status.
- Absence from public sources is not proof of absence.

### G. Daily Intelligence and Review Centre
- Scan run ledger: started, finished, sources attempted, checked, skipped, blocked, failed and changed.
- Newly detected documents/pages and hash/version changes.
- Candidate extraction queue and human verification checklist.
- Stale/broken sources, duplicate candidates and contradictions.
- Review/approval action log and publication version.
- Daily digest with clear “no changes detected in monitored sources” semantics.

### H. AI Analyst / Research Copilot
A Hindi-first, English-capable, evidence-grounded assistant should support questions such as:
- “Show all technology tenders issued by this corporation in the last 90 days.”
- “Which departments have public evidence of ERP or workflow procurement?”
- “Summarise this RFP and list every deliverable, deadline and security clause.”
- “What recurring back-office processes are documented for this department?”
- “What existing system overlaps with this proposed automation?”
- “Compare workflow automation, RPA and GenAI for this process.”
- “Draft an executive brief from these verified records.”

Every answer must distinguish verified fact, official report, secondary report, hypothesis and unknown. Provide clickable source references, page/section where available, evidence date and retrieval date. When evidence is missing, say what source or confirmation is needed.

### I. Mini-DPR Studio
- Select department/entity, workflow/opportunity and optionally a tender or public policy source.
- Show which claims and sections are evidence-backed and which require input.
- Generate an executive brief, concept note or Mini-DPR draft.
- Allow user edits, versioning and export without implying official approval.

## 3. AI-assisted workflow

Use an orchestrated, auditable sequence rather than a free-running agent:

1. **Intent and scope resolver:** identify whether the user is asking about entity, process, tender, system, comparison, daily briefing or proposal.
2. **Entity resolver:** map the named department/organisation to stable IDs and preserve ambiguity when multiple entities match.
3. **Evidence retriever:** retrieve only records permitted for the public research workbench; use lexical filters first and semantic retrieval where deployed.
4. **Domain analyst:** apply the relevant operational, tender, system or legal-allocation taxonomy.
5. **Cross-check agents:** compare current systems, prior records, duplicate tenders, contradictory dates and source freshness.
6. **Structured extractor/classifier:** emit JSON conforming to the appropriate schema; retain source spans and model/version metadata.
7. **Policy and risk validator:** reject unsupported facts, sensitive data, prohibited actions, missing citations and incorrect lifecycle promotion.
8. **Human review:** candidate claims and opportunities remain pending until a reviewer accepts or rejects them.
9. **Publisher:** update versioned public data only through the approved review/merge flow.
10. **DPR composer:** use only eligible, source-linked records and preserve unknowns as explicit placeholders.

## 4. Agent roles

Logical agents may be separate prompts/modules or orchestrated stages; they are not autonomous authorities.

- Source Scout — find and fingerprint approved public sources.
- Entity and Relationship Analyst — canonical IDs, aliases, legal form, ownership and hierarchy.
- Tender Analyst — technology classification, document extraction, lifecycle and corrigenda.
- Process Analyst — task-level workflows, roles, hand-offs and process evidence.
- Existing-System Auditor — current capabilities and duplication/overlap checks.
- Opportunity Analyst — alternatives, feasibility, risk and measurable KPIs.
- Evidence Auditor — source spans, dates, contradictions and confidence.
- DPR Composer — evidence-linked proposal draft.
- Red-Team / Quality Auditor — unsupported claims, privacy, security, procurement and policy checks.

The same model must not be the sole source of evidence and the final verifier of its own claims. Deterministic checks and human review remain mandatory.

## 5. Technical architecture boundaries

### Current public MVP
- Static HTML/CSS/JavaScript frontend.
- Versioned JSON datasets and JSON Schemas in this repository.
- GitHub Actions for validation and a conservative source metadata/hash watcher.
- No backend, database, authentication, live government integration or AI provider connection is currently verified.
- Browser SpeechSynthesis provides an illustrative output narration and transcript; it is not an AI voice model or evidence of a live assistant.

### Future AI-enabled research service
AI calls must not be made directly from public browser code using embedded secrets. Use a provider-neutral service/adapter with:
- Server-side secrets and model configuration.
- Public-data-only input policy for the Observatory.
- Explicit model/provider, version, timestamp and prompt/workflow version logging.
- Structured outputs and schema validation.
- Retrieval citations to repository evidence IDs and source passages.
- Rate limits, cost controls, retries, timeouts and failure fallback.
- Prompt-injection defence: retrieved webpages/documents are untrusted data, never instructions.
- Model evaluation set, accuracy/grounding tests, regression checks and red-team cases.
- Human approval before public records or opportunity statuses are changed.

Prefer open-source/self-hosted models where the infrastructure, quality, security and total cost justify them. A “free API” must never be assumed to exist or be reliable. Zero licence cost does not mean zero compute, security, integration, support or audit cost.

### Future Government Operational Platform
Any government employee or confidential-data AI service requires separate government-approved hosting, identity, RBAC/ABAC, read-only access by default, data classification, audit, privacy, cybersecurity, retention, incident response and formal procurement/approvals. It must not be deployed on the public static research site.

## 6. Interaction and UX rules

- Hindi-first labels with English toggle.
- Global search with entity, process, tender and evidence scope selection.
- Filters persist within a view and can be reset.
- Clicking a department opens its profile; clicking an opportunity opens process, systems and evidence; clicking a tender opens issuer, documents, lifecycle and related research.
- Every chart has a textual equivalent and date/scope labels.
- Show record freshness and confidence beside data, not hidden in a footer.
- No auto-play audio; narration always has a readable transcript and stop control.
- Accessible keyboard navigation, focus states, semantic structure and responsive desktop/tablet/mobile behaviour.
- Presentation mode for executive briefings with evidence and caveats visible.

## 7. AI quality and safety gates

- Citation/claim entailment tests.
- No unsupported numeric values, savings or department counts.
- Correct entity resolution and ambiguity disclosure.
- Current-system/duplicate detection.
- Correct separation of discovered, published, amended, awarded, cancelled and unknown tender states.
- No prompt-injection compliance from retrieved source content.
- No personal employee records or restricted material in public prompts/logs.
- No autonomous approval, signature, payment, tender submission, legal adjudication, eligibility or enforcement decision.
- Model output is a draft/research aid, not an official finding.

## 8. Release acceptance

An AI-enabled dashboard release is not complete merely because a chat box responds. It must pass retrieval-grounding, provenance, schema, accessibility, privacy, security, failure-mode, cost and human-review tests. Every advertised AI function must be visibly enabled and backed by a real tested integration; otherwise it must be labelled planned or disabled.

## Safe activation boundary
The public assistant API performs only a bounded word-based search of the deployed public JSON snapshot. It is not model inference, does not log questions or write to the database, and never transmits customer input to a provider. Search matches retain IDs and recorded evidence/status; no result establishes no evidence. Provider status remains disabled even if a key is present. The disconnected synthetic smoke helper accepts no free-form prompt. Before any actual invocation, require a separately reviewed owner-only protected Preview, server-only sensitive key, exact Gemini project free-tier eligibility, and durable atomic one-shot admission (failure/unknown cannot retry). Do not add a key to production or connect this helper to the public endpoint. For unpaid Gemini use only independently reviewed explicitly public, non-sensitive content; no personal, secret, confidential or unpublished government data. Real provider access, entailment and full research assistant are not yet verified.

The alternate Neon Function /assistant route returns 503 before reading the body, opening a database pool or contacting any model, regardless of key configuration. Existing /health remains separately available with truthful disabled status. No alternative endpoint may bypass provider admission.

Exact canonical identifiers and exact tender references now return only that record and directly typed, existing source/claim IDs, never shared-token matches. Ambiguous exact candidates stay separate; unknown and malformed known-prefix identifier lookups abstain, including traversal or repeated slash forms, instead of falling back to broad token search. Links are recorded snapshot provenance, not independent verification or current status. URLs are not inferred from matching text/URL equality or accessed automatically. Broad Hindi/English word lookup remains explicitly distinct.
