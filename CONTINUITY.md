# Project Continuity — MP GovAI Opportunity Observatory

**Canonical repository:** https://github.com/manish91082-coder/mp-govai-opportunity-observatory  
**Branch:** main · **Visibility:** Public  
**Stage:** Phase 1 — Master Government Entity Registry reconciliation  
**Last updated:** 23 December 2026

## Mission
Build an evidence-led, continuously updated research observatory for Madhya Pradesh government internal administrative operations. Map departments/public institutions; verify existing systems and role-family processes; discover feasible process/workflow/automation/analytics/AI opportunities; monitor public procurement; and generate source-linked concept notes and Mini-DPR drafts.

## Fixed boundaries
Public/approved non-sensitive research only. No employee PII, confidential government data, credentials, private contracts, government-network access, live system integrations, citizen transaction services, official approvals/signatures/payments or automatic tender actions. No government endorsement claim. No TinyFish. No reuse of infrastructure, databases, secrets or workflows from GramSetu, Nexus, FAROS-0, WMCAS, revenue missions or MP MSME projects.

## Canonical storage rule
GitHub is the only canonical working location for code, data, schemas, workflows and continuity. Update tracked files in place. Do not create recurring ZIP exports or duplicate ChatGPT Library project files. Memory is a short repository/checkpoint pointer only, not file storage.

## Phase 1 findings
The first official-directory reconciliation snapshot is committed:
- MP e-Service selector: 56 department-related labels manually enumerated; one label is “General Administration Department - Personnel”, whose status as a separate entity is unresolved.
- IGOD departments page: 54 results.
- IGOD directorates/commissionerates page: 15 results.
- MP Government portal department navigation: 47 visible sector-navigation links on a page whose stated last update is 23 Dec 2026.
- CAG Report No. 6 of 2025 states 55 departments in its report context for the year ended 31 March 2023. Footnote 6 groups Commercial Tax, Registration and Stamps, State Excise and GST under Commercial Tax for administrative purposes.
These are different taxonomies, scopes and dates. Never merge or average these numbers. The authoritative GAD master department count remains null until current GAD Business (Allocation) Rules/Schedule and department orders are reconciled.

## Directory candidates
The data/departments.json dataset contains 56 stable candidate records derived from the e-Service selector. They are directory_candidate records, not verified master departments. Each points to source evidence. The GAD Personnel selector row is classified as other and requires GAD confirmation.

## Evidence
V1 primary official; V2 official operational confirmation; S secondary; I inference/proposal; U unverified. Retain URL, publisher/title, date, retrieval/verification date, scope, grade and reviewer status. Unknown remains unknown. Do not invent counts, contracts, staffing, costs, benefits or tender status.

## Dynamic model
Static-hosted UI + versioned JSON + manually triggered GitHub source scan + metadata/hash change detection + review-only PR + human verification + merge + deploy. Not real-time. Sources remain disabled until terms/robots and lawful access/reuse checks are completed. Changes are candidates, not facts.

## Modules
Executive overview; department/entity registry; existing systems/vendor evidence; internal tasks/processes; MP Tender/technology procurement intelligence; evidence centre; Hindi/English narrated workflow demo; Concept Note/Mini-DPR studio.

## Next execution point
1. Obtain and reconcile the current full Business (Allocation) Rules and Schedule with all amendments effective 23 Dec 2026.
2. Find current GAD orders that create, rename, merge or transfer departments; distinguish ministerial portfolio charge assignments from administrative existence.
3. Reconcile the 56 e-Service labels against IGOD's 54 department results and 47 portal navigation links.
4. Build entity-level crosswalks for attached/subordinate offices, directorates, corporations, boards, authorities, statutory/autonomous bodies, PSUs, missions and societies.
5. Keep source monitors disabled until terms/robots review; do not infer or scrape private endpoints.
6. Connect Cloudflare Pages only through account-owner authorization; static only, no Functions/Workers/D1/R2.

## Safety and isolation
No secret or personal employee data in this Public repo. Respect source terms, robots, rate limits and access controls. No login/CAPTCHA/private endpoint bypass. No automatic bid, registration, payment or communication. Use only this dedicated repository.
