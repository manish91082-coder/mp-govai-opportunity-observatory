import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"


def load_json(name):
    return json.loads((ROOT / "data" / name).read_text(encoding="utf-8"))


class StatewideProcessValidationWorksheetTests(unittest.TestCase):
    def test_all_six_canonical_process_ids_have_one_worksheet(self):
        rows = load_json("statewide_process_observations.json")
        document = (DOCS / "STATEWIDE_PROCESS_VALIDATION_WORKSHEETS.md").read_text(encoding="utf-8")
        self.assertEqual(len(rows), 6)
        for row in rows:
            self.assertIn(row["process_observation_id"], document)

    def test_worksheet_source_and_claim_references_match_registry(self):
        rows = load_json("statewide_process_observations.json")
        document = (DOCS / "STATEWIDE_PROCESS_VALIDATION_WORKSHEETS.md").read_text(encoding="utf-8")
        for row in rows:
            for source_id in row["source_ids"]:
                self.assertIn(source_id, document)
            for claim_id in row["claim_ids"]:
                self.assertIn(claim_id, document)

    def test_all_six_remain_unverified_and_not_confirmed_gaps(self):
        rows = load_json("statewide_process_observations.json")
        document = (DOCS / "STATEWIDE_PROCESS_VALIDATION_WORKSHEETS.md").read_text(encoding="utf-8")
        for row in rows:
            self.assertFalse(row["verified_gap"])
            self.assertIn("verified_gap=false", document)
        self.assertIn("zero process-owner confirmations", document.lower())
        self.assertIn("current volume unknown", document.lower())

    def test_worksheet_preserves_all_three_system_overlap_gates(self):
        relationships = load_json("system_relationship_observations.json")
        document = (DOCS / "STATEWIDE_PROCESS_VALIDATION_WORKSHEETS.md").read_text(encoding="utf-8")
        self.assertEqual(len(relationships), 3)
        for row in relationships:
            self.assertIn(row["relationship_id"], document)

    def test_restricted_or_personal_data_are_not_requested(self):
        document = (DOCS / "STATEWIDE_PROCESS_VALIDATION_WORKSHEETS.md").read_text(encoding="utf-8").lower()
        for term in ("employee names", "employee ids", "cabinet content", "beneficiary records", "credentials"):
            self.assertIn(term, document)


if __name__ == "__main__":
    unittest.main()
