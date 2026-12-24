import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))


class IGODCurrentSnapshotTests(unittest.TestCase):
    def test_commissions_snapshot_contains_seven_current_directory_memberships(self):
        rows = [x for x in load("igod_directory_memberships") if x["directory_category_code"] == "commissions"]
        self.assertEqual(len(rows), 7)
        self.assertEqual({x["visible_position"] for x in rows}, set(range(1, 8)))
        self.assertTrue(all(x["category_result_total"] == 7 for x in rows))
        self.assertTrue(all(x["source_evidence_id"] == "CLM-IGOD-MP-COMMISSIONS-7-20261224" for x in rows))
        self.assertIn("Staff Selection Commission (SSC), Madhya Pradesh Region", {x["display_name"] for x in rows})
        self.assertTrue(all(x["record_status"] == "raw_directory_membership_candidate" for x in rows))
        self.assertTrue(all(x["legal_form_status"] == "not_determined_from_directory_category" for x in rows))

    def test_category_observation_and_evidence_claim_match_the_seven_memberships(self):
        obs = next(x for x in load("igod_category_observations") if x["category_code"] == "commissions")
        claim = next(x for x in load("evidence_claims") if x["claim_id"] == "CLM-IGOD-MP-COMMISSIONS-7-20261224")
        rows = [x for x in load("igod_directory_memberships") if x["directory_category_code"] == "commissions"]
        self.assertEqual(obs["result_count"], 7)
        self.assertEqual(obs["captured_named_entries"], len(rows))
        self.assertEqual(obs["retrieved_at"], "2026-12-24")
        self.assertEqual(obs["page_last_updated"], "2026-12-23")
        self.assertEqual(claim["result_count"], 7)
        self.assertEqual(claim["retrieved_at"], "2026-12-24")

    def test_others_and_districts_remain_explicitly_partial(self):
        observations = {x["category_code"]: x for x in load("igod_category_observations")}
        self.assertEqual(observations["others"]["result_count"], 40)
        self.assertEqual(observations["others"]["captured_named_entries"], 30)
        self.assertEqual(observations["others"]["capture_status"], "partial_visible_records")
        self.assertEqual(observations["districts"]["result_count"], 55)
        self.assertEqual(observations["districts"]["captured_named_entries"], 25)
        self.assertEqual(observations["districts"]["capture_status"], "partial_first_visible_group")

    def test_duplicate_audit_reconciles_raw_membership_count_and_website_counts(self):
        memberships = load("igod_directory_memberships")
        audit = load("igod_duplicate_audit")[0]
        self.assertEqual(audit["raw_membership_count"], len(memberships))
        self.assertEqual(audit["normalized_unique_display_names"], len({x["display_name"].strip().lower() for x in memberships}))
        self.assertEqual(audit["listed_website_count"], sum(bool(x.get("official_website_url")) for x in memberships))
        self.assertEqual(audit["records_without_listed_website"], sum(not x.get("official_website_url") for x in memberships))

    def test_registry_uses_updated_commissions_observation(self):
        registry = load("registry_reconciliation")
        row = next(x for x in registry["current_observations"] if x["observation_id"] == "OBS-IGOD-COMMISSIONS-7")
        self.assertEqual(row["value"], 7)
        self.assertEqual(row["as_of_date"], "2026-12-24")


if __name__ == "__main__":
    unittest.main()
