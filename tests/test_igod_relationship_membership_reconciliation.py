import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))


class IGODChildMembershipReconciliationTests(unittest.TestCase):
    def test_reconciliation_covers_all_directory_edges_once(self):
        rows = load("igod_relationship_membership_reconciliation")
        edges = load("igod_department_directory_relationships")
        self.assertEqual(len(rows), 81)
        self.assertEqual({x["relationship_id"] for x in rows}, {x["relationship_id"] for x in edges})
        self.assertEqual(len({x["relationship_id"] for x in rows}), 81)

    def test_new_housing_environment_edges_reuse_existing_membership_ids(self):
        rows = load("igod_relationship_membership_reconciliation")
        subset = [x for x in rows if x["relationship_id"].startswith("IGOD-REL-4556-")]
        self.assertEqual(len(subset), 6)
        self.assertTrue(all(x["linked_membership_id"] for x in subset))
        self.assertTrue(all(x["resolution_status"] == "exact_membership_link_reused" for x in subset))
        self.assertTrue(all(x["automatic_merge"] is False for x in subset))
        self.assertTrue(all(x["legal_entity_identity_inferred"] is False for x in subset))


    def test_biodiversity_unmapped_parent_child_reuses_existing_raw_membership(self):
        rows = load("igod_relationship_membership_reconciliation")
        row = next(x for x in rows if x["relationship_id"] == "IGOD-REL-799-OTHERS-001")
        self.assertEqual(row["linked_membership_id"], "IGOD-MP-OTHERS-018")
        self.assertIsNone(row["candidate_membership_id"])
        self.assertFalse(row["automatic_merge"])
        self.assertFalse(row["legal_entity_identity_inferred"])

    def test_one_suffix_variant_candidate_is_not_auto_linked(self):
        rows = load("igod_relationship_membership_reconciliation")
        candidates = [x for x in rows if x["resolution_status"] == "single_suffix_variant_candidate_pending_manual_review"]
        self.assertEqual(len(candidates), 1)
        row = candidates[0]
        self.assertEqual(row["relationship_id"], "IGOD-REL-10046-OTHERS-002")
        self.assertEqual(row["candidate_membership_id"], "IGOD-MP-OTHERS-022")
        self.assertIsNone(row["linked_membership_id"])
        self.assertFalse(row["automatic_merge"])
        self.assertFalse(row["legal_entity_identity_inferred"])

    def test_seven_detail_only_names_remain_unmatched(self):
        rows = load("igod_relationship_membership_reconciliation")
        unmatched = [x for x in rows if x["resolution_status"] == "no_safe_name_match_detail_only"]
        self.assertEqual(len(unmatched), 7)
        self.assertTrue(all(x["candidate_membership_id"] is None for x in unmatched))
        self.assertTrue(all(x["linked_membership_id"] is None for x in unmatched))


if __name__ == "__main__":
    unittest.main()
