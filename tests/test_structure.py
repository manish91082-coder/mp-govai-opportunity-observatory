import json, unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class StructureTests(unittest.TestCase):
    def test_required_datasets_parse(self):
        for path in (ROOT/"data").glob("*.json"):
            with self.subTest(file=path.name): json.loads(path.read_text(encoding="utf-8"))
    def test_schemas_parse(self):
        for path in (ROOT/"schemas").glob("*.schema.json"):
            with self.subTest(file=path.name): json.loads(path.read_text(encoding="utf-8"))
    def test_no_enabled_unreviewed_sources(self):
        sources=json.loads((ROOT/"data/sources.json").read_text(encoding="utf-8"))
        self.assertTrue(all(not s.get("enabled") or s.get("terms_review_status")=="approved" for s in sources))
    def test_no_employee_personal_dataset(self):
        self.assertFalse((ROOT/"data/employees.json").exists())
    def test_department_candidates_have_unique_ids_and_evidence(self):
        rows=json.loads((ROOT/"data/departments.json").read_text(encoding="utf-8"))
        ids=[x["entity_id"] for x in rows]
        self.assertEqual(len(ids),len(set(ids)))
        self.assertEqual(len(rows),56)
        self.assertTrue(all(x.get("evidence_ids") and x.get("record_status")=="directory_candidate" for x in rows))
        self.assertTrue(all(x.get("verification_status")!="verified" for x in rows))
    def test_gad_personnel_selector_not_counted_as_independent_department(self):
        rows=json.loads((ROOT/"data/departments.json").read_text(encoding="utf-8"))
        item=next(x for x in rows if x["entity_id"]=="MP-DEPT-GAD_PERSONNEL")
        self.assertEqual(item["entity_type"],"other")
        self.assertEqual(item["classification_status"],"needs_GAD_confirmation")
    def test_directory_observations_not_master_roster_counts(self):
        rows=json.loads((ROOT/"data/directory_observations.json").read_text(encoding="utf-8"))
        self.assertTrue(rows)
        self.assertTrue(all(x["can_be_used_as_master_department_count"] is False for x in rows))
if __name__=="__main__": unittest.main()
