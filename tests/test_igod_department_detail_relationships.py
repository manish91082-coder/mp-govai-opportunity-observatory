import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))


class IGODDepartmentDetailRelationshipTests(unittest.TestCase):
    def test_prd_detail_profile_has_three_category_groups_and_four_child_rows(self):
        observations = load("igod_department_detail_observations")
        self.assertEqual(len(observations), 1)
        row = observations[0]
        self.assertEqual(row["parent_entity_candidate_id"], "MP-DEPT-PANCHAYAT_RURAL")
        self.assertEqual(row["parent_igod_organization_id"], "10113")
        self.assertEqual(row["category_counts"], {"boards": 1, "schemes": 2, "others": 1})
        self.assertEqual(row["child_record_count"], 4)
        self.assertFalse(row["legal_parentage_verified"])

    def test_four_directory_children_are_linked_but_not_promoted_to_legal_parentage(self):
        rows = load("igod_department_directory_relationships")
        self.assertEqual(len(rows), 4)
        self.assertEqual({x["child_display_name"] for x in rows}, {
            "Madhya Pradesh Rural Road Development Authority, Madhya Pradesh",
            "Madhya Pradesh Rajya Aajeevika Forum",
            "Panchayat Darpan 2.0, Madhya Pradesh",
            "Swachh Bharat Mission (Gramin), Madhya Pradesh"
        })
        self.assertTrue(all(x["relationship_type"] == "directory_listed_under_department" for x in rows))
        self.assertTrue(all(x["relationship_scope"] == "igod_directory_taxonomy_only" for x in rows))
        self.assertTrue(all(x["administrative_parentage_verified"] is False for x in rows))
        self.assertTrue(all(x["legal_parentage_verified"] is False for x in rows))
        self.assertTrue(all(x["ownership_verified"] is False for x in rows))
        self.assertTrue(all(x["legal_personhood_verified"] is False for x in rows))

    def test_child_membership_links_reuse_existing_ids_when_available(self):
        rows = load("igod_department_directory_relationships")
        expected = {
            "Madhya Pradesh Rural Road Development Authority, Madhya Pradesh": "IGOD-MP-BOARDS-015",
            "Madhya Pradesh Rajya Aajeevika Forum": "IGOD-MP-SCHEMES-013",
            "Panchayat Darpan 2.0, Madhya Pradesh": "IGOD-MP-SCHEMES-003",
            "Swachh Bharat Mission (Gramin), Madhya Pradesh": None
        }
        for row in rows:
            self.assertEqual(row["child_membership_id"], expected[row["child_display_name"]])

    def test_evidence_claim_scopes_the_relationship_to_directory_placement(self):
        claim = next(x for x in load("evidence_claims") if x["claim_id"] == "CLM-IGOD-MP-PRD-DETAIL-20261224")
        self.assertFalse(claim["legal_parentage_verified"])
        self.assertEqual(claim["category_counts"], {"boards": 1, "schemes": 2, "others": 1})
        self.assertEqual(len(claim["listed_children"]), 4)


if __name__ == "__main__":
    unittest.main()
