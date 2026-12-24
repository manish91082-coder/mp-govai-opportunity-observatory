import json
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))
class IGODDigitalServiceLeadTests(unittest.TestCase):
    def test_fourteen_name_based_digital_platform_leads_are_registered(self):
        rows=load("igod_digital_service_candidates")
        self.assertEqual(len(rows),14)
        self.assertEqual(len({x["candidate_id"] for x in rows}),14)
        self.assertTrue(all(x["candidate_type"]=="digital_service_or_platform_discovery_lead" for x in rows))
    def test_e_mandi_has_internal_role_surface_but_current_use_is_not_verified(self):
        row=next(x for x in load("igod_digital_service_candidates") if x["igod_directory_label"]=="e-Mandi Portal, Madhya Pradesh")
        self.assertIn("historical_employee_manual_observed",row["internal_workforce_use_status"])
        self.assertIn("active_current_use_not_verified",row["internal_workforce_use_status"])
        self.assertIn("CLM-EMANDI-MP-ROLE-LOGIN-SURFACE-20261224",row["evidence_claim_ids"])
        self.assertIn("CLM-EMANDI-MP-SECRETARY-MANUAL-WORKFLOWS-20261224",row["evidence_claim_ids"])
        self.assertEqual(row["opportunity_status"],"not_a_verified_automation_opportunity")
    def test_e_uparjan_is_public_process_dependency_and_no_personal_data_is_ingested(self):
        row=next(x for x in load("igod_digital_service_candidates") if x["igod_directory_label"].startswith("e-Uparjan"))
        self.assertIn("six stages",row["notes"])
        self.assertIn("Aadhaar-linked or bank data",row["notes"])
        self.assertIn("public-service_dependency",row["project_scope_treatment"])
    def test_safari_remains_citizen_facing_and_outside_internal_automation_scope(self):
        row=next(x for x in load("igod_digital_service_candidates") if x["igod_directory_label"]=="Safari Reservation Portal, Madhya Pradesh")
        self.assertEqual(row["project_scope_treatment"],"citizen_facing_dependency_only_no_new_internal_workforce_opportunity")
        self.assertIn("CLM-MP-FOREST-SAFARI-CITIZEN-BOOKING-20261224",row["evidence_claim_ids"])
    def test_other_leads_remain_unverified_and_none_becomes_an_opportunity(self):
        rows=load("igod_digital_service_candidates")
        other=[x for x in rows if x["igod_directory_label"] not in {"e-Mandi Portal, Madhya Pradesh","e-Uparjan, Online Procurement Monitoring System, Madhya Pradesh","Safari Reservation Portal, Madhya Pradesh"}]
        self.assertTrue(all(x["internal_workforce_use_status"]=="not_verified" for x in other))
        self.assertTrue(all(x["deployment_status"]=="not_verified" for x in other))
        self.assertTrue(all(x["opportunity_status"]=="not_a_verified_automation_opportunity" for x in rows))
        self.assertTrue(all(x["automatic_opportunity_generation"] is False for x in rows))
if __name__ == "__main__":
    unittest.main()
