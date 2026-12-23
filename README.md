# MP GovAI Opportunity Observatory

**Independent research prototype. Not an official Government of Madhya Pradesh platform and not endorsed by any public authority.**

Hindi-first, evidence-led observatory for research into Madhya Pradesh government administrative entities, internal employee processes, existing public-sector systems, public procurement and responsible automation opportunities.

## Canonical source of truth
This Git repository is the single canonical working location for code, data, schemas, source registers, workflows and continuity:
https://github.com/manish91082-coder/mp-govai-opportunity-observatory

Update tracked files in place. Do not create recurring ZIP exports or duplicate ChatGPT Library project files. ChatGPT Memory is not project-file storage.

## Public MVP scope
Research internal government operations and employee-support opportunities using public or expressly approved non-sensitive evidence. No employee PII, confidential government data, credentials, private contracts, production government integrations, official approvals, signatures, payments or tender submissions. Citizen-facing services are excluded from this phase.

## Dashboard modules
Executive overview; candidate department/entity registry; directory-taxonomy reconciliation; tender intelligence; opportunity discovery; evidence centre; Concept Note/Mini-DPR studio; Hindi/English narration with transcript.

## Phase 1 registry baseline
- 56 entries manually extracted from the official MP e-Service department selector. These are directory candidates, not a certified count of distinct administrative departments.
- IGOD department listing: 54 search results.
- IGOD directorates/commissionerates listing: 15 results.
- CAG Report No. 6 of 2025: 55 departments in a report context for the year ended 31 March 2023, with a footnote describing an administrative grouping of tax-related departments.
- MP Government portal: 47 visible sector-navigation links as of 23 Dec 2026.
- These counts describe different taxonomies and must not be merged, averaged or presented as a master department total. The authoritative GAD master roster remains unresolved pending current Business (Allocation) Rules/Schedule and departmental orders.
- “General Administration Department - Personnel” appears as an e-Service selector label; it is not assumed to be a separate department.

## Dynamic update model
Official source allowlist → manual/scheduled metadata scan → hash/change detection → candidate review → human evidence verification → versioned JSON commit → static-site deployment. Updates are not real-time; discovered changes are not automatically verified facts.

## Evidence rules
V1 official primary; V2 official operational confirmation; S secondary; I inference/proposal; U pending. Every claim must retain source URL, publisher, date, scope and verification state. Unknown remains unknown. Do not invent institution counts, staffing, contracts, tender values, costs or savings.

## Technology
Static HTML/CSS/JavaScript and versioned JSON. Cloudflare Pages is the static-hosting candidate. No Workers, Pages Functions, D1 or R2 in MVP. GitHub Actions validates data and runs tests. Source watch is manual-only until every source is approved for terms/robots and lawful access.

## Security
This repository is Public. Commit only code and public, non-sensitive research. Never commit secrets, credentials, personal employee data, restricted documents or unpublished government contracts.

## Current status
Phase 0 dashboard scaffold is installed. Phase 1 directory reconciliation is underway with 56 e-Service selector candidates and five distinct directory observations. No authoritative master department count has been asserted.
