# Tender Technology Taxonomy and Rule-Based Candidate Classification

**Version:** 1.0 · 24 December 2026

## Purpose

Provide one controlled classification vocabulary for public technology-bearing procurement across MP Government entities. The taxonomy is used to find both dedicated IT procurements and technology components embedded inside non-IT works or service contracts.

## Categories

The machine-readable master list is `data/tender_taxonomy.json`. Each category has a stable ID, bilingual label, scope type, description and inclusion terms. Categories cover AI/ML/GenAI; workflow/RPA; ERP/core systems; software/applications; data/analytics/interoperability; cloud/hosting/DR; compute/data-centre; cybersecurity/IAM; networking/telecom; GIS/remote sensing; IoT/OT/smart systems; digitisation/OCR/DMS; system integration/IT PMU; IT manpower/O&M/AMC; IT hardware/endpoints; digital training; digital communications/IVR; and surveillance/command-centre technologies.

One tender can map to multiple categories. Original title and source description must always be retained. Keyword matches are leads, not procurement facts.

## Candidate classifier

`scripts/classify_tenders.py` is a deterministic, offline, keyword-based candidate classifier. It accepts a JSON array of already acquired tender text and returns category candidates, matched terms, match field, score, a provisional direct/embedded relevance label and a fixed classification version.

- Explicit technology terms in the tender title can produce `direct_technology`.
- Technology signals appearing as embedded components can produce `embedded_technology_candidate`.
- Weak/no matches remain `needs_manual_review`.
- Every output requires human review.
- The script does not fetch pages, bypass CAPTCHA/login, access private endpoints, decide whether a tender is active, resolve an issuer, or verify eligibility, dates, award, value or legal status.
- A classification candidate must never be promoted to verified evidence by the model alone.

## Data quality

The tender schema requires issuer as published, entity-resolution state, source ID, official detail URL, taxonomy categories, classification state, lifecycle, verification, first-discovered/last-verified timestamps and evidence references. Undisclosed values remain null. A resolved issuer must link to an entity ID. Human-reviewed technology classification requires an accepted review record.

## Future enhancement

Once MP Tenders source permissions and an approved access method are documented, discovery/extraction can populate candidate tender records. Later, an AI model may summarise RFPs and corrigenda with exact source spans, but deterministic validation and human review remain mandatory.
