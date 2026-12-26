# Execution 25 — Parallel validation and validated database sync

Date: 26 December 2026  
Repository: `manish91082-coder/mp-govai-opportunity-observatory`  
Base commit: `f1ef317707e452267e2e2e2d1b9ea97781ffaa39`

## Objective

Close two infrastructure gaps identified in the execution audit without changing research claims, enabling unapproved sources, or weakening evidence controls:

1. Run independent quality gates concurrently so a single serial CI job does not become the bottleneck.
2. Synchronize the Neon research database automatically only after the exact `main` commit passes the complete validation workflow.

## Changes in this execution

### Parallel CI

The former single-job validation workflow is split into four independent jobs:

- Dataset integrity and schema validation.
- Evidence quality and provenance audit.
- Full Python structure/regression suite.
- Frontend, API and ingestion JavaScript syntax checks.

GitHub Actions can schedule these jobs concurrently. The workflow itself remains the required quality gate for main and pull requests.

### Validated database synchronization

The Neon sync workflow now supports two entry paths:

- Automatic: after a successful `Validate Observatory` run on `main`.
- Manual: `workflow_dispatch` remains available for an operator-triggered reconciliation.

The automatic path checks the upstream conclusion and branch, then checks out the exact validated commit SHA before running the existing idempotent database upsert script. The database sync remains serialized to prevent concurrent write races.

The private `DATABASE_URL` is read only from GitHub Actions secrets. No credential is committed or printed. The sync is expected to fail closed if the secret is absent.

## Explicitly not enabled

- No public source monitor was enabled.
- No scraping, CAPTCHA bypass, authenticated portal access or robots/terms override was introduced.
- No Government or employee data was accessed.
- No AI provider key was created or stored.
- No Vercel deployment was attempted while the observed deployment rate limit remained active.
- No research records or evidence grades were altered.

## Acceptance checks

The PR must pass all four parallel validation jobs. After merge, a successful main-branch validation should trigger the Neon sync workflow. The sync run must report inserted/updated counts and complete successfully. Then query `/api/health` and reconcile its counts against the exact source commit.

## Remaining owner-gated release items

1. Vercel deployment retry after the provider's stated rate-limit window.
2. Add/verify private `AI_API_KEY` and `AI_MODEL` environment values; no secrets in Git.
3. Run live production browser/API acceptance tests.
4. Reconcile Neon row counts with GitHub JSON before declaring the data layer current.
5. Keep source collection disabled until per-source terms/access approval and an approved retrieval method are recorded.

## Status

This branch contains infrastructure changes only. It does not claim that the AI assistant, autonomous research, tender extraction, dashboard or statewide registry is complete.
