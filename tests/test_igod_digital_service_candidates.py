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
    def test_no_internal_usage_or_system_capabilities_are_assumed(self):
        rows=load("igod_digital_service_candidates")
        self.assertTrue(all(x["internal_workforce_use_status"]=="not_verified" for x in rows))
        self.assertTrue(all(x["functional_scope"]=="not_assessed_from_directory_label" for x in rows))
        self.assertTrue(all(x["deployment_status"]=="not_verified" for x in rows))
        self.assertTrue(all(x["opportunity_status"]=="not_a_verified_automation_opportunity" for x in rows))
        self.assertTrue(all(x["automatic_opportunity_generation"] is False for x in rows))
    def test_exact_name_comparison_is_preserved_as_limited_evidence(self):
        rows=load("igod_digital_service_candidates")
        self.assertTrue(all(x["existing_inventory_exact_name_match"] is False for x in rows))
        self.assertTrue(all(x["potential_overlap_status"]=="not_assessed_beyond_exact_name" for x in rows))
if __name__ == "__main__":
    unittest.main()
