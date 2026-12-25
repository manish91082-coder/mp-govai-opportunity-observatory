# Madhya Pradesh State Biodiversity Board — Institutional Identity Reconciliation

**Date:** 25 December 2026  
**Project:** MP GovAI Opportunity Observatory  
**Workstream:** Phase 1 — Master Government Entity Registry  
**Status:** Board entity and Forest affiliation recorded as officially reported; original 11 April 2005 notification pending.

## 1. Decision

Add the Madhya Pradesh State Biodiversity Board (MPSBB) as a separate statutory Board node in the statewide institutional graph, linked to the Forest Department based on the Board's own official publication. Do not classify it as a department or office. Keep its `effective_from` null until the original constitution notification is retrieved.

## 2. Evidence

### A. Official MPSBB publication, 2021
The MP Forest Department-hosted BABSC publication carries the cover statement:

> Statutory and Autonomous Body of Forest Department, Govt. of M.P.

Source: https://mpforest.gov.in/mpsbb/Publication/BABSC.pdf  
Evidence claim: `CLM-MPSBB-STATUTORY-AUTONOMOUS-BODY-FOREST-2021`

This is strong evidence of the Board's official self-described institutional affiliation.

### B. Official MPSBB RFP, 04 October 2024
RFP No. `MPSBB/2280`, dated 04.10.2024, states on printed page 5:
- MPSBB along with MP Forest Department is the Project Implementation Agency for the Biodiversity Park.
- MPSBB and the Forest Department are technical-support agencies.
- The Board was constituted under the Biological Diversity Act, 2002 and the constitution notification was issued on 11 April 2005.
- The Board's functions are regulatory and advisory for conservation, sustainable use and equitable benefit sharing.

Source: https://www.mpforest.gov.in/mpsbb/Latestnews/RFP.pdf  
Evidence claim: `CLM-MPSBB-CONSTITUTION-NOTIFICATION-DATE-2005-04-11-RFP`

The RFP does not reproduce the original constitution notification or give its notification number.

### C. Original Madhya Pradesh Biological Diversity Rules, 2004
The NBA-hosted Government of Madhya Pradesh Gazette copy shows:
- Gazette S.No.562, 17 December 2004.
- Issuing department: Biodiversity & Biotechnology Department.
- Notification No. `F.1-2/2003/LVII`.
- Made under Section 63(1) of the Biological Diversity Act, 2002.
- Rule 2(c) defines the Board as the Madhya Pradesh State Biodiversity Board established under Section 22.

Source: https://www.nbaindia.nic.in/sites/default/files/2026-09/Madhya-Pradesh-Biological-Diversity-Rules-2004-%28English%29.pdf  
Evidence claim: `CLM-MP-BIOLOGICAL-DIVERSITY-RULES-2004-NOTIFICATION-2004-12-17`

This is the 2004 Rules notification, not the later 11 April 2005 Board notification.

### D. Gazette No.309, 11 November 2025
The reproduced text of Forest Department notification `FOR/5/0003/2024-Sec-2-10 (FOR)` cites notification `F 1-2-2002-LVII` dated 11 April 2005 and amends its Board-composition entries:
- Forest Department ACS/PS is named as Chairperson.
- Panchayat and Rural Development Department ACS/PS is listed as an ex-officio member.

Source: https://egazette.servantsofknowledge.in/details/in.gazette.madhya.2025-11-11.309.Extraordinary/  
Evidence claim: `CLM-MP-GAZETTE-FOREST-PANCHAYAT-REFERENCE-2025-11-11-309`

The original Government Press PDF for No.309 was not retrieved in this increment; the source is an archive-mirror reproduction.

### E. NBA Annual Report 2005–2006 reference discrepancy
Page 45 of the NBA Annual Report lists the MP State Biodiversity Board establishment notification as `F.1-2/2003/LVII-Bhopal`, dated 17 December 2004.

Source: https://nirantar.moef.gov.in/reports_docs/20240531_133322.pdf  
Evidence claim: `CLM-NBA-AR-2005-06-MP-SBB-ESTABLISHMENT-REFERENCE-2004-12-17`

This is the same reference and date that the Government of India-hosted Rules PDF identifies for the 2004 Biological Diversity Rules. The annual-report table entry therefore conflicts with the 2024 RFP and No.309/2025 references to a distinct Board constitution notification on 11 April 2005, `F 1-2-2002-LVII`.

**Resolution:** record what the annual report says, but do not infer that the 2004 Rules notification and 2005 Board constitution notification are identical. Original 2005 notice remains required.

## 3. Canonical data model changes

- `data/entities.json`: added Forest and Panchayat as department candidates, plus MPSBB as a separate `board` entity.
- MPSBB entity ID: `MP-BODY-STATE-BIODIVERSITY-BOARD`.
- MPSBB `parent_entity_id`: `MP-DEPT-FOREST`.
- `data/relationships.json`: added `REL-MP-FOREST-DEPT-TO-STATE-BIODIVERSITY-BOARD` with relationship type `statutory_autonomous_body_of`.
- The existing Gazette No.309 claim now also references the MPSBB Board entity.
- MPSBB `effective_from` remains null; 11 April 2005 is stored as a reported constitution-notification date, not a verified effective date.
- Forest and Panchayat remain `directory_candidate` / pending GAD Schedule reconciliation. No department Schedule crosswalk entry is promoted.

## 4. Current counts and CI

| Registry | Before | After |
|---|---:|---:|
| Sources | 143 | 147 |
| Evidence claims | 167 | 171 |
| Entities | 67 | 70 |
| Institutional relationships | 3 | 4 |
| Offices | 1 | 1 |
| Department selector labels | 56 | 56 |
| Department Schedule crosswalk rows | 56 | 56 |

Data commit: `d5e2284c48a3cd385e312dd6bc9e09a0429a2091`  
Test correction commit: `03121718634fde5610c99a712ced6423093ea65e`  
GitHub Actions Run #425: SUCCESS; 216 tests passed, dataset validation and JavaScript syntax checks passed.

## 5. Exact next legal action

Retrieve the original notification dated 11 April 2005, `F 1-2-2002-LVII`. Record its Gazette number, printed pages, complete operative text, issuer, commencement and SHA-256. Compare it against the Annual Report's 2004 Rules reference without merging the instruments.

Continue the separate Business (Allocation) Rules workstream: original Gazette No.378/2014 and the complete current Schedule remain outstanding. Neither the MPSBB Board's Forest affiliation nor the Board composition reference proves Forest's current Business Allocation Schedule placement.
