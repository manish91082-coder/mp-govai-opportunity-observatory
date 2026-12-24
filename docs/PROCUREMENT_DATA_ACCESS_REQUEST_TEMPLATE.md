# Public Procurement Data Access Request — Template

**Status:** Draft template only. Not sent.  
**Date prepared:** 24 December 2026  
**Project:** MP GovAI Opportunity Observatory — independent research prototype

## 1. Purpose of the request

We are researching publicly published Government of Madhya Pradesh technology procurement notices to build an evidence-linked, department-wise and organisation-wise procurement intelligence dashboard. The intended records are limited to information already authorised for public viewing: tender metadata, issuer, published dates, current lifecycle, corrigenda, award/AOC metadata and official document links.

The Observatory is an independent research prototype, not an official Government of Madhya Pradesh platform. It will not submit bids, contact bidders, initiate payments, or perform procurement decisions.

## 2. Permission and interface questions

Please confirm whether the portal/source owner can provide one of the following, in order of preference:

1. An official read-only API or documented public metadata feed.
2. A scheduled CSV/JSON/XML export of publicly published tender metadata.
3. An RSS/Atom notice feed or other documented change-notification interface.
4. Written permission for a narrowly scoped, rate-limited metadata-only client against specifically identified public pages, if no API/export exists.

Please identify the authorised base URL, interface documentation, authentication method if any, allowed fields, rate limits, cache/retention rules, attribution requirements, permitted update frequency and support contact.

**We are not asking for** bidder credentials, bidder account data, bid submissions, technical/financial bid contents that are not public, internal evaluation material, private endpoints, session-cookie reuse, CAPTCHA bypass, or any write/approval capability.

## 3. Requested public metadata fields

Only where the portal publishes them and the source owner permits their reuse:

- Portal Tender ID and tender reference/NIT number.
- Issuing department/organisation name and portal organisation identifier.
- Exact tender title and public work/scope description.
- Tender category, product category and procurement method/type.
- Publication/e-publish timestamp.
- Pre-bid/clarification dates.
- Original and revised bid-submission closing timestamps.
- Bid-opening timestamp.
- Current portal lifecycle state and last status update time.
- Public corrigendum/addendum list with issue dates and official URLs.
- Public NIT/RFP/BOQ/annexure document URLs.
- Estimated value, EMD, fee and contract duration only where publicly disclosed.
- Public award/AOC status, award date and award document URL where published.
- Stable source URL, source record ID, last-modified/ETag if available, and a source update/version marker.

The Observatory can store metadata and link to the official document. It does not need to mirror or republish complete tender documents unless expressly authorised.

## 4. Technical and operational safeguards

The proposed client would:
- Use read-only access only.
- Observe the source owner's rate limits and permitted request windows.
- Use conditional requests (ETag/Last-Modified) if supported.
- Avoid authentication flows unless the source owner formally issues a dedicated read-only service identity.
- Never reuse bidder or employee accounts, passwords, DSCs, OTPs, cookies or interactive session tokens.
- Never solve, bypass or automate CAPTCHA or other access controls.
- Store source URLs and update timestamps, and expose attribution and verification dates in the dashboard.
- Stop fetching immediately if the source owner withdraws permission or if access controls/terms change.
- Publish only reviewed, public metadata; human verification remains required before a record is treated as verified.

## 5. Source-specific questions

### A. Madhya Pradesh eProcurement / MP Tenders

- Is there a supported read-only metadata API, export, feed or organisation-wise daily report?
- Can public tender status, corrigenda and AOC metadata be exported without interactive CAPTCHA?
- If a dedicated integration is available, what documented rate limit and attribution should be followed?
- Does the portal owner permit a non-commercial, metadata-only research client under written conditions?

Official portal: https://mptenders.gov.in/nicgep/app

### B. Central Public Procurement Portal (CPPP / GePNIC)

- Is there a supported public read-only search/export/API or daily change feed for tender, corrigendum and AOC metadata?
- The published XML Upload guide appears to describe authenticated publisher-side upload of an organisation's own tender metadata. Is there a separate read-only consumer interface for public users?
- Can MP Government issuers be filtered reliably by portal organisation identifier or issuer master?
- How should CPPP records that also appear through GeM be cross-referenced to prevent duplicate counting?

Official portal: https://eprocure.gov.in/eprocure/app

### C. Government e-Marketplace (GeM)

- Is there an official public read-only bid metadata API, export or notification feed?
- Which published fields can a permitted client retrieve without bidder login?
- How should GeM bid records mirrored in CPPP be linked to the canonical GeM bid identifier?
- What issuer/onboarding evidence should be retained to associate a GeM bid with an MP Government department or public entity?

Official portal: https://gem.gov.in

## 6. Written response requested

Please confirm one of these outcomes for each source:

- API_OR_FEED_AVAILABLE — provide documentation and access conditions.
- PUBLIC_EXPORT_AVAILABLE — provide format, location and schedule.
- LIMITED_AUTOMATION_PERMITTED — provide written scope, terms, rate limits and approved URLs.
- MANUAL_ACCESS_ONLY — confirm that automated access is not permitted or not supported.
- REQUEST_MORE_DETAILS — identify the additional technical/project information required.

Until a written response or official published permission establishes otherwise, the Observatory will keep automated source monitoring disabled and will use only human-reviewed public notice intake.

## 7. Contact details to complete before sending

- Requesting person/organisation: [Name / organisation]
- Reply email: [Authorised contact email]
- Telephone (optional): [Contact number]
- Project repository: https://github.com/manish91082-coder/mp-govai-opportunity-observatory
- Technical contact: [Technical contact]
- Date and reference: [Date / outgoing reference]

**Important:** This is a preparation template, not a sent request, approval, or legal opinion. The sender should review the final text and route it through the official contact/helpdesk or applicable administrative channel.
