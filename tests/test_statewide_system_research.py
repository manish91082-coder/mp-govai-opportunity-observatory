import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(name):
    return json.loads((ROOT / "data" / name).read_text(encoding="utf-8"))


class StatewideSystemResearchTests(unittest.TestCase):
    def test_nic_september_profile_and_claim_links(self):
        sources = {x["source_id"]: x for x in load("sources.json")}
        claims = {x["claim_id"]: x for x in load("evidence_claims.json")}
        source = sources["SRC-NIC-MP-STATE-PROFILE-SEPT-2026"]
        self.assertFalse(source["enabled"])
        self.assertEqual(source["published_month"], "2026-09")
        claim_ids = {
            "CLM-NIC-MP-EUTTAR-IMPLEMENTED-2026-09",
            "CLM-NIC-MP-CS-OFFICE-MIS-IMPLEMENTED-2026-09",
            "CLM-NIC-MP-ECABINET-IMPLEMENTED-2026-01",
            "CLM-NIC-MP-CM-DASHBOARD-WORKFLOWS-2026-09"
        }
        self.assertTrue(claim_ids.issubset(claims))
        for claim_id in claim_ids:
            self.assertEqual(claims[claim_id]["source_url"], source["url"])
            self.assertEqual(claims[claim_id]["evidence_grade"], "V1")

    def test_statewide_systems_keep_owner_and_usage_unknown(self):
        rows = {x["system_observation_id"]: x for x in load("digital_system_observations.json")}
        expected = {"SYSOBS-MP-EUTTAR-2026-09","SYSOBS-MP-CS-OFFICE-MIS-2026-09","SYSOBS-MP-ECABINET-2026-09","SYSOBS-MP-CM-DASHBOARD-2026-09"}
        self.assertTrue(expected.issubset(rows))
        for key in expected:
            self.assertIsNone(rows[key]["owner_entity_candidate_id"])
            self.assertEqual(rows[key]["owner_entity_mapping_status"], "not_resolved_to_canonical_owner")
            self.assertEqual(rows[key]["employee_workflow_usage"], "not_verified")
            self.assertEqual(rows[key]["department_integrations"], "not_verified")

    def test_source_metric_period_and_current_status_caveats_are_preserved(self):
        rows = [x for x in load("system_coverage_observations.json") if x["statement_status"] == "official_nic_state_profile_september_2026"]
        self.assertEqual(len(rows), 5)
        self.assertTrue(all(x["snapshot_date_precision"] == "publication_month_only; source does not specify metric-period basis" for x in rows))
        self.assertTrue(all(x["current_dec_2026_status"] == "not_verified" for x in rows))
        euttar = next(x for x in rows if x["observation_id"] == "SYS-COVERAGE-MP-EUTTAR-NIC-2026-09")
        saving = next(x for x in euttar["metric_values"] if x["metric"] == "Estimated annual savings")
        self.assertIn("estimate", euttar["notes"].lower())
        self.assertIn("NIC estimate", saving["unit"])

    def test_statewide_processes_remain_observations_not_gaps(self):
        rows = load("statewide_process_observations.json")
        self.assertEqual(len(rows), 6)
        sources = {x["source_id"] for x in load("sources.json")}
        claims = {x["claim_id"] for x in load("evidence_claims.json")}
        systems = {x["system_observation_id"] for x in load("digital_system_observations.json")}
        for row in rows:
            self.assertFalse(row["verified_gap"])
            self.assertEqual(row["current_volume"], "unknown")
            self.assertEqual(row["candidate_status"], "public_system_workflow_observation_only")
            self.assertEqual(row["current_workflow_verification"], "not_verified_after_2026-09")
            self.assertFalse(row["person_data_stored"])
            self.assertTrue(set(row["source_ids"]).issubset(sources))
            self.assertTrue(set(row["claim_ids"]).issubset(claims))
            self.assertTrue(set(row["system_observation_ids"]).issubset(systems))

    def test_system_overlaps_are_unresolved_and_block_duplicate_build(self):
        rows = load("system_relationship_observations.json")
        self.assertEqual(len(rows), 10)
        allowed = {"identity_mapping_unresolved","integration_and_boundary_not_published","product_and_data_lineage_unresolved"}
        self.assertTrue(all(x["relationship_status"] in allowed for x in rows))
        self.assertTrue(all(x["no_duplicate_build_rule"] and x["unresolved_items"] for x in rows))

    def test_hr_stack_overlap_relations_are_separate_from_product_identity(self):
        rows = {x['relationship_id']: x for x in load('system_relationship_observations.json')}
        expected = {
            'SYSREL-EHRMS-EMANDI-HR-OVERLAP-2026-12',
            'SYSREL-EHRMS-EOFFICE-PIMS-OVERLAP-2026-12',
            'SYSREL-EHRMS-SPARROW-APAR-BOUNDARY-2026-12'
        }
        self.assertTrue(expected.issubset(rows))
        for key in expected:
            self.assertEqual(rows[key]['relationship_status'], 'integration_and_boundary_not_published')
            self.assertTrue(rows[key]['no_duplicate_build_rule'])
            self.assertTrue(rows[key]['unresolved_items'])

    def test_attendance_stack_relations_remain_unresolved_and_block_duplicate_build(self):
        rows = {x['relationship_id']: x for x in load('system_relationship_observations.json')}
        expected = {
            'SYSREL-EHRMS-SARTHAK-ATTENDANCE-OVERLAP-2026-12',
            'SYSREL-EMANDI-MANDIBOARD-UPASTHITI-IDENTITY-2026-12',
            'SYSREL-SARTHAK-MANDIBOARD-UPASTHITI-ATTENDANCE-2026-12'
        }
        self.assertTrue(expected.issubset(rows))
        for key in expected:
            self.assertIn(rows[key]['relationship_status'], {'identity_mapping_unresolved','integration_and_boundary_not_published'})
            self.assertTrue(rows[key]['no_duplicate_build_rule'])
            self.assertTrue(rows[key]['unresolved_items'])

    def test_ehrms_department_enquiry_identity_remains_unresolved(self):
        rows = {x['relationship_id']: x for x in load('system_relationship_observations.json')}
        item = rows['SYSREL-EHRMS-DEPARTMENT-ENQUIRY-IDENTITY-2026-12']
        self.assertEqual(item['relationship_status'], 'identity_mapping_unresolved')
        self.assertIn('hosted under hrms.mp.gov.in', item['evidence_basis'])
        self.assertTrue(item['no_duplicate_build_rule'])
        self.assertTrue(item['unresolved_items'])

    def test_social_justice_ehrms_adoption_snapshot_is_not_a_statewide_rate(self):
        rows = load('system_coverage_observations.json')
        item = next(x for x in rows if x['observation_id']=='SYS-COVERAGE-EHRMS-SOCIAL-JUSTICE-2026-02')
        metrics = {x['metric']:x for x in item['metric_values']}
        self.assertEqual(metrics['Officer/employee information registered in eHRMS']['value'], 640)
        self.assertEqual(metrics['Districts with registration reported']['value'], 52)
        self.assertEqual(metrics['FY 2025-26 annual property declarations uploaded']['value'], 1)
        self.assertIn('denominator not provided', metrics['Officer/employee information registered in eHRMS']['unit'])
        self.assertEqual(item['current_dec_2026_status'], 'not_verified')
    def test_dashboard_loads_and_renders_new_datasets(self):
        data_js = (ROOT / "assets" / "js" / "data.js").read_text(encoding="utf-8")
        app_js = (ROOT / "assets" / "js" / "app.js").read_text(encoding="utf-8")
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('"statewide_process_observations"', data_js)
        self.assertIn('"system_relationship_observations"', data_js)
        self.assertIn('"system_responsibility_observations"', data_js)
        self.assertIn('"department_enquiry_compliance_controls"', data_js)
        self.assertIn('arr("statewide_process_observations")', app_js)
        self.assertIn('$("#statewide-process-evidence-table")', app_js)
        self.assertIn('$("#system-relationship-observation-table")', app_js)
        self.assertIn('arr("system_responsibility_observations")', app_js)
        self.assertIn('arr("department_enquiry_compliance_controls")', app_js)
        self.assertIn('$("#department-enquiry-compliance-table")', app_js)
        self.assertIn('$("#department-enquiry-compliance-table")', app_js)
        self.assertIn('$("#system-responsibility-observation-table")', app_js)
        self.assertIn('id="statewide-process-evidence-table"', html)
        self.assertIn('id="system-relationship-observation-table"', html)
        self.assertIn('id="system-responsibility-observation-table"', html)
        self.assertIn('id="department-enquiry-compliance-table"', html)
        self.assertIn('id="department-enquiry-compliance-table"', html)



    def test_dashboard_coverage_rows_display_source_dates_precision_and_caveats(self):
        app = (ROOT / "assets" / "js" / "app.js").read_text(encoding="utf-8")
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn("snapshot_date_precision", app)
        self.assertIn("x.notes ||", app)
        self.assertIn("coverageSourceById", app)
        self.assertIn("Multiple dated snapshots", html)
        self.assertIn("Interpretation and measurement caveat", html)

if __name__ == "__main__":
    unittest.main()
