# Manual Tender Candidate Intake

**Status:** Implemented as a manual cloud workflow · 24 December 2026

## Purpose

This is the safe intake bridge while MP Tenders, GeM and CPPP automated access permission remains unestablished. It turns a manually reviewed public notice into a candidate record, without promoting it to a verified tender or writing it into the dashboard dataset.

## Input

1. Copy `templates/tender-intake-template.csv` or create a JSON array of tender objects.
2. Enter only information publicly visible in an official tender notice.
3. Keep the issuer name exactly as the portal prints it.
4. Add an entity ID only when you can select an existing registry record; otherwise leave it blank.
5. Keep raw date/time and status exactly as shown. Do not invent timezone, status or missing values.
6. Save the file under `intake/inbox/` in the GitHub repository. The folder is an input drop-zone, not the published tender database.

CSV columns:

| Field | Required | Rule |
|---|---|---|
| source_id | Conditional | Registered source ID; otherwise the workflow's selected default source is applied |
| portal_tender_id | No | Exact portal Tender ID where visible |
| reference_number | No | Exact NIT/tender reference |
| title | Yes | Exact published tender title |
| issuer_name_as_published | Yes | Exact department/organisation text |
| issuing_entity_id | No | Existing canonical ID only; never guess |
| official_portal_url | Yes | HTTPS detail URL on the registered source host |
| description | No | Public scope/work description |
| document_urls | No | Semicolon-separated official document links |
| publish_date | No | Raw date; supported date-only formats are parsed |
| pre_bid_date, clarification_deadline, original_deadline, revised_deadline, bid_opening_date | No | Raw values retained; timezone-naive date/time is not converted to an instant |
| status | No | Raw portal status text only; not treated as verified lifecycle |

## Run in GitHub

1. Open the repository's **Actions** tab.
2. Select **Manual Tender Candidate Intake**.
3. Choose **Run workflow**.
4. Enter the committed file path, for example `intake/inbox/tenders.csv`.
5. Select the default portal source. A row-level `source_id` takes precedence.
6. Run the workflow. It checks the path, runs the deterministic offline classifier and creates a short summary.
7. Download the 7-day workflow artifact. It contains:
   - `candidate_tenders.json`
   - `review_queue.json`
   - `intake_summary.json`

## What the tool does not do

- It does not fetch or scrape a portal.
- It does not bypass CAPTCHA, login, session or other controls.
- It does not infer an active/closed/awarded lifecycle from a raw status word or deadline.
- It does not infer an entity's legal parent from its name.
- It does not merge duplicates.
- It does not modify `data/tenders.json`, create evidence claims, or publish to the dashboard.
- It does not submit bids, contact departments, pay fees or take procurement action.

Every imported record starts with `current_status=unknown`, `verification_status=pending`, `last_verified_at=null`, empty evidence references, and `review_status=pending`. Candidate records are not verified facts. A human reviewer must compare the original official notice, current detail page, latest corrigenda, issuer and source scope before a separate reviewed-data publication change.

## Access gate for future automation

Automated daily discovery remains off until a particular source has a documented permitted public API/export/feed or written source-owner permission, verified robots/terms constraints, an issuer mapping method, and a tested rate-limited implementation. See [Procurement Source Access Audit](PROCUREMENT_SOURCE_ACCESS_AUDIT_2026-12-24.md).
