# Execution Checkpoint — 23 December 2026

## Canonical repository
- https://github.com/manish91082-coder/mp-govai-opportunity-observatory
- Branch: main · Public
- Phase 1 directory candidates, initial taxonomy reconciliations and Health Department merger crosswalk are committed.
- Validate current commit via GitHub Actions after each update.

## Business (Allocation) Rules version register
- Added data/rules_version_register.json with the base compilation and seven amendment entries identified in the public index.
- The 30 Dec 2025 Gazette No.369 was opened and the combined Public Health and Medical Education Schedule heading was extracted.
- The full original consolidated Rules/Schedule as at 23 Dec 2026 has not yet been obtained. The amendment index is a research lead, not a complete consolidated legal text.
- The 4 Dec 2026 Gazette No.372 updates portfolio assignments under Rule 4; it is not treated as a full Schedule roster.
- Authoritative master department count remains null.

## Phase 1 registry and merger work
- 56 e-Service selector labels retained as source candidates, not a GAD-certified total.
- IGOD: 54 department results; 15 directorate/commissionerate results.
- MP portal: 47 visible navigation links.
- CAG: 55 departments in an audit context for year ended 31 Mar 2023.
- Counts are non-comparable taxonomies; no master count asserted.
- Old Public Health and Family Welfare / Medical Education labels mapped to canonical candidate MP-DEPT-HEALTH_MEDICAL, supported by department Administrative Report 2023-24 and Gazette No.369 dated 30 Dec 2025.
- Added ten subordinate entity candidates from that report.
- Added historic organisational observations: 13 Additional Directors, 24 Senior Joint Directors, 21 Deputy Directors and 52 CMHOs. Not current staffing numbers.
- Internal inconsistency: report says eight Director positions but enumerates nine; count remains null.
- Original GAD merger circular and original Government Press Gazette PDF still need retrieval.

## MP Government portal navigation crosswalk
- All 47 visible MP Government portal navigation links (nine sector headings) crosswalked to 47 distinct e-Service selector candidate IDs.
- Mapping distribution: 13 same-label, 30 normalized label variants, two legacy health labels merged into the combined successor, two possible alias matches requiring GAD Schedule review.
- Nine selector candidates are not visible in this menu snapshot: Tribal Affairs, Cottage and Village Industries, New and Renewable Energy, Denotified/Nomadic Tribes Development, Overseas Indian, MSME, Anand, GAD Personnel and Public Assets Management.
- This is not proof those entities do not exist or are absent from other government records.

## Next
1. Obtain original GAD merger circular and exact effective date.
2. Obtain current consolidated Business (Allocation) Rules/Schedule and amendments.
3. Reconcile 56 service selector labels to current GAD departments.
4. Expand every department's HOD, directorates, attached/subordinate units, statutory bodies, PSUs, boards, authorities, missions and societies.


## 2026 Cabinet-approved changes awaiting legal instrument — 23 December 2026
NDTV MPCG (17 Mar 2026) and Times of India (18 Mar 2026) reported that the Madhya Pradesh Cabinet approved (a) renaming the Animal Husbandry and Dairy Development Department and its directorate to Cow Husbandry and Animal Husbandry Department / Directorate, and (b) moving allocation of the Madhya Pradesh Stores Purchase and Service Procurement Rules from MSME to Finance Department.
The original GAD Schedule amendment/Gazette and commencement dates have not yet been retrieved. Both changes are recorded as cabinet_approved_notification_pending. The old e-Service animal husbandry label is preserved and provisionally crosswalked to a canonical candidate. The procurement change is limited to allocation/administration of the Rules; it does not prove that all tender issuers, procurement operations or MP eProcurement administration moved to Finance. Do not mark either change legally effective until the original instrument is obtained.

## IGOD category discovery snapshot
130 raw memberships captured across nine non-department categories: 15 directorates/commissionerates, 4 attached/subordinated offices, 6 commissions/committees (stale page), 9 statutory/autonomous bodies, 25 boards/undertakings, 7 PSUs/JVs/companies/societies, 24 academies/institutions, 5 schemes/programmes/missions/applications and 25 visible Others entries out of 40 results. Districts page shows 55 results; first 25 names captured. Counts are non-additive, category labels may overlap, and raw memberships are not canonical entities. Parent links/legal form remain unresolved. 

## QA status
Latest pending commit will be validated by GitHub Actions with 18 structural tests, including category count and capture-completeness rules, crosswalk integrity, Cabinet-approval-not-effective guardrails and no inferred legal parentage.


Correction dated 23 Dec 2026: direct opening of the IGOD Schemes / Programmes / Missions / Applications category shows 15 results, not the earlier partial capture of five. All 15 visible labels are now captured. Raw IGOD membership total is 130, not 120. This count remains directory memberships, not unique legal entities.

## IGOD duplicate audit — first pass, 23 December 2026
Across 130 raw membership rows, normalized display-name exact duplicates: 0; listed website domains: 108, unique domains: 108, repeated domains: 0; 22 records have no listed website. Two possible relationship cases are queued: Gwalior/Sagar divisional commissioners (distinct geographic offices; do not merge) and Environment Surveillance Centre vs MP Pollution Control Board (possible component/parent relationship, verify). This is not proof of 130 unique legal entities; semantic aliases, parent/subordinate relationships and legal status remain open.

## IGOD Others continuation update — 23 December 2026
Five additional named memberships were captured from the IGOD continuation URL organizations_more/25/5: Madhya Pradesh Police; Madhya Pradesh State Agricultural Marketing (Mandi) Board; Madhya Pradesh State Employment Guarantee Council (MGNREGA); Madhya Pradesh Warehousing and Logistics Corporation; MP Online Limited Citizen Services Portal. Others capture is now 30/40, with 10 records still outstanding. Total raw memberships are 135. The first-pass duplicate audit covers all 135 records; this is still not a unique legal-entity count.

## Geographic directory baseline — 23 December 2026
The official Government of Madhya Pradesh District Portal lists 55 districts and 10 divisions. The registry now contains all 55 district directory candidates and all 10 division candidates. The first 25 districts cross-match with IGOD's first visible group; 30 more are supplied from the State Portal list. “Khandwa” on the State Portal corresponds to IGOD's “Khandwa (East Nimar)” label and is kept as one candidate with a source-name variant. District-to-division parentage is not inferred; parent_division_id remains null until division-wise official orders/maps are reviewed. Current Revenue Department district creation/renaming effective dates also remain to be verified.


## District-to-Revenue-Division relationship layer — 23 December 2026
The 55 districts now have 55 source-linked relationship candidates across the 10 official divisional websites. 53 parent_division_id links are source-linked; two remain null due to conflicting official pages:
- Pandhurna: Jabalpur Division home page lists it as the ninth district; its separate About Division page still says eight and omits it.
- Maihar: Rewa Division's dedicated Divisional Districts page lists it among six districts; the division home page contains an older five-district narrative omitting it.
For both, candidate_parent_division_id is populated but parent_division_id remains null pending current Revenue/GAD primary order verification. No effective dates are inferred. Division pages provide the source membership evidence, not legal commencement dates.
