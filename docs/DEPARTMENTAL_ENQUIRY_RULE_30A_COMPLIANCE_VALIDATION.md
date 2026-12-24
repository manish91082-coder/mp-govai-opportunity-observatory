# Departmental Enquiry System — CCA Rule 30A Compliance Validation (Draft Only)

**Priority:** P1 — statutory electronic-process readiness
**Status:** Internal research draft; not sent
**Research checkpoint:** 24 December 2026
**External contact:** Not contacted
**Approved to send:** No

## 1. Purpose and legal trigger

Madhya Pradesh Gazette (Extraordinary) No.62 dated 09 March 2026, GAD Notification F 6-2-0002-2026-GAD-3-I, amends the Madhya Pradesh Civil Services (Classification, Control and Appeal) Rules, 1966:

- **Rule 14(7):** the Inquiring Authority may permit a Government servant to appear through video conference. This is discretionary permission, not an automatic entitlement.
- **Rule 30:** orders, notices and other process may be served through personal service, registered or speed post, or email sent to the Government servant's official email ID. These are alternative modes, not email-only service.
- **Rule 30A:** all procedures relating to departmental inquiry or disciplinary proceedings for Government employees of a particular department or class shall be conducted electronically through a departmental portal.

The Gazette text reviewed does not itself list the particular departments/classes covered by Rule 30A or name the portal to be used for each class. The Gazette text is recorded from an archive mirror; the exact original Government Press PDF has not been retrieved in this research increment. A GAD circular indexed as dated 16 March 2026 (No. F-6-2/0002/2026) is metadata-only because its attached PDF preview could not be read.

## 2. Existing portal is the first implementation candidate, not a compliance certificate

The Government Department Enquiry System public About page describes departmental enquiry records for regular employees of GAD and other departments. Publicly described capabilities include case registration, charge/status fields, Inquiry Officer records, hearing dates, witnesses/evidence, enquiry-related orders, final decisions/orders and pending-case monitoring. The portal footer credits CoE MPSEDC as designed/developed.

The 2024 Office/User Onboarding Manual describes one Ministry-level Department Admin per department, one Ministry-level Nodal Officer per department, and one or more Disciplinary Authorities per department at any office level authorised by that department. It also identifies Charged Official and Investigating/Presenting Officer role families. The manual cover credits CoE MPSeDC, while an embedded historical login screenshot still carries CoE MAP_IT branding.

The public Nodal Officer roster retrieved on 24 December 2026 displayed 52 department rows: 40 marked appointment awaited, 11 non-placeholder populated entries and one literal Test placeholder. The roster has no page-specific last-updated date. These are visible rows only, not an audited appointment list, legal department count, proof of current portal use, or a non-compliance finding.

**Decision:** retain and assess the existing portal first. Do not procure or build a replacement disciplinary-enquiry portal unless a covered department/class and a material owner-confirmed shortfall are demonstrated.

## 3. Questions for authorised GAD and departmental owners

1. Which departments or employee classes are covered by Rule 30A, and which current order/notification or legal interpretation establishes that scope?
2. Is the existing Department Enquiry System the formally designated departmental portal for each covered department/class? Are separate portals formally designated for some classes?
3. Does the existing portal support every procedural stage electronically, from initiation and charge/notice through reply, inquiry appointment, evidence, hearing, inquiry report, decision/order, service, appeal/review, records retention and audit?
4. Which stages are still carried out offline or in another system? How is the authorised official record captured in the designated portal?
5. How is substituted Rule 30 implemented: personal service, registered/speed post and official-email service? What proof of service, dispatch event, timestamp, recipient authority, exception path and audit record are retained?
6. How is Rule 14(7) video-conference permission captured? Who records the Inquiring Authority's decision, and what hearing record and safeguards are retained?
7. What is current department-wise onboarding status for Department Admin, Nodal Officer and Disciplinary Authority roles? Please provide dated aggregate counts only, excluding test placeholders and personal identities.
8. Are the 2024 manual's role cardinalities and office-level authority mappings still current? Which order authorises each Disciplinary Authority assignment?
9. Which system is the legal record of authority for charge memo, reply, witness/evidence records, hearing proceedings, inquiry report, final decision/order, service proof and appeal/review?
10. What are the current product/application ID, SSO/database/interface boundary, hosting/operator, data controller/processor, record custodian and MPSeDC support responsibilities?
11. What security, least-privilege access, separation of duties, audit logging, encryption, backup/DR, retention and legal-hold controls apply to disciplinary case records?
12. Which aggregate measures may be shared without case or employee identifiers, such as covered departments/classes, active role counts, monthly case intake, stage-ageing bands, service-mode distribution, closures, appeals and end-to-end electronic-stage completeness?

## 4. Twenty-one-point compliance control matrix

The canonical structured matrix is data/department_enquiry_compliance_controls.json. It contains 20 explicit controls covering:

- Rule 30A covered classes and designated portal
- Department Admin, Nodal Officer and Disciplinary Authority onboarding/delegation
- case initiation and charge memo
- notice service and proof under Rule 30
- written defence/reply and Inquiry/Presenting Officer appointments
- hearing schedule and proceedings, including discretionary video-conference appearance under Rule 14(7)
- witnesses, documents and evidence
- inquiry report and findings
- human disciplinary decision and final order
- service of final order
- appeal/review/representation
- case status and ageing
- audit trail, retention, legal hold, role-based access and end-to-end electronic completeness

