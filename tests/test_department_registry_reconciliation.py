import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))


class DepartmentRegistryReconciliationTests(unittest.TestCase):

    def test_base_rules_compilation_cutoff_is_not_misrepresented_as_original_rule_date(self):
        register = json.loads((ROOT / "data" / "rules_version_register.json").read_text(encoding="utf-8"))
        base = register["base_compilation"]
        self.assertEqual(base["date"], "2023-10-06")
        self.assertIn("compilation cut-off", base["date_semantics"])
        self.assertFalse(base["retrieved_full_text"])
        self.assertIsNone(register["authoritative_department_count"])
        order = next(x for x in register["related_but_distinct_orders"] if x.get("gazette_number") == "396")
        self.assertEqual(order["rule_invoked"], "Rule 4")
        self.assertTrue(order["not_schedule_amendment"])
        self.assertIn("issue_metadata_confirmed", order["identity_match_status"])

    def test_forest_has_historical_allocation_lead_but_is_not_promoted_to_current_schedule_match(self):
        row = next(x for x in load("department_schedule_registry_crosswalk") if x["source_entity_id"] == "MP-DEPT-FOREST")
        lead = row["historical_schedule_lead"]
        self.assertEqual(lead["gazette_number"], "378")
        self.assertEqual(lead["gazette_date"], "2014-08-25")
        self.assertFalse(lead["current_2023_schedule_heading_verified"])
        self.assertIsNone(row["canonical_entity_id"])
        self.assertEqual(row["relationship_type"], "unmatched_in_reviewed_amendment_ledger")
        self.assertIn("not_absence_evidence", row["reconciliation_status"])


    def test_gazette_378_issue_title_and_pdf_filename_are_recorded_without_inferred_operative_effect(self):
        register = json.loads((ROOT / "data" / "rules_version_register.json").read_text(encoding="utf-8"))
        hist = next(x for x in register["historical_pre_compilation_instruments"] if str(x["gazette_number"]) == "378")
        self.assertEqual(hist["embedded_pdf_filename"], "1410665432-2014-08-25-378.pdf")
        self.assertIn("Omission of Biodiversity", hist["issue_title_as_indexed"])
        self.assertIn("unread", hist["issue_metadata_status"].lower())
        forest = next(x for x in load("department_schedule_registry_crosswalk") if x["source_entity_id"] == "MP-DEPT-FOREST")
        self.assertIsNone(forest["canonical_entity_id"])

    def test_gazette_396_issue_metadata_is_separate_from_schedule_amendments(self):
        register = json.loads((ROOT / "data" / "rules_version_register.json").read_text(encoding="utf-8"))
        order = next(x for x in register["related_but_distinct_orders"] if x.get("gazette_number") == "396")
        self.assertEqual(order["embedded_pdf_filename"], "2023-12-30-Ex-396_compressed.pdf")
        self.assertTrue(order["not_schedule_amendment"])
        self.assertIn("original_No396_PDF_unread", order["status"])


    def test_official_govtpress_rules_archive_is_a_distinct_manual_review_route(self):
        sources = load("sources")
        claims = load("evidence_claims")
        source = next(x for x in sources if x["source_id"] == "SRC-MP-GOVTPRESS-ACTS-RULES-ARCHIVE")
        claim = next(x for x in claims if x["claim_id"] == "CLM-MP-GOVTPRESS-RULES-ARCHIVE-OBSERVED-2026-12-25")
        register = json.loads((ROOT / "data" / "rules_version_register.json").read_text(encoding="utf-8"))
        self.assertEqual(source["url"], "https://govtpress.mp.gov.in/rules")
        self.assertFalse(source["enabled"])
        self.assertEqual(source["monitoring_mode"], "manual_review_only")
        self.assertEqual(source["page_last_updated"], "2025-07-08")
        self.assertFalse(claim["individual_business_allocation_rules_record_retrieved"])
        self.assertFalse(claim["individual_rules_pdf_retrieved"])
        self.assertEqual(register["official_rules_archive_observation"]["source_id"], source["source_id"])
        self.assertEqual(register["official_rules_archive_observation"]["operating_mode"], "manual_review_only")
        self.assertIsNone(register["authoritative_department_count"])


    def test_gazette_309_supports_forest_and_panchayat_names_without_resolving_allocation_schedule(self):
        sources = load("sources")
        claims = load("evidence_claims")
        departments = load("departments")
        crosswalk = load("department_schedule_registry_crosswalk")
        source = next(x for x in sources if x["source_id"] == "SRC-MP-GAZETTE-FOREST-PANCHAYAT-REFERENCE-2025-11-11-309")
        claim = next(x for x in claims if x["claim_id"] == "CLM-MP-GAZETTE-FOREST-PANCHAYAT-REFERENCE-2025-11-11-309")
        self.assertEqual(source["gazette_number"], "309")
        self.assertEqual(source["gazette_date"], "2025-11-11")
        self.assertFalse(source["original_government_press_pdf_verified"])
        self.assertIn("Panchayat and Rural Development Department", claim["claim_text"])
        self.assertIn("Forest Department", claim["claim_text"])
        self.assertEqual(set(claim["supports_entity_ids"]), {"MP-DEPT-FOREST", "MP-DEPT-PANCHAYAT_RURAL", "MP-BODY-STATE-BIODIVERSITY-BOARD"})
        for entity_id in ("MP-DEPT-FOREST", "MP-DEPT-PANCHAYAT_RURAL"):
            department = next(x for x in departments if x["entity_id"] == entity_id)
            relation = next(x for x in crosswalk if x["source_entity_id"] == entity_id)
            self.assertIn(claim["claim_id"], department["evidence_ids"])
            self.assertIn(claim["claim_id"], relation["evidence_ids"])
            self.assertIsNone(relation["canonical_entity_id"])
            self.assertEqual(relation["relationship_type"], "unmatched_in_reviewed_amendment_ledger")
            self.assertFalse(relation["gazetted_name_reference"]["schedule_placement_verified"])


    def test_mpsbb_is_registered_as_a_statutory_board_under_forest_department(self):
        entities = {x["entity_id"]: x for x in load("entities")}
        relationships = load("relationships")
        sources = {x["source_id"]: x for x in load("sources")}
        claims = {x["claim_id"]: x for x in load("evidence_claims")}
        forest = entities["MP-DEPT-FOREST"]
        panchayat = entities["MP-DEPT-PANCHAYAT_RURAL"]
        board = entities["MP-BODY-STATE-BIODIVERSITY-BOARD"]
        self.assertEqual(forest["record_status"], "directory_candidate")
        self.assertEqual(panchayat["record_status"], "directory_candidate")
        self.assertEqual(board["entity_type"], "board")
        self.assertEqual(board["parent_entity_id"], "MP-DEPT-FOREST")
        self.assertEqual(board["verification_status"], "officially_reported")
        self.assertEqual(board["effective_from"], "2005-04-11")
        self.assertEqual(board["reported_constitution_notification_date"], "2005-04-11")
        self.assertFalse(board["original_constitution_notification_retrieved"])
        self.assertEqual(sources["SRC-MPFOREST-MPSBB-BIODIVERSITY-PARK-RFP-2024"]["document_date"], "2024-10-04")
        self.assertEqual(claims["CLM-MPSBB-CONSTITUTION-NOTIFICATION-DATE-2005-04-11-RFP"]["reported_constitution_notification_date"], "2005-04-11")
        rel = next(x for x in relationships if x["relationship_id"] == "REL-MP-FOREST-DEPT-TO-STATE-BIODIVERSITY-BOARD")
        self.assertEqual(rel["from_entity_id"], "MP-DEPT-FOREST")
        self.assertEqual(rel["to_entity_id"], "MP-BODY-STATE-BIODIVERSITY-BOARD")
        self.assertEqual(rel["relationship_type"], "statutory_autonomous_body_of")
        self.assertIsNone(rel["effective_from"])
        self.assertTrue(set(rel["basis_claim_ids"]).issubset(set(claims)))

    def test_2004_biodiversity_rules_notification_is_not_merged_with_2005_board_notification(self):
        sources = {x["source_id"]: x for x in load("sources")}
        claims = {x["claim_id"]: x for x in load("evidence_claims")}
        board = next(x for x in load("entities") if x["entity_id"] == "MP-BODY-STATE-BIODIVERSITY-BOARD")
        rules_source = sources["SRC-NBA-MP-BIOLOGICAL-DIVERSITY-RULES-2004"]
        rules_claim = claims["CLM-MP-BIOLOGICAL-DIVERSITY-RULES-2004-NOTIFICATION-2004-12-17"]
        annual_claim = claims["CLM-NBA-AR-2005-06-MP-SBB-ESTABLISHMENT-REFERENCE-2004-12-17"]
        self.assertEqual(rules_source["notification_number"], "F.1-2/2003/LVII")
        self.assertEqual(rules_source["document_date"], "2004-12-17")
        self.assertEqual(rules_claim["notification_number"], "F.1-2/2003/LVII")
        self.assertEqual(board["reported_constitution_notification_reference"], "F 1-2-2002-LVII (cited by Gazette No.309/2025; original 11 Apr 2005 notice not retrieved)")
        self.assertEqual(annual_claim["document_identity_status"], "2005_06_report_table_reference_not_accepted_as_original_board_notice")
        self.assertEqual(board["effective_from"], "2005-04-11")
        self.assertIsNone(load("registry_reconciliation")["authoritative_master_department_count"])


    def test_official_sources_corroborate_mpsbb_effective_date_and_separate_the_2004_rules_notice(self):
        sources = {x["source_id"]: x for x in load("sources")}
        claims = {x["claim_id"]: x for x in load("evidence_claims")}
        board = next(x for x in load("entities") if x["entity_id"] == "MP-BODY-STATE-BIODIVERSITY-BOARD")
        self.assertEqual(sources["SRC-MPFOREST-MPSBB-QUIZ-BOOK-2019"]["reported_board_constitution_notification_date"], "2005-04-11")
        self.assertEqual(sources["SRC-NBA-ANNUAL-REPORT-2008-09-MP-SBB"]["reported_board_effective_date"], "2005-04-11")
        self.assertEqual(sources["SRC-NBA-ANNUAL-REPORT-2004-05-MP-SBB"]["reported_status_at_report_time"], "Chairman not yet notified")
        self.assertEqual(claims["CLM-NBA-AR-2008-09-MPSBB-EFFECTIVE-DATE-2005-04-11"]["reported_board_effective_date"], "2005-04-11")
        self.assertEqual(board["effective_from"], "2005-04-11")
        self.assertFalse(board["original_constitution_notification_retrieved"])
        self.assertIn("NBA_annual_report_table_anomaly_preserved", board["notification_identity_reconciliation"]["conflict_status"])
        self.assertEqual(sources["SRC-NBA-ANNUAL-REPORT-2008-09-MP-SBB"]["rules_table_notification_date"], "2004-12-17")

    def test_all_56_selector_labels_have_one_crosswalk_row(self):
        selector = load("departments")
        crosswalk = load("department_schedule_registry_crosswalk")
        self.assertEqual(len(selector), 56)
        self.assertEqual(len(crosswalk), 56)
        self.assertEqual({x["entity_id"] for x in selector}, {x["source_entity_id"] for x in crosswalk})
        self.assertEqual(len({x["source_entity_id"] for x in crosswalk}), 56)

    def test_no369_has_48_schedule_rows_and_47_direct_selector_matches(self):
        matrix = [x for x in load("legal_function_allocation_matrix") if str(x.get("gazette_number")) == "369"]
        crosswalk = load("department_schedule_registry_crosswalk")
        direct = [x for x in crosswalk if x["relationship_type"] == "schedule_heading_observed_direct_match"]
        self.assertEqual(len(matrix), 48)
        self.assertEqual(len({x["department_candidate_id"] for x in matrix}), 48)
        self.assertEqual(len(direct), 47)
        self.assertEqual({x["source_entity_id"] for x in direct}, {x["department_candidate_id"] for x in matrix if x["department_candidate_id"] != "MP-DEPT-HEALTH_MEDICAL"})

    def test_all_no369_schedule_candidates_are_entities_but_not_verified_master(self):
        entities = {x["entity_id"]: x for x in load("entities")}
        matrix = [x for x in load("legal_function_allocation_matrix") if str(x.get("gazette_number")) == "369"]
        self.assertTrue({x["department_candidate_id"] for x in matrix}.issubset(set(entities)))
        for row in matrix:
            entity = entities[row["department_candidate_id"]]
            self.assertEqual(entity["entity_type"], "department")
            self.assertEqual(entity["record_status"], "canonical_candidate")
            self.assertIsNone(entity.get("effective_from"))
            self.assertNotEqual(entity["verification_status"], "verified")

    def test_phme_legacy_labels_map_to_one_canonical_entity(self):
        rows = [x for x in load("department_schedule_registry_crosswalk") if x["relationship_type"] == "legacy_alias_merged_into_canonical"]
        self.assertEqual({x["source_entity_id"] for x in rows}, {"MP-DEPT-HEALTH_FAMILY", "MP-DEPT-MEDICAL_ED"})
        self.assertEqual({x["canonical_entity_id"] for x in rows}, {"MP-DEPT-HEALTH_MEDICAL"})

    def test_other_partial_schedule_headings_remain_separate(self):
        rows = {x["source_entity_id"]: x for x in load("department_schedule_registry_crosswalk")}
        self.assertEqual(rows["MP-DEPT-ENERGY"]["gazette_number"], "280")
        self.assertEqual(rows["MP-DEPT-BGTRR"]["gazette_number"], "317")
        self.assertEqual(rows["MP-DEPT-PARLIAMENTARY"]["gazette_number"], "157")
        animal = rows["MP-DEPT-ANIMAL_HUSBANDRY"]
        self.assertEqual(animal["gazette_number"], "279")
        self.assertEqual(animal["verification_status"], "secondary")
        self.assertIsNone(animal["effective_from"])
        self.assertIn("pending", animal["reconciliation_status"])

    def test_unmatched_labels_and_gad_personnel_are_not_absence_or_department_claims(self):
        rows = {x["source_entity_id"]: x for x in load("department_schedule_registry_crosswalk")}
        for entity_id in ("MP-DEPT-FOREST", "MP-DEPT-PANCHAYAT_RURAL"):
            self.assertIsNone(rows[entity_id]["canonical_entity_id"])
            self.assertIn("not_absence_evidence", rows[entity_id]["reconciliation_status"])
        personnel = rows["MP-DEPT-GAD_PERSONNEL"]
        self.assertIsNone(personnel["canonical_entity_id"])
        self.assertEqual(personnel["relationship_type"], "possible_functional_unit_not_separate_department")

    def test_official_gazette_search_portal_is_registered_but_not_enabled(self):
        source = next(x for x in load("sources") if x["source_id"] == "SRC-MP-GOVTPRESS-GAZETTE-SEARCH-PORTAL")
        claim = next(x for x in load("evidence_claims") if x["claim_id"] == "CLM-MP-GOVTPRESS-GAZETTE-PORTAL-OBSERVED-2026-12-24")
        self.assertEqual(source["url"], "https://govtpress.mp.gov.in/gazette")
        self.assertFalse(source["enabled"])
        self.assertEqual(source["monitoring_mode"], "manual_review_only")
        self.assertFalse(claim["individual_gazette_pdf_retrieved"])
        self.assertFalse(claim["unattended_access_permission_established"])
        self.assertEqual(claim["terms_page_url"], "https://govtpress.mp.gov.in/terms-of-use")
        self.assertEqual(claim["hyperlink_policy_url"], "https://govtpress.mp.gov.in/hyperlink-policy")
        self.assertFalse(claim["automated_access_permission_established"])
        self.assertEqual(source["monitoring_mode"], "manual_review_only")

    def test_registry_master_count_remains_null(self):
        registry = load("registry_reconciliation")
        summary = registry["partial_schedule_identity_reconciliation"]
        self.assertEqual(summary["selector_crosswalk"]["crosswalk_records"], 56)
        self.assertEqual(summary["selector_crosswalk"]["no369_direct_label_matches"], 47)
        self.assertEqual(summary["selector_crosswalk"]["distinct_schedule_heading_candidates_observed_across_reviewed_instruments"], 52)
        self.assertIsNone(registry["authoritative_master_department_count"])
        self.assertIsNone(summary["authoritative_master_department_count"])
        self.assertFalse(summary["complete_current_consolidated_schedule"])

    def test_crosswalk_schema_file_parses_and_documentation_preserves_limitations(self):
        schema = json.loads((ROOT / "schemas" / "department-schedule-registry-crosswalk.schema.json").read_text(encoding="utf-8"))
        doc = (ROOT / "docs" / "MASTER_DEPARTMENT_REGISTRY_RECONCILIATION_2026-12-24.md").read_text(encoding="utf-8")
        self.assertEqual(schema["title"], "MP department selector to legal Schedule evidence crosswalk (partial)")
        self.assertIn("not a legal master count", doc.lower())
        self.assertIn("not evidence of absence", doc.lower())


if __name__ == "__main__":
    unittest.main()
