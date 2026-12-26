import json
import sys
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from audit_evidence_quality import build_report

class EvidenceQualityAuditTests(unittest.TestCase):
    def test_committed_audit_matches_current_datasets(self):
        stored = json.loads((ROOT / "data" / "evidence_quality_audit.json").read_text(encoding="utf-8"))
        stored.pop("generated_at", None)
        self.assertEqual(stored, build_report())

    def test_all_claims_have_exact_source_url_match(self):
        summary = build_report()["summary"]
        self.assertEqual(summary["claims_exact_source_url_match"], summary["evidence_claims"])
        self.assertEqual(summary["claims_exact_source_url_unmatched"], 0)

    def test_all_relationship_foreign_keys_resolve(self):
        self.assertEqual(build_report()["summary"]["broken_relationship_references"], 0)

    def test_unlinked_sources_remain_visible_for_review(self):
        report = build_report()
        self.assertEqual(report["summary"]["sources_without_relationship"], len(report["sources_without_relationship"]))
        self.assertTrue(all(x["source_id"] for x in report["sources_without_relationship"]))

    def test_duplicate_urls_are_reported_not_merged(self):
        report = build_report()
        self.assertEqual(report["summary"]["duplicate_exact_source_url_groups"], len(report["duplicate_exact_source_url_groups"]))
        self.assertTrue(all(len(x["source_ids"]) > 1 for x in report["duplicate_exact_source_url_groups"]))

    def test_review_required_claims_are_not_promoted(self):
        summary = build_report()["summary"]
        self.assertLessEqual(summary["claims_marked_review_required"], summary["evidence_claims"])
        self.assertEqual(summary["confirmed_workflow_gaps"], 0)

if __name__ == "__main__":
    unittest.main()
