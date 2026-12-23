# Execution Checkpoint — 23 December 2026

## Canonical repository
- https://github.com/manish91082-coder/mp-govai-opportunity-observatory
- Branch: main
- Visibility: Public
- Latest verified commit: a1287325719ff8e9ca5819b2c1e4de93056a7147
- GitHub Actions validation: run 51338869245, completed SUCCESS.

## Phase 0 installed
- Hindi-first, responsive bilingual static dashboard scaffold.
- Views: executive overview, entity registry, tender intelligence, opportunities, evidence centre, Concept Note/Mini-DPR studio.
- Versioned JSON registries and source/evidence schemas.
- Browser narration with transcript fallback.
- Official source candidates registered but disabled pending terms/robots checks.
- Public prototype disclaimer and security/source policies.

## Data integrity
- Entity, tender and opportunity datasets remain empty until evidence is reconciled.
- Two IGOD snapshot claims (54 department-list results and 15 directorates/commissionerates-list results, checked 23 Dec 2026) explicitly state that these are directory-specific observations, not certified statewide totals.
- No employee-level data, credentials or confidential government data.

## Validation
Remote GitHub workflow run 51338869245 passed JSON parsing and JavaScript syntax check. Local Phase 0 tests: Python validator passed; 4/4 structural tests passed; JS syntax checks passed; source watcher dry-run passed with every source skipped because disabled/pending review. Source watcher and full tests are being added to the remote repository validation stage.

## Dynamic model
Static-hosted interface + versioned JSON + scheduled/manual GitHub scan + hash/change detection + review-only PR + human verification + merge/redeploy. This is not real-time DB sync. Daily scan is not equivalent to a daily verified opportunity.

## Storage policy
GitHub is the sole canonical source of truth. Update tracked documents and datasets in place. Do not create recurring ZIP exports or Library copies. ChatGPT Memory is a short repository/next-checkpoint pointer only.
