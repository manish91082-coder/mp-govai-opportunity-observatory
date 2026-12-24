# IGOD directory-to-entity crosswalk — first strict pass

**Snapshot:** 24 December 2026  
**Input:** 136 raw IGOD category memberships and the current 67-record entity candidate registry.  
**Purpose:** expose possible identity links without merging directory labels into legal or organisational entities.

## Method

The first pass compares each IGOD display name only against an entity's registered `aliases` after deterministic Unicode normalization, case folding, punctuation-to-space conversion and whitespace normalization. It does not use fuzzy similarity, token overlap, website domain, category membership or guessed parentage.

The match is a review lead, not a legal determination. The crosswalk stores one row for every raw directory membership. Every row explicitly keeps automatic merge, legal-form inference and parent-relationship inference set to false.

## Result

- Raw IGOD memberships: **136**
- Existing entity candidate records: **67**
- Exact entity-name matches: **0**
- Exact registered-alias matches: **1**
- No safe name match: **135**

The single alias match is the IGOD label **Principal Revenue Commissioner, Madhya Pradesh**, against the registered alias of `MP-HISTORICAL-OFFICE-PRINCIPAL-REVENUE-COMMISSIONER`. That registry entity is marked as a historical office component integrated into the Commissioner, Land Records and Settlement (CLRM) reorganisation. The IGOD display does not establish that the current listing is the same continuing legal/administrative unit. Keep it as a historical-alias review item only.

## Interpretation guardrails

1. “No safe name match” means only that this strict name/alias method found no candidate. It does not mean the organisation is unrelated to a department.
2. Never merge two rows because names look similar or because they share a website domain.
3. Record parent, subordinate unit, jurisdiction, ownership/shareholding, audit grouping and digital-service relationships as separate edge types.
4. A portal/application may be operated by an entity without being a legal entity itself.
5. Verify current establishment, renaming, merger, abolition and effective-date status against primary GAD, statutory, Gazette or audited records before promoting any candidate.

## Next manual review queue

1. Historical Principal Revenue Commissioner alias versus the current IGOD directory listing and the CLRM 2025 reorganisation.
2. Category labels likely to be offices, missions, portals or geographic offices rather than independent organisations.
3. Board/undertaking/PSU labels where the corporate legal form and state ownership/shareholding need MCA, statute, annual report or government order evidence.
4. University, academy and statutory-body rows where parent department, autonomy and governing statute need primary evidence.
