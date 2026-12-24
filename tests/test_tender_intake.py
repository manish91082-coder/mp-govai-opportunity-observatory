import csv
import json
import tempfile
import unittest
from pathlib import Path

from scripts.ingest_tender_candidates import build_intake, load_input_records

ROOT = Path(__file__).resolve().parents[1]


class TenderIntakeTests(unittest.TestCase):
    def setUp(self):
        self.sources = json.loads((ROOT / "data" / "sources.json").read_text(encoding="utf-8"))
        self.entities = [{"entity_id": "TEST-VERIFIED-ENTITY", "verification_status": "verified", "record_status": "canonical"}]
        self.departments = [{"entity_id": "TEST-DEPT-CANDIDATE", "verification_status": "officially_reported", "record_status": "directory_candidate"}]
        self.row = {
            "source_id": "SRC-MP-TENDERS",
            "Tender ID": "TEST-PORTAL-0001",
            "Reference Number": "TEST/AI/2026/01",
            "Title": "Development of AI-enabled document management and workflow system",
            "Organisation Name": "Test Department Name as Published",
            "Tender URL": "https://mptenders.gov.in/nicgep/app?page=TestDetail&id=TEST-PORTAL-0001",
            "Description": "Includes OCR, workflow automation and searchable digital records.",
            "Status": "Active",
            "Publish Date": "24-12-2026",
            "Closing Date": "31-12-2026"
        }

    def test_manual_intake_never_promotes_raw_status_or_date_to_verified_lifecycle(self):
        result = build_intake([self.row], self.sources, self.entities, self.departments, now="2026-12-24T10:00:00+00:00")
        item = result["candidates"][0]
        self.assertEqual(result["summary"]["candidate_count"], 1)
        self.assertEqual(item["current_status"], "unknown")
        self.assertEqual(item["verification_status"], "pending")
        self.assertIsNone(item["last_verified_at"])
        self.assertIsNone(item["original_deadline"])
        self.assertEqual(item["source_status_label_raw"], "Active")
        self.assertEqual(item["source_dates_raw"]["original_deadline"], "31-12-2026")
        self.assertFalse(item["published_to_dashboard"])
        self.assertEqual(item["review"]["review_status"], "pending")

    def test_registered_source_and_issuer_text_are_preserved(self):
        item = build_intake([self.row], self.sources, self.entities, self.departments)["candidates"][0]
        self.assertEqual(item["source_id"], "SRC-MP-TENDERS")
        self.assertEqual(item["issuer_name_as_published"], "Test Department Name as Published")
        self.assertTrue(item["tender_id"].startswith("SRC-MP-TENDERS::"))

    def test_verified_entity_resolves_but_directory_candidate_does_not(self):
        row = dict(self.row, **{"Canonical Entity ID": "TEST-VERIFIED-ENTITY"})
        item = build_intake([row], self.sources, self.entities, self.departments)["candidates"][0]
        self.assertEqual(item["issuer_resolution_status"], "resolved")
        row2 = dict(self.row, **{"Tender ID": "TEST-PORTAL-0002", "Canonical Entity ID": "TEST-DEPT-CANDIDATE"})
        item2 = build_intake([row2], self.sources, self.entities, self.departments)["candidates"][0]
        self.assertEqual(item2["issuer_resolution_status"], "candidate")

    def test_unknown_entity_does_not_guess_parent_or_canonical_link(self):
        row = dict(self.row, **{"Canonical Entity ID": "NOT-IN-REGISTRY"})
        item = build_intake([row], self.sources, self.entities, self.departments)["candidates"][0]
        self.assertIsNone(item["issuing_entity_id"])
        self.assertEqual(item["issuer_resolution_status"], "unresolved")

    def test_non_technology_record_goes_to_review_queue(self):
        row = dict(self.row, **{"Tender ID": "TEST-PORTAL-0003", "Title": "Supply of classroom desks and chairs", "Description": "Wooden classroom furniture."})
        result = build_intake([row], self.sources, self.entities, self.departments)
        self.assertEqual(result["summary"]["candidate_count"], 0)
        self.assertEqual(result["summary"]["review_queue_count"], 1)
        self.assertEqual(result["review_queue"][0]["reason"], "technology_classifier_no_match_manual_scope_check_required")

    def test_wrong_source_host_is_rejected(self):
        row = dict(self.row, **{"Tender URL": "https://mptenders.gov.in.evil.example/tender/1"})
        result = build_intake([row], self.sources, self.entities, self.departments)
        self.assertEqual(result["summary"]["rejected_count"], 1)
        self.assertEqual(result["summary"]["candidate_count"], 0)

    def test_existing_duplicate_is_queued_and_never_overwritten(self):
        existing = [{"tender_id": "SRC-MP-TENDERS::TEST-PORTAL-0001", "source_id": "SRC-MP-TENDERS", "reference_number": "TEST/AI/2026/01", "official_portal_url": self.row["Tender URL"]}]
        result = build_intake([self.row], self.sources, self.entities, self.departments, existing_tenders=existing)
        self.assertEqual(result["summary"]["candidate_count"], 0)
        self.assertEqual(result["review_queue"][0]["reason"], "possible_duplicate")

    def test_json_and_csv_input_loaders(self):
        with tempfile.TemporaryDirectory() as folder:
            json_path = Path(folder) / "tenders.json"
            json_path.write_text(json.dumps({"tenders": [self.row]}), encoding="utf-8")
            self.assertEqual(len(load_input_records(json_path)), 1)
            csv_path = Path(folder) / "tenders.csv"
            with csv_path.open("w", encoding="utf-8", newline="") as handle:
                writer = csv.DictWriter(handle, fieldnames=list(self.row))
                writer.writeheader()
                writer.writerow(self.row)
            self.assertEqual(len(load_input_records(csv_path)), 1)


if __name__ == "__main__":
    unittest.main()
