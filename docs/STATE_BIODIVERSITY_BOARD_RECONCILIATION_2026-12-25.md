# Madhya Pradesh State Biodiversity Board — Institutional Identity Reconciliation

**Date:** 25 December 2026  
**Project:** MP GovAI Opportunity Observatory  
**Workstream:** Phase 1 — Master Government Entity Registry  
**Status:** Board entity and Forest affiliation recorded as officially reported; Board effective date now corroborated as 11 April 2005; original 11 April 2005 notification PDF still pending.

## 1. Decision

Maintain the Madhya Pradesh State Biodiversity Board (MPSBB) as a separate statutory Board node in the statewide institutional graph, linked to the Forest Department based on the Board's own official publication. Do not classify it as a department or office. Record `effective_from=2005-04-11` as officially reported by converging Government publications, while retaining `original_constitution_notification_retrieved=false` until the original Gazette is inspected.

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
- MPSBB `effective_from=2005-04-11` is now recorded as officially reported by the NBA 2008-09 Annual Report and official MPSBB publications; original 2005 notice remains unretrieved.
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


## 2F. Additional official date corroboration and annual-report reconciliation

### Official MP Forest-hosted Biodiversity Quiz/Leadership Book, 2019
Printed page 33, section 11.2:
- MP Biological Diversity Rules, 2004 notified 17.12.2004 under Section 63(1).
- Separate sentence: notification regarding constitution of the Board issued on 11 April 2005.

Source: https://mpforest.gov.in/mpsbb/LatestNews/Biodiversity%20English%20Book.pdf  
Claim: `CLM-MPSBB-CONSTITUTION-NOTIFICATION-DATE-2005-04-11-BOOK-2019`

This is a State Forest-hosted Board publication and independently separates the two dates.

### NBA Annual Report 2008–2009
- Printed page 44, section 3.7, says MPSBB was constituted by the State Government **w.e.f. 11 April 2005**.
- Printed page 32 table is titled “The following states have notified the SBB rules”; it lists Madhya Pradesh with `F-1-2-2002-L VII` dated 17.12.04. This is a Rules table, not the Board effective-date statement.

Source: https://nirantar.moef.gov.in/reports_docs/20240531_133100.pdf  
Claim: `CLM-NBA-AR-2008-09-MPSBB-EFFECTIVE-DATE-2005-04-11`

### NBA Annual Report 2004–2005
- Printed page 31 records “Chairman: Not yet notified”.
- The same section's Activities heading cites `F.1-2/2003/LVII` dated 17 Dec 2004 while describing the MP Biological Diversity Rules, 2004.
- Printed page 20 also lists that Rules reference.

Source: https://nirantar.moef.gov.in/reports_docs/20240531_133403.pdf  
Claim: `CLM-NBA-AR-2004-05-MP-SBB-CHAIRMAN-NOT-YET-NOTIFIED-RULES-REFERENCE`

### Conclusion on the date/reference discrepancy
The 2004–05 NBA report is a pre-constitution snapshot and identifies the 2004 Rules notice; the 2008–09 NBA narrative and 2019/2024 MPSBB official publications report constitution on 11 April 2005. Gazette No.309/2025 quotes the separate 11 April 2005 notification No. F 1-2-2002-LVII and says it was published in the MP Extraordinary Gazette on the same date.

Accordingly, MPSBB `effective_from` is now recorded as `2005-04-11` with an **officially reported** status. The original 2005 Gazette PDF has not yet been retrieved, so its full operative wording, exact printed pages and SHA-256 remain pending. The NBA Annual Report 2005–06 p45 row and the 2008–09 p32 Rules-table row remain recorded as documentary table anomalies and are not used to override the converging Board constitution date evidence.


## 6. Accepted CI checkpoint — 25 December 2026

Data/evidence commit `d3476ae55c7566e241dc67ea0e911832268cbc08`; corrected regression-test commit `3b5ef41ae6053e86f96f4cdd31ba8e821643932c`; GitHub Actions Run #430 SUCCESS. All 217 tests passed, dataset validation passed, and JavaScript syntax checks passed. Sources: 150; evidence claims: 174; entities: 70.


## 7. MPSBB correspondence address candidate and NBA directory discrepancy — 25 December 2026

### Board-issued address
MPSBB Corrigendum No.1, reference No./MPSBB/RFP/2024/3221, dated 25 Oct 2024, prints the Board's official letterhead correspondence address as **Makhan Lal Chaturvedi University, Fourth Floor, B-38, Vikas Bhawan, Zone-1, M.P. Nagar, Bhopal-462011**.

Source: https://www.mpforest.gov.in/mpsbb/Latestnews/Corrigendum.pdf  
Claim: `CLM-MPSBB-CORRESPONDENCE-ADDRESS-VIKAS-BHAWAN-2024-10-25`

### NBA directory address
The National Biodiversity Authority's Madhya Pradesh Board profile labels **E-Block, Ground Floor, Wan Bhawan, Tulsi Nagar, Bhopal-462003** as “Secretary Address”. No page-level update date is displayed.

Source: https://www.nbaindia.nic.in/index.php/node/422?language_content_entity=en  
Claim: `CLM-NBA-MP-SBB-SECRETARY-ADDRESS-WAN-BHAWAN`

### Decision
The canonical office registry stores one candidate correspondence-office entry at the address printed on the Board's own 25 Oct 2024 corrigendum. The NBA address is retained as an unreconciled, separate directory observation. It is not assumed to be a second physical office, a current relocation, or a predecessor address.

No office establishment/effective date is asserted. The timeline event is an address observation only with `formal_office_establishment=false` and `immediate_effect=null`. No named officer or personal contact details have been stored.

### Counts and validation
Sources 152; claims 176; entities 70; institutional relationships 4; offices 2; office timeline observations 15. Run #435 SUCCESS; 219 tests passed plus data validation and JavaScript syntax.
