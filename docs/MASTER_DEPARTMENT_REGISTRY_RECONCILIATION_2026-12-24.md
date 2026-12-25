# Madhya Pradesh Department Registry Reconciliation — 24 December 2026

**Project:** MP GovAI Opportunity Observatory  
**Registry status:** Partial evidence crosswalk delivered; legal master still open  
**Canonical repository:** https://github.com/manish91082-coder/mp-govai-opportunity-observatory

## 1. Decision

The e-Service selector, IGOD directory, portal navigation, CAG grouping, High Court reference and Business (Allocation) Rules Schedule are separate source taxonomies. They must not be added, averaged or treated as interchangeable department counts.

The current authoritative master department count remains **null**. This partial crosswalk is **not a legal master count** and does not certify the current legal number of departments. The complete consolidated Government Business (Allocation) Rules Schedule effective as of 24 December 2026 has not yet been obtained and validated against all later GAD orders and commencement clauses.

## 2. Evidence surfaces checked

| Evidence surface | Current observation | Interpretation |
|---|---|---|
| MP e-Service selector | 56 department-related labels; footer says last update 12 Jan 2026 | Service-navigation labels, including legacy labels and a Personnel unit; not a certified legal department roster. |
| IGOD Madhya Pradesh Departments | 54 results; page last updated 24 Dec 2026 | Directory taxonomy only; not a GAD legal master. |
| MP Government navigation | 47 visible department links | Curated portal navigation, not a complete administrative roster. |
| High Court reference | 47 Secretariat Departments described on 20 May 2025 | Dated judicial description; not the December 2026 consolidated Schedule. |
| CAG grouping | 55 departments in FY2022–23 report context | Audit/reporting grouping with tax-related administrative grouping; not a current legal count. |
| Gazette No.369 | 48 numbered Schedule amendment clauses touching 48 headings | Partial amendment of existing allocation entries, not 48 department creations or a complete department list. |
| Official Government Press Gazette search page | Search interface observed; page says last updated 23 Dec 2026 | Official document-discovery route only. No individual Gazette PDF, API/export or unattended-access permission is established by this observation. |

The official Gazette search page is registered as `SRC-MP-GOVTPRESS-GAZETTE-SEARCH-PORTAL`, with evidence claim `CLM-MP-GOVTPRESS-GAZETTE-PORTAL-OBSERVED-2026-12-24`. It remains disabled and manual-review-only.

## 3. Partial reconciliation of 56 selector labels

The new `data/department_schedule_registry_crosswalk.json` contains exactly one record for each e-Service selector label.

| Reconciliation group | Labels | Interpretation |
|---|---:|---|
| Direct selector-to-No.369 Schedule candidate matches | 47 | Exact candidate IDs map to one of the 48 No.369 amendment rows. |
| PHME legacy aliases | 2 | Public Health and Family Welfare and Medical Education labels map to one PHME canonical candidate. The 48th No.369 heading is PHME, not a separate selector label. |
| Other partial Schedule headings | 3 | Energy (No.280), BGTRR (No.317), and Parliamentary Affairs (No.157). Each remains first-page/partial-document evidence. |
| Animal Husbandry historical heading | 1 | No.279 first-page heading observed; reported 2026 rename remains pending formal GAD/Gazette notification and commencement. |
| No direct match in the reviewed amendment subset | 2 | Forest and Panchayat & Rural Development. This is not evidence of absence from the complete Schedule or Government. |
| Possible functional unit, not counted as department | 1 | General Administration Department – Personnel; separate departmental status needs current GAD confirmation. |
| **Total selector labels** | **56** | Every label is accounted for without asserting a final legal count. |

The 53 mapped selector labels point to 52 distinct Schedule-heading candidate identities because the two PHME legacy labels point to one canonical candidate. Across reviewed amendment records, 52 distinct Schedule-heading candidates are now represented. This is **not** a claim that Madhya Pradesh has exactly 52 departments.

## 4. Entity registry work delivered

- All 48 candidate identities appearing in the Gazette No.369 amendment matrix are now represented in `data/entities.json`.
- 42 of these were new candidate entity records; six were already present.
- All 42 additions remain `canonical_candidate`, `officially_reported`, with `effective_from=null`.
- The 47 direct selector rows remain `directory_candidate` in `data/departments.json`; Schedule evidence does not promote them to verified master entities.
- The two PHME alias rows continue to point to `MP-DEPT-HEALTH_MEDICAL`.
- The reported 2026 Cow Husbandry/Animal Husbandry rename remains separate and provisional; the 2024 No.279 Schedule heading is not silently rewritten.
- Forest and Panchayat remain directory candidates pending a complete Rules Schedule and current GAD identity evidence.
- GAD Personnel remains a possible functional unit under the GAD candidate; it is not converted into a department entity.

