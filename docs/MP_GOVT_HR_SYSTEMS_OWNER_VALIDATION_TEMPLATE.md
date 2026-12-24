# MP Government HR and Attendance Systems - Owner Validation Request (Draft Only)

**Status:** Draft prepared; not sent  
**Priority:** P1 - cross-system boundary validation  
**Research checkpoint:** 24 December 2026

## Purpose

The Observatory is mapping existing Government of Madhya Pradesh internal employee workflows before identifying any automation or AI proposal. Public material now describes separate, potentially overlapping capabilities in eHRMS, SARTHAK, eMANDI HR/Payroll, MandiBoard Upasthiti, SPARROW APAR/IPR and generic eOffice eServiceBook/PIMS/eLeave references. These are not treated as one HR platform, and no shared employee population or system-of-record has been assumed.

The eHRMS public page and its video-manual index both display Last Updated: 25 July 2022; the historical manual index lists attendance, leave, orderbook and employee/service-book functions. NeGD India Stack Local names MPSEDC as eHRMS implementing agency. It also describes SARTHAK as MPSEDC-developed and MPSEDC-implemented, reporting about 1.10 lakh active users, 55 districts and 1,090+ government offices; its page supplies no metric cutoff and does not identify actual connected HRMS products. The MandiBoard Upasthiti manual displays 06/09/2024 and credits MPSC NIC (Bhopal) as developer. NIC's September 2026 eMANDI profile says the Mandi Board Upasthiti App was rolled out in Division and Technical Wings.

SPARROW's NIC MP page footer displays 04.12.2026 and its body reports 10 departments without stating the metric cutoff. A separate Assembly transcript dated 23 February 2026 reports 26 departments and about 34,000 ACR submitters but is marked uncorrected/not for publication. The two measures are not reconciled.

## Relationship records to validate

- SYSREL-EHRMS-EMANDI-HR-OVERLAP-2026-12
- SYSREL-EHRMS-EOFFICE-PIMS-OVERLAP-2026-12
- SYSREL-EHRMS-SPARROW-APAR-BOUNDARY-2026-12
- SYSREL-EHRMS-SARTHAK-ATTENDANCE-OVERLAP-2026-12
- SYSREL-EMANDI-MANDIBOARD-UPASTHITI-IDENTITY-2026-12
- SYSREL-SARTHAK-MANDIBOARD-UPASTHITI-ATTENDANCE-2026-12
- SYSREL-EHRMS-DEPARTMENT-ENQUIRY-IDENTITY-2026-12

These are possible functional or product-scope overlaps only. They do not prove duplicate data, exact application identity, shared employee cohorts, production use or live integration.

## Proposed request

To the authorised administrative, process and technical owners of eHRMS, SARTHAK, eMANDI, MandiBoard Upasthiti, SPARROW and eOffice:

Please provide a current, role-level and aggregate-only capability and responsibility map to prevent duplicate procurement or disruption of existing government systems.

1. **Separate institutional roles:** For each system, identify the policy owner, administrative owner, competent process owner, application owner, developer, implementation agency, host/operator, support agency, data controller and system-of-record owner. Please distinguish DoST, MPSEDC, CoE/MAP_IT, NIC MP/MPSC NIC, MPSAMB and participating line departments. A developer or implementing agency must not be presumed to be the policy owner or data controller.
2. **Current deployment:** Current version/release, departments/entities, office categories and employee cohorts covered by eHRMS, SARTHAK, eMANDI HR/Payroll, MandiBoard Upasthiti and SPARROW. Include as-of date and denominator for all counts.
3. **SARTHAK scope and interfaces:** NeGD reports about 1.10 lakh users, 55 districts and 1,090+ offices, with API-based HRMS integration capability. Which HRMS products are actually connected, including whether MP eHRMS is among them? Which departments, boards, corporations, field formations or Mandi entities are included in those counts?
4. **eHRMS attendance module:** Is the attendance module shown in the historical eHRMS video manual currently deployed and used by any entities? Does it remain a standalone eHRMS workflow or feed into SARTHAK? Which application is authoritative for an attendance event, correction, exception and final attendance statement?
5. **MandiBoard Upasthiti identity:** Is the eAnugya-hosted MandiBoard Upasthiti app manual (MPSC NIC Bhopal; displayed update date 06/09/2024) the exact application referred to by NIC's September 2026 eMANDI profile as rolled out in Division and Technical Wings? Please confirm application ID, current version, office coverage, process owner and integration with eMANDI HR/Payroll or SARTHAK.
6. **Employee cohort boundaries:** Are MPSAMB, Mandi Board, APMC, Sub-APMC and technical/divisional Mandi staff included in eHRMS, SARTHAK, MandiBoard Upasthiti, eMANDI HR, or more than one system? Provide category-level counts only, with denominator and as-of date.
7. **System-of-record matrix:** Identify the authoritative application and responsible office for employee master, service book, leave, transfer, attendance event, correction/regularisation, tour/activity, appraisal/APAR/ACR, payroll and IPR. Distinguish data storage from workflow references or reporting copies.
8. **Approval and exception paths:** At role-family level only, describe joining/exit, service-book update, leave, attendance correction/remote attendance, tour entry, payroll preparation and APAR submission/review. Include maker-checker, approval, exception and escalation boundaries; do not provide actual personnel examples.
9. **Integration and lineage:** Which systems exchange fields/events today? For each approved interface, identify the field categories, direction, system-of-record, API owner, authentication model and permitted purpose. Do not share private endpoints, keys or production credentials.
10. **SPARROW/APAR discrepancy:** The NIC MP page footer is 04.12.2026 and the text reports 10 departments without a metric cutoff; the 23 Feb 2026 Assembly transcript reports 26 departments and about 34,000 ACR submitters and is uncorrected/not for publication. Please clarify the definition, population and measurement period behind each figure and provide a current authorised aggregate measure if available.
11. **Data governance:** State data classifications, role permissions, retention, audit logs, encryption, incident response, privacy restrictions and the lawful basis/necessity controls for GPS, photographs, selfie/eye-blink or other biometric-like processing. Clarify employee notice, alternatives, remote attendance exceptions and deletion/retention.
12. **Existing and planned work:** Identify funded upgrades, current procurements, replacement programs, integrations, security audits and native capabilities that make a new AI/software proposal duplicative.
13. **Validation contact:** Identify an authorised office/role for follow-up. Role/office channel is sufficient; no employee personal contact is requested.

