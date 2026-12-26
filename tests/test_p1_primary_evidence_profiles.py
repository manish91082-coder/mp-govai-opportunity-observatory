import json,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
APP=(ROOT/"assets/js/app.js").read_text(encoding="utf-8")
HTML=(ROOT/"index.html").read_text(encoding="utf-8")
DATAJS=(ROOT/"assets/js/data.js").read_text(encoding="utf-8")
D=json.loads((ROOT/"data/p1_primary_evidence_profiles.json").read_text(encoding="utf-8"))
P=D["profiles"][0]
class P1PrimaryEvidenceProfileTests(unittest.TestCase):
 def test_dtcp_profile_is_linked_to_igod_membership(self):
  self.assertEqual(P["institution"]["membership_id"],"IGOD-MP-DIRECTORATES-008")
  self.assertEqual(P["institution"]["display_name"],"Directorate of Town and Country Planning, Madhya Pradesh")
 def test_administrative_parent_is_corroborated_but_not_legal_parentage(self):
  self.assertEqual(P["administrative_relationships"][0]["parent_name"],"Urban Development and Housing Department, Government of Madhya Pradesh")
  self.assertFalse(P["legal_parentage_verified"])
  self.assertFalse(P["official_instrument_verified"])
 def test_existing_alpass_is_documented_not_runtime_verified(self):
  self.assertTrue(any(x["system_name"].startswith("ALPASS") for x in P["existing_systems"]))
  self.assertTrue(all(x["runtime_status"]=="not independently runtime-tested in this research pass" for x in P["existing_systems"] if x["system_name"].startswith("ALPASS")))
 def test_audit_findings_are_historically_scoped(self):
  self.assertTrue(all(x["classification"]=="historical_audit_finding_not_current_status" for x in P["audit_findings"]))
  self.assertTrue(any("94%" in x["finding"] for x in P["audit_findings"]))
 def test_ai_opportunities_remain_hypotheses(self):
  self.assertTrue(all(x["status"]=="research_hypothesis_not_owner_validated" for x in P["automation_hypotheses"]))
 def test_profile_and_evidence_are_rendered_in_dashboard(self):
  self.assertIn('"p1_primary_evidence_profiles"',DATAJS)
  self.assertIn('id="p1-primary-evidence-profiles"',HTML)
  self.assertIn('$("#p1-primary-evidence-profiles")',APP)
 def test_source_references_are_present(self):
  self.assertGreaterEqual(len(P["evidence"]),7)
  self.assertTrue(all(x["url"].startswith("https://") for x in P["evidence"]))

 def test_mppcb_profile_has_audit_backed_system_findings_and_scope(self):
  m=next(x for x in D["profiles"] if x["profile_id"]=="P1-MPPCB-001")
  self.assertEqual(m["institution"]["membership_id"],"IGOD-MP-BOARDS-012")
  self.assertEqual(len(m["evidence"]),8)
  self.assertTrue(any("XGN" in x["system_name"] for x in m["existing_systems"]))
  self.assertTrue(any("60.39%" in x["finding"] for x in m["audit_findings"]))
  self.assertTrue(all(x["status"]=="research_hypothesis_not_owner_validated" for x in m["automation_hypotheses"]))
 def test_historical_pre_rfp_is_not_misrepresented_as_live_tender(self):
  m=next(x for x in D["profiles"] if x["profile_id"]=="P1-MPPCB-001")
  self.assertTrue(all("historical_pre_rfp" in x["status"] for x in m["technology_procurement"]))
  self.assertFalse(m["owner_validated"])
 def test_renderer_includes_process_and_procurement_context(self):
  self.assertIn("Documented operational processes",APP)
  self.assertIn("Technology procurement history / references",APP)

if __name__=="__main__":unittest.main()
