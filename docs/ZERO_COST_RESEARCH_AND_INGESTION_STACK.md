# Zero-cost research, evidence and ingestion stack

**Status:** Approved execution architecture  
**As of:** 24 December 2026  
**Canonical repository:** [mp-govai-opportunity-observatory](https://github.com/manish91082-coder/mp-govai-opportunity-observatory)

## Decision

The Observatory will not depend on TinyFish or any paid browser-automation service. It will use a zero-new-subscription, open-toolchain approach. No external LLM/API spend is required for routine source discovery, data normalization, validation or publishing.

## Approved toolchain

| Layer | Default | Purpose |
|---|---|---|
| Discovery and human page review | ChatGPT native web search/open | Find official sources, inspect source pages and capture evidence without adding a browser-agent vendor |
| Deterministic processing | Python standard library; BeautifulSoup only where already available | Parse approved files, normalize names, compute hashes, validate structured data |
| Canonical storage and change history | GitHub repository | Version-controlled code, data, schemas, evidence claims and decision logs |
| Automated quality gates | GitHub Actions | Unit tests, schema/data checks, lint/syntax validation and build checks |
| Dashboard delivery | GitHub Pages | Static, source-linked public research dashboard |
| Human review | Repository PR/issue/checklist | Confirm legal identity, data quality, source permissions and sensitive-data exclusions |

No proprietary connector, browser swarm, paid scraping API, paid LLM API, or local always-on service is a project dependency.

## Operating modes and access gates

Every source remains disabled by default. Before any unattended fetch is enabled, its source record must establish:

1. An official/public source URL and an identified publisher.
2. Published terms or written permission adequate for the exact access method.
3. Whether an official API, bulk download or stable downloadable file exists.
4. Applicable access instructions, rate limits, caching and attribution requirements.
5. That the workflow does not cross authentication, CAPTCHA, paywall, session, access-control or government-network boundaries.
6. That collected data excludes employee personal data, credentials, confidential records and non-public procurement material.
7. A rollback/contact procedure and evidence that the automated method does not burden the source.

A robots.txt file is not treated as a substitute for terms or written permission. A public web page is not automatically permission for bulk or unattended collection.

### Source-mode vocabulary

- `manual_review_only`: human opens and reviews each relevant source/document; default for unresolved policy.
- `approved_public_api`: a documented public API is available and its terms/limits have been checked.
- `approved_bulk_download`: an identified bulk data file is available under published terms.
- `approved_scheduled_fetch`: written/published conditions explicitly support the planned unattended fetch.
- `disabled`: no collection action is allowed until the missing gate is resolved.

The Government Press Gazette search portal remains `enabled=false` and `manual_review_only`. Its reviewed Terms of Use and Hyperlink Policy pages did not establish API, bulk-download or unattended-access permission. Continue individual human-reviewed document retrieval only.

IGOD is currently used as a manually reviewed discovery directory. Its directory categories never establish legal form, department count, ownership, parentage or operational status.

## CI and cost controls

- GitHub Actions is used for deterministic validation and publishing, not as an unbounded web crawler.
- Workflows must be event-driven or low-frequency only after source approval; no high-frequency polling.
- Cache immutable downloads and respect conditional requests where the source supports them.
- Keep concurrency bounded, timeouts explicit and retries capped.
- Do not add paid runners, hosted databases, browser-agent subscriptions or commercial data services as default dependencies.
- GitHub's included Actions allowance and platform limits can change; the project must remain useful when scheduled automation is disabled. Core research and validation remain reproducible from the repository.

## Evidence pipeline

`source register → human/source-permission gate → source snapshot or official file → checksum and metadata → normalized observation → evidence claim → crosswalk/relationship candidate → validator + tests → reviewer decision → dashboard`

A successful parse is not proof that a legal interpretation is correct. Original Gazette documents, effective dates, amendments and commencement clauses require document-level verification before legal status changes.

## Non-negotiable exclusions

No TinyFish. No automated form submission, logins, CAPTCHA circumvention, access-control bypass, government-system probing, employee-level data harvesting, citizen transaction processing, procurement bid submission, or automatic official communication. No source is enabled merely because it is publicly reachable.

## Implementation checklist

- [x] TinyFish excluded from project continuity and execution.
- [x] Native web search/open selected for source discovery and manual review.
- [x] Python + JSON records + schema/tests selected for deterministic processing.
- [x] GitHub remains the single canonical repository.
- [x] Government Press source kept manual-review-only.
- [ ] Complete per-source terms/access review for IGOD and every procurement portal.
- [ ] Add scheduled fetchers only for sources whose permissions and data interface have passed review.
