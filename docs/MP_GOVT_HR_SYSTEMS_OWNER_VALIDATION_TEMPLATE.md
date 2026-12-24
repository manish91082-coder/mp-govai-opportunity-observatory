# MP Government HR Systems - Owner Validation Request (Draft Only)

**Status:** Draft prepared; not sent  
**Priority:** P1 - cross-system boundary validation  
**Research checkpoint:** 24 December 2026

## Purpose

The Observatory is mapping existing Government of Madhya Pradesh employee and HR workflows before identifying any automation or AI proposal. Public sources describe separate capabilities in eHRMS, eMANDI HR/Payroll/attendance, SPARROW APAR/IPR and eOffice product-suite references. Their current ownership, deployment, employee populations, module boundaries and interfaces are not confirmed.

The eHRMS page states that its content was last updated 25 July 2022. It historically reports deployment in PRD, Civil Supplies Corporation, NHM, Health Directorate and Revenue with more than one lakh employees onboarded. NeGD India Stack Local lists MPSeDC as implementing agency. NIC's September 2026 profile reports eMANDI HR modules in 259 Mandi offices, seven divisions and 13 technical division offices, Payroll for MPSAMB and attendance-app rollout in Division/Technical Wings. NIC MP's SPARROW page last updated 5 February 2025 reports ten departments, while an uncorrected Assembly transcript dated 23 February 2026 reports 26 departments and about 34,000 APAR submitters. Historical Indore eOffice materials reference eServiceBook/PIMS and eLeave as generic suite modules.

These records are not treated as a single HR platform or a current live deployment audit.

## Relationship records to validate

- SYSREL-EHRMS-EMANDI-HR-OVERLAP-2026-12
- SYSREL-EHRMS-EOFFICE-PIMS-OVERLAP-2026-12
- SYSREL-EHRMS-SPARROW-APAR-BOUNDARY-2026-12

These are possible functional overlaps only, not proof of product identity, shared employee populations, duplicate records or live integration.

## Proposed request

To the authorised administrative and technical owners of eHRMS, eMANDI, SPARROW and eOffice:

To prevent duplicate procurement and avoid disrupting existing systems, could the authorised offices provide a current, role-level and aggregate-only capability map covering:

1. **Ownership and operations:** Current policy owner, administrative owner, application owner, implementation agency, host, support provider and data-controller roles for each system. Please distinguish MAP_IT/CoE, MPSeDC, NIC MP, MPSAMB and line-department responsibilities.
2. **Current deployment:** Current version/release date, departments/entities and employee groups covered by eHRMS; current eMANDI HR/Payroll/attendance scope; current SPARROW services; and whether eOffice eServiceBook/PIMS/eLeave modules are deployed anywhere.
3. **Employee population boundaries:** Are MPSAMB, Mandi Board, APMC and Sub-APMC staff in eHRMS, eMANDI HR, both or another system? Please provide category-level counts only, with date and denominator.
4. **Module boundaries:** Which system is the source of record for employee master data, service book, leave, transfer, qualification, appraisal, attendance, payroll and IPR? Please distinguish stored fields from workflow references.
5. **ACR/APAR:** Does eHRMS ACR mean the same record or workflow as SPARROW APAR/PAR, or are they distinct? Please identify current policy terminology, record owner and authorised review route.
6. **Current workflows:** At a role-family level only, describe joining/exit, transfer, leave, service-book updates, attendance correction, payroll preparation/reconciliation and APAR submission/review/closure, including maker-checker and exceptions.
7. **System integration:** Do these systems exchange any fields or workflow events today? If yes, which system is authoritative for each data domain, and what approved interface/export/API exists?
8. **Operational evidence:** Which aggregate indicators may be shared, such as monthly workflow counts, completion bands, returns/rework, ageing buckets, exception categories and system availability? No row-level employee data is requested.
9. **Data governance and security:** What data classes, role permissions, retention, audit logs, encryption, incident response, privacy restrictions and public-disclosure boundaries apply?
10. **Current and planned work:** Are funded upgrades, replacement procurements, integrations or security projects already in progress? Please identify existing capability that makes a new AI/software proposal duplicative.
11. **Validation contact:** Which authorised office/role can validate follow-up process questions? A role/office channel is sufficient; no employee personal contact details are requested.

## Privacy and security boundaries

This research does **not** request or accept:
- employee names, employee IDs, mobile numbers, personal email addresses, Aadhaar, PAN, family/nominee details, dates of birth or home addresses;
- salary, bank, payroll transaction values, APAR/ACR ratings, appraisal narratives, property-return contents, confidential notesheets or service-book documents;
- passwords, OTPs, session cookies, DSC private keys, Aadhaar eSign data, credentials, private API secrets or authenticated access;
- source code, internal network diagrams, private contracts, non-public audit reports or employee-level exports.

Only public documentation and owner-authorised aggregate / role-level process information should be used. No production integration, employee-record extraction or live workflow action is requested.

## Acceptance gates

No shared HRMS, service-book, leave, appraisal, payroll or attendance system; no AI copilot; no integration design; no cost/savings estimate; and no verified opportunity will be approved until:
- current owner/operator and system boundaries are confirmed;
- employee populations and system-of-record map are documented;
- current SOPs, exception paths and native system functions are reviewed;
- security/data-retention and approved integration routes are documented;
- a measurable, owner-confirmed internal-workforce gap is evidenced.

No duplicate service-book, leave or appraisal application will be proposed before existing module and system-of-record boundaries are confirmed. If existing native systems already meet the need, or if populations/modules are distinct, the candidate must be closed as no-build.

**External contact status:** not contacted.  
**Approved to send:** no.  
**No Government communication has been sent.**
