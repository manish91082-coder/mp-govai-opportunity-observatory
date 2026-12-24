#!/usr/bin/env python3
"""Create pending tender candidates from manually obtained public CSV/JSON records.

This tool does not fetch websites, authenticate, solve CAPTCHAs, infer official
lifecycle status, or modify data/tenders.json. It writes reviewable artifacts only.
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import json
import re
import sys
from datetime import date, datetime, timezone
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

from scripts.classify_tenders import classify_tender

ROOT = Path(__file__).resolve().parents[1]


def _key(value: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", str(value or "").casefold())


def _pick(row: dict[str, Any], *aliases: str) -> Any:
    indexed = {_key(k): v for k, v in row.items()}
    for alias in aliases:
        value = indexed.get(_key(alias))
        if value not in (None, ""):
            return value
    return None


def _split_values(value: Any) -> list[str]:
    if value is None or value == "":
        return []
    values = value if isinstance(value, list) else re.split(r"[;\n|]+", str(value))
    return list(dict.fromkeys(str(x).strip() for x in values if str(x).strip()))


def load_input_records(path: str | Path) -> list[dict[str, Any]]:
    path = Path(path)
    if path.suffix.casefold() == ".csv":
        with path.open("r", encoding="utf-8-sig", newline="") as handle:
            return [dict(row) for row in csv.DictReader(handle)]
    value = json.loads(path.read_text(encoding="utf-8"))
    records = value if isinstance(value, list) else (
        value.get("tenders", value.get("records", value.get("items")))
        if isinstance(value, dict) else None
    )
    if not isinstance(records, list) or not all(isinstance(x, dict) for x in records):
        raise ValueError("Input JSON must be an array or contain a tenders/records/items array")
    return records


def _parse_date(value: Any) -> str | None:
    raw = str(value or "").strip()
    if not raw:
        return None
    try:
        return date.fromisoformat(raw[:10]).isoformat()
    except ValueError:
        pass
    for fmt in ("%d-%m-%Y", "%d/%m/%Y", "%d-%b-%Y", "%d %b %Y"):
        try:
            return datetime.strptime(raw, fmt).date().isoformat()
        except ValueError:
            continue
    return None


def _parse_aware_datetime(value: Any) -> str | None:
    raw = str(value or "").strip()
    if not raw or ("T" not in raw and not re.search(r"\d{1,2}:\d{2}", raw)):
        return None
    try:
        parsed = datetime.fromisoformat(raw.replace("Z", "+00:00"))
    except ValueError:
        return None
    # A timezone-less portal clock is preserved in source_dates_raw, not guessed.
    return parsed.isoformat() if parsed.tzinfo is not None else None


def _valid_source_url(url: str, source: dict[str, Any]) -> tuple[bool, str]:
    parsed = urlparse(url)
    expected = str(source.get("host") or "").casefold().strip()
    host = (parsed.hostname or "").casefold()
    if parsed.scheme != "https" or not host:
        return False, "official detail URL must use HTTPS"
    if not expected or not (host == expected or host.endswith("." + expected)):
        return False, "official detail URL host does not match the registered source host"
    return True, ""


def _resolve_issuer(entity_id: Any, entities: list[dict[str, Any]], departments: list[dict[str, Any]]) -> tuple[str | None, str, str | None]:
    supplied = str(entity_id or "").strip()
    if not supplied:
        return None, "unresolved", "No canonical entity ID supplied."
    registry = {str(x.get("entity_id")): x for x in entities + departments if x.get("entity_id")}
    target = registry.get(supplied)
    if target is None:
        return None, "unresolved", "Supplied entity ID is not present in the current registry."
    if target.get("verification_status") == "verified" and target.get("record_status") != "directory_candidate":
        return supplied, "resolved", None
    return supplied, "candidate", "Registry match exists, but identity/legal hierarchy is not fully verified."


def _stable_id(source_id: str, portal_id: str | None, reference: str | None, url: str, title: str) -> tuple[str, str | None]:
    if portal_id:
        return f"{source_id}::{portal_id}", portal_id
    basis = reference or url or title
    digest = hashlib.sha256(f"{source_id}|{basis}".encode("utf-8")).hexdigest()[:20]
    return f"INTAKE-{digest}", None


def _identity_keys(record: dict[str, Any]) -> set[str]:
    keys = set()
    if record.get("tender_id"):
        keys.add("id:" + str(record["tender_id"]).casefold())
    if record.get("source_id") and record.get("reference_number"):
        keys.add("ref:" + str(record["source_id"]) + ":" + str(record["reference_number"]).casefold())
    if record.get("source_id") and record.get("official_portal_url"):
        keys.add("url:" + str(record["source_id"]) + ":" + str(record["official_portal_url"]).casefold())
    return keys


def build_intake(records, sources, entities, departments, existing_tenders=None, now=None):
    """Build candidates and a review queue without publishing or verifying records."""
    timestamp = now or datetime.now(timezone.utc).isoformat(timespec="seconds")
    source_map = {str(x.get("source_id")): x for x in sources if x.get("source_id")}
    existing_keys = set()
    for item in existing_tenders or []:
        existing_keys.update(_identity_keys(item))

    candidates, review_queue, rejected = [], [], []
    batch_keys = set()

    for index, row in enumerate(records, start=1):
        errors = []
        source_id = str(_pick(row, "source_id", "source id", "portal source") or "").strip()
        source = source_map.get(source_id)
        if not source_id:
            errors.append("source_id is required")
        elif source is None:
            errors.append("source_id is not registered in data/sources.json")

        title = str(_pick(row, "title", "tender title", "name", "subject") or "").strip()
        issuer = str(_pick(row, "issuer_name_as_published", "organisation name", "organization name", "issuer", "department", "organisation", "organization") or "").strip()
        official_url = str(_pick(row, "official_portal_url", "tender url", "detail url", "portal url", "url") or "").strip()
        if len(title) < 5:
            errors.append("official tender title is missing or too short")
        if len(issuer) < 2:
            errors.append("issuer name as published is required")
        if source is not None:
            valid, reason = _valid_source_url(official_url, source)
            if not valid:
                errors.append(reason)
        if errors:
            rejected.append({"input_index": index, "source_id": source_id or None, "errors": errors})
            continue

        portal_raw = _pick(row, "portal_tender_id", "tender id", "tender_id", "nit id", "id")
        portal_id = str(portal_raw).strip() if portal_raw else None
        reference = str(_pick(row, "reference_number", "tender reference number", "tender reference no", "reference no", "ref no") or "").strip() or None
        description = str(_pick(row, "description", "work description", "scope", "tender summary", "brief") or "").strip()
        supplied_entity_id = _pick(row, "issuing_entity_id", "entity id", "canonical entity id")
        resolved_id, resolution, resolution_note = _resolve_issuer(supplied_entity_id, entities, departments)
        classified = classify_tender({"title": title, "description": description, "scope": description, "work_description": description})
        category_ids = classified["matched_category_ids"]

        tender_id, portal_id = _stable_id(source_id, portal_id, reference, official_url, title)
        raw_dates = {
            "publish_date": _pick(row, "publish_date", "published date", "e-published date"),
            "pre_bid_date": _pick(row, "pre_bid_date", "pre bid date"),
            "clarification_deadline": _pick(row, "clarification_deadline", "clarification due date"),
            "original_deadline": _pick(row, "original_deadline", "closing date", "bid submission end date", "submission end date"),
            "revised_deadline": _pick(row, "revised_deadline", "revised closing date", "extended deadline"),
            "bid_opening_date": _pick(row, "bid_opening_date", "bid opening date")
        }
        candidate = {
            "tender_id": tender_id,
            "portal_tender_id": portal_id,
            "reference_number": reference,
            "title": title,
            "description": description or None,
            "issuer_name_as_published": issuer,
            "issuing_entity_id": resolved_id,
            "issuer_resolution_status": resolution,
            "issuer_resolution_confidence": None,
            "issuer_resolution_note": resolution_note,
            "source_id": source_id,
            "official_portal_url": official_url,
            "document_urls": _split_values(_pick(row, "document_urls", "document urls", "tender document urls")),
            "source_document_ids": [],
            "category": category_ids,
            "technology_relevance_candidate": classified["technology_relevance_candidate"],
            "classification_status": classified["classification_status"],
            "classification_version": classified["classification_version"],
            "classification_confidence": classified["confidence"],
            "matched_signals": classified["matched_signals"],
            "publish_date": _parse_date(raw_dates["publish_date"]),
            "pre_bid_date": _parse_aware_datetime(raw_dates["pre_bid_date"]),
            "clarification_deadline": _parse_aware_datetime(raw_dates["clarification_deadline"]),
            "original_deadline": _parse_aware_datetime(raw_dates["original_deadline"]),
            "revised_deadline": _parse_aware_datetime(raw_dates["revised_deadline"]),
            "bid_opening_date": _parse_aware_datetime(raw_dates["bid_opening_date"]),
            "source_dates_raw": raw_dates,
            "source_status_label_raw": _pick(row, "status", "tender status", "source status"),
            "current_status": "unknown",
            "status_checked_at": None,
            "estimated_value": None,
            "emd_amount": None,
            "tender_fee": None,
            "contract_duration_months": None,
            "verification_status": "pending",
            "first_discovered_at": timestamp,
            "last_seen_at": timestamp,
            "last_verified_at": None,
            "evidence_ids": [],
            "version_history": [{
                "observed_at": timestamp,
                "change_type": "manual_intake_candidate_created",
                "source_document_id": None,
                "summary": "Manual public-notice intake only; official lifecycle, dates, issuer link and evidence remain pending."
            }],
            "review": {
                "review_status": "pending",
                "reviewed_at": None,
                "reviewer_role": None,
                "notes": "Verify the official notice, issuer, lifecycle, latest corrigenda and source evidence before publication."
            },
            "intake_method": "manual_public_notice_import",
            "human_review_required": True,
            "published_to_dashboard": False
        }

        keys = _identity_keys(candidate)
        duplicate_keys = keys & (existing_keys | batch_keys)
        if duplicate_keys:
            review_queue.append({"input_index": index, "reason": "possible_duplicate", "duplicate_keys": sorted(duplicate_keys), "candidate": candidate})
            continue
        batch_keys.update(keys)
        if not category_ids:
            review_queue.append({"input_index": index, "reason": "technology_classifier_no_match_manual_scope_check_required", "candidate": candidate})
            continue
        candidates.append(candidate)

    return {
        "generated_at": timestamp,
        "intake_mode": "manual_candidate_import_only",
        "published_to_dashboard": False,
        "canonical_tender_dataset_modified": False,
        "summary": {"input_count": len(records), "candidate_count": len(candidates), "review_queue_count": len(review_queue), "rejected_count": len(rejected)},
        "candidates": candidates,
        "review_queue": review_queue,
        "rejected": rejected
    }


def _write_json(path, value):
    target = Path(path)
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, help="CSV or JSON file of manually obtained public tender records")
    parser.add_argument("--source-id", help="Default registered source ID when rows omit source_id")
    parser.add_argument("--output-candidates", help="Write candidate records to this JSON path")
    parser.add_argument("--output-review", help="Write review/rejection items to this JSON path")
    parser.add_argument("--as-of", help="Optional ISO-8601 timestamp for reproducible tests")
    args = parser.parse_args()
    try:
        records = load_input_records(args.input)
        if args.source_id:
            for row in records:
                if not _pick(row, "source_id", "source id", "portal source"):
                    row["source_id"] = args.source_id
        sources = json.loads((ROOT / "data" / "sources.json").read_text(encoding="utf-8"))
        entities = json.loads((ROOT / "data" / "entities.json").read_text(encoding="utf-8"))
        departments = json.loads((ROOT / "data" / "departments.json").read_text(encoding="utf-8"))
        existing = json.loads((ROOT / "data" / "tenders.json").read_text(encoding="utf-8"))
        result = build_intake(records, sources, entities, departments, existing, now=args.as_of)
        if args.output_candidates:
            _write_json(args.output_candidates, result["candidates"])
        if args.output_review:
            _write_json(args.output_review, {"generated_at": result["generated_at"], "summary": result["summary"], "review_queue": result["review_queue"], "rejected": result["rejected"]})
        print(json.dumps(result["summary"] | {"canonical_tender_dataset_modified": False, "published_to_dashboard": False}, ensure_ascii=False, indent=2))
        return 0
    except (OSError, ValueError, json.JSONDecodeError, RuntimeError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