## 5. Legal and evidence limitations

1. The No.369 text is complete in the archive-rendered extract (528 lines; printed pages 737 and 738(1)–738(26)), but the original Government Press PDF and checksum are not yet verified.
2. No separate commencement clause is visible in the reviewed No.369 text. No `effective_from` date is asserted.
3. Gazette Nos.279, 280, 317 and 157 are first-page-only observations in this evidence set. The remainder of each Schedule amendment and commencement must be retrieved before treating the document as complete.
4. Gazette No.30 page 59 and the official PHME administrative report strongly correlate to one merger/name-change instrument; exact reference formatting and the original signed PDF remain pending.
5. Gazette No.372 is a Rule 4 ministerial charge/portfolio instrument, not a department Schedule amendment. Portfolio assignments remain separate from legal entity identity.
6. A Schedule allocation entry establishes allocation-of-business evidence, not an individual signatory, current HOD, directorate chain, office chart, current operational process or verified digital workflow.

## 6. Next execution sequence

1. Use the official Government Press Gazette search page to retrieve original PDF bytes for Gazette No.369, No.30 and priority amendments. Record original URL, download date, page count, hash/checksum, printed page range and any commencement clause.
2. Obtain the complete current consolidated Government Business (Allocation) Rules Schedule as of 24 December 2026 and reconcile every Schedule heading against the 56 selector candidates and additional official entity sources.
3. Resolve Forest and Panchayat identities and confirm whether Personnel is a GAD branch/unit or a separately constituted entity.
4. Obtain the formal 2026 notification for the Cow Husbandry/Animal Husbandry rename and the Stores Purchase/Service Procurement Rules allocation decision; retain Cabinet approvals as pending until publication and commencement are proven.
5. Only after the legal master is established, reconcile IGOD attached offices/directorates/boards/PSUs and other public institutions to legal parentage, ownership, reporting, audit grouping and geographic jurisdiction as separate edge types.

**No procurement source was enabled, no Government request was sent, no current legal department total was asserted, and no directory label was promoted to a verified master solely from a search result.**


### Official Gazette portal access-policy review — 24 December 2026

