import json,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
APP=(ROOT/"assets/js/app.js").read_text(encoding="utf-8")
HTML=(ROOT/"index.html").read_text(encoding="utf-8")
DATAJS=(ROOT/"assets/js/data.js").read_text(encoding="utf-8")
D=json.loads((ROOT/"data/p1_primary_evidence_profiles.json").read_text(encoding="utf-8"))
TENDER_DATA=json.loads((ROOT/"data/tenders.json").read_text(encoding="utf-8"))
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
  self.assertEqual(len(m["evidence"]),11)
  self.assertTrue(any("XGN" in x["system_name"] for x in m["existing_systems"]))
  self.assertTrue(any("60.39%" in x["finding"] for x in m["audit_findings"]))
  self.assertTrue(all(x["status"]=="research_hypothesis_not_owner_validated" for x in m["automation_hypotheses"]))
 def test_historical_pre_rfp_is_not_misrepresented_as_live_tender(self):
  m=next(x for x in D["profiles"] if x["profile_id"]=="P1-MPPCB-001")
  self.assertTrue(any("historical_pre_rfp" in x["status"] for x in m["technology_procurement"]))
  self.assertFalse(m["owner_validated"])
 def test_renderer_includes_process_and_procurement_context(self):
  self.assertIn("Documented operational processes",APP)
  self.assertIn("Technology procurement history / references",APP)


 def test_mppcb_office_count_observations_are_not_conflated(self):
  m=next(x for x in D["profiles"] if x["profile_id"]=="P1-MPPCB-001")
  self.assertEqual(len(m["field_office_observations"]),4)
  self.assertTrue(all("not_" in x["classification"] or "claim" in x["classification"] or "list" in x["classification"] for x in m["field_office_observations"]))
  self.assertTrue(any("14 Regional Offices" in x["observation"] for x in m["field_office_observations"]))
  self.assertTrue(any("15 RO jurisdictions" in x["observation"] for x in m["field_office_observations"]))
 def test_mppcb_2025_tender_cancellation_is_not_active(self):
  m=next(x for x in D["profiles"] if x["profile_id"]=="P1-MPPCB-001")
  x=next(x for x in m["technology_procurement"] if x.get("tender_id")=="2025_MPPCB_416045_1")
  self.assertIn("cancelled",x["status"])
  self.assertEqual(x["tender_reference"],"MPPCB/RTWQMS/2025-2026")
 def test_mppcb_nov_2025_monitoring_orders_are_documented(self):
  m=next(x for x in D["profiles"] if x["profile_id"]=="P1-MPPCB-001")
  self.assertTrue(any(x["evidence_id"]=="EV-MPPCB-CAAQMS-ORDER-2025" for x in m["evidence"]))
  self.assertTrue(any("CAAQMS connectivity reconciliation" in x["process"] for x in m["processes"]))
  self.assertTrue(any("Environment Surveillance Centre" in x["system_name"] for x in m["existing_systems"]))
 def test_dashboard_renders_field_office_and_tender_identity(self):
  self.assertIn("Field-office coverage evidence",APP)
  self.assertIn("x.tender_reference",APP)


 def test_doppfi_profile_linked_and_parentage_not_overclaimed(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DOPPFI-001")
  self.assertEqual(x["institution"]["membership_id"],"IGOD-MP-DIRECTORATES-004")
  self.assertEqual(x["administrative_relationships"][0]["parent_name"],"Finance Department, Government of Madhya Pradesh")
  self.assertFalse(x["legal_parentage_verified"])
  self.assertFalse(x["official_instrument_verified"])
 def test_doppfi_edpf_notice_not_runtime_verified(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DOPPFI-001")
  s=next(y for y in x["existing_systems"] if "e-DPF" in y["system_name"])
  self.assertIn("not independently tested",s["runtime_status"])
 def test_doppfi_hypotheses_remain_unvalidated(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DOPPFI-001")
  self.assertGreaterEqual(len(x["automation_hypotheses"]),4)
  self.assertTrue(all(y["status"]=="research_hypothesis_not_owner_validated" for y in x["automation_hypotheses"]))
 def test_doppfi_gem_procurement_award_unknown(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DOPPFI-001")
  t=next(y for y in x["procurement"] if y["tender_id"]=="GEM/2025/B/5957216")
  self.assertIn("award",t["status"])
  self.assertIn("not_verified",t["status"])
 def test_doppfi_profile_count_updated(self):
  self.assertEqual(D["count"],len(D["profiles"]))
  self.assertEqual(D["count"],9)
  self.assertIn("P1-DOPPFI-001",json.dumps(D))
 

 def test_dif_profile_is_linked_to_existing_finance_entity_candidate(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DIF-001")
  self.assertEqual(x["institution"]["membership_id"],"IGOD-MP-DIRECTORATES-001")
  self.assertEqual(x["institution"]["canonical_entity_id"],"MP-HOD-FINANCE-DIF")
  self.assertFalse(x["legal_parentage_verified"])
  self.assertFalse(x["official_instrument_verified"])
 def test_dif_slbc_actions_are_source_linked(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DIF-001")
  self.assertTrue(any(y["evidence_id"]=="EV-DIF-SLBC-MINUTES-194-2025" for y in x["evidence"]))
  self.assertTrue(any("PM SVANidhi" in y["finding"] for y in x["audit_findings"]))
 def test_dif_acp_values_are_dated_not_current(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DIF-001")
  self.assertTrue(any("55 districts" in y["function"] for y in x["mandate_and_functions"]))
  self.assertTrue(any(y["classification"]=="dated_official_baseline_not_current_performance" for y in x["audit_findings"]))
 def test_helams_is_historical_and_not_runtime_verified(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DIF-001")
  h=next(y for y in x["existing_systems"] if "HELAMS" in y["system_name"])
  self.assertIn("Current availability",h["runtime_status"])
  self.assertTrue(any(y["evidence_id"]=="EV-DIF-HELAMS-HISTORICAL-2019" for y in x["evidence"]))
 def test_dif_automation_hypotheses_remain_unvalidated(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DIF-001")
  self.assertGreaterEqual(len(x["automation_hypotheses"]),5)
  self.assertTrue(all(y["status"]=="research_hypothesis_not_owner_validated" for y in x["automation_hypotheses"]))
 def test_dif_profile_does_not_claim_tender_or_system_ownership_without_evidence(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DIF-001")
  self.assertTrue(any("No DIF-specific technology tender" in y for y in x["gaps"]))
  self.assertFalse(x["owner_validated"])
 

 def test_dme_profile_is_linked_to_existing_entity_candidate(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DME-001")
  self.assertEqual(x["institution"]["membership_id"],"IGOD-MP-DIRECTORATES-002")
  self.assertEqual(x["institution"]["canonical_entity_id"],"MP-HOD-MEDICAL-EDUCATION-DIRECTORATE")
  self.assertFalse(x["legal_parentage_verified"])
  self.assertFalse(x["official_instrument_verified"])
 def test_dme_cag_financial_findings_are_historically_scoped(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DME-001")
  self.assertTrue(any("₹1,091.93 crore" in y["finding"] for y in x["audit_findings"]))
  self.assertTrue(any("₹312.72 crore" in y["finding"] for y in x["audit_findings"]))
  self.assertTrue(all(y["classification"].startswith("historical_") or y["classification"].startswith("dated_") for y in x["audit_findings"]))
 def test_dme_existing_finance_systems_are_not_replaced(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DME-001")
  self.assertTrue(any(y["system_name"].startswith("IFMIS") for y in x["existing_systems"]))
  self.assertTrue(any(y["system_name"].startswith("PFMS") for y in x["existing_systems"]))
 def test_dme_recruitment_portal_is_historical_not_live_verified(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DME-001")
  y=next(y for y in x["existing_systems"] if "recruitment application portal" in y["system_name"])
  self.assertIn("Current availability",y["runtime_status"])
 def test_dme_automation_hypotheses_remain_unvalidated(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DME-001")
  self.assertGreaterEqual(len(x["automation_hypotheses"]),6)
  self.assertTrue(all(y["status"]=="research_hypothesis_not_owner_validated" for y in x["automation_hypotheses"]))
 def test_dme_profile_does_not_infer_current_audit_status_or_tender_award(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DME-001")
  self.assertTrue(any("Current CAG action-taken status" in y for y in x["gaps"]))
  self.assertFalse(x["owner_validated"])




 def test_dmli_profile_identity_and_unverified_parentage(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DMLI-001")
  self.assertEqual(x["institution"]["membership_id"],"IGOD-MP-DIRECTORATES-003")
  self.assertEqual(x["institution"]["canonical_entity_id"],"MP-HOD-HOME-MEDICO-LEGAL-INSTITUTE")
  self.assertFalse(x["legal_parentage_verified"])
  self.assertFalse(x["official_instrument_verified"])
 def test_medleapr_is_not_attributed_to_dmli(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DMLI-001")
  s=next(y for y in x["existing_systems"] if y["system_name"].startswith("MedLEaPR"))
  self.assertIn("Directorate of Health Services",s["system_owner"])
  self.assertIn("do not attribute",s["system_relationship"])
 def test_dmli_workflow_hypotheses_are_unvalidated(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DMLI-001")
  self.assertGreaterEqual(len(x["automation_hypotheses"]),4)
  self.assertTrue(all(y["status"]=="research_hypothesis_not_owner_validated" for y in x["automation_hypotheses"]))
 def test_dmli_tender_records_are_pending_and_non_technology(self):
  rows=[x for x in TENDER_DATA if x.get("issuing_entity_id")=="MP-HOD-HOME-MEDICO-LEGAL-INSTITUTE"]
  self.assertEqual(len(rows),5)
  self.assertTrue(all(x["verification_status"]=="pending" for x in rows))
  self.assertTrue(all(x["technology_relevance_candidate"]=="non_technology_goods_candidate" for x in rows))


 def test_sainik_welfare_profile_is_linked_and_parentage_is_unverified(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DSW-001")
  self.assertEqual(x["institution"]["membership_id"],"IGOD-MP-DIRECTORATES-005")
  self.assertEqual(x["institution"]["canonical_entity_id"],"MP-HOD-HOME-SAINIK-WELFARE")
  self.assertFalse(x["legal_parentage_verified"])
  self.assertFalse(x["official_instrument_verified"])
 def test_sainik_welfare_existing_msainik_is_not_duplicated(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DSW-001")
  self.assertTrue(any(y["system_name"].startswith("mSainik") for y in x["existing_systems"]))
  self.assertIn("Do not propose replacement",x["existing_systems"][0]["system_relationship"])
 def test_sainik_welfare_network_is_24_zsb_55_districts_and_17_rest_houses(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DSW-001")
  n=x["administrative_network"]
  self.assertEqual(n["reported_zila_sainik_boards"],24)
  self.assertEqual(len(n["zila_sainik_boards"]),24)
  self.assertEqual(n["reported_district_coverage"],55)
  self.assertEqual(len(n["sainik_rest_house_locations"]),17)
 def test_sainik_welfare_hypotheses_remain_unvalidated(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DSW-001")
  self.assertGreaterEqual(len(x["automation_hypotheses"]),7)
  self.assertTrue(all(y["status"]=="research_hypothesis_not_owner_validated" for y in x["automation_hypotheses"]))
 def test_sainik_welfare_taxi_tender_is_secondary_and_not_verified(self):
  rows=[x for x in TENDER_DATA if x.get("tender_id")=="GEM-2026-B-7941804"]
  self.assertEqual(len(rows),1)
  self.assertEqual(rows[0]["verification_status"],"pending")
  self.assertEqual(rows[0]["current_status"],"unknown")


 def test_small_savings_profile_is_linked_but_parentage_unverified(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DSSL-001")
  self.assertEqual(x["institution"]["membership_id"],"IGOD-MP-DIRECTORATES-006")
  self.assertEqual(x["institution"]["canonical_entity_id"],"MP-DIR-SMALL-SAVINGS-LOTTERIES")
  self.assertFalse(x["legal_parentage_verified"])
  self.assertFalse(x["official_instrument_verified"])
 def test_small_savings_profile_preserves_dssf_dif_identity_conflict(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DSSL-001")
  self.assertTrue(any("identity_equivalence_unverified" in y["status"] for y in x["administrative_relationships"]))
  self.assertFalse(x["legal_parentage_verified"])
 def test_small_savings_aslaas_workflow_is_sourced_but_not_currently_verified(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DSSL-001")
  p=next(y for y in x["processes"] if "ASLAAS-5" in y["process"])
  self.assertIn("MP Annexure-B names Directorate of Institutional Finance",p["status"])
  self.assertEqual(x["current_operational_status_verified"],False)
 def test_small_savings_central_scheme_policy_is_not_attributed_to_state_directorate(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DSSL-001")
  self.assertTrue(any("Union Budget Division" in y["observation"] for y in x["public_activity_observations"]))
 def test_small_savings_lottery_status_is_not_inferred(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DSSL-001")
  self.assertTrue(any("lottery law status" in y.lower() and "not verified" in y.lower() for y in x["gaps"]))
  self.assertFalse(x["owner_validated"])
 def test_small_savings_hypotheses_remain_unvalidated(self):
  x=next(x for x in D["profiles"] if x["profile_id"]=="P1-DSSL-001")
  self.assertGreaterEqual(len(x["automation_hypotheses"]),2)
  self.assertTrue(all(y["status"]=="research_hypothesis_not_owner_validated" for y in x["automation_hypotheses"]))

if __name__=="__main__":unittest.main()
