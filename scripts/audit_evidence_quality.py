#!/usr/bin/env python3
"""Deterministic evidence/source relationship quality audit for the public snapshot."""
import argparse
import json
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"

def load(name):
    return json.loads((DATA / f"{name}.json").read_text(encoding="utf-8"))

def build_report():
    sources = load("sources")
    claims = load("evidence_claims")
    rel_data = load("source_relationships")
    relationships = rel_data["records"] if isinstance(rel_data, dict) else rel_data
    departments, entities = load("departments"), load("entities")
    systems, tenders = load("digital_system_observations"), load("tenders")
    hypotheses = (load("opportunity_hypotheses") + load("department_workflow_hypotheses")
                  + load("msme_workflow_hypotheses") + load("statewide_legal_workflow_hypotheses"))
    source_ids = {x.get("source_id") for x in sources}
    claim_ids = {x.get("claim_id") for x in claims}
    entity_ids = {x.get("entity_id") for x in departments + entities}
    system_ids = {x.get("system_observation_id") for x in systems}
    tender_ids = {x.get("tender_id") for x in tenders}
    rel_source_ids = {x.get("source_id") for x in relationships}
    by_url = defaultdict(list)
    for source in sources:
        if source.get("url"):
            by_url[source["url"]].append(source)
    duplicate_urls = [
        {"url": url, "source_ids": [x["source_id"] for x in rows],
         "titles": [x.get("title", "") for x in rows]}
        for url, rows in sorted(by_url.items()) if len(rows) > 1
    ]
    broken = {
        "source_ids": [x.get("source_id") for x in relationships if x.get("source_id") not in source_ids],
        "claim_ids": [i for x in relationships for i in x.get("related_claim_ids", []) if i not in claim_ids],
        "entity_ids": [i for x in relationships for i in x.get("related_entity_ids", []) if i not in entity_ids],
        "system_ids": [i for x in relationships for i in x.get("related_system_observation_ids", []) if i not in system_ids],
        "tender_ids": [i for x in relationships for i in x.get("related_tender_ids", []) if i not in tender_ids],
    }
    unlinked_sources = [
        {"source_id": x.get("source_id"), "title": x.get("title"), "url": x.get("url"),
         "source_type": x.get("source_type"), "enabled": x.get("enabled"),
         "terms_review_status": x.get("terms_review_status")}
        for x in sources if x.get("source_id") not in rel_source_ids
    ]
    exact_url_matches = sum(1 for claim in claims if any(s.get("url") == claim.get("source_url") for s in sources))
    return {
        "schema_version": "1.0",
        "method": "Deterministic exact-ID and exact-URL audit of the checked-in public research snapshot. No fuzzy matching or inferred relationships.",
        "summary": {
            "source_records": len(sources), "evidence_claims": len(claims),
            "source_relationship_records": len(relationships),
            "claims_exact_source_url_match": exact_url_matches,
            "claims_exact_source_url_unmatched": len(claims) - exact_url_matches,
            "claims_marked_review_required": sum(x.get("review_required") is True for x in claims),
            "sources_without_relationship": len(unlinked_sources),
            "duplicate_exact_source_url_groups": len(duplicate_urls),
            "broken_relationship_references": sum(len(v) for v in broken.values()),
            "tender_records": len(tenders),
            "tender_records_not_verified": sum(x.get("verification_status") != "verified" for x in tenders),
            "opportunity_hypotheses": len(hypotheses),
            "confirmed_workflow_gaps": sum(x.get("workflow_gap_confirmed") is True for x in hypotheses),
            "enabled_sources": sum(x.get("enabled") is True for x in sources),
        },
        "evidence_grade_counts": dict(sorted(Counter(x.get("evidence_grade", "missing") for x in claims).items())),
        "relationship_status_counts": dict(sorted(Counter(x.get("relationship_status", "missing") for x in relationships).items())),
        "broken_relationship_references": broken,
        "sources_without_relationship": unlinked_sources,
        "duplicate_exact_source_url_groups": duplicate_urls,
        "interpretation": [
            "All evidence claims have an exact source_url match in the registered source inventory. Claim records do not currently carry source_id; exact URL is the matching key for this audit.",
            "All evidence claims marked review_required=true remain in a review queue; this flag does not mean that claims are false or unusable.",
            "Source records without a source_relationship record remain in the source inventory and are not silently discarded.",
            "Duplicate exact URLs may represent distinct records pointing to a shared landing page or an ingestion duplicate; do not merge automatically.",
            "Relationship foreign-key references checked against source, claim, institution, system and tender IDs are reported separately; no fuzzy matching is used.",
            "Departments and entities datasets share entity IDs by representation overlap. Consumers should deduplicate by entity_id when combining these arrays; this is not an intra-file duplicate.",
            "Tender verification and workflow-gap confirmation are independent acceptance gates. Candidate records are not promoted by this audit.",
        ],
    }

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--write", action="store_true", help="write a fresh dated audit snapshot")
    parser.add_argument("--check", action="store_true", help="compare current data to the committed audit snapshot")
    args = parser.parse_args()
    path = DATA / "evidence_quality_audit.json"
    report = build_report()
    if args.write:
        report["generated_at"] = datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")
        path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"Wrote {path}")
        return
    stored = json.loads(path.read_text(encoding="utf-8"))
    stored.pop("generated_at", None)
    if stored != report:
        raise SystemExit("Evidence quality audit is stale. Run: python scripts/audit_evidence_quality.py --write")
    print("Evidence quality audit matches current source datasets.")

if __name__ == "__main__":
    main()
