import json, unittest
from pathlib import Path
D=Path(__file__).resolve().parents[1]/"data"
def read(n): return json.loads((D/n).read_text())
class DTECandidate(unittest.TestCase):
 def test_dte_bounded_scope(self):
  p=next(x for x in read("p1_primary_evidence_profiles.json")["profiles"] if x["profile_id"]=="P1-DTE-001")
  self.assertFalse(any(p[k] for k in ("legal_parentage_verified","official_instrument_verified","organisation_chart_verified","current_operational_status_verified","owner_validated")))
  self.assertEqual(len(p["technology_procurement"]),2)
  self.assertTrue(all(x["status"]=="research_hypothesis_not_owner_validated" for x in p["automation_hypotheses"]))
  t={x["tender_id"]:x for x in read("tenders.json")}
  self.assertNotIn("2025_DTE_469256_1",t)
  self.assertIsNone(t["2026_DTE_486681_1"]["issuing_entity_id"])
  self.assertEqual(t["2026_DTE_486681_1"]["current_status"],"unknown")
  self.assertEqual(t["2026_DTE_486681_1"]["verification_status"],"pending")
  self.assertEqual(t["2026_DTE_486681_1"]["original_deadline"],"2026-03-12T11:00:00+05:30")
  e=next(x for x in read("entities.json") if x["entity_id"]=="MP-DIR-TECHNICAL-EDUCATION")
  self.assertIsNone(e["parent_entity_id"])
  s=next(x for x in read("sources.json") if x["source_id"]=="SRC-DTE-SFAR-2024-25")
  self.assertIsNone(s["published_date"])
  self.assertFalse(s["enabled"])
