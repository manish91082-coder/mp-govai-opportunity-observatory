# Architecture Decision Record

## MVP
- Frontend: semantic HTML, CSS, vanilla JavaScript; bilingual Hindi-first presentation.
- Data: versioned JSON datasets in this repository.
- Hosting candidate: Cloudflare Pages static assets only.
- Automation: GitHub Actions for deterministic validation and later source monitoring.
- Voice demo: browser SpeechSynthesis with visible transcript; device/browser voice availability varies.
- Persistence: Git history is the audit trail. No server-side user drafts or cross-device private persistence in MVP.

## Data flow
Official public source → fetch metadata and hash → source change record → candidate extraction → verification queue → human approval → JSON commit → static deployment.

## Boundaries
No Workers, Pages Functions, D1, R2, backend secrets, LLM API requirement, user accounts, employee-level data, live government integrations or autonomous official decisions. No third-party action dependencies except pinned, reviewed workflow actions.

## Evolution path
When dynamic source discovery needs durable state or authenticated reviewers, assess a separately governed backend, access control, audit logging, retention, hosting and operating cost. Do not retrofit privileged government data into a public static repository.
