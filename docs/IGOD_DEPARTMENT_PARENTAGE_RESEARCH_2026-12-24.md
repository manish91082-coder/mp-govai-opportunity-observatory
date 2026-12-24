# IGOD department-detail parentage research — 24 December 2026

## Purpose

Use IGOD's department-specific organization profiles to discover which directory entries are displayed under a department. This improves parent/child discovery beyond flat category lists.

## Pilot: Panchayat and Rural Development Department

Official IGOD profile: https://igod.gov.in/organization/10113

The detail page identifies **Panchayat and Rural Development Department, Madhya Pradesh**, shows the department website `https://prd.mp.gov.in`, and displays these category groups under the department:

| IGOD category | Displayed count | Child names inspected |
|---|---:|---|
| Boards / Undertakings | 1 | Madhya Pradesh Rural Road Development Authority |
| Schemes / Programmes / Missions / Applications | 2 | Madhya Pradesh Rajya Aajeevika Forum; Panchayat Darpan 2.0 |
| Others | 1 | Swachh Bharat Mission (Gramin) |
| **Total** | **4** | **Four directory child entries** |

Inspected linked category pages:

- Boards / Undertakings: https://igod.gov.in/organization/10113/E011/list
- Schemes / Programmes / Missions / Applications: https://igod.gov.in/organization/10113/SPMA/list
- Others: https://igod.gov.in/organization/10113/OTHR/list

The profile and three category pages display a page update date of 24 December 2026. The parent profile's address, phone, fax and email fields were blank in the inspected page.

## What is established

The four child names are explicitly displayed under the PRD profile through category links. Three of those names link to already captured raw category-membership IDs:

- `IGOD-MP-BOARDS-015` — Madhya Pradesh Rural Road Development Authority.
- `IGOD-MP-SCHEMES-013` — Madhya Pradesh Rajya Aajeevika Forum.
- `IGOD-MP-SCHEMES-003` — Panchayat Darpan 2.0.

Swachh Bharat Mission (Gramin) was displayed on the PRD-specific Others child page but was not in the first 30 names captured from the statewide 40-result Others directory. It is therefore stored as a PRD detail-page child record with `child_membership_id=null`; it has not been added to the statewide category snapshot or raw membership count.

## What is not established

IGOD's page taxonomy does **not** by itself prove:
- statutory or legal parentage;
- administrative reporting or supervisory control;
- ownership/shareholding or board appointment powers;
- budget allocation/control;
- legal personhood or separate entity status;
- current operating status or effective dates.

Accordingly, all four edges use `directory_listed_under_department` and remain candidate-only. The booleans for verified administrative parentage, legal parentage, ownership and legal personhood remain false. No entity was merged, created or promoted to verified master from this directory evidence alone.

## Repository implementation

- `data/igod_department_detail_observations.json`: parent profile, directory category counts, visible page metadata and scope caveat.
- `data/igod_department_directory_relationships.json`: four child edges with exact source URLs, cross-references to existing membership IDs where available, and null legal/ownership status.
- `data/evidence_claims.json`: source-linked claim `CLM-IGOD-MP-PRD-DETAIL-20261224`.
- `data/sources.json`: manually reviewed profile source, disabled pending source-permission review.
- JSON Schemas, data validator integrity checks and regression tests protect the distinction between directory placement and legal parentage.

## Next step

Repeat this detail-profile method across the remaining departments only where a stable IGOD profile URL and readable child pages can be established. Maintain a source/coverage ledger with three states: profile found and reviewed, profile found but child pages incomplete, and profile URL not yet located. Do not infer missing children from department websites, portal ownership, or broad category similarity.


## Statewide profile discovery queue

The initial profile discovery queue is built from the 56 e-Service department selector candidates. It is a work queue only, not a claim that IGOD has exactly 56 department profiles.

- 56 selector candidates in the queue.
- 1 profile found and reviewed: Panchayat and Rural Development Department (IGOD organization 10113).
- 55 profile URLs not yet located.
- “Not yet located” is not treated as “does not exist”; profile IDs and URLs remain null until a stable IGOD page is observed.
- Discovery status does not establish legal master status.

Canonical data: `data/igod_department_profile_research_queue.json`.


## Expanded profile-link discovery — 24 December 2026

The statewide IGOD Departments page was inspected again. Fourteen additional department organization IDs were resolved from category-link URLs shown beneath their named department headings. The linked child category pages were opened and their visible names captured.

