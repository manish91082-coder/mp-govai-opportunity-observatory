import json
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))
class IGODUnmatchedDepartmentHeadingTests(unittest.TestCase):
    def test_two_extra_headings_remain_outside_selector_crosswalk(self):
        rows=load("igod_unmatched_department_heading_reconciliation")
        self.assertEqual(len(rows),2)
        self.assertEqual({x["igod_organization_id"] for x in rows},{"799","4556"})
        self.assertTrue(all(x["canonical_selector_candidate_id"] is None for x in rows))
        self.assertTrue(all(x["automatic_merge"] is False for x in rows))
        self.assertTrue(all(x["legal_parentage_verified"] is False for x in rows))
    def test_housing_environment_keeps_two_hypotheses_unresolved(self):
        row=next(x for x in load("igod_unmatched_department_heading_reconciliation") if x["igod_organization_id"]=="4556")
        self.assertEqual(set(row["selector_candidate_ids"]),{"MP-DEPT-URBAN_HOUSING","MP-DEPT-ENVIRONMENT"})
        self.assertEqual(len(row["candidate_mapping_hypotheses"]),2)
        self.assertEqual(row["resolution_status"],"ambiguous_composite_heading_multiple_candidate_hypotheses")
    def test_child_counts_and_claim_references_are_present(self):
        rows=load("igod_unmatched_department_heading_reconciliation")
        claims={x["claim_id"] for x in load("evidence_claims")}
        for row in rows:
            self.assertEqual(row["child_directory_entry_count"],sum(x["result_count"] for x in row["listed_categories"]))
            self.assertIn(row["evidence_claim_id"],claims)
if __name__ == "__main__":
    unittest.main()