All 21 controls remain verification_status=not_verified, owner_confirmation_required=true and duplicate_build_decision=retain_existing_portal_pending_assessment. Portal descriptions are capability evidence only; they do not certify complete Rule 30A compliance.

## 5. Privacy, records and human-authority boundaries

This validation does not request or accept:

- employee names, IDs, phone numbers, email addresses, home addresses or personal identifiers;
- case IDs, charge details, allegations, witness identities, statements, evidence, hearing minutes, inquiry findings, disciplinary recommendations, final orders or appeal contents;
- passwords, OTPs, SSO sessions, production credentials, private endpoints or authenticated case access;
- employee-level exports or disciplinary documents.

Only public rules/manuals and owner-authorised, non-identifying aggregate or role-level evidence may be used. The public Observatory stores no disciplinary case content. No AI system may issue notices, appoint authorities, grant video-conference permission, assess evidence, determine charges, recommend/decide penalties, sign or serve orders, or perform a disciplinary action. All legal and disciplinary decisions stay with the competent human authority.

## 6. Acceptance gate

Rule 30A readiness can be assessed only after:

- the covered department/class list is legally confirmed;
- the designated portal for each covered class is confirmed;
- the complete procedural stage map is owner-validated against current Rules/SOPs;
- Rule 30 service modes and proof-of-service controls are documented;
- Rule 14(7) discretionary video-conference permission is supported as a human-authority decision;
- department/office role coverage and DA delegations are validated;
- official record custodian, data controller, operator, audit, retention and legal-hold responsibilities are established;
- owner-authorised aggregate measures demonstrate the extent of end-to-end electronic processing.

No new portal, integration, AI adjudication, cost/savings estimate or compliance certificate is approved before these gates. If the existing portal meets the legal and operational need, the correct decision is no-build.

## 7. Evidence references

- MP Gazette No.62, Extraordinary, 09 March 2026 — source record SRC-MP-CCA-RULES-AMENDMENT-GAZETTE-62-2026-03-09; claims CLM-MP-CCA-RULE14-7-VC-2026-03-09, CLM-MP-CCA-RULE30-SERVICE-2026-03-09 and CLM-MP-CCA-RULE30A-DEPARTMENT-PORTAL-MANDATE-2026-03-09.
- Department Enquiry System About page — SRC-MP-DEPARTMENT-ENQUIRY-ABOUT-2024 / CLM-MP-DEPARTMENT-ENQUIRY-SYSTEM-WORKFLOW-2026-12-24.
- Department Enquiry System 2024 Office/User Onboarding Manual — SRC-MP-DE-ONBOARDING-MANUAL-2024-05-17 / CLM-MP-DE-ONBOARDING-MANUAL-ROLE-TOPOLOGY-2024-05-17.
- Public Nodal Officer roster retrieved 24 Dec 2026 — SRC-MP-DE-NODAL-ROSTER-2026-12-24 / CLM-MP-DE-NODAL-ROSTER-SNAPSHOT-2026-12-24.
- MP High Court-hosted copy containing the S&T order transferring MAP_IT activities/contracts to MPSeDC — SRC-MPHC-MAPIT-DISSOLUTION-ORDER-2021-12-04 / CLM-MPHC-MAPIT-ACTIVITIES-CONTRACTS-TRANSFER-2021-02-08.
- GAD circular dated 16 Mar 2026 — metadata only, IndianEmployees index SRC-MP-GAD-CCA-RULES-FORWARDING-CIRCULAR-2026-03-16 / CLM-MP-GAD-CCA-CIRCULAR-METADATA-2026-03-16 and SRS Govt index SRC-SRSGOVT-MP-GAD-CCA-INDEX-2026-03-16 / CLM-SRSGOVT-MP-GAD-CCA-INDEX-METADATA-2026-03-16. The second index gives reference F-6-2/0002/2026-GAD-03-01; both attachments remain unread.

**External contact status:** not contacted.
**Approved to send:** no.
**No Government communication has been sent.**


## 9. Historical GAD portal rollout instructions before Rule 30A

A third-party archive page reproduces GAD circular F 11-05/2021/1-10 dated 30 Apr 2024. It cites GAD circular 425/1840713/2022/3/1 dated 26 Apr 2024 and states that all departments were to bring pending departmental-enquiry cases online on the portal created for that purpose by 30 Apr 2024, and all DE proceedings were to be conducted only on that portal. The underlying Google Drive attachment is sign-in gated. The portal is not named in the accessible excerpt; it is not yet established as the present hrms.mp.gov.in Department Enquiry System.

The 26 Apr 2024 circular is metadata-only; its attachment is unread. A separate SRS Govt index row 872 lists GAD circular एफ-6-1-2022-3-एक dated 14 Jul 2023 as concerning a Rule 10 amendment and show-cause notice through an online portal. Its body is unread, so no exact Rule 10 wording or current platform identity is asserted.

These records are historical administrative/metadata leads, distinct from the 2026 statutory Rule 30A. The new twenty-first control, DE-CCA-21, asks for the identity of the 2024 portal, actual onboarding evidence, and its relationship to the 2023 online-SCN reference and current Department Enquiry System. The 2024 circular's MAP_IT technical-support label is not treated as current ownership; reconcile it with the 2021 transfer to MPSeDC. No personal contact details are retained.

Status: DE-CCA-21 is not_verified, owner confirmation required, and existing portal retained pending assessment.
