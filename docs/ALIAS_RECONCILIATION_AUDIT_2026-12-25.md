# Entity Alias Reconciliation Audit
**Audit date:** 25 December 2026  
**Scope:** Neon `govai.entity_aliases` only  
**Mode:** Read-only audit. No rows deleted or updated.

## Executive result

| Metric | Observed |
|---|---:|
| Total alias rows | 49 |
| Distinct (entity_id, alias) pairs | 33 |
| Exact duplicate pairs | 16 |
| Duplicate surplus rows | 16 |
| Rows with NULL language_code | 49 |
| Rows with language_code = und | 0 |

All 16 duplicate groups have exactly two rows each. Every duplicate pair has the same `entity_id`, exact alias string, and NULL `language_code`. This is a database-level duplication, not a spelling or language-normalisation conflict.

## Duplicate groups and candidate keeper

The lower alias_id is listed as the *candidate* keeper only to make a deterministic review plan. This is not an executed deletion instruction. The table has no source/provenance column populated by the sync script, so the original insertion history cannot be proven from these rows alone.

| Entity ID | Alias | Existing alias IDs | Candidate keeper |
|---|---|---|---:|
| MP-COMMISSIONERATE-LAND-RESOURCE-MANAGEMENT | Commissioner, Land Resource Management, Gwalior | 13, 29 | 13 |
| MP-COMMISSIONERATE-LAND-RESOURCE-MANAGEMENT | आयुक्त भू-संसाधन प्रबंधन, ग्वालियर | 12, 28 | 12 |
| MP-CORP-PHSC | MPPHSC | 6, 22 | 6 |
| MP-DEPT-COW_HUSBANDRY_ANIMAL | Animal Husbandry Department | 10, 26 | 10 |
| MP-DEPT-COW_HUSBANDRY_ANIMAL | Animal Husbandry and Dairy Development Department | 11, 27 | 11 |
| MP-DEPT-COW_HUSBANDRY_ANIMAL | पशुपालन एवं डेयरी विकास विभाग | 9, 25 | 9 |
| MP-DEPT-COW_HUSBANDRY_ANIMAL | पशुपालन विभाग | 8, 24 | 8 |
| MP-DEPT-HEALTH_MEDICAL | Medical Education Department | 4, 20 | 4 |
| MP-DEPT-HEALTH_MEDICAL | Public Health and Family Welfare Department | 3, 19 | 3 |
| MP-DEPT-HEALTH_MEDICAL | चिकित्सा शिक्षा विभाग | 2, 18 | 2 |
| MP-DEPT-HEALTH_MEDICAL | लोक स्वास्थ्य एवं परिवार कल्याण विभाग | 1, 17 | 1 |
| MP-DEPT-MSME | MSME Department | 16, 32 | 16 |
| MP-HISTORICAL-OFFICE-COMMISSIONER-LAND-RECORDS | Commissioner, Land Records office | 14, 30 | 14 |
| MP-HISTORICAL-OFFICE-PRINCIPAL-REVENUE-COMMISSIONER | Principal Revenue Commissioner, Madhya Pradesh | 15, 31 | 15 |
| MP-MISSION-NHM-MP | NHM MP | 5, 21 | 5 |
| MP-SOCIETY-STATE-AIDS-CONTROL | MP SACS | 7, 23 | 7 |

## Recommended controlled remediation

1. Keep this report as the pre-change audit record.
2. Confirm that the canonical JSON entity alias arrays contain one occurrence per exact string. (The currently synced script iterates these arrays.)
3. In a separately reviewed migration, create a transaction-scoped backup/export of all 49 rows, then retain one row per exact `(entity_id, alias, language_code)` key and remove only the 16 proven exact duplicates.
4. Normalize NULL language_code to `und` only after duplicate collapse, or perform both operations in a transaction that explicitly resolves the unique-key collision.
5. Re-run the audit. Acceptance criteria: 33 rows, 33 distinct entity-alias pairs, 0 duplicate groups, and 33 rows with `language_code='und'` (if all aliases remain language-unspecified).
6. Re-run the public JSON-to-Neon sync and prove a second run leaves alias counts unchanged.

## Important implementation note

The sync script now inserts aliases with `language_code='und'` and uses the explicit unique conflict target. Existing rows are still NULL-language rows and therefore are not automatically merged by this code. The fix prevents new duplicate rows for the new key but does not repair historical duplicates.

## Safety boundary

This audit is read-only. No alias deletion, institution merge, entity rename, or legal-status change has been performed. The duplicate groups include historical and current institution aliases; they must not be interpreted as evidence that the underlying institutions are duplicates.
