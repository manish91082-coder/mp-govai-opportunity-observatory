# Changelog

## 1.0 — 23 December 2026
- Added 47-row crosswalk from MP Government portal sector navigation to 47 unique e-Service candidates.
- Corrected unmatched list to nine selector entries not visible in the portal navigation snapshot.
- Dashboard entity view displays the coverage and the nine unmatched labels with an explicit non-existence caveat.
- Added schema and validation/tests for unique navigation rows, unique target candidates and source linkage.



## 0.9 — 23 December 2026
- Added a version register for Madhya Pradesh Government Business (Allocation) Rules.
- Recorded the 06 Oct 2023 compiled version and seven amendments listed through 30 Dec 2025.
- Flagged full consolidated Schedule as at 23 Dec 2026 as not yet retrieved; preserved null authoritative department count.
- Distinguished 4 Dec 2026 ministerial charge assignment amendment under Rule 4 from Schedule/department roster amendments.

## 0.8 — 23 December 2026
- Added Public Health and Family Welfare / Medical Education merger crosswalk to canonical Public Health and Medical Education Department.
- Added 10 subordinate entity candidates from the official 2023-24 Administrative Report.
- Added 5 dated organisational observations and flagged an internal eight-versus-nine Director count inconsistency; value kept null.
- Added validator/tests for crosswalk integrity and historical organisation observations.
- Dashboard displays classification status, not only evidence grade.

## 0.7 — 23 December 2026
- Added 56 e-Service selector labels as directory candidates.
- Added five distinct directory observations and registry reconciliation guardrails.

## 1.2 — 23 December 2026
- Added 2026 Cabinet-approved Animal Husbandry department/directorate rename as a pending-notification candidate, with legacy e-Service crosswalk.
- Added Store Purchase/Service Procurement Rules allocation change from MSME to Finance as Cabinet-approved, notification/commencement pending; scope limited to rule allocation.
- Added IGOD category directory inventory: 120 raw memberships and 25 first-page district candidates; remaining 15 Others and 30 district names remain outstanding.
- Added dashboard category tables, pending procurement-change panel, schemas and 18 structural QA tests.

## 1.3 — 23 December 2026
- Rechecked IGOD Schemes / Programmes / Missions / Applications directly: 15 results, not the earlier partial capture of 5.
- Added 10 missing names, superseded the earlier 5-result evidence claim, and raised raw IGOD memberships from 120 to 130.
- Updated the directory category validator and structural test expectations.

## 1.4 — 23 December 2026
- Added first-pass IGOD duplicate audit for 130 raw membership rows: 0 exact normalized-name duplicates; 108 distinct listed website domains; 22 rows without listed website.
- Added two manual relationship-review cases; no automatic entity merge performed.
- Added duplicate audit metrics and relationship review table to dashboard; added validator and 19th structural test.

## 1.5 — 23 December 2026
- Added five more IGOD Others entries from continuation page, increasing capture from 25/40 to 30/40.
- Total raw IGOD membership records increased to 135; duplicate audit refreshed; validation/test expectations updated.

## 1.6 — 23 December 2026
- Captured all 55 MP State Portal district names and all 10 divisions in separate source-backed geography datasets.
- Cross-checked 25 district names against IGOD's first visible group; retained Khandwa / Khandwa (East Nimar) as one name variant.
- Kept district-to-division parentage and current Revenue legal effective dates unresolved pending official maps/orders.
- Added geography data loading, dashboard metrics, validator checks, 20th structural test and schemas.

## 1.7 — 23 December 2026
- Added 55 district-to-division relationship candidates sourced from ten official division portals.
- 53 parent links source-linked; Pandhurna/Jabalpur and Maihar/Rewa kept conflict-pending with null parent pointers.
- Added dashboard district↔division mapping table, relationship schema, referential validation and two structural tests (22 total).

## 1.8 — 23 December 2026
- Added LGD as primary standardized geography-code source; documented public CAPTCHA constraints and no-bypass rule.
- Added 24 Indore administrative unit candidates: 10 older tehsil labels, 10 revenue subdivision labels and 4 development blocks.
- Added 10 name-only tehsil/subdivision crosswalk candidates; no administrative equivalence or parent links inferred.
- Added five Indore/LGD/admin-reorganisation data-quality flags, including 10-vs-5 tehsil conflict and 677-vs-676 historic village count difference.
- Added public Indore GIS system observation; employee workflow use and integrations remain unverified.
- Added Indore pilot dashboard section, five schemas, validator rules and four new structural tests (27 total).

## 1.9 — 23 December 2026
- Added Indore eOffice resource-catalogue observation and source claim, explicitly distinguishing published training materials from live deployment/adoption.
- Added 3 aggregate role-family observations: SDM 10, Tehsildar 10, Janpad Panchayat CEO 4; excluded all personal names/contact data; marked not workforce strength.
- Added 4 eOffice process-surface research candidates: Letter Panji, eFile receipts, eFile digitisation and file movement; workflow steps/roles/volumes remain unknown and no verified opportunities are asserted.
- Added dashboard role-family and process-surface tables, two schemas, validator guardrails and three structural tests (30 total).

## 2.0 — 23 December 2026
- Inspected four eOffice manuals/formats linked from Indore district's official page, including relevant PDF page screenshots.
- Upgraded four eOffice process surfaces from catalogue topics to manual-described step sequences with generic role categories, control points, exception paths, page references and evidence claims.
- Kept current Indore deployment, current role assignments, volumes and SOP verification unconfirmed; all four remain research candidates.
- Added five historical manual/template source records and claims; flagged demo-site practice-only warning, legacy FTP credential examples and Employee Master Data link label/filename mismatch.
- No personal or credential values entered into project datasets; added sensitive-example exclusion guardrails.
- Dashboard displays expandable manual-described steps; validator and 31 structural tests enforce research-only status and manual provenance.
