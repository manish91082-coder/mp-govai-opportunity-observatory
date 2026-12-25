# Geographic Registry Reconciliation — Pandhurna and Maihar

**Date:** 25 December 2026  
**Project:** MP GovAI Opportunity Observatory  
**Canonical repository:** https://github.com/manish91082-coder/mp-govai-opportunity-observatory  
**Workstream:** Phase 1 — Master Government Entity / Geographic Registry  
**Status:** Directory-level relationship conflicts reconciled; legal effective dates remain unverified.

---

## 1. Decision

The two previously contradictory district-to-division relationship records have been reconciled using current official district and divisional administration pages.

| District | Division candidate | Current official evidence | Registry treatment |
|---|---|---|---|
| Pandhurna | Jabalpur (MP-DIVISION-05) | Jabalpur Division home page (Last Updated 07.12.2026) lists nine districts including Pandhurna; Pandhurna district page says it is the ninth district of Jabalpur Division (Last Updated 15.03.2024). | officially_reported; parent division populated as a source-linked candidate |
| Maihar | Rewa (MP-DIVISION-07) | Rewa Division home page (Last Updated 23.10.2026) links Maihar in its current district list; dedicated Divisional Districts page (Last Updated 22.06.2026) lists Maihar; Maihar district page says sixth district of Rewa Division (Last Updated 01.07.2024). | officially_reported; parent division populated as a source-linked candidate |

## 2. Evidence and contradiction handling

### Pandhurna → Jabalpur

- Official Pandhurna district page: https://pandhurna.nic.in/en/about-district/
  - States Pandhurna is the 55th district of Madhya Pradesh and ninth district of Jabalpur Division.
  - Page footer: Last Updated 15.03.2024.
- Official Jabalpur Division home page: https://jabalpurdivisionmp.nic.in/en/
  - Lists nine districts, including Pandhurna.
  - Page footer: Last Updated 07.12.2026.
- Separate Jabalpur Division About Division page: https://jabalpurdivisionmp.nic.in/en/about-division/
  - Lists eight districts and omits Pandhurna.
  - This is preserved as an inconsistent page-level snapshot, not silently deleted.

**Resolution:** the more recently updated division home page and the official Pandhurna district page agree on the nine-district list. The directory-level relationship is therefore accepted as officially reported. The older About Division page remains documented as a stale/inconsistent source.

### Maihar → Rewa

- Official Maihar district page: https://maihar.nic.in/en/about-district/
  - States Maihar is the sixth district of Rewa Division.
  - Page footer: Last Updated 01.07.2024.
- Official Rewa Division dedicated district list: https://rewadivisionmp.nic.in/en/divisional-districts/
  - Lists Rewa, Satna, Sidhi, Singrauli, Mauganj and Maihar.
  - Page footer: Last Updated 22.06.2026.
- Official Rewa Division home page: https://rewadivisionmp.nic.in/en/
  - Page footer: Last Updated 23.10.2026.
  - Its current “Districts of Division” links include Maihar.
  - The same page's descriptive paragraph explicitly says “As of 2010” and lists five districts. This is treated as a historical narrative snapshot, not as the current district list.

**Resolution:** the official district page and two divisional-page lists agree on Maihar's current directory relationship to Rewa Division. The five-district 2010 narrative remains a dated caveat, not a current contradictory list.

## 3. Canonical data changes

The following canonical registries were updated:

- data/sources.json
  - Added SRC-MP-DISTRICT-PANDHURNA-ABOUT-DISTRICT.
  - Added SRC-MP-DISTRICT-MAIHAR-ABOUT-DISTRICT.
  - Rechecked the existing Jabalpur and Rewa division source records on 25 December 2026.
  - New sources remain disabled and manual-review-only.
- data/evidence_claims.json
  - Added CLM-MP-DISTRICT-PANDHURNA-DIVISION-MEMBERSHIP-2026-12-25.
  - Added CLM-MP-DISTRICT-MAIHAR-DIVISION-MEMBERSHIP-2026-12-25.
  - Refreshed the two existing division-list claim observations with current page dates and contradiction interpretation.
- data/district_directory_candidates.json
  - Maihar parent_division_id=MP-DIVISION-07.
  - Pandhurna parent_division_id=MP-DIVISION-05.
  - Both remain source_linked_candidate, with supporting evidence references.
- data/district_division_relationships.json
  - Both rows changed from contradictory / source_conflict_pending_primary_order to officially_reported / source_linked_candidate.
  - Both parent_division_id values are now populated.
  - Supporting source and evidence IDs are recorded.

## 4. What this does not prove

- No original Revenue Department/GAD order explicitly assigning the current district to a division was retrieved in this increment.
- No legal commencement/effective date is inferred.
- The parent link is an officially reported administrative-directory relationship, not certification of the full legal hierarchy, budget control, ownership or reporting chain.
- Current revenue district status and the tehsil/SDO/field-office hierarchy still require separate dated evidence.

Accordingly, effective_from remains null. Do not promote these records to legal-parentage verified.

## 5. Acceptance snapshot

| Measure | Before | After |
|---|---:|---:|
| District–division rows | 55 | 55 |
| officially_reported | 53 | 55 |
| contradictory | 2 | 0 |
| Null parent_division_id | 2 | 0 |
| Registered sources | 136 | 138 |
| Evidence claims | 160 | 162 |

**CI acceptance is a separate gate.** This research/data increment is complete; do not describe it as accepted by CI until the GitHub Actions validation run on the final commit succeeds.
