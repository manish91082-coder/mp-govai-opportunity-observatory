#!/usr/bin/env python3
"""Deterministic candidate classifier for publicly discovered technology tenders.

This script does not fetch websites, log in, bypass controls, or verify procurement facts.
It classifies supplied public tender text into candidate technology categories only.
Human review is required before a tender becomes a verified technology record.
"""
from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
TAXONOMY_PATH = ROOT / "data" / "tender_taxonomy.json"
CLASSIFICATION_VERSION = "keyword-taxonomy-1.0"


def _normalise(value: str) -> str:
    value = unicodedata.normalize("NFKC", value or "").casefold()
    value = re.sub(r"[^\w]+", " ", value, flags=re.UNICODE)
    return " ".join(value.split())


def _term_present(text: str, term: str) -> bool:
    normalised_term = _normalise(term)
    if not normalised_term:
        return False
    return f" {normalised_term} " in f" {text} "


def load_taxonomy() -> list[dict[str, Any]]:
    try:
        value = json.loads(TAXONOMY_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise RuntimeError(f"Cannot load tender taxonomy: {exc}") from exc
    if not isinstance(value, list):
        raise RuntimeError("Tender taxonomy must be a JSON array")
    return value


def classify_tender(record: dict[str, Any], taxonomy: list[dict[str, Any]] | None = None) -> dict[str, Any]:
    """Return non-authoritative category candidates and matched text signals."""
    if not isinstance(record, dict):
        raise TypeError("record must be a dictionary")
    taxonomy = taxonomy if taxonomy is not None else load_taxonomy()

    title = _normalise(str(record.get("title") or ""))
    description = _normalise(" ".join(str(record.get(k) or "") for k in (
        "description", "scope", "work_description", "tender_summary"
    )))
    matches: list[dict[str, Any]] = []
    category_scores: dict[str, int] = {}
    direct_title_match = False
    embedded_title_match = False

    for category in taxonomy:
        category_id = category.get("category_id")
        title_hits = [term for term in category.get("inclusion_terms", []) if _term_present(title, term)]
        body_hits = [term for term in category.get("inclusion_terms", []) if _term_present(description, term)]
        score = min(len(title_hits), 4) * 4 + min(len(body_hits), 6)
        if not score:
            continue
        category_scores[category_id] = score
        for term in title_hits:
            matches.append({"category_id": category_id, "field": "title", "term": term, "score": 4})
        for term in body_hits:
            matches.append({"category_id": category_id, "field": "description", "term": term, "score": 1})
        if title_hits:
            if category.get("scope_type") == "embedded_signal":
                embedded_title_match = True
            else:
                direct_title_match = True

    ranked = sorted(category_scores.items(), key=lambda item: (-item[1], item[0]))
    category_ids = [category_id for category_id, score in ranked if score >= 3]

    if direct_title_match and category_ids:
        relevance = "direct_technology"
    elif embedded_title_match and category_ids:
        relevance = "embedded_technology_candidate"
    elif category_ids:
        relevance = "embedded_technology_candidate"
    else:
        relevance = "needs_manual_review"

    top_score = ranked[0][1] if ranked else 0
    if top_score >= 8 and len(category_ids) >= 1:
        confidence = "medium"
    elif top_score >= 4:
        confidence = "low"
    else:
        confidence = "low" if ranked else "none"

    return {
        "matched_category_ids": category_ids,
        "technology_relevance_candidate": relevance,
        "classification_status": "candidate_rule_based_unreviewed" if category_ids else "needs_manual_review",
        "classification_version": CLASSIFICATION_VERSION,
        "confidence": confidence,
        "matched_signals": [m for m in matches if m["category_id"] in category_ids],
        "human_review_required": True,
        "notice": "Rule-based candidate classification only; verify the official tender scope and issuer before publication."
    }


def main() -> int:
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, help="Path to a JSON array of tender text records")
    parser.add_argument("--output", help="Optional output file; defaults to stdout")
    args = parser.parse_args()
    try:
        records = json.loads(Path(args.input).read_text(encoding="utf-8"))
        if not isinstance(records, list):
            raise ValueError("Input JSON must be an array")
        results = [{"input": item, "classification": classify_tender(item)} for item in records]
        rendered = json.dumps(results, ensure_ascii=False, indent=2) + "\\n"
        if args.output:
            Path(args.output).write_text(rendered, encoding="utf-8")
        else:
            print(rendered, end="")
        return 0
    except (OSError, json.JSONDecodeError, ValueError, RuntimeError) as exc:
        print(f"ERROR: {exc}")
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
