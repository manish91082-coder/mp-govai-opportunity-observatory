import json
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))
class EMandiProcessHypothesisTests(unittest.TestCase):
    def test_four_historical_workflow_hypotheses_are_registered(self):
        rows=load("system_process_hypotheses")
        self.assertEqual(len(rows),4)
        self.assertTrue(all(x["candidate_status"]=="historical_process_candidate_only" for x in rows))
        self.assertTrue(all(x["process_gap_status"]=="not_assessed" for x in rows))
        self.assertTrue(all(x["approved_for_automation"] is False for x in rows))
    def test_current_status_volume_and_integrations_remain_unknown(self):
        rows=load("system_process_hypotheses")
        self.assertTrue(all(x["current_production_status"]=="not_verified" for x in rows))
        self.assertTrue(all(x["current_employee_usage"]=="not_verified" for x in rows))
        self.assertTrue(all(x["process_volume"]=="unknown" for x in rows))
        self.assertTrue(all(x["integration_status"]=="not_verified" for x in rows))
    def test_no_personal_data_values_are_stored(self):
        rows=load("system_process_hypotheses")
        self.assertTrue(all(x["personal_data_values_collected"] is False for x in rows))
        serialized=json.dumps(rows).lower()
        self.assertNotIn("9425606246",serialized)
        self.assertNotIn("smt prabha",serialized)
        self.assertNotIn("suraj kumar",serialized)
if __name__ == "__main__":
    unittest.main()
