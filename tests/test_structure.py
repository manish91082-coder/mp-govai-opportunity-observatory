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
if __name__=="__main__": unittest.main()