**New link-resolved profiles (root profile pages not directly retrieved in this pass):**
- Animal Husbandry — `4553`
- Backward Classes and Minorities Welfare — `10112`
- Commercial Taxes — `10110`
- Energy — `10046`
- Farmer Welfare and Agriculture Development — `4511`
- Finance — `4512`
- Food, Civil Supplies and Consumer Protection — `10048`
- Forest — `10114`
- General Administration — `10109`
- Higher Education — `4555`
- Home — `10049`
- Industrial Policy and Investment Promotion — `10045`
- Labour — `10052`
- Law and Legislative — `4558`

The 14 category-link groups expose **71 child directory entries**. They produce 71 new relationship records; with the four PRD pilot edges, the relationship dataset now has 75 rows. 67 rows reference an existing raw IGOD membership ID; 8 remain detail-page-only because they were not part of the statewide raw membership capture.

The root profile pages for these 14 IDs were not directly retrieved in this pass. The organization IDs are extracted from category-link URL paths associated with the department heading on the IGOD statewide listing. The 14 queue records therefore use `profile_id_resolved_from_category_links`, not `profile_found_and_reviewed`.

Two additional directory headings were deliberately not mapped into the 56-selector queue: Bio Diversity and Bio Technology Department (ID 799) and Housing and Environment Department (ID 4556). The current selector registry does not contain a single clear matching candidate for these composite/unmapped labels. They require a separate reconciliation record rather than a forced match.

Statewide profile discovery status after this increment: **1 directly reviewed + 14 link-resolved = 15 profiles with IDs; 41 of 56 selector candidates remain not yet located.** No legal master status, ownership or parentage is inferred by profile discovery.


## Two unmatched IGOD department headings — 24 December 2026

The statewide IGOD department listing includes two additional headings that could not be safely assigned to one of the 56 e-Service selector candidates:

| Heading | IGOD ID | Linked child rows | Mapping status |
|---|---:|---:|---|
| Bio Diversity and Bio Technology Department | 799 | 1 (Others) | No single selector candidate established |
| Housing and Environment Department | 4556 | 6 across four categories | Two hypotheses only: Urban Development and Housing; Environment |

The Housing and Environment profile's category pages list Directorate of Town and Country Planning; Capital Project Administration; MP Housing and Infrastructure Development Board; MP Pollution Control Board; EPCO; and Environment Surveillance Centre. These names are observed directory entries, not evidence of statutory parentage.

The Bio Diversity and Bio Technology profile's Others list names M.P. Biotechnology Council.

Both root profile pages were not directly retrieved in this pass. The IDs were resolved from linked category-list URLs under the headings on the statewide IGOD Departments page. No canonical selector mapping, legal successor relationship or automatic merge was created.

Canonical record: `data/igod_unmatched_department_heading_reconciliation.json`. Regression tests require both unresolved rows and prohibit a canonical mapping until primary evidence is added.


## Relationship-to-membership name reconciliation — 24 December 2026

The 75 department-directory relationship rows were compared against the 136 raw IGOD statewide category memberships.

- 67 relationship rows already reuse an existing membership ID.
- One row, **Madhya Pradesh Electricity Inspectorate**, differs from the raw membership display name only by the appended state suffix “Madhya Pradesh”. Its candidate is `IGOD-MP-OTHERS-022`; it remains unlinked until manually reviewed.
- Seven child labels have no exact or controlled trailing-state-suffix match and remain detail-only.

The separate `data/igod_relationship_membership_reconciliation.json` file covers every relationship exactly once. It explicitly prohibits automatic merge and legal-identity inference. No new global membership rows are created from this pass.


## Digital service and platform discovery leads — 24 December 2026

Fourteen named directory entries contain portal, registry, online-service, digital repository, payment, monitoring or platform language. They are recorded in `data/igod_digital_service_candidates.json` for anti-duplication research:

State Scholarship Portal; Panchayat Darpan 2.0; e-Mandi Portal; Madhya Pradesh Farmer Registry; e-Uparjan; Safari Reservation Portal; Digital Repository of Acts and Rules; PARAKH; Citizen Engagement and Resolution Platform; Jal Samagra; Samagra Portal; e-Challan Payment; MP Public Prosecution Portal; and Chayan Portal.

