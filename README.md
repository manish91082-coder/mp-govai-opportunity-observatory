# MP GovAI Opportunity Observatory

**Independent research prototype. Not an official Government of Madhya Pradesh platform and not endorsed by any public authority.**

Hindi-first, evidence-led observatory for researching Madhya Pradesh government administrative entities, existing systems, internal workforce processes, public procurement and responsible automation opportunities.

## Canonical source
This Git repository is the only canonical source of truth. Update tracked files in place. ChatGPT memory and file attachments are not project storage.

## Scope
The public MVP covers internal government operations and employee-support opportunities using public or explicitly approved non-sensitive evidence. Citizen-facing services, employee PII, confidential records, production integrations, official approvals, procurement submissions and live government write access are out of scope.

## Dynamic update model
Official source allowlist → scheduled/manual scan → metadata/hash comparison → candidate records → evidence review → human approval → versioned JSON update → static-site deployment. The dashboard is data-driven; scheduled scans are not real-time and do not mean every candidate is verified.

## Modules
Executive overview, entity directory, existing systems, tender intelligence, opportunity analysis, evidence centre, narrated workflow demonstrations, and Concept Note/Mini-DPR workspace.

## Data integrity
Never invent government counts, staffing, tender values, awardees, contracts, AI deployments, benefits or costs. Missing facts remain unknown/not disclosed. Public directory counts are source-specific snapshots, not certified state totals. Each claim requires a traceable source and as-of date.

## Local preview
Open `index.html` in a browser or serve the repository root with any static HTTP server. No backend is required for this prototype.

## Hosting
Static-only hosting is intended. Cloudflare Pages is the current candidate; no Workers, Pages Functions, D1 or R2 in MVP. Connect the repository to Pages only after owner authorization.

## Security
Never commit secrets, credentials, personal employee data, internal government files, restricted tender data or unpublished contracts. Public repository content must be safe for unrestricted public visibility.

## Status
Phase 0 scaffold is being installed. Data registries are intentionally empty until source evidence is reconciled and reviewed. Official-source monitoring remains disabled until terms/robots/access checks are completed.
