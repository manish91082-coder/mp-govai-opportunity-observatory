import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))


class IGODDepartmentProfileQueueTests(unittest.TestCase):
    def test_profile_queue_covers_all_56_department_selector_candidates(self):
        queue = load("igod_department_profile_research_queue")
        departments = load("departments")
        self.assertEqual(len(queue), 56)
        self.assertEqual({x["selector_candidate_entity_id"] for x in queue}, {x["entity_id"] for x in departments})
        self.assertEqual(len({x["selector_candidate_entity_id"] for x in queue}), 56)

    def test_only_the_prd_profile_is_marked_found_and_reviewed(self):
        queue = load("igod_department_profile_research_queue")
        found = [x for x in queue if x["profile_discovery_status"] == "profile_found_and_reviewed"]
        self.assertEqual(len(found), 1)
        row = found[0]
        self.assertEqual(row["selector_candidate_entity_id"], "MP-DEPT-PANCHAYAT_RURAL")
        self.assertEqual(row["igod_profile_organization_id"], "10113")
        self.assertEqual(row["igod_profile_url"], "https://igod.gov.in/organization/10113")
        self.assertEqual(row["observation_id"], "OBS-IGOD-PRD-DETAIL-10113-20261224")

    def test_unlocated_profile_does_not_mean_nonexistent(self):
        queue = load("igod_department_profile_research_queue")
        pending = [x for x in queue if x["profile_discovery_status"] == "not_yet_located"]
        self.assertEqual(len(pending), 55)
        self.assertTrue(all(x["nonexistence_inferred"] is False for x in pending))
        self.assertTrue(all(x["igod_profile_url"] is None for x in pending))
        self.assertTrue(all(x["legal_master_status"] == "not_established_by_igod_profile_discovery" for x in pending))


if __name__ == "__main__":
    unittest.main()