These are name-based leads only. Audience, internal workforce use, owner, current deployment and capabilities are not verified. Exact-name comparison against the current seven digital-system observations and eight coverage observations found no matches. This does not prove functional non-overlap. The candidates remain a dependency/anti-duplication inventory only and are not verified automation opportunities.


## Official workflow evidence review — e-Mandi, e-Uparjan and Safari — 24 December 2026

### e-Mandi: first P1 owner-validation candidate

The current e-Anugya homepage displays Mandi, Divisional, Mandi Board, Trader, Exporter, Board Programmer and other login routes, as well as e-Mandi roles including entry-gate, auctioneer, weighman, Mandi Secretary and farmer. The NIC/Board Secretary User Manual documents employee and Secretary login training, employee registration/activation, RO/challan entry, verification/cancellation and trader-account operations. The manual includes an example date of 03-01-2019, so detailed process evidence is historical. Current active use, exact user entitlements, production health, data flows and system ownership remain unverified.

**Decision:** e-Mandi becomes priority P1 for owner validation of internal staff workflows. No automation opportunity is approved. First validate the current Secretary/employee task inventory, current system modules, current SOP, user groups, authorised aggregate volumes, data classification and system owner. Do not access authenticated pages or credentials.

### e-Uparjan: public procurement dependency

The current official page describes six stages: farmer registration, slot booking, procurement at centres, transport, storage and payment to the farmer's registered Aadhaar-linked bank account. This is a significant existing public procurement platform. Internal employee role/use is not evidenced by this page. Keep it in the anti-duplication/dependency inventory and exclude farmer PII, Aadhaar and bank data from research ingestion.

### Safari Reservation Portal: citizen-facing dependency

The official Forest Department / MPOnline page displays citizen booking, permits/re-ticket and 2026-27 rulebook information. A Department Login link is present, but no authenticated workflow was inspected. Keep it outside the internal-workforce opportunity scope unless separately authorised employee-process evidence is obtained.

The e-Mandi, e-Uparjan and Safari source/claim references are registered in `data/sources.json` and `data/evidence_claims.json`. The 14 digital-service candidate rows have been enriched without promoting any to a verified opportunity.


## Unresolved combined department label added — 24 December 2026

The IGOD listing also exposes **Housing and Environment Department, Madhya Pradesh** with four child categories: Directorates (1), Boards (3), Statutory/Autonomous Bodies (1), and Others (1). The category-link paths resolve to organization ID `4556`.

The 56-row e-Service candidate inventory contains separate **Urban Development and Housing Department** (`MP-DEPT-URBAN_HOUSING`) and **Environment Department** (`MP-DEPT-ENVIRONMENT`) candidates. The combined IGOD label cannot be safely mapped to either one from the evidence reviewed. One observation and six directory edges therefore retain a null canonical parent and both candidate IDs. The six children reuse existing raw membership IDs. Legal parentage, ownership and administrative control remain unverified.


## Additional unmapped directory labels and accepted validation — 24 December 2026

A second combined label was captured: **Bio Diversity and Bio Technology Department, Madhya Pradesh** (IGOD organization ID `799`). Its category link shows Others (1), and the child page lists **M.P. Biotechnology Council, Bhopal, Madhya Pradesh**. The label has no exact match in the 56 e-Service candidate registry. It is therefore represented with a null canonical parent, an empty candidate list and `no_selector_candidate_match`; no Environment or Science and Technology parent is inferred. Its child reuses the existing global Others membership `IGOD-MP-OTHERS-018`.

### Consolidated directory relationship snapshot

| Measure | Current value |
|---|---:|
| Department/profile observations | 17 |
| Directly retrieved root profiles | 1 |
| Profile IDs resolved through department category links | 16 |
| Child directory relationship edges | 82 |
| Edges mapped to one selector candidate | 75 |
| Housing and Environment unresolved-parent edges | 6 |
| Bio Diversity and Bio Technology unmapped-parent edges | 1 |
| Membership reconciliation rows | 82 |

The 16 non-direct root-profile IDs include 14 mapped selector candidates and two directory labels that remain unmapped/ambiguous. The 56-selector discovery queue remains 1 directly reviewed, 14 link-resolved and 41 not yet located; the two unresolved labels do not consume or falsely satisfy a selector queue row.

**CI acceptance:** GitHub Actions run #309 passed. Dataset validation: 114 registered sources. Automated tests: 189 PASS. JavaScript syntax checks: `assets/js/app.js` and `assets/js/data.js` PASS.