The official Government Press [Terms of Use](https://govtpress.mp.gov.in/terms-of-use) and [Hyperlink Policy](https://govtpress.mp.gov.in/hyperlink-policy) pages were inspected. Both returned only the statement that information would be shared soon and displayed a last-updated date of 15 November 2018. No operative unattended-download, public API/export or bulk-access conditions were published on those reviewed pages.

This does not establish that automated access is either permitted or prohibited. It means permission is **not established**. Keep the Gazette search portal registered but disabled/manual-review-only; use individual public document links with human review and seek written clarification before any unattended retrieval.


## 7. Legal-source chronology correction and historical Forest lead — 25 December 2026

**06 October 2023 is the indexed compilation cut-off, not a proven original promulgation date.** The third-party Acts & Rules entry describes the Business (Allocation) Rules as compiled till that date. Its Google Drive preview displayed Loading / Sign in; PDF bytes were not retrieved. Do not claim the compilation is an authenticated complete current Schedule.

**Separate Rule 4 ministerial charge instrument — 30 December 2023.** Gazette No.372 (04 Dec 2026) directly refers to GAD notification GAD-4-0002-2023-GAD-I-01(GAD)-1696 dated 30 Dec 2023, says it is partially modified, and expressly invokes Rule 4 for ministerial charge assignment. A third-party Gazette index lists Gazette No.396 dated 30 Dec 2023 with a ministerial assignment title. This is a probable issue-level match, not verified from the original No.396 PDF. It remains in the separate Rule 4 portfolio layer, not the Rules Schedule amendment chain.

**Historical Forest lead.** A third-party index records a GAD circular dated 04 Sep 2014, reference F 1-06/2014/एक(1), titled as the merger of Bio-Diversity Department into Forest Department and Bio-Technology Department into Science & Technology, and says the Work Allocation Rules were amended through Extraordinary Gazette No.378 dated 25 Aug 2014. This is a historical lead only. It does not prove the exact 2023 consolidated Schedule heading, commencement or current legal entity status. Forest remains unresolved and its canonical entity ID remains null.

**Panchayat & Rural Development remains unresolved.** No equivalent allocation-rule instrument was established in this review. e-Service and IGOD records remain directory candidates only, not proof of legal Schedule placement.

Current consolidated Schedule as of 25 Dec 2026: not verified. Authoritative legal department count: null.


## 8. Gazette issue-metadata refinement — 25 December 2026

### Gazette No.378 — exact issue listing, operative wording unresolved
The third-party Gazette issue detail page identifies No.378 dated 25 August 2014, General Administration Department, with the title “Amendment in Madhya Pradesh Government Business (Allocation) Rules — Omission of Biodiversity and Biotechnology Department”. Its embedded Google Drive file is named `1410665432-2014-08-25-378.pdf`. The preview returns Loading / Sign in; the actual PDF remains unread.

A separate third-party GAD circular index dated 04 September 2014, reference F 1-06/2014/एक(1), describes the matter as Biodiversity Department merger into Forest Department and Bio-Technology Department merger into Science & Technology. These are two distinct metadata descriptions. The “omission” title alone does not establish where the functions were reallocated or the exact legal operation. Do not silently reconcile them. The original No.378 PDF and circular are still required.

**Effect on Registry:** Forest now has a historical allocation-rule lead with issue number/date/title and the embedded filename, but its current 2023 Schedule match remains unresolved, `canonical_entity_id=null`, and no current legal parentage is inferred.

### Gazette No.396 — issue metadata confirmed, original issue unread
The Gazette No.396 detail page identifies date 30 December 2023 and a title concerning departments/items of business assigned to the Chief Minister, Deputy Chief Minister, Ministers and Ministers of State. Its embedded file is named `2023-12-30-Ex-396_compressed.pdf`. Gazette No.372 dated 04 December 2026 independently cites GAD notification GAD-4-0002-2023-GAD-I-01(GAD)-1696 dated 30 December 2023 and explicitly invokes Rule 4.

The issue-level No.396 metadata is confirmed from the third-party catalogue, and the No.372 Rule 4 cross-reference is visible in the archive-rendered Gazette text. Since the original No.396 PDF is unread, do not claim the exact notification number has been read from No.396 itself. This remains a Rule 4 ministerial-charge record in `related_but_distinct_orders`, not a Schedule amendment.

### File-access outcome
Both embedded files open to Google Drive previews showing Loading / Sign in. The actual PDF bytes were not retrievable in this run. No legal operative text, commencement clause, checksum or page span is asserted from those files.


## 10. Official Government Press Acts & Rules archive route — 25 December 2026

The official Government Press website sitemap identifies a dedicated Acts & Rules archive at https://govtpress.mp.gov.in/rules, separate from its Gazette search interface at https://govtpress.mp.gov.in/gazette. The Rules page displays title-search controls and a footer Last Updated: 08 Jul 2025.

The page was inspected on 25 Dec 2026. The public indexed rendering did not expose a submitted exact-title search result for the Business (Allocation) Rules. Therefore:
- the official archive route is confirmed;
- no individual Business (Allocation) Rules record or PDF is claimed as retrieved;
- the 08 Jul 2025 footer is a page-level update date, not proof of document absence or non-current status;
- the archive remains disabled/manual-review-only.

**Exact title-search terms:** मध्यप्रदेश शासन कार्य (आवंटन) नियम; Government Business (Allocation) Rules; कार्य आवंटन नियम.

Use /rules for the 06 Oct 2023 compilation entry and /gazette separately for original Gazette Nos.378/2014 and 396/2023. For any returned file, record the title, document/issue date, file URL, byte length, page count, SHA-256, operative clauses, printed page span and commencement. Do not infer absence from an unsubmitted/empty initial page and do not enable unattended access without permission.


## 11. Gazette No.309/2025 — official departmental nomenclature references, not Schedule proof

A reproduced text of Madhya Pradesh Gazette (Extraordinary) No.309, dated 11 November 2025, issued by the Forest Department, carries notification `FOR/5/0003/2024-Sec-2-10 (FOR)`. It amends Rule 9 of the Madhya Pradesh Biological Diversity Rules, 2004 and also amends the 11 April 2005 State Biodiversity Board notification.

The reproduced provisions:
- name the Additional Chief Secretary / Principal Secretary, Government of Madhya Pradesh, **Panchayat and Rural Development Department** in the ex-officio membership list under the amended Rule 9; and
- replace the Chairperson entry in the State Biodiversity Board notification with the Additional Chief Secretary / Principal Secretary, Government of Madhya Pradesh, **Forest Department**.

The instrument therefore provides a dated Gazette-level reference to both department names in operative Government text. It strengthens the evidence that the labels are not merely portal-generated names.

**What it does not establish:** it is not a Business (Allocation) Rules amendment. It does not prove the departments' exact Rule 2/Rule 3 Schedule heading, Schedule serial, original creation date, legal commencement, current HOD chain or an authoritative department count. The source is an archive mirror reproducing Gazette text; the original Government Press PDF bytes/checksum were not retrieved in this increment.

### Registry treatment

- Added source `SRC-MP-GAZETTE-FOREST-PANCHAYAT-REFERENCE-2025-11-11-309`.
- Added claim `CLM-MP-GAZETTE-FOREST-PANCHAYAT-REFERENCE-2025-11-11-309`.
- Linked the claim to both selector candidates in `data/departments.json` and both rows in `data/department_schedule_registry_crosswalk.json`.
- Both selector records remain `directory_candidate`; their `classification_status` remains pending GAD reconciliation.
- Both legal Schedule crosswalk rows remain `unmatched_in_reviewed_amendment_ledger`; `canonical_entity_id`, Schedule heading, Gazette No.369 number and `effective_from` remain null.
- Source/claim counts: 143 / 167.

**Next legal evidence step:** use the 2025 Gazette reference to trace the State Biodiversity Board's underlying 2005 notification and department/board administrative relationship separately, while continuing the original No.378/2014 and complete 06 Oct 2023 Rules Schedule retrieval. Do not transform a board membership reference into a Schedule match.


## 12. MPSBB statutory Board and Forest Department relationship — 25 December 2026

### Evidence and chronology
1. **2004 Rules (distinct instrument):** Government of Madhya Pradesh, Biodiversity & Biotechnology Department, Gazette S.No.562, 17 Dec 2004, Notification `F.1-2/2003/LVII`, issued under Section 63(1) of the Biological Diversity Act, 2002. The NBA-hosted Gazette copy shows Rule 2(c) defining the Board as the Madhya Pradesh State Biodiversity Board established under Section 22. Rule 1 says the Rules come into force upon publication in the State Gazette.
2. **2005 Board constitution date:** MPSBB RFP No. MPSBB/2280 dated 04 Oct 2024 says the constitution notification was issued on 11 Apr 2005. Gazette No.309/2025 cites a separate 11 Apr 2005 Board notification `F 1-2-2002-LVII` and modifies the Board composition. The original 2005 notification is not yet retrieved.
3. **Annual Report discrepancy:** NBA Annual Report 2005–2006 page 45 lists MP's State Biodiversity Board establishment notification as `F.1-2/2003/LVII` dated 17 Dec 2004. This is the same number/date as the separate 2004 Rules instrument. Record the table entry as written, but do not merge it with the 11 Apr 2005 notification reference cited by the later RFP and Gazette No.309.
4. **Departmental affiliation:** official 2021 MPSBB BABSC publication identifies the Board as a “Statutory and Autonomous Body of Forest Department, Govt. of M.P.” The 2024 RFP identifies MPSBB together with Forest Department as project implementation and technical-support agencies.

### Canonical graph addition
- Entity `MP-BODY-STATE-BIODIVERSITY-BOARD` added as type `board`, parent `MP-DEPT-FOREST`.
- Forest and Panchayat added as entity candidates only.
- Relationship `REL-MP-FOREST-DEPT-TO-STATE-BIODIVERSITY-BOARD` records the officially reported statutory/autonomous-body relationship.
- The entity is not classified as a Government department or office. No department Schedule match is created.
- Effective date remains null until the original 2005 notification is retrieved and inspected.

### Counts
Sources 147; evidence claims 171; entities 70; institutional relationships 4; offices 1; departments 56; department Schedule crosswalk 56. Forest and Panchayat remain unmatched in the reviewed Business (Allocation) Schedule; legal department count remains null.

### Next work
Retrieve the original Board notification dated 11 Apr 2005, No. F 1-2-2002-LVII, record issue number/pages/operative text/commencement/hash and reconcile the NBA Annual Report table discrepancy. In parallel, continue No.378/2014 and the complete Business (Allocation) Rules Schedule; do not conflate the Biodiversity legal instruments with departmental allocation rules.


## 13. MPSBB constitution effective date corroborated by official publications — 25 December 2026

### 13.1 Effective date
The entity record now sets MPSBB `effective_from=2005-04-11` with status **officially reported**. The date is supported by:
- NBA Annual Report 2008–09, printed p44, section 3.7: State Government constituted MPSBB w.e.f. 11 April 2005.
- MP Forest-hosted official MPSBB Biodiversity Quiz/Leadership Book 2019, printed p33: MP Rules were notified 17.12.2004; Board constitution notification was issued 11 April 2005.
- MPSBB RFP No. MPSBB/2280, 04 Oct 2024, printed p5: constitution notification issued 11 April 2005.
- Gazette No.309/2025: quotes Board notification `F 1-2-2002-LVII` dated 11 April 2005 and says it was published in the MP Extraordinary Gazette on the same date.

The original 2005 Gazette PDF is still not retrieved. Thus the effective date is officially reported, but the exact operative clause, original issue pages and hash have not been independently inspected.

### 13.2 Annual-report reference anomaly
- NBA Annual Report 2004–05, p31: “Chairman: Not yet notified”; its Activities section identifies `F.1-2/2003/LVII` dated 17 Dec 2004 with the 2004 Rules. p20 lists the same reference.
- NBA Annual Report 2005–06, p45: the “State Biodiversity Boards notified the establishment (till March 2006)” table lists `F.1-2/2003/LVII-Bhopal` dated 17 Dec 2004 for MP. This is preserved as a documentary anomaly; the same number/date are the 2004 Rules notification.
- NBA Annual Report 2008–09, p32: its table is explicitly “The following states have notified the SBB rules” and gives `F-1-2-2002-L VII` dated 17 Dec 2004; this is not the Board effective-date statement. Its p44 narrative separately says the Board was constituted w.e.f. 11 Apr 2005.

These old table references are retained as the reports state them, but they are not treated as the original 2005 Board constitution notice.

### 13.3 Canonical model
- `MP-BODY-STATE-BIODIVERSITY-BOARD.effective_from=2005-04-11` (officially reported).
- `original_constitution_notification_retrieved=false`.
- Board-to-Forest affiliation relation `effective_from=null`; affiliation start date is not independently established.
- 2004 Rules remain 17 Dec 2004, `F.1-2/2003/LVII`, Gazette S.No.562.
- 2005 Board constitution notice reference remains `F 1-2-2002-LVII`, 11 Apr 2005, as quoted by Gazette No.309/2025; original PDF pending.

### 13.4 New evidence records
Sources: 150; claims: 174. New sources and claims are in `data/sources.json` and `data/evidence_claims.json` under:
- `SRC-MPFOREST-MPSBB-QUIZ-BOOK-2019` / `CLM-MPSBB-CONSTITUTION-NOTIFICATION-DATE-2005-04-11-BOOK-2019`
- `SRC-NBA-ANNUAL-REPORT-2008-09-MP-SBB` / `CLM-NBA-AR-2008-09-MPSBB-EFFECTIVE-DATE-2005-04-11`
- `SRC-NBA-ANNUAL-REPORT-2004-05-MP-SBB` / `CLM-NBA-AR-2004-05-MP-SBB-CHAIRMAN-NOT-YET-NOTIFIED-RULES-REFERENCE`

### 13.5 Next legal task
Obtain original Gazette Extraordinary of 11 Apr 2005 and inspect notification `F 1-2-2002-LVII`, including operative text, commencement and printed pages. Continue original Gazette No.378/2014 and full current Business (Allocation) Schedule independently; the MPSBB determination does not resolve Forest/Panchayat Schedule placement.


## 14. MPSBB effective-date reconciliation accepted — 25 December 2026

MPSBB `MP-BODY-STATE-BIODIVERSITY-BOARD` now records `effective_from=2005-04-11` with an officially reported status, supported by converging official sources:
- NBA Annual Report 2008–09, printed p44, section 3.7: constituted w.e.f. 11 Apr 2005.
- Official MP Forest-hosted MPSBB Biodiversity Quiz/Leadership Book 2019, printed p33: Rules notified 17.12.2004; Board constitution notification issued 11 Apr 2005.
- Official MPSBB RFP No. MPSBB/2280 dated 04 Oct 2024, printed p5: notification regarding constitution issued 11 Apr 2005.
- Gazette No.309/2025 quotes original notification F 1-2-2002-LVII dated 11 Apr 2005, published in the MP Extraordinary Gazette on that date.

The original 11 Apr 2005 Gazette PDF and operative clause have not yet been retrieved; the entity effective date is therefore marked `officially_reported`, not original-document-verified. The Board-to-Forest relationship edge retains `effective_from=null` because the exact start of that affiliation is not separately established.

### Annual-report references correctly separated
- NBA AR 2004–05 p31 records “Chairman: Not yet notified”; its Activities section connects F.1-2/2003/LVII dated 17 Dec 2004 to the 2004 Rules. p20 lists the same reference.
- NBA AR 2005–06 p45 lists F.1-2/2003/LVII-Bhopal dated 17 Dec 2004 in an establishment table; retained as a table anomaly because that reference/date are the Rules notification.
- NBA AR 2008–09 p32 is explicitly a table of states which notified SBB Rules; p44 separately states MPSBB constituted w.e.f. 11 Apr 2005.

### Acceptance
- Sources 150; claims 174; entities 70; relationships 4; offices 1.
- Data commit `d3476ae55c7566e241dc67ea0e911832268cbc08`.
- Corrected test commit `3b5ef41ae6053e86f96f4cdd31ba8e821643932c`.
- Run #430 SUCCESS: 217 tests, dataset validation and JavaScript syntax passed.


## 15. MPSBB correspondence-office address candidate — 25 December 2026

MPSBB Corrigendum No.1, reference `No./MPSBB/RFP/2024/3221`, dated 25 Oct 2024, displays the Board's correspondence address as:
**Makhan Lal Chaturvedi University, Fourth Floor, B-38, Vikas Bhawan, Zone-1, M.P. Nagar, Bhopal-462011.**

The NBA Madhya Pradesh Board profile separately labels **E-Block, Ground Floor, Wan Bhawan, Tulsi Nagar, Bhopal-462003** as “Secretary Address”. The profile rendering has no visible last-updated date.

The canonical dataset now contains one office candidate `MP-OFFICE-STATE-BIODIVERSITY-BOARD-CORRESPONDENCE`, using the Board-issued Vikas Bhawan correspondence address. The NBA Wan Bhawan address is retained as a separate directory-reported address observation. This is not evidence of two current physical offices, a relocation or closure, and not a Gazette Schedule-listed office. No office establishment/effective date is inferred.

Timeline observation `MPSBB-TL-2024-10-25-CORRIGENDUM-CORRESPONDENCE-ADDRESS` records the 25 Oct 2024 Board-letterhead snapshot with `formal_office_establishment=false` and `immediate_effect=null`.

Sources 152; claims 176; offices 2; office identity timeline 15. Run #435 SUCCESS (219 tests; data validator and JavaScript syntax passed).


## 16. Finance Department five-directorate HOD graph — 25 December 2026

The official DoPPFI website identifies DoPPFI as an HOD office under Finance and states that Finance is the administrative department controlling five Directorates: Treasuries and Accounts; Financial Management and Information System; Institutional Finance; Local Fund and Audit; and Pension Provident Fund and Insurance. The page footer states Last Updated 12 Dec 2024. Source `SRC-MP-FINANCE-DOPPFI-ABOUT-US`; claim `CLM-MP-FINANCE-FIVE-DIRECTORATES-OFFICIAL-2024`.

Five directorate candidates and five Finance-to-directorate administrative-control relationships have been added. IDs: `MP-HOD-FINANCE-DTA`, `MP-HOD-FINANCE-DFMIS`, `MP-HOD-FINANCE-DIF`, `MP-HOD-FINANCE-LFA`, `MP-HOD-FINANCE-DOPPFI`. Effective dates remain null. Current 2026 organogram, formal establishment instruments and incumbents are unverified.

IGOD Finance category snapshot (24 Dec 2026) lists Institutional Finance, DoPPFI and Small Savings/State Lotteries as Directorates; Registrar Firms and Societies as Attached/Subordinated; and Directorate of Treasuries & Accounts plus MP Stock Exchange as Boards/Undertakings. This conflicts with Finance's own 2024 list (which includes DTA but not Small Savings). DFMIS and Local Fund and Audit are not shown in the Finance IGOD child categories reviewed. Preserve the discrepancy and do not infer legal form from directory taxonomy.

Acceptance: entities 75; relationships 9; sources 153; claims 178. GitHub Actions Run #437 SUCCESS; 220 tests, dataset validation and JS syntax passed.
