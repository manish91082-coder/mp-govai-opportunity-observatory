import json
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))
class IGODDepartmentDetailRelationshipTests(unittest.TestCase):
    def test_detail_observations_cover_one_direct_profile_and_fourteen_link_resolved_profiles(self):
        observations = load("igod_department_detail_observations")
        self.assertEqual(len(observations), 15)
        self.assertEqual(len({x["observation_id"] for x in observations}), 15)
        self.assertTrue(all(x["legal_parentage_verified"] is False for x in observations))
        self.assertEqual(sum(bool(x["profile_page_directly_retrieved"]) for x in observations), 1)
        self.assertTrue(all(x["listed_categories"] for x in observations))
    def test_department_directory_relationships_preserve_directory_only_scope(self):
        rows = load("igod_department_directory_relationships")
        self.assertEqual(len(rows), 75)
        self.assertTrue(all(x["relationship_type"] == "directory_listed_under_department" for x in rows))
        self.assertTrue(all(x["relationship_scope"] == "igod_directory_taxonomy_only" for x in rows))
        self.assertTrue(all(x["administrative_parentage_verified"] is False for x in rows))
        self.assertTrue(all(x["legal_parentage_verified"] is False for x in rows))
        self.assertTrue(all(x["ownership_verified"] is False for x in rows))
        self.assertTrue(all(x["legal_personhood_verified"] is False for x in rows))
    def test_each_relationship_has_valid_department_candidate_parent_and_evidence(self):
        rows = load("igod_department_directory_relationships")
        departments = {x["entity_id"] for x in load("departments")}
        claims = {x["claim_id"] for x in load("evidence_claims")}
        memberships = {x["membership_id"] for x in load("igod_directory_memberships")}
        for row in rows:
            self.assertIn(row["parent_entity_candidate_id"], departments)
            self.assertTrue(set(row["evidence_claim_ids"]).issubset(claims))
            if row["child_membership_id"] is not None:
                self.assertIn(row["child_membership_id"], memberships)
    def test_link_resolved_profiles_are_not_recorded_as_directly_retrieved(self):
        rows = [x for x in load("igod_department_directory_relationships") if x.get("parent_profile_url_derived")]
        self.assertTrue(rows)
        self.assertTrue(all(x["parent_profile_page_directly_retrieved"] is False for x in rows))
if __name__ == "__main__":
    unittest.main()