## Privacy and security boundaries

This research does **not** request or accept:
- employee names, IDs, personal phone/email, Aadhaar, PAN, home addresses, family/nominee details or dates of birth;
- salary, bank, payroll transaction values, APAR/ACR ratings or narratives, property-return contents, confidential notesheets or service-book documents;
- selfie images, face/eye templates, biometric identifiers, GPS trails, precise employee locations, attendance logs/timestamps or device identifiers;
- passwords, OTPs, cookies, DSC keys, Aadhaar eSign data, private API endpoints/secrets or authenticated access;
- source code, internal network diagrams, private contracts or employee-level exports.

Only public documentation and owner-authorised aggregate / role-level process information should be used. No production integration, biometric processing, employee-record extraction or live workflow action is requested.

## Acceptance gates

No HRMS, service-book, leave, attendance, appraisal, payroll or employee-tracking replacement; no AI copilot; no biometric/location analytics; no integration design; no cost/savings estimate; and no verified opportunity will be approved until:
- current policy/process/application owner and operator roles are distinguished;
- workforce and office populations are mapped without employee-level data;
- the system-of-record and data lineage are confirmed for each domain;
- current SOPs, exception paths and native module functions are reviewed;
- approved interfaces, security controls, retention and privacy safeguards are documented;
- a measurable, owner-confirmed internal-workforce gap is evidenced.

No duplicate service-book, leave or appraisal application will be proposed before existing module and system-of-record boundaries are confirmed. If native systems already meet the need, or the employee cohorts are distinct, close the candidate as no-build rather than inventing a shared platform.

**External contact status:** not contacted.  
**Approved to send:** no.  
**No Government communication has been sent.**


## Additional eHRMS and Department Enquiry validation

The Social Justice Directorate signed letter dated 03 Feb 2026 reports 640 eHRMS registrations across 52 districts and one FY 2025-26 annual property declaration upload from Panna by that date. Please validate the workforce denominator, date window and current usage. Do not use this one property-return upload as an ACR count.

The separately named Department Enquiry System is publicly documented under hrms.mp.gov.in/s_a_p/DE/ and its footer credits CoE MPSEDC. It describes disciplinary case files, hearings, witnesses/evidence, final decisions/orders and pending-case tracking. Please confirm whether it is a module, companion app or separate application from eHRMS; establish the current legal record custodian, data-controller, retention/legal-hold authority and access boundary. The shared domain does not prove a shared database.

The official CPCT portal reproduces a DoST order stating that MAP_IT projects and mandates were transferred to MPSEDC on 08 Feb 2021; the original signed order is still required. Please distinguish legacy branding from current developer, implementer and operator responsibilities.
 
## Separate statutory validation track: CCA Rules 1966 Rule 30A

The Department Enquiry System/Rule 30A compliance request is maintained separately at docs/DEPARTMENTAL_ENQUIRY_RULE_30A_COMPLIANCE_VALIDATION.md and in owner queue SYS-OWNER-VALIDATION-DE-CCA-RULE30A-2026-12. It is not a Government communication and remains not_contacted / draft_not_sent / approved_to_send=false.

Gazette No.62 dated 09 Mar 2026 adds Rule 30A for a particular department/class and permits electronic processing through a departmental portal. Rule 30 supplies alternative personal, registered/speed post or official-email service modes; Rule 14(7) allows discretionary video-conference appearance by permission of the Inquiring Authority. The Gazette text reviewed does not identify covered classes or name this public portal as their formally designated portal. The original GovtPress PDF and the 16 Mar GAD circular attachment remain retrieval gates.

The dedicated 20-control matrix is data/department_enquiry_compliance_controls.json. The HR-system owner request should not conflate eHRMS and the disciplinary enquiry record. The shared hrms.mp.gov.in host does not prove shared product, SSO, database or record authority.
