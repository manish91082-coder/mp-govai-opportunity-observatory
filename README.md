# MP GovAI Opportunity Observatory

**Independent research prototype. Not an official Government of Madhya Pradesh platform and not endorsed by any public authority.**

Hindi-first evidence-led observatory for research into Madhya Pradesh government administrative entities, internal employee processes, existing public-sector systems, public procurement and responsible automation opportunities.

## Canonical source of truth
This Git repository is the single canonical working location for code, data, schemas, source registers, workflows and continuity:
https://github.com/manish91082-coder/mp-govai-opportunity-observatory

Update tracked files in place. Do not create recurring ZIP exports or duplicate ChatGPT Library project files. ChatGPT Memory is not project-file storage.

## Public MVP scope
Research internal government operations and employee-support opportunities using public or expressly approved non-sensitive evidence. No employee PII, confidential government data, credentials, private contracts, production government integrations, official approvals, signatures, payments or tender submissions. Citizen-facing services are excluded from this phase.

## Phase 1 registry baseline
- MP e-Service: 56 department-related selector labels, retained as source candidates, not a certified GAD master count.
- IGOD: 54 department results; 15 directorate/commissionerate results.
- MP Government portal: 47 visible sector-navigation links.
- CAG Report No.6/2025: 55 departments in audit context for year ended 31 March 2023, with a tax-department grouping footnote.
- These are different taxonomies and must not be merged or averaged.
- Health merger correction: the e-Service labels for Public Health and Family Welfare and Medical Education are crosswalked to one canonical Public Health and Medical Education Department using the official 2023-24 department administrative report and Gazette No.369 dated 30 Dec 2025. They are not counted as two current departments.
- The 2023-24 department report is used as a worked hierarchy case; its offices and post counts are historical until 2026 confirmation.

## Business (Allocation) Rules version control
A separate rules-version register tracks the 06 Oct 2023 compiled Rules index and later amendments listed through Gazette No.369 dated 30 Dec 2025. It is an incomplete version chain, not a consolidated 2026 Schedule. Gazette No.372 dated 4 Dec 2026 is a ministerial charge assignment under Rule 4, not by itself a full department roster. The authoritative department count remains null.

## Directory navigation crosswalk
The MP Government portal displays 47 visible departmental links grouped in nine sectors. A manually reviewed label-level crosswalk maps these 47 links to 47 unique e-Service selector candidates. Nine e-Service labels are not visible in that navigation snapshot: Tribal Affairs, Cottage and Village Industries, New and Renewable Energy, Denotified/Nomadic Tribes Development, Overseas Indian, MSME, Anand, GAD Personnel and Public Assets Management. This does not prove non-existence or legal department status. Two possible alias matches remain for GAD Schedule review.

## Dynamic update model
Official source allowlist → manual/scheduled metadata scan → hash/change detection → candidate review → human evidence verification → versioned JSON commit → static-site deployment. Updates are not real-time; discovered changes are not automatically verified facts.

## Evidence rules
V1 official primary; V2 official operational confirmation; S secondary; I inference/proposal; U pending. Every claim retains source, publisher, date, scope and verification state. Unknown remains unknown.

## Technology
Static HTML/CSS/JavaScript and versioned JSON. Cloudflare Pages is the static-hosting candidate. No Workers, Pages Functions, D1 or R2 in MVP. GitHub Actions validates data and runs tests. Source watch is manual-only until each source is approved for terms/robots and lawful access.

## Security
This repository is Public. Commit only code and public, non-sensitive research. Never commit secrets, credentials, personal employee data, restricted documents or unpublished government contracts.

## Current status
Phase 1 directory reconciliation is underway. The authoritative statewide master department count remains null until current GAD Rules/Schedule and all relevant reorganization orders are reconciled.
