import json, unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def load(name):
    return json.loads((ROOT/"data"/name).read_text(encoding="utf-8"))
class StructureTests(unittest.TestCase):
    def test_required_datasets_parse(self):
        for path in (ROOT/"data").glob("*.json"):
            with self.subTest(file=path.name): json.loads(path.read_text(encoding="utf-8"))
    def test_schemas_parse(self):
        for path in (ROOT/"schemas").glob("*.schema.json"):
            with self.subTest(file=path.name): json.loads(path.read_text(encoding="utf-8"))
    def test_no_enabled_unreviewed_sources(self):
        self.assertTrue(all(not s.get("enabled") or s.get("terms_review_status")=="approved" for s in load("sources.json")))
    def test_rules_register_keeps_authoritative_count_null(self):
        rules=load("rules_version_register.json")
        self.assertIsNone(rules["authoritative_department_count"])
        self.assertFalse(rules["current_consolidated_schedule_as_of_2026_12_23"])
        self.assertEqual(rules["latest_schedule_amendment_identified"],"2025-12-30")
    def test_no_employee_personal_dataset(self):
        self.assertFalse((ROOT/"data/employees.json").exists())
    def test_department_candidates_have_unique_ids_and_evidence(self):
        rows=load("departments.json")
        ids=[x["entity_id"] for x in rows]
        self.assertEqual(len(ids),len(set(ids)))
        self.assertEqual(len(rows),56)
        self.assertTrue(all(x.get("evidence_ids") and x.get("record_status")=="directory_candidate" for x in rows))
        self.assertTrue(all(x.get("verification_status")!="verified" for x in rows))
    def test_gad_personnel_selector_not_counted_as_independent_department(self):
        item=next(x for x in load("departments.json") if x["entity_id"]=="MP-DEPT-GAD_PERSONNEL")
        self.assertEqual(item["entity_type"],"other")
        self.assertEqual(item["classification_status"],"needs_GAD_confirmation")
    def test_directory_observations_not_master_roster_counts(self):
        rows=load("directory_observations.json")
        self.assertTrue(rows)
        self.assertTrue(all(x["can_be_used_as_master_department_count"] is False for x in rows))
    def test_health_departments_crosswalk_to_one_canonical_successor(self):
        rows=load("departments.json")
        entities=load("entities.json")
        links=load("entity_crosswalk.json")
        canonical=next(x for x in entities if x["entity_id"]=="MP-DEPT-HEALTH_MEDICAL")
        self.assertEqual(canonical["name_hi"],"लोक स्वास्थ्य एवं चिकित्सा शिक्षा विभाग")
        self.assertEqual(len([x for x in links if x["canonical_entity_id"]==canonical["entity_id"]]),2)
        for source_id in ["MP-DEPT-HEALTH_FAMILY","MP-DEPT-MEDICAL_ED"]:
            row=next(x for x in rows if x["entity_id"]==source_id)
            self.assertEqual(row["canonical_entity_id"],canonical["entity_id"])
            self.assertEqual(row["classification_status"],"merged_into_canonical_entity")
    def test_health_subordinate_candidates_have_evidence(self):
        entities=load("entities.json")
        health=[x for x in entities if x.get("parent_entity_id")=="MP-DEPT-HEALTH_MEDICAL"]
        self.assertGreaterEqual(len(health),9)
        self.assertTrue(all(x.get("evidence_ids") for x in health))
    def test_portal_navigation_crosswalk_is_47_unique_links_to_selector_candidates(self):
        rows=load("navigation_crosswalk.json")
        selector_ids={x["entity_id"] for x in load("departments.json")}
        self.assertEqual(len(rows),47)
        self.assertEqual(len({x["navigation_id"] for x in rows}),47)
        self.assertEqual(len({x["eservice_candidate_entity_id"] for x in rows}),47)
        self.assertTrue(all(x["eservice_candidate_entity_id"] in selector_ids for x in rows))
    def test_navigation_crosswalk_summary_does_not_infer_absence(self):
        summary=load("navigation_crosswalk_summary.json")
        self.assertEqual(summary["observed_link_count"],47)
        self.assertEqual(summary["target_selector_count"],56)
        self.assertEqual(summary["unmatched_count"],9)
        self.assertIn("does not prove",summary["unmatched_interpretation"])
    def test_health_report_internal_director_count_conflict_not_averaged(self):
        rows=load("organizational_observations.json")
        item=next(x for x in rows if x["observation_id"]=="OBS-PHME-DIRECTOR-COUNT-INTERNAL-CONFLICT")
        self.assertIsNone(item["observed_value"])
if __name__=="__main__": unittest.main()
