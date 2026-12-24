import json
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))
class IGODDepartmentProfileQueueTests(unittest.TestCase):
    def test_queue_covers_all_56_selector_candidates(self):
        queue = load("igod_department_profile_research_queue")
        departments = load("departments")
        self.assertEqual(len(queue), 56)
        self.assertEqual({x["selector_candidate_entity_id"] for x in queue}, {x["entity_id"] for x in departments})
    def test_directly_reviewed_and_link_resolved_profiles_are_distinguished(self):
        queue = load("igod_department_profile_research_queue")
        direct = [x for x in queue if x["profile_discovery_status"] == "profile_found_and_reviewed"]
        linked = [x for x in queue if x["profile_discovery_status"] == "profile_id_resolved_from_category_links"]
        pending = [x for x in queue if x["profile_discovery_status"] == "not_yet_located"]
        self.assertEqual(len(direct), 1)
        self.assertTrue(direct[0]["profile_page_directly_retrieved"])
        self.assertEqual(len(linked), 14)
        self.assertTrue(all(x["profile_page_directly_retrieved"] is False for x in linked))
        self.assertEqual(len(pending), 41)
        self.assertTrue(all(x["nonexistence_inferred"] is False for x in pending))
    def test_profile_discovery_does_not_establish_legal_master_status(self):
        queue = load("igod_department_profile_research_queue")
        self.assertTrue(all(x["legal_master_status"] == "not_established_by_igod_profile_discovery" for x in queue))
        self.assertTrue(all(x["nonexistence_inferred"] is False for x in queue))
if __name__ == "__main__":
    unittest.main()
