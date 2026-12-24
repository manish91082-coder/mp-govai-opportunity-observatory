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
