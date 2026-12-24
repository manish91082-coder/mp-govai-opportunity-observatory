import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))


class EMandiNicCoverageTests(unittest.TestCase):
    CLAIM_ID = "CLM-NIC-MP-EMANDI-HR-PAYROLL-COVERAGE-2026-09"
    SOURCE_ID = "SRC-NIC-MP-STATE-PROFILE-SEPT-2026"
    COVERAGE_ID = "SYS-COVERAGE-EMANDI-NIC-2026-09"
    SYSTEM_ID = "SYSOBS-MP-EMANDI-EANUGYA-2026-09"
    CANDIDATE_ID = "IGOD-DIGITAL-LEAD-003"

    def test_nic_claim_and_coverage_are_linked_and_dated(self):
        claim = next(x for x in load("evidence_claims") if x["claim_id"] == self.CLAIM_ID)
        row = next(x for x in load("system_coverage_observations") if x["observation_id"] == self.COVERAGE_ID)
        self.assertEqual(claim["page_reference"], "Printed pages 32–33 of 53")
        self.assertEqual(claim["evidence_grade"], "V1")
        self.assertEqual(row["source_id"], self.SOURCE_ID)
        self.assertEqual(row["claim_id"], self.CLAIM_ID)
        self.assertEqual(row["current_dec_2026_status"], "not_verified")
        self.assertIsNone(row["indore_office_specific_active_users"])

    def test_coverage_metrics_preserve_institutional_denominators(self):
        row = next(x for x in load("system_coverage_observations") if x["observation_id"] == self.COVERAGE_ID)
        values = {(x["metric"], x["unit"]): x["value"] for x in row["metric_values"]}
        self.assertEqual(values[("eMANDI implementation coverage", "APMCs; NIC-reported")], 259)
        self.assertEqual(values[("HR module implementation coverage", "Mandi offices; NIC-reported")], 259)
        self.assertEqual(values[("HR module implementation coverage", "divisional offices; NIC-reported")], 7)
        self.assertEqual(values[("HR module implementation coverage", "technical division offices; NIC-reported")], 13)

    def test_301_sub_apmc_is_not_completed_coverage(self):
        claim = next(x for x in load("evidence_claims") if x["claim_id"] == self.CLAIM_ID)
        row = next(x for x in load("system_coverage_observations") if x["observation_id"] == self.COVERAGE_ID)
        text = (claim["claim_text"] + " " + claim["scope_limit"] + " " + row["notes"]).lower()
        self.assertIn("301 sub-apmcs", text)
        self.assertIn("not evidence of completed", text)
        self.assertIn("under development", text)
        self.assertFalse(any(x.get("value") == 301 for x in row["metric_values"]))

    def test_system_record_preserves_owner_and_live_status_uncertainty(self):
        row = next(x for x in load("digital_system_observations") if x["system_observation_id"] == self.SYSTEM_ID)
        self.assertIsNone(row["owner_entity_candidate_id"])
        self.assertEqual(row["source_claim_id"], self.CLAIM_ID)
        self.assertIn("not_resolved", row["owner_entity_mapping_status"])
        self.assertIn("2026-09", row["operational_status"])
        self.assertIn("not independently reverified", row["status_currency"])
        self.assertEqual(row["employee_workflow_usage"], "not_verified")
        self.assertEqual(row["department_integrations"], "not_verified")

    def test_candidate_is_updated_without_promoting_an_opportunity(self):
        row = next(x for x in load("igod_digital_service_candidates") if x["candidate_id"] == self.CANDIDATE_ID)
        self.assertIn(self.CLAIM_ID, row["evidence_claim_ids"])
        self.assertIn("259", row["deployment_status"])
        self.assertIn("301", row["notes"])
        self.assertEqual(row["opportunity_status"], "not_a_verified_automation_opportunity")
        self.assertFalse(row["automatic_opportunity_generation"])

    def test_owner_validation_stays_uncontacted_and_unapproved(self):
        row = next(x for x in load("system_owner_validation_queue") if x["system_candidate_id"] == self.CANDIDATE_ID)
        self.assertIn(self.CLAIM_ID, row["linked_evidence_claim_ids"])
        self.assertEqual(row["validation_status"], "draft_not_sent")
        self.assertEqual(row["external_contact_status"], "not_contacted")
        self.assertFalse(row["approved_to_send"])
        self.assertTrue(any("301 Sub-APMC" in x for x in row["required_confirmation_topics"]))


if __name__ == "__main__":
    unittest.main()
