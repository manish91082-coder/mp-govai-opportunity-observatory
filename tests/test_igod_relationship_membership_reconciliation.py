import json
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))
class IGODChildMembershipReconciliationTests(unittest.TestCase):
    def test_reconciliation_covers_all_75_directory_edges_once(self):
        rows=load("igod_relationship_membership_reconciliation")
        edges=load("igod_department_directory_relationships")
        self.assertEqual(len(rows),75)
        self.assertEqual({x["relationship_id"] for x in rows},{x["relationship_id"] for x in edges})
        self.assertEqual(len({x["relationship_id"] for x in rows}),75)
    def test_one_suffix_variant_candidate_is_not_auto_linked(self):
        rows=load("igod_relationship_membership_reconciliation")
        candidates=[x for x in rows if x["resolution_status"]=="single_suffix_variant_candidate_pending_manual_review"]
        self.assertEqual(len(candidates),1)
        row=candidates[0]
        self.assertEqual(row["relationship_id"],"IGOD-REL-10046-OTHERS-002")
        self.assertEqual(row["candidate_membership_id"],"IGOD-MP-OTHERS-022")
        self.assertIsNone(row["linked_membership_id"])
        self.assertFalse(row["automatic_merge"])
        self.assertFalse(row["legal_entity_identity_inferred"])
    def test_seven_detail_only_names_remain_unmatched(self):
        rows=load("igod_relationship_membership_reconciliation")
        unmatched=[x for x in rows if x["resolution_status"]=="no_safe_name_match_detail_only"]
        self.assertEqual(len(unmatched),7)
        self.assertTrue(all(x["candidate_membership_id"] is None for x in unmatched))
        self.assertTrue(all(x["linked_membership_id"] is None for x in unmatched))
if __name__ == "__main__":
    unittest.main()
