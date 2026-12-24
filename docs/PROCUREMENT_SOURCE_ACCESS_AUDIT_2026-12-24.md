# Procurement Source Access Audit — 24 December 2026

**Scope:** public-source discovery for Madhya Pradesh Government technology tenders.  
**Decision:** MP Tenders, GeM and CPPP remain disabled for automated monitoring until each source's access method and permission are established.

## MP Tenders: primary MP source candidate

The official portal's indexed Tender Status page shows public search fields for status, organisation, reference number and Tender ID, together with a CAPTCHA field. Direct opens from the research session may return session-expired or unauthorised-access responses. These observations are recorded as technical/access constraints, not as permission to bypass them.

The portal's indexed disclaimer says direct hyperlinks to portal information are permitted without prior permission and that portal pages must not be embedded in frames. This supports ordinary outbound links from the Observatory. It does not establish permission for unattended/bulk extraction. The dashboard should open portal pages in a new tab/window, not in an iframe.

Official portal: https://mptenders.gov.in/nicgep/app  
Tender Status: https://mptenders.gov.in/nicgep/app?page=WebTenderStatusLists&service=page  
Disclaimer: https://mptenders.gov.in/nicgep/app?page=Disclaimer&service=page

**Decision:** manual review only. CAPTCHA/session checks must not be bypassed. robots.txt status remains unknown because it was not verified during this review.

## GeM: conditional supplementary source

GeM is a supplementary candidate only where a Madhya Pradesh issuer's use/onboarding and applicable procurement instructions are evidenced. The general buyer/seller terms document located during this review is not a crawler-permission statement. Public search automation terms, robots directives and documented public export/API access were not established.

Portal: https://gem.gov.in  
General Terms document located: https://assets-bg.gem.gov.in/resources/pdf/GTC_on_GeM_3.0_v1.14.pdf

**Decision:** manual review only; establish MP issuer applicability case by case or through an authoritative onboarding source.

## CPPP: conditional supplementary source

CPPP is a national procurement portal. Only records whose issuing authority is demonstrably an eligible Madhya Pradesh Government entity should enter this Observatory. Automated access permission, robots status and a permitted public export/API were not established in this review.

Portal: https://eprocure.gov.in/eprocure/app

**Decision:** manual review only; never classify all CPPP records as MP records based only on keywords, place names or department-like wording.

## Common access and data rules

1. Never bypass CAPTCHA, authentication, session checks, rate limits or other access controls.
2. Never reuse bidder credentials, cookies, session IDs, DSCs, tokens or hidden/private endpoints.
3. A public page or search form is not by itself permission for unattended scraping.
4. Store robots status and legal/terms permission separately from technical reachability. Unknown is not allow or disallow.
5. Prefer a documented official API, public export, RSS/notice feed or written permission from the source owner.
6. Until each source gate passes, use manual public-notice review and human-entered CSV/JSON candidate intake only.
7. Daily reports must show sources checked, skipped, blocked, failed and stale. A partial-source scan is not an exhaustive government-procurement scan.

## Evidence references

- MP Tenders official indexed disclaimer: https://mptenders.gov.in/nicgep/app?page=Disclaimer&service=page
- MP Tenders official indexed Tender Status page: https://mptenders.gov.in/nicgep/app?page=WebTenderStatusLists&service=page
- GeM portal and located general procurement terms: https://gem.gov.in
- CPPP portal: https://eprocure.gov.in/eprocure/app

No tender was created from these access observations. All three sources remain disabled.


## 24 December 2026 — additional official interface research

### MP Tenders search structure

The portal exposes distinct **Tenders by Organisation** and **Tenders by Classification** pages. Their indexed forms display CAPTCHA fields before search. The organisation page can show organisation names and counts, but those figures are a search result/navigation surface, not a verified complete export. Individual tender detail pages may also be indexed separately and expose scope, value, dates, documents and corrigenda; any search-engine indexed page may be stale and must be rechecked against the portal's current official detail page and latest corrigendum.

Official routes:
- Tenders by Organisation: https://mptenders.gov.in/nicgep/app?page=FrontEndTendersByOrganisation&service=page
- Tenders by Classification: https://mptenders.gov.in/nicgep/app?page=FrontEndTendersByClassification&service=page
- Tender Status: https://mptenders.gov.in/nicgep/app?page=WebTenderStatusLists&service=page

**Decision remains:** direct official links may be used, but search submissions remain human-operated until an authorised, permitted feed/export/API or written source-owner permission is established. No CAPTCHA bypass.

### CPPP public search vs XML upload: different capabilities

The official CPPP FAQ says public-domain tender information can be searched by organisation, location/city and product category, and award information is available. That establishes a human-readable public search route. It does not, by itself, grant permission for unattended harvesting.

The official **XML Upload in CPPP** guide describes a publisher-side process: an organisation using another eProcurement provider creates an XML user, authenticates, tests and uploads its own tender/corrigendum/AOC metadata to CPPP. This is an inbound publishing facility, not a public read API or a bulk download mechanism for Observatory users.

The CPPP June 2025 newsletter states that GeM bids are also shown on CPPP. That creates a possible cross-source duplicate-detection signal, but it is a dated integration claim and does not prove that every MP entity procures through GeM or that GeM exposes an approved automated data client.

Official references:
- CPPP FAQ: https://eprocure.gov.in/cppp-old/sites/default/files/eproc/CPPP-FAQs.pdf
- CPPP XML Upload guide: https://eprocure.gov.in/cppp/sites/default/files/eproc/XMLStepbyStepDocument.pdf
- CPPP June 2025 newsletter: https://eprocure.gov.in/cppp/newsletterdisp/kbadqkdlcswfjdelrquehwuxcfmijmuixngudufgbuubgubfugbububjxcgfvsbdihbgfGhdfgFHytyhRtNjM5

### Updated source decisions

- MP Tenders: manual review only; search CAPTCHA observed; official detail/link navigation available; automated permission and robots remain unverified.
- CPPP: manual review only; public human search routes documented; XML is publisher-side upload, not a consumer API; automated permission and robots remain unverified.
- GeM: manual review only; GeM bids are reported as cross-listed on CPPP (June 2025); standalone API/automation permission and issuer applicability remain unverified.

**No source is enabled by this research.** The manual CSV/JSON intake workflow remains the only implemented tender-data intake mechanism; it does not fetch or publish records.


## Formal permission path

A request template is available at [Procurement Data Access Request Template](PROCUREMENT_DATA_ACCESS_REQUEST_TEMPLATE.md). It asks each source owner to identify an official public read-only API/feed/export or to provide written permission for narrowly scoped metadata-only access. It also asks for rate limits, permitted fields, attribution, retention and update frequency.

The template has **not** been sent. No access approval is implied. Until an authorised reply or official published documentation confirms the method and conditions, each source remains disabled for automation.
