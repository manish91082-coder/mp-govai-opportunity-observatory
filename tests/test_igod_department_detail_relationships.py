import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))


class IGODDepartmentDetailRelationshipTests(unittest.TestCase):
    def test_profile_observations_retain_direct_and_link_resolved_states(self):
        rows = load("igod_department_detail_observations")
        self.assertEqual(len(rows), 17)
        self.assertEqual(sum(bool(x["profile_page_directly_retrieved"]) for x in rows), 1)
        self.assertTrue(all(x["legal_parentage_verified"] is False for x in rows))

    def test_directory_edges_preserve_only_directory_scope_and_current_counts(self):
        rows = load("igod_department_directory_relationships")
        self.assertEqual(len(rows), 82)
        self.assertEqual(sum(x["parent_entity_candidate_id"] is not None for x in rows), 75)
        self.assertEqual(sum(x["parent_entity_candidate_id"] is None for x in rows), 7)
        self.assertTrue(all(x["relationship_scope"] == "igod_directory_taxonomy_only" for x in rows))
        self.assertTrue(all(x["administrative_parentage_verified"] is False for x in rows))
        self.assertTrue(all(x["legal_parentage_verified"] is False for x in rows))
        self.assertTrue(all(x["ownership_verified"] is False for x in rows))
        self.assertTrue(all(x["legal_personhood_verified"] is False for x in rows))

    def test_housing_environment_children_keep_both_candidate_parents_unresolved(self):
        rows = [x for x in load("igod_department_directory_relationships") if x["parent_igod_organization_id"] == "4556"]
        self.assertEqual(len(rows), 6)
        for row in rows:
            self.assertEqual(row["relationship_type"], "directory_listed_under_unresolved_department_label")
            self.assertEqual(row["parent_resolution_status"], "unresolved_multiple_candidates")
            self.assertEqual(set(row["candidate_parent_entity_ids"]), {"MP-DEPT-URBAN_HOUSING", "MP-DEPT-ENVIRONMENT"})
            self.assertEqual(row["parent_igod_organization_id"], "4556")

    def test_unresolved_profile_observation_keeps_canonical_parent_null(self):
        row = next(x for x in load("igod_department_detail_observations") if x["parent_igod_organization_id"] == "4556")
        self.assertIsNone(row["parent_entity_candidate_id"])
        self.assertEqual(set(row["candidate_selector_entity_ids"]), {"MP-DEPT-URBAN_HOUSING", "MP-DEPT-ENVIRONMENT"})
        self.assertEqual(row["child_record_count"], 6)
        self.assertFalse(row["legal_parentage_verified"])

    def test_children_reuse_existing_membership_ids(self):
        rows = [x for x in load("igod_department_directory_relationships") if x["parent_igod_organization_id"] == "4556"]
        self.assertEqual(len(rows), 6)
        self.assertTrue(all(x["child_membership_id"] for x in rows))
        ids = {x["membership_id"] for x in load("igod_directory_memberships")}
        self.assertTrue(all(x["child_membership_id"] in ids for x in rows))


    def test_biodiversity_biotechnology_label_remains_unmapped(self):
        row = next(x for x in load("igod_department_detail_observations") if x["parent_igod_organization_id"] == "799")
        self.assertIsNone(row["parent_entity_candidate_id"])
        self.assertEqual(row["candidate_selector_entity_ids"], [])
        self.assertEqual(row["parent_resolution_status"], "no_selector_candidate_match")
        self.assertEqual(row["child_record_count"], 1)

    def test_unmapped_label_edge_reuses_existing_membership_without_assigning_parent(self):
        row = next(x for x in load("igod_department_directory_relationships") if x["parent_igod_organization_id"] == "799")
        self.assertIsNone(row["parent_entity_candidate_id"])
        self.assertEqual(row["candidate_parent_entity_ids"], [])
        self.assertEqual(row["relationship_type"], "directory_listed_under_unmapped_department_label")
        self.assertEqual(row["child_membership_id"], "IGOD-MP-OTHERS-018")

    def test_resolved_relationships_have_valid_candidate_parents_and_evidence(self):
        rows = [x for x in load("igod_department_directory_relationships") if x["parent_entity_candidate_id"] is not None]
        departments = {x["entity_id"] for x in load("departments")}
        claims = {x["claim_id"] for x in load("evidence_claims")}
        memberships = {x["membership_id"] for x in load("igod_directory_memberships")}
        for row in rows:
            self.assertIn(row["parent_entity_candidate_id"], departments)
            self.assertTrue(set(row["evidence_claim_ids"]).issubset(claims))
            if row["child_membership_id"] is not None:
                self.assertIn(row["child_membership_id"], memberships)


if __name__ == "__main__":
    unittest.main()
