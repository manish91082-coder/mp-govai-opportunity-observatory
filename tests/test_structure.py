import json, unittest
from pathlib import Path
from scripts.classify_tenders import classify_tender, load_taxonomy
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
    def test_mphc_47_secretariat_department_count_is_dated_not_current_master(self):
        source = next(x for x in load("sources.json") if x["source_id"] == "SRC-MPHC-WA-628-2025-47-DEPARTMENTS")
        claim = next(x for x in load("evidence_claims.json") if x["claim_id"] == "CLM-MPHC-47-SECRETARIAT-DEPARTMENTS-2025-05-20")
        obs = next(x for x in load("directory_observations.json") if x["observation_id"] == "OBS-MPHC-47-SECRETARIAT-2025")
        registry = load("registry_reconciliation.json")
        self.assertFalse(source["enabled"])
        self.assertEqual(claim["published_date"], "2025-05-20")
        self.assertEqual(claim["paragraph_reference"], "11")
        self.assertEqual(obs["observed_value"], 47)
        self.assertFalse(obs["can_be_used_as_master_department_count"])
        self.assertIsNone(registry["authoritative_master_department_count"])

    def test_february_2024_gazette_no30_and_phme_merger_reference_are_same_underlying_event_likely(self):
        rules = load("rules_version_register.json")
        schedule = load("rules_schedule_amendments.json")
        sources = load("sources.json")
        claims = load("evidence_claims.json")
        crosswalk = load("entity_crosswalk.json")
        amendment = next(x for x in rules["identified_amendments"] if x["date"] == "2024-02-12" and str(x["number"]) == "30")
        source = next(x for x in sources if x["source_id"] == "SRC-GAD-ALLOCATION-20240212-30")
        claim = next(x for x in claims if x["claim_id"] == "CLM-GAD-ALLOCATION-20240212-30-INDEX")
        reconciliation = next(x for x in rules["document_identity_reconciliations"] if x["reconciliation_id"] == "DOC-ID-GAD-NO30-PHME-MERGER-2024-02-12")
        row = next(x for x in schedule if x["gazette_number"] == "30")
        self.assertEqual(amendment["number"], "30")
        self.assertEqual(amendment["source_id"], "SRC-GAD-ALLOCATION-20240212-30")
        self.assertTrue(source["page_image_retrieved"])
        self.assertEqual(source["gazette_page_number"], 59)
        self.assertFalse(source["pdf_bytes_retrieved"])
        self.assertFalse(source["complete_document_extent_verified"])
        self.assertEqual(claim["notification_reference_as_printed"], "F-1-05-2020-एक (1)")
        self.assertEqual(claim["reference_variant_in_official_department_report"], "F-1-5/2020/एक (1)")
        self.assertIn("same_underlying", claim["document_identity_reconciliation_status"])
        self.assertTrue(reconciliation["do_not_count_as_two_legal_changes"])
        self.assertEqual(row["department_entity_id"], "MP-DEPT-HEALTH_MEDICAL")
        self.assertEqual(row["gazette_page_numbers_observed"], [59])
        self.assertIsNone(row["legal_effective_from"])
        self.assertFalse(row["complete_document_extent_verified"])
        self.assertTrue(row["same_underlying_instrument_as_phme_merger_reference_likely"])
        for item in crosswalk:
            if item["canonical_entity_id"] == "MP-DEPT-HEALTH_MEDICAL":
                self.assertIn("CLM-GAD-ALLOCATION-20240212-30-INDEX", item["basis_claim_ids"])
        self.assertIsNone(rules["authoritative_department_count"])


    def test_business_allocation_2024_amendments_have_separate_source_claims_and_no_inferred_effects(self):
        rules = load("rules_version_register.json")
        sources = load("sources.json")
        claims = load("evidence_claims.json")
        expected = [("2024-02-12", "30"), ("2024-03-22", "110"), ("2024-07-10", "197"),
                    ("2024-09-26", "280"), ("2024-09-26", "279"), ("2024-11-18", "317")]
        for date, number in expected:
            row = next(x for x in rules["identified_amendments"] if x["date"] == date and str(x["number"]) == number)
            source = next(x for x in sources if x["source_id"] == row["source_id"])
            claim = next(x for x in claims if x["claim_id"] == row["claim_id"])
            self.assertFalse(source["enabled"])
            if number == "30":
                self.assertTrue(source["page_image_retrieved"])
                self.assertEqual(claim["verification_status"], "gazette_page_59_image_read_phme_schedule_replacement_correlated_to_official_report_reference_original_pdf_pending")
                self.assertFalse(source["pdf_bytes_retrieved"])
                self.assertIn("strongly correlated", claim["scope_limit"])
            elif number == "110":
                self.assertTrue(source["page_image_retrieved"])
                self.assertEqual(source["gazette_page_number"], 219)
                self.assertEqual(claim["verification_status"], "gazette_page_219_image_read_complete_operative_text_and_signature_visible_original_pdf_hash_pending")
                self.assertFalse(source["pdf_bytes_retrieved"])
                self.assertIn("does not establish", claim["claim_text"])
            elif number == "197":
                self.assertTrue(source["page_image_retrieved"])
                self.assertEqual(source["gazette_page_number"], 393)
                self.assertEqual(claim["verification_status"], "gazette_page_393_image_read_transport_serial6_deleted_pwd_serial10_railway_function_added_original_pdf_hash_pending")
                self.assertFalse(source["pdf_bytes_retrieved"])
                self.assertIn("Transport serial 6 content is not available", claim["scope_limit"])
            elif number in {"279", "280", "317"}:
                self.assertTrue(source["page_image_retrieved"])
                self.assertEqual(claim["verification_status"], source["verification_status"])
                self.assertFalse(source["pdf_bytes_retrieved"])
                self.assertFalse(source["complete_document_extent_verified"])
            else:
                self.assertEqual(claim["verification_status"], "third_party_index_date_number_observed_content_not_retrieved")
                self.assertFalse(claim["pdf_bytes_retrieved"])
                self.assertIn("original GAD/Government Press instrument", claim["scope_limit"])
        self.assertIsNone(rules["authoritative_department_count"])
        self.assertFalse(rules["current_consolidated_schedule_as_of_2026_12_23"])

    def test_rules_register_keeps_authoritative_count_null(self):
        rules=load("rules_version_register.json")
        self.assertIsNone(rules["authoritative_department_count"])
        self.assertFalse(rules["current_consolidated_schedule_as_of_2026_12_23"])
        self.assertEqual(rules["latest_schedule_amendment_identified"],"2026-06-12")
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
    def test_igod_category_observations_keep_distinct_non_additive_counts(self):
        rows=load("igod_category_observations.json")
        by={x["category_code"]:x for x in rows}
        self.assertEqual(by["departments"]["result_count"],54)
        self.assertEqual(by["departments"]["captured_named_entries"],54)
        self.assertEqual(by["departments"]["page_last_updated"],"2026-12-24")
        self.assertEqual(by["departments"]["retrieved_at"],"2026-12-25")
        self.assertEqual(by["directorates"]["result_count"],15)
        self.assertEqual(by["boards"]["result_count"],25)
        self.assertEqual(by["psus"]["result_count"],7)
        self.assertEqual(by["commissions"]["result_count"],7)
        self.assertEqual(by["others"]["result_count"],40)
        self.assertEqual(by["others"]["captured_named_entries"],30)
        self.assertEqual(by["districts"]["result_count"],55)
        self.assertEqual(by["districts"]["captured_named_entries"],25)
    def test_igod_memberships_are_raw_unclassified_candidates(self):
        rows=load("igod_directory_memberships.json")
        self.assertEqual(len(rows),136)
        self.assertEqual(len({x["membership_id"] for x in rows}),136)
        self.assertTrue(all(x["legal_form_status"]=="not_determined_from_directory_category" for x in rows))
        self.assertTrue(all(x["parent_entity_id"] is None for x in rows))
    def test_district_directory_55_names_from_state_portal_and_25_igod_crosschecks(self):
        rows=load("district_directory_candidates.json")
        self.assertEqual(len(rows),55)
        self.assertEqual(len({x["district_candidate_id"] for x in rows}),55)
        self.assertEqual(len({x["state_portal_position"] for x in rows}),55)
        self.assertTrue(all(x["capture_status"]=="complete_state_portal_listing" for x in rows))
        self.assertEqual(sum(1 for x in rows if x["igod_crosscheck"]["present_in_first_25_igod_records"]),25)
        khandwa=next(x for x in rows if x["name_en"]=="Khandwa")
        self.assertEqual(khandwa["igod_crosscheck"]["igod_display_name"],"Khandwa (East Nimar)")
        self.assertEqual(khandwa["parent_division_id"], next(x["division_candidate_id"] for x in load("division_directory_candidates.json") if x["name_en"]=="Indore"))
    def test_district_division_relationships_are_source_linked_and_cross_registry_consistent(self):
        rels=load("district_division_relationships.json")
        districts=load("district_directory_candidates.json")
        divisions=load("division_directory_candidates.json")
        sources={x["source_id"] for x in load("sources.json")}
        claims={x["claim_id"] for x in load("evidence_claims.json")}
        self.assertEqual(len(rels),55)
        self.assertEqual(len({x["district_candidate_id"] for x in rels}),55)
        self.assertEqual({x["district_candidate_id"] for x in rels},{x["district_candidate_id"] for x in districts})
        division_by_id={x["division_candidate_id"]:x for x in divisions}
        division_ids=set(division_by_id)
        district_by_id={x["district_candidate_id"]:x for x in districts}
        self.assertTrue(all(x["candidate_parent_division_id"] in division_ids for x in rels))
        for row in rels:
            district=district_by_id[row["district_candidate_id"]]
            division=division_by_id[row["candidate_parent_division_id"]]
            self.assertEqual(row["district_name"],district["display_name"])
            self.assertEqual(row["division_name"],division["display_name"])
            self.assertEqual(row.get("parent_division_id"),district.get("parent_division_id"))
            self.assertIn(row["source_id"],sources)
            self.assertIn(row["source_evidence_id"],claims)
            self.assertTrue(row.get("source_url"))
        assigned=[x for x in rels if x["parent_division_id"] is not None]
        unresolved=[x for x in rels if x["parent_division_id"] is None]
        self.assertEqual(len(assigned)+len(unresolved),len(rels))
        self.assertTrue(all(x["parent_division_id"]==x["candidate_parent_division_id"] for x in assigned))
        self.assertTrue(all(x["verification_status"] in ("officially_reported","verified") for x in assigned))
        self.assertTrue(all(x["relationship_status"] in ("source_linked_candidate","verified") for x in assigned))
        self.assertTrue(all(x["verification_status"] in ("contradictory","pending") for x in unresolved))
        self.assertTrue(all(x["relationship_status"] in ("source_conflict_pending_primary_order","pending") for x in unresolved))
        # Directory-level relationship evidence does not establish a legal effective date.
        for district_name, division_id in (("Pandhurna","MP-DIVISION-05"),("Maihar","MP-DIVISION-07")):
            row=next(x for x in rels if x["district_name"]==district_name)
            self.assertEqual(row["parent_division_id"],division_id)
            self.assertEqual(row["verification_status"],"officially_reported")
            self.assertEqual(row["relationship_status"],"source_linked_candidate")
            self.assertIsNone(row.get("effective_from"))
    def test_official_division_district_counts_total_55(self):
        rows=load("district_division_relationships.json")
        expected={"Bhopal":5,"Chambal":3,"Gwalior":5,"Indore":8,"Jabalpur":9,"Narmadapuram":3,"Rewa":6,"Sagar":6,"Shahdol":3,"Ujjain":7}
        actual={name:sum(1 for x in rows if x["division_name"]==name) for name in expected}
        self.assertEqual(actual,expected)
    def test_division_directory_has_10_names_and_no_inferred_district_parentage(self):
        rows=load("division_directory_candidates.json")
        self.assertEqual(len(rows),10)
        self.assertTrue(all(x["parent_relationship_status"]=="unresolved" for x in rows))
    def test_igod_duplicate_audit_distinguishes_exact_duplicates_from_legal_entities(self):
        audit=load("igod_duplicate_audit.json")[0]
        self.assertEqual(audit["raw_membership_count"],136)
        self.assertEqual(audit["normalized_unique_display_names"],136)
        self.assertEqual(audit["exact_normalized_duplicate_group_count"],0)
        self.assertEqual(audit["listed_website_count"],114)
        self.assertEqual(audit["unique_website_domains"],114)
        self.assertEqual(audit["repeated_website_domain_group_count"],0)
        self.assertEqual(audit["records_without_listed_website"],22)
        self.assertEqual(len(audit["possible_relationship_reviews"]),2)
        self.assertIn("not proof",audit["conclusion"].lower())
    def test_procurement_policy_change_is_pending_not_effective(self):
        rows=load("procurement_policy_changes.json")
        self.assertEqual(len(rows),1)
        item=rows[0]
        self.assertEqual(item["previous_allocated_department"],"Micro, Small and Medium Enterprises Department")
        self.assertEqual(item["cabinet_approved_allocated_department"],"Finance Department")
        self.assertEqual(item["status"],"cabinet_approved_notification_pending")
        self.assertIsNone(item["effective_from"])
        self.assertIn("does not prove",item["scope_limit"].lower())
    def test_animal_husbandry_rename_is_pending_notification(self):
        rows=load("departments.json")
        candidate=next(x for x in rows if x["entity_id"]=="MP-DEPT-ANIMAL_HUSBANDRY")
        entities=load("entities.json")
        canonical=next(x for x in entities if x["entity_id"]=="MP-DEPT-COW_HUSBANDRY_ANIMAL")
        self.assertEqual(candidate["classification_status"],"renamed_to_canonical_entity_pending_notification")
        self.assertEqual(candidate["canonical_entity_id"],canonical["entity_id"])
        self.assertEqual(canonical["classification_status"],"cabinet_approved_pending_official_notification")
        self.assertIsNone(canonical["effective_from"])
    def test_indore_pilot_retains_24_admin_unit_candidates_and_unresolved_tehsils(self):
        rows=load("administrative_unit_candidates.json")
        self.assertEqual(len(rows),24)
        self.assertEqual(sum(x["unit_type"]=="revenue_tehsil" for x in rows),10)
        self.assertEqual(sum(x["unit_type"]=="revenue_subdivision" for x in rows),10)
        self.assertEqual(sum(x["unit_type"]=="development_block" for x in rows),4)
        self.assertTrue(all(x["current_status"]=="gazette_notified_or_continued_and_current_directory_listed_lgd_mapping_pending" for x in rows if x["unit_type"]=="revenue_tehsil"))
    def test_indore_data_quality_flags_expose_counts_and_census_freeze(self):
        flags=load("administrative_unit_data_quality_flags.json")
        self.assertEqual(len(flags),14)
        ids={x["flag_id"] for x in flags}
        self.assertTrue({"DQ-INDORE-TEHSIL-COUNT-CONFLICT","DQ-INDORE-VILLAGE-COUNT-CONFLICT","DQ-LGD-CAPTCHA-ACCESS","DQ-MP-ADMIN-UNIT-CENSUS-FREEZE"}.issubset(ids))
    def test_lgd_source_registered_but_not_automated(self):
        source=next(x for x in load("sources.json") if x["source_id"]=="SRC-LGD-MAIN")
        self.assertFalse(source["enabled"])
        self.assertIn("CAPTCHA",source["notes"])
    def test_indore_gis_is_public_description_not_proof_of_internal_employee_ai(self):
        system=load("digital_system_observations.json")[0]
        self.assertEqual(system["system_name"],"Indore GIS")
        self.assertEqual(system["employee_workflow_usage"],"not_verified")
        self.assertEqual(system["department_integrations"],"not_verified")
    def test_indore_tehsil_subdivision_name_crosswalk_does_not_create_equivalence(self):
        rows=load("administrative_unit_name_crosswalk.json")
        self.assertEqual(len(rows),10)
        self.assertTrue(all(x["relationship_type"]=="name_match_only" for x in rows))
        self.assertTrue(all(x["administrative_equivalence_status"]=="not_established" for x in rows))
        self.assertTrue(all(x["parent_link_created"] is False for x in rows))
    def test_indore_role_family_observations_are_aggregates_not_workforce_strength(self):
        rows=load("role_family_observations.json")
        self.assertEqual(len(rows),3)
        expected={"Sub-Divisional Magistrate (SDM)":10,"Tehsildar":10,"Chief Executive Officer, Janpad Panchayat":4}
        self.assertEqual({x["role_family"]:x["directory_entry_count"] for x in rows},expected)
        self.assertTrue(all(x["not_workforce_strength"] is True for x in rows))
        self.assertTrue(all(x["personal_data_stored"] is False for x in rows))
    def test_indore_eoffice_process_surfaces_are_not_verified_workflows(self):
        rows=load("process_surface_observations.json")
        self.assertEqual(len(rows),9)
        self.assertTrue(all(x["candidate_status"]=="research_candidate_only" for x in rows))
        self.assertTrue(all(len(x["workflow_steps"])>120 for x in rows))
        self.assertTrue(all(len(x["roles"])>20 and x["volume"]=="unknown" for x in rows))
        self.assertTrue(all(x["local_deployment_verification"]=="not_verified" for x in rows))
        self.assertTrue(all(x["manual_source_ids"] and x["manual_claim_ids"] for x in rows))
        topics={x["observed_process_topic"] for x in rows}
        self.assertIn("Incoming letter receipt / Letter Panji / diarisation",topics)
        self.assertIn("Physical file digitisation and eFile migration",topics)
        self.assertIn("Notesheet preparation, noting and draft approval",topics)
        self.assertIn("File movement, dispatch, follow-up and send-back",topics)
    def test_public_system_observations_do_not_infer_employee_usage(self):
        rows=load("digital_system_observations.json")
        self.assertEqual({x["system_name"] for x in rows},{"Indore GIS","eOffice (district resource catalogue)","e-VidhanSabha","eUttar — Vidhan Sabha Questions Reply Management System","Chief Secretary Office MIS","Madhya Pradesh eCabinet","Chief Minister Office CM Dashboard","Integrated eMANDI and eANUGYA","Madhya Pradesh eHRMS","SPARROW / APAR and Immovable Property Returns","SARTHAK — GIS Attendance Management System","MandiBoard Upasthiti App","Madhya Pradesh Department Enquiry System","MPMKVVCL Oracle ERP / System Integration Project","MPMKVVCL Internal Use Applications catalogue","MP SLDC scheduling and commercial information portal","MPERC e-Filing Portal","MP Electricity Distribution Portal / MPOnline gateway","MPPGCL Project e-Genco — ERP, ICT, data centre and planned Generation Control Centre","MPPTCL SAP ERP ECC to SAP S/4HANA with RISE migration procurement","MPPTCL Executive Engineer SCADA Bhopal — support staffing procurement","MPPMCL official employee and other applications catalogue","MPPMCL ERP — official Employee Corner link","MPPMCL E-Mail — official Employee Corner link","MPPMCL E-Office — official Employee Corner link","MPPMCL Helpdesk — official Employee Corner link","MPPMCL LMS — official Other Applications link","MPPMCL DMS — official Other Applications link","MPPMCL E-Learning — official Other Applications link","MPPMCL MPEPM — official Other Applications link","MPPMCL Load Forecast — official Other Applications link","mSainik / m-Sainik Kalyan App and Sainik Kalyan Portal","DTE MPOnline counselling portal"})
        self.assertTrue(all(x["employee_workflow_usage"]=="not_verified" for x in rows))
        self.assertTrue(all(x["department_integrations"]=="not_verified" for x in rows))
        eoffice=next(x for x in rows if x["system_name"]=="eOffice (district resource catalogue)")
        self.assertEqual(eoffice["manual_review_status"],"historical_published_manual_content_reviewed")
        self.assertTrue(eoffice["sensitive_examples_excluded"])
        self.assertEqual(len(eoffice["manuals_analysed"]),4)
        evidhan=next(x for x in rows if x["system_name"]=="e-VidhanSabha")
        self.assertEqual(evidhan["operational_status"],"implemented_as_reported_in_NIC_State_Profile_July_2025")
        self.assertEqual(evidhan["reported_department_onboarding_count"],54)
    def test_ehrms_and_sparrow_snapshots_keep_dates_and_unknown_current_status(self):
        rows = {x['system_observation_id']: x for x in load('digital_system_observations.json')}
        ehrms = rows['SYSOBS-MP-EHRMS-2022']
        sparrow = rows['SYSOBS-MP-SPARROW-2025']
        self.assertEqual(ehrms['public_description_last_updated'], '2022-07-25')
        self.assertIn('more than one lakh', ehrms['observed_scope'])
        self.assertEqual(ehrms['employee_workflow_usage'], 'not_verified')
        self.assertEqual(sparrow['public_description_last_updated'], '2026-12-04')
        self.assertEqual([x['reported_department_count'] for x in sparrow['reported_coverage_snapshots']], [10, 26])
        self.assertIn('Uncorrected', sparrow['reported_coverage_snapshots'][1]['status'])
        self.assertEqual(sparrow['reported_coverage_snapshots'][0]['metric_cutoff'], 'not_stated')
        self.assertEqual(sparrow['employee_workflow_usage'], 'not_verified')
        self.assertEqual(sparrow['department_integrations'], 'not_verified')

    def test_attendance_systems_are_separate_and_keep_privacy_unknowns(self):
        rows = {x['system_observation_id']: x for x in load('digital_system_observations.json')}
        sarthak = rows['SYSOBS-MP-SARTHAK-ATTENDANCE-2026']
        mandi = rows['SYSOBS-MP-MANDIBOARD-UPASTHITI-2024']
        ehrms = rows['SYSOBS-MP-EHRMS-2022']
        self.assertIn('API compatibility', sarthak['notes'])
        self.assertEqual(sarthak['employee_workflow_usage'], 'not_verified')
        self.assertEqual(sarthak['department_integrations'], 'not_verified')
        self.assertTrue(any('Attendance Configuration' in x for x in ehrms['publicly_described_capabilities']))
        self.assertIn('Selfie-based attendance with eye-blink feature as described in manual', mandi['publicly_described_capabilities'])
        self.assertIn('No face/eye template', mandi['notes'])
        self.assertEqual(mandi['employee_workflow_usage'], 'not_verified')
        self.assertEqual(mandi['department_integrations'], 'not_verified')

    def test_department_enquiry_system_is_internal_and_sensitive(self):
        rows = {x['system_observation_id']: x for x in load('digital_system_observations.json')}
        item = rows['SYSOBS-MP-DEPARTMENT-ENQUIRY-2024']
        self.assertIn('witness', ' '.join(item['publicly_described_capabilities']).lower())
        self.assertIn('CoE, MPSEDC', item['owner_named_as_published'])
        self.assertEqual(item['employee_workflow_usage'], 'not_verified')
        self.assertEqual(item['department_integrations'], 'not_verified')
        self.assertIn('No case IDs', item['notes'])

    def test_system_responsibility_crosswalk_keeps_owner_roles_separate(self):
        rows = load('system_responsibility_observations.json')
        self.assertEqual(len(rows), 7)
        required = {'policy_owner','administrative_owner','process_owner','application_developer','implementation_agency','hosting_and_operations','data_controller','record_authority'}
        self.assertTrue(all(set(x['roles']) == required for x in rows))
        self.assertTrue(all(x['owner_identity_verified'] is False for x in rows))
        self.assertTrue(all(x['current_dec_2026_assignment_verified'] is False for x in rows))
    def test_cca_rule30a_compliance_controls_preserve_human_authority_and_no_duplicate_build(self):
        controls = load('department_enquiry_compliance_controls.json')
        self.assertEqual(len(controls), 21)
        by_id = {x['control_id']:x for x in controls}
        self.assertIn('DE-CCA-01', by_id)
        self.assertIn('DE-CCA-20', by_id)
        self.assertIn('DE-CCA-21', by_id)
        historic = by_id['DE-CCA-21']
        self.assertIn('30 Apr 2024', historic['legal_basis'])
        self.assertEqual(historic['verification_status'], 'not_verified')
        self.assertIn('CLM-MP-GAD-DE-PORTAL-PENDING-CASES-ONLINE-2024-04-30', historic['claim_ids'])
        rule30a = next(x for x in load('statewide_policy_control_observations.json') if x['observation_id']=='POL-MP-CCA-RULE30A-DEPARTMENT-PORTAL-2026-03-09')
        self.assertIn('particular department or class', rule30a['directive_summary'])
        self.assertEqual(rule30a['current_compliance_status'], 'not_verified')
        self.assertTrue(all(x['owner_confirmation_required'] for x in controls))
        self.assertTrue(all(x['verification_status']=='not_verified' for x in controls))
        self.assertTrue(all(x['duplicate_build_decision']=='retain_existing_portal_pending_assessment' for x in controls))
        self.assertTrue(all('AI may not' in x['human_authority_boundary'] for x in controls))

    def test_department_enquiry_nodal_roster_uses_aggregate_only_counts(self):
        rows=load('system_coverage_observations.json')
        item=next(x for x in rows if x['observation_id']=='SYS-COVERAGE-DE-PORTAL-NODAL-ROSTER-2026-12-24')
        metrics={x['metric']:x['value'] for x in item['metric_values']}
        self.assertEqual(metrics['Department rows displayed'],52)
        self.assertEqual(metrics['Rows with non-placeholder officer/role entry'],11)
        self.assertEqual(metrics['Test placeholder rows'],1)
        self.assertEqual(metrics['Rows marked appointment awaited'],40)
        self.assertEqual(item['current_dec_2026_status'],'not_verified')
        self.assertIn('no page-specific last-updated timestamp',item['notes'])

    def test_2024_gad_departmental_enquiry_portal_instruction_is_historical_not_current_compliance(self):
        policies=load('statewide_policy_control_observations.json')
        item=next(x for x in policies if x['observation_id']=='POL-MP-DE-PORTAL-IMPLEMENTATION-2024-04-30')
        self.assertEqual(item['current_compliance_status'],'not_verified')
        self.assertIn('30 Apr 2024',item['directive_summary'])
        self.assertIn('CLM-MP-GAD-DE-PORTAL-PENDING-CASES-ONLINE-2024-04-30',item['claim_ids'])
        sources=load('sources.json')
        source=next(x for x in sources if x['source_id']=='SRC-MP-GAD-DE-PORTAL-TECH-ASSISTANCE-2024-04-30')
        self.assertFalse(source['enabled'])
        self.assertIn('sign-in gated',source['notes'])
        rule30a=next(x for x in policies if x['observation_id']=='POL-MP-CCA-RULE30A-DEPARTMENT-PORTAL-2026-03-09')
        self.assertNotEqual(item['observation_id'],rule30a['observation_id'])

    def test_indore_sensitive_manual_examples_not_ingested(self):
        flags=load("administrative_unit_data_quality_flags.json")
        flag=next(x for x in flags if x["flag_id"]=="DQ-INDORE-EOFFICE-SENSITIVE-EXAMPLES")
        self.assertIn("Do not copy credentials",flag["publication_rule"])
        claim=next(x for x in load("evidence_claims.json") if x["claim_id"]=="CLM-INDORE-EMPLOYEE-EMAIL-TEMPLATE-PRIVACY-2021")
        self.assertIn("No sample values",claim["claim_text"])
    def test_indore_extended_efile_process_surfaces_preserve_parked_pendency_risk(self):
        rows=load("process_surface_observations.json")
        self.assertEqual(len(rows),9)
        self.assertTrue(all(x["candidate_status"]=="research_candidate_only" for x in rows))
        lifecycle=next(x for x in rows if x["process_observation_id"]=="PROC-INDORE-EOFFICE-FILE-LIFECYCLE")
        self.assertIn("do not appear in file pendency",lifecycle["workflow_steps"])
        bulk=next(x for x in rows if x["process_observation_id"]=="PROC-INDORE-EOFFICE-BULK-CLOSING")
        self.assertIn("approval",bulk["workflow_steps"].lower())
    def test_indore_process_role_map_is_historical_and_contains_no_people_data(self):
        rows=load("process_role_responsibility_map.json")
        self.assertEqual(len(rows),8)
        self.assertTrue(all(x["person_data_stored"] is False for x in rows))
        self.assertTrue(all(x["current_local_assignment"]=="not_verified" for x in rows))
        self.assertIn("Collector / District Collector",{x["role_family"] for x in rows})
        self.assertIn("Privileged eFile User",{x["role_family"] for x in rows})
    def test_indore_implementation_readiness_requirements_are_not_claimed_complete(self):
        rows=load("implementation_readiness_requirements.json")
        self.assertEqual(len(rows),19)
        self.assertTrue(all(x["current_indore_execution"]=="not_verified" for x in rows))
        it=[x for x in rows if x["requirement_id"].startswith("IT-")]
        self.assertEqual(len(it),2)
        self.assertTrue(all(x["verification_status"]=="historical_specification_not_currently_approved" for x in it))
    def test_generic_eoffice_product_suite_does_not_claim_statewide_deployment(self):
        rows=load("eoffice_product_suite_reference.json")
        self.assertEqual(len(rows),7)
        self.assertEqual({x["module"] for x in rows},{"eFile","eLeave","eServiceBook / PIMS","SPARROW / IPR","eTour","KMS","CAMS"})
        self.assertTrue(all(x["deployment_status_indore"]=="not_verified" for x in rows))
        self.assertTrue(all(x["deployment_status_statewide"]=="not_verified" for x in rows))
    def test_indore_opportunity_hypotheses_remain_discovery_only(self):
        rows=load("opportunity_hypotheses.json")
        self.assertEqual(len(rows),5)
        self.assertTrue(all(x["status"]=="discovery_hypothesis_only" for x in rows))
        self.assertTrue(all(x["verification_status"]=="not_verified" for x in rows))
        self.assertTrue(all(x["workflow_gap_confirmed"] is False for x in rows))
        self.assertTrue(all(x["benefit_and_cost_status"]=="not_calculated_baseline_missing" for x in rows))
    def test_indore_opportunity_hypotheses_have_resolved_process_source_and_claim_refs(self):
        rows=load("opportunity_hypotheses.json")
        source_ids={x["source_id"] for x in load("sources.json")}
        claim_ids={x["claim_id"] for x in load("evidence_claims.json")}
        process_ids={x["process_observation_id"] for x in load("process_surface_observations.json")}
        self.assertTrue(all(set(x["source_ids"]).issubset(source_ids) for x in rows))
        self.assertTrue(all(set(x["evidence_ids"]).issubset(claim_ids) for x in rows))
        self.assertTrue(all(set(x["process_ids"]).issubset(process_ids) for x in rows))
    def test_indore_hypotheses_preserve_human_control_and_no_automatic_decisions(self):
        rows=load("opportunity_hypotheses.json")
        self.assertTrue(all(x["no_auto_decisions"] is True for x in rows))
        self.assertTrue(all(x["duplicate_check_required"] is True for x in rows))
        self.assertTrue(all(x["human_control"] for x in rows))
        self.assertTrue(all(x["rejection_conditions"] for x in rows))
    def test_igod_directory_is_not_legal_entity_proof(self):
        claim=next(x for x in load("evidence_claims.json") if x["claim_id"]=="CLM-IGOD-DIRECTORY-SCOPE-DISCLAIMER-2026")
        self.assertIn("not be construed as a statement of law",claim["claim_text"])
        self.assertIn("verify with the relevant government departments",claim["claim_text"])
        source=next(x for x in load("sources.json") if x["source_id"]=="SRC-IGOD-ABOUT-DIRECTORY")
        self.assertEqual(source["enabled"],False)
    def test_indore_hypotheses_summary_does_not_claim_approved_opportunities(self):
        summary=load("indore_admin_pilot_summary.json")
        self.assertEqual(summary["opportunity_hypothesis_count"],5)
        self.assertEqual(summary["approved_opportunity_count"],0)
        self.assertEqual(summary["confirmed_workflow_gap_count"],0)
        self.assertTrue(summary["hypotheses_are_discovery_only"])
    def test_statewide_eoffice_coverage_uses_dated_assembly_snapshot(self):
        rows=load("system_coverage_observations.json")
        item=next(x for x in rows if x["system_name"]=="NIC eOffice / eFile")
        self.assertEqual(item["snapshot_date"],"2026-02-23")
        values={x["metric"]:x["value"] for x in item["metric_values"]}
        self.assertEqual(values["Mantralaya departments with eOffice/eFile"],56)
        self.assertEqual(values["Heads of Departments with eOffice/eFile"],276)
        self.assertEqual(values["Divisions with eOffice/eFile"],10)
        self.assertEqual(values["Districts with eOffice/eFile"],55)
        self.assertEqual(item["current_dec_2026_status"],"not_verified")
    def test_statewide_kms_and_sparrow_coverage_snapshots_are_distinct(self):
        rows=load("system_coverage_observations.json")
        kms=next(x for x in rows if x["system_name"]=="NIC eOffice KMS")
        sparrow=next(x for x in rows if x["system_name"]=="SPARROW / APAR online")
        self.assertTrue(any(x["metric"]=="Departments with KMS digitisation/upload reported" and x["value"]==41 for x in kms["metric_values"]))
        self.assertTrue(any(x["metric"]=="Departments using SPARROW" and x["value"]==26 for x in sparrow["metric_values"]))
        self.assertNotEqual(kms["system_category"],sparrow["system_category"])
    def test_assembly_coverage_snapshot_retains_uncorrected_transcript_and_indore_null(self):
        rows=load("system_coverage_observations.json")
        assembly_rows=[x for x in rows if x["statement_status"]=="uncorrected_assembly_proceedings_not_for_publication"]
        self.assertEqual(len(assembly_rows),3)
        self.assertTrue(all(x["current_dec_2026_status"]=="not_verified" for x in rows))
        eoffice=next(x for x in assembly_rows if x["system_name"]=="NIC eOffice / eFile")
        self.assertIsNone(eoffice["indore_office_specific_active_users"])
        evidhan=next(x for x in rows if x["system_name"]=="e-VidhanSabha")
        self.assertEqual(evidhan["statement_status"],"official_nic_state_profile_july_2025")
        self.assertEqual(evidhan["current_dec_2026_status"],"not_verified")
        self.assertEqual(evidhan["source_id"],"SRC-NIC-MP-STATE-PROFILE-EVIDHAN-2025-07")
    def test_indore_hypotheses_check_statewide_native_eoffice_before_new_solution(self):
        rows=load("opportunity_hypotheses.json")
        self.assertTrue(all("56 Mantralaya departments" in x["current_system_capability"] for x in rows))
        self.assertTrue(all(x["duplicate_check_required"] is True for x in rows))
        self.assertTrue(all(x["status"]=="discovery_hypothesis_only" for x in rows))
    def test_gad_esign_circular_is_primary_and_blank_note_is_prohibited(self):
        rows=load("statewide_policy_control_observations.json")
        item=next(x for x in rows if x["observation_id"]=="POL-MP-EOFFICE-ESIGN-2025-02-14")
        self.assertEqual(item["evidence_grade"],"V1")
        self.assertEqual(item["current_compliance_status"],"not_verified")
        self.assertTrue(item["human_approval_required"])
        self.assertFalse(item["ai_signing_allowed"])
        self.assertFalse(item["ai_approval_allowed"])
        self.assertFalse(item["ai_dispatch_allowed"])
        self.assertTrue(any("Blank Note" in x for x in item["control_requirements"]))
    def test_eoffice_signing_policy_never_ingests_aadhaar_otp_or_dsc_secrets(self):
        item=next(x for x in load("statewide_policy_control_observations.json") if x["observation_id"]=="POL-MP-EOFFICE-ESIGN-2025-02-14")
        rule=item["data_protection_rule"]
        self.assertIn("Aadhaar",rule)
        self.assertIn("OTP",rule)
        self.assertIn("DSC PINs",rule)
        self.assertNotIn("aadhaar_number",item)
    def test_jan09_deadlines_and_jan16_order_are_separately_evidenced(self):
        rows=load("statewide_policy_control_observations.json")
        jan9=next(x for x in rows if x["observation_id"]=="POL-MP-EOFFICE-ROLLOUT-2025-01-09")
        jan16=next(x for x in rows if x["observation_id"]=="POL-MP-EOFFICE-DISTRICT-DIVISION-ORDER-2025-01-16")
        self.assertEqual(jan9["evidence_grade"],"S")
        self.assertEqual(jan9["implementation_status"],"not_verified")
        self.assertEqual(jan16["implementation_status"],"content_not_retrieved")
        self.assertIn("2025-03-31",{x["date"] for x in jan9["target_dates"]})
    def test_jun_jul_2025_gad_eoffice_orders_are_metadata_only_and_not_rollout_proof(self):
        rows = load("statewide_policy_control_observations.json")
        sources = load("sources.json")
        claims = load("evidence_claims.json")
        expected = [
            "POL-MP-GAD-EOFFICE-MINISTRY-STEERING-COMMITTEE-2025-06-02",
            "POL-MP-GAD-EOFFICE-HOD-DISTRICT-DIVISION-2025-06-11",
            "POL-MP-GAD-EOFFICE-DISTRICT-DIVISION-2025-07-02"
        ]
        for observation_id in expected:
            item = next(x for x in rows if x["observation_id"] == observation_id)
            self.assertEqual(item["implementation_status"], "content_not_retrieved")
            self.assertEqual(item["current_compliance_status"], "not_verified")
            self.assertEqual(item["evidence_grade"], "S")
            source = next(x for x in sources if x["source_id"] == item["source_id"])
            claim = next(x for x in claims if x["claim_id"] == item["claim_ids"][0])
            self.assertFalse(source["enabled"])
            self.assertEqual(claim["verification_status"], "third_party_circular_title_date_reference_metadata_only_content_not_retrieved")

    def test_allocation_rules_base_and_amendment_preview_pointers_are_exact_but_not_retrieved(self):
        sources = load("sources.json")
        claims = load("evidence_claims.json")
        source_ids = [
            "SRC-GAD-BUSINESS-ALLOCATION-RULES-INDEX",
            "SRC-GAD-ALLOCATION-20240212-30",
            "SRC-GAD-ALLOCATION-20240322-110",
            "SRC-GAD-ALLOCATION-20240710-197",
            "SRC-GAD-ALLOCATION-20240926-280",
            "SRC-GAD-ALLOCATION-20240926-279",
            "SRC-GAD-ALLOCATION-20241118-317",
            "SRC-GAD-ALLOCATION-20250619-157"
        ]
        claim_ids = {
            "SRC-GAD-BUSINESS-ALLOCATION-RULES-INDEX": "CLM-GAD-ALLOCATION-RULES-CHRONOLOGY",
            "SRC-GAD-ALLOCATION-20240212-30": "CLM-GAD-ALLOCATION-20240212-30-INDEX",
            "SRC-GAD-ALLOCATION-20240322-110": "CLM-GAD-ALLOCATION-20240322-110-INDEX",
            "SRC-GAD-ALLOCATION-20240710-197": "CLM-GAD-ALLOCATION-20240710-197-INDEX",
            "SRC-GAD-ALLOCATION-20240926-280": "CLM-GAD-ALLOCATION-20240926-280-INDEX",
            "SRC-GAD-ALLOCATION-20240926-279": "CLM-GAD-ALLOCATION-20240926-279-INDEX",
            "SRC-GAD-ALLOCATION-20241118-317": "CLM-GAD-ALLOCATION-20241118-317-INDEX",
            "SRC-GAD-ALLOCATION-20250619-157": "CLM-GAD-ALLOCATION-20250619-157-INDEX"
        }
        for source_id in source_ids:
            source = next(x for x in sources if x["source_id"] == source_id)
            self.assertTrue(source["pdf_preview_url"].startswith("https://drive.google.com/file/d/"))
            self.assertEqual(source["pdf_preview_status"], "drive_preview_opened_sign_in_required")
            self.assertFalse(source["pdf_bytes_retrieved"])
            claim = next(x for x in claims if x["claim_id"] == claim_ids[source_id])
            self.assertEqual(claim["pdf_preview_url"], source["pdf_preview_url"])
            self.assertFalse(claim["pdf_bytes_retrieved"])
        self.assertFalse(any(x["source_id"] == "SRC-GAD-ALLOCATION-2024-02-12-30" for x in sources))
        self.assertFalse(any(x["claim_id"] == "CLM-GAD-ALLOCATION-2024-02-12-30-INDEX" for x in claims))

    def test_allocation_rules_2025_no239_and_2026_no154_are_in_schedule_amendment_chain(self):
        sources = load("sources.json")
        claims = load("evidence_claims.json")
        rules = load("rules_version_register.json")
        expected = [
            ("2025-08-26", "239", "SRC-GAD-ALLOCATION-20250826-239", "CLM-GAD-ALLOCATION-20250826-239-INDEX"),
            ("2026-06-12", "154", "SRC-GAD-ALLOCATION-20260612-154", "CLM-GAD-ALLOCATION-20260612-154-INDEX")
        ]
        for date, number, source_id, claim_id in expected:
            amendment = next(x for x in rules["identified_amendments"] if x["date"] == date and str(x["number"]) == number)
            source = next(x for x in sources if x["source_id"] == source_id)
            claim = next(x for x in claims if x["claim_id"] == claim_id)
            self.assertEqual(amendment["source_id"], source_id)
            self.assertTrue(source["pdf_preview_url"].startswith("https://drive.google.com/file/d/"))
            self.assertFalse(source["pdf_bytes_retrieved"])
            self.assertFalse(claim["pdf_bytes_retrieved"])
        self.assertEqual(rules["latest_schedule_amendment_identified"], "2026-06-12")
        self.assertIsNone(rules["authoritative_department_count"])

    def test_gazette_no372_is_related_rule_based_notice_not_assumed_schedule_amendment(self):
        rules = load("rules_version_register.json")
        source = next(x for x in load("sources.json") if x["source_id"] == "SRC-GAD-ALLOCATION-RULES-UNDER-2026-12-04-372")
        claim = next(x for x in load("evidence_claims.json") if x["claim_id"] == "CLM-GAD-ALLOCATION-RULES-UNDER-2026-12-04-372-INDEX")
        item = next(x for x in rules["related_but_distinct_orders"] if x["document_reference"] == "Gazette No.372")
        self.assertTrue(source["pdf_preview_url"].startswith("https://drive.google.com/file/d/"))
        self.assertFalse(source["pdf_bytes_retrieved"])
        self.assertFalse(claim["pdf_bytes_retrieved"])
        self.assertNotIn("372", [str(x["number"]) for x in rules["identified_amendments"]])
        self.assertIn("Do not assume", item["note"])

    def test_no279_280_317_gazette_first_page_schedule_subjects_are_transcribed_and_scoped(self):
        amendments = load("rules_schedule_amendments.json")
        sources = load("sources.json")
        claims = load("evidence_claims.json")
        expected = [
            ("279", "2024-09-26", "GAD/2/0005/2024/GAD-1-01(GAD)", "MP-DEPT-ANIMAL_HUSBANDRY", 557, 3),
            ("280", "2024-09-26", "GAD/2/0006/2024/GAD-1-01(GAD)", "MP-DEPT-ENERGY", 559, 4),
            ("317", "2024-11-18", "GAD/2/0010/2024/GAD-1-01(GAD)", "MP-DEPT-BGTRR", 633, 3)
        ]
        for number, date, notification, department, page, subject_count in expected:
            item = next(x for x in amendments if x["gazette_number"] == number)
            source = next(x for x in sources if x["source_id"] == item["source_id"])
            claim = next(x for x in claims if x["claim_id"] == item["claim_id"])
            self.assertEqual(item["gazette_date"], date)
            self.assertEqual(item["notification_number"], notification)
            self.assertEqual(item["department_entity_id"], department)
            self.assertEqual(item["gazette_page_numbers_observed"], [page])
            self.assertEqual(len(item["section_changes"][0]["policy_subjects_observed"]), subject_count)
            self.assertTrue(source["page_image_retrieved"])
            self.assertFalse(source["original_government_press_pdf_verified"])
            self.assertFalse(item["complete_document_extent_verified"])
            self.assertIsNone(item["legal_effective_from"])
            self.assertEqual(claim["verification_status"], source["verification_status"])
        animal = next(x for x in amendments if x["gazette_number"] == "279")
        self.assertIn("पशुपालन एवं डेयरी विभाग", animal["schedule_heading_hi"])
        energy = next(x for x in amendments if x["gazette_number"] == "280")
        self.assertTrue(any("25 मेगावाट" in p["subject_hi"] for p in energy["section_changes"][0]["policy_subjects_observed"]))
        gas = next(x for x in amendments if x["gazette_number"] == "317")
        self.assertTrue(any("त्रासदी" in p["subject_hi"] for p in gas["section_changes"][0]["policy_subjects_observed"]))

    def test_no197_railway_schedule_addition_and_transport_deletion_are_distinct_and_not_overinterpreted(self):
        rows = load("rules_schedule_amendments.json")
        item = next(x for x in rows if x["gazette_number"] == "197")
        sources = load("sources.json")
        claims = load("evidence_claims.json")
        source = next(x for x in sources if x["source_id"] == "SRC-GAD-ALLOCATION-20240710-197")
        claim = next(x for x in claims if x["claim_id"] == "CLM-GAD-ALLOCATION-20240710-197-INDEX")
        self.assertEqual(item["notification_number"], "GAD-2-0008-2024-GAD-1-एक-(GAD)")
        self.assertEqual(item["gazette_page_numbers_observed"], [393])
        self.assertTrue(item["complete_operative_text_visible_on_observed_page"])
        self.assertFalse(item["complete_document_extent_verified"])
        self.assertIsNone(item["legal_effective_from"])
        self.assertEqual(item["department_entity_id"], "MP-DEPT-PWD")
        self.assertEqual(item["related_department_entity_ids"], ["MP-DEPT-TRANSPORT"])
        self.assertFalse(item["transport_deleted_serial_6_subject_known"])
        self.assertFalse(item["function_transfer_from_transport_to_pwd_confirmed"])
        sections = item["section_changes"]
        transport = next(x for x in sections if "Transport Department" in x["section_path"])
        pwd = next(x for x in sections if "Public Works Department" in x["section_path"])
        self.assertEqual(transport["deletions"][0]["serial"], "6")
        self.assertIsNone(transport["deletions"][0]["entry_text"])
        self.assertEqual(pwd["insertions"][0]["serial"], "10")
        self.assertIn("नई रेल लाइनों", pwd["insertions"][0]["entry_hi"])
        self.assertIn("रेल विभाग", pwd["insertions"][0]["entry_hi"])
        self.assertTrue(source["page_image_retrieved"])
        self.assertFalse(source["original_government_press_pdf_verified"])
        self.assertEqual(claim["verification_status"], "gazette_page_393_image_read_transport_serial6_deleted_pwd_serial10_railway_function_added_original_pdf_hash_pending")

    def test_no197_railway_circular_is_linked_same_instrument_family_not_double_counted(self):
        rules = load("rules_version_register.json")
        sources = load("sources.json")
        claims = load("evidence_claims.json")
        reconciliation = next(x for x in rules["document_identity_reconciliations"] if x["reconciliation_id"] == "DOC-ID-GAD-NO197-RAILWAY-WORK-ALLOCATION-2024-07-10_12")
        circular = next(x for x in sources if x["source_id"] == "SRC-GAD-RAILWAY-WORK-ALLOCATION-2024-07-12")
        claim = next(x for x in claims if x["claim_id"] == "CLM-GAD-RAILWAY-WORK-ALLOCATION-2024-07-12-META")
        self.assertEqual(reconciliation["gazette_date"], "2024-07-10")
        self.assertEqual(reconciliation["related_circular_index_date"], "2024-07-12")
        self.assertTrue(reconciliation["do_not_count_as_two_schedule_amendments"])
        self.assertIn("strongly_correlated", reconciliation["assessment"])
        self.assertFalse(circular["pdf_bytes_retrieved"])
        self.assertFalse(reconciliation["original_signed_circular_pdf_retrieved"])
        self.assertIn("dated 10 Jul 2024", reconciliation["notes"])
        self.assertIn("dated 12 Jul 2024", reconciliation["notes"])

    def test_no239_revenue_schedule_delta_is_exact_and_does_not_infer_abolition(self):
        rows = load("rules_schedule_amendments.json")
        item = next(x for x in rows if x["gazette_number"] == "239")
        sources = load("sources.json")
        claims = load("evidence_claims.json")
        source = next(x for x in sources if x["source_id"] == "SRC-GAD-ALLOCATION-20250826-239")
        claim = next(x for x in claims if x["claim_id"] == "CLM-GAD-ALLOCATION-20250826-239-SCHEDULE-DELTA")
        self.assertEqual(item["notification_number"], "GAD-2-0003-2025-GAD-I-01(GAD)")
        self.assertEqual(item["gazette_page_numbers_observed"], [477])
        self.assertTrue(item["complete_operative_text_visible_on_observed_page"])
        self.assertIsNone(item["legal_effective_from"])
        self.assertTrue(item["no_predecessor_successor_link_inferred"])
        sections = item["section_changes"]
        deletes = [x for section in sections for x in section.get("deletions", [])]
        inserts = [x for section in sections for x in section.get("insertions", [])]
        self.assertTrue(any(x["serial"] == "05" and "भू-अभिलेख" in x["entry_hi"] for x in deletes))
        self.assertTrue(any(x["serial"] == "07" and "प्रमुख राजस्व आयुक्त" in x["entry_hi"] for x in deletes))
        self.assertTrue(any(x["serial"] == "08" and "भू-संसाधन प्रबंधन" in x["entry_hi"] for x in inserts))
        self.assertFalse(source["original_government_press_pdf_verified"])
        self.assertTrue(source["page_image_retrieved"])
        self.assertEqual(claim["verification_status"], "gazette_page_image_read_schedule_delta_transcribed_original_pdf_bytes_and_checksum_pending")


    def test_mpsbb_office_address_candidate_preserves_official_address_conflict(self):
        offices = load("offices.json")
        sources = {x["source_id"]: x for x in load("sources.json")}
        claims = {x["claim_id"]: x for x in load("evidence_claims.json")}
        board = next(x for x in load("entities.json") if x["entity_id"] == "MP-BODY-STATE-BIODIVERSITY-BOARD")
        office = next(x for x in offices if x["office_id"] == "MP-OFFICE-STATE-BIODIVERSITY-BOARD-CORRESPONDENCE")
        self.assertEqual(office["entity_id"], board["entity_id"])
        self.assertEqual(office["parent_department_id"], "MP-DEPT-FOREST")
        self.assertIn("B-38, Vikas Bhawan", office["location_reported"])
        self.assertIsNone(office["effective_from"])
        self.assertFalse(office["personal_data_stored"])
        self.assertTrue(all(sources[x]["enabled"] is False for x in office["source_ids"]))
        self.assertTrue(all(x in claims for x in office["claim_ids"]))
        self.assertTrue(office["location_reported"].endswith(claims["CLM-MPSBB-CORRESPONDENCE-ADDRESS-VIKAS-BHAWAN-2024-10-25"]["reported_correspondence_address"] + ", Madhya Pradesh"))
        self.assertIn("Wan Bhawan", claims["CLM-NBA-MP-SBB-SECRETARY-ADDRESS-WAN-BHAWAN"]["reported_address"])
        self.assertIn("separately", office["later_official_reference"].lower())
        self.assertIn("unresolved", office["later_official_reference"].lower())
        self.assertNotIn("relocation confirmed", office["operational_verification"])

    def test_mpsbb_office_address_timeline_is_observation_not_establishment(self):
        rows = load("office_identity_timeline.json")
        item = next(x for x in rows if x["event_id"] == "MPSBB-TL-2024-10-25-CORRIGENDUM-CORRESPONDENCE-ADDRESS")
        self.assertEqual(item["event_date"], "2024-10-25")
        self.assertFalse(item["formal_office_establishment"])
        self.assertIsNone(item["immediate_effect"])
        self.assertIn("not establish", item["legal_effect_summary"])
        self.assertIn("Wan Bhawan", item["caveat"])

    def test_no239_office_schedule_history_keeps_removed_entries_distinct_from_abolition(self):
        rows = load("office_schedule_history.json")
        offices = load("offices.json")
        by_serial = {x["schedule_serial"]: x for x in rows}
        self.assertEqual(set(by_serial), {"05", "07", "08"})
        self.assertEqual(by_serial["05"]["event_type"], "removed_from_schedule")
        self.assertEqual(by_serial["07"]["event_type"], "removed_from_schedule")
        self.assertEqual(by_serial["08"]["event_type"], "added_to_schedule")
        self.assertEqual(by_serial["05"]["office_name"], "Commissioner, Land Records and Survey & Settlement")
        self.assertEqual(by_serial["07"]["office_name"], "Principal Revenue Commissioner")
        self.assertEqual(by_serial["08"]["office_name"], "Commissioner, Land Resource Management")
        for serial in ("05","07"):
            self.assertEqual(by_serial[serial]["abolition_status"], "not_established_by_this_schedule_amendment")
            self.assertEqual(by_serial[serial]["successor_relationship_status"], "formally_integrated_into_combined_office_by_2025-10-27-order")
            self.assertEqual(by_serial[serial]["current_office_record_id"], "MP-COMMISSIONERATE-LAND-RESOURCE-MANAGEMENT")
            self.assertIn("integrated_into_CLRM", by_serial[serial]["current_operational_status"])
        new_office = next(x for x in offices if x["office_id"] == "MP-COMMISSIONERATE-LAND-RESOURCE-MANAGEMENT")
        self.assertEqual(by_serial["08"]["current_office_record_id"], new_office["office_id"])
        self.assertEqual(by_serial["08"]["successor_relationship_status"], "not_established")
        self.assertIsNone(by_serial["08"]["legal_effective_from"])

    def test_office_identity_timeline_allows_unknown_immediacy_as_explicit_null(self):
        rows = load("office_identity_timeline.json")
        self.assertEqual(len(rows), 15)
        self.assertTrue(all("immediate_effect" in x for x in rows))
        unknown = [x for x in rows if x["immediate_effect"] is None]
        self.assertGreaterEqual(len(unknown), 8)
        by_id = {x["event_id"]: x for x in rows}
        self.assertIn("commencement", by_id["CLRM-TL-2025-08-26-GAZETTE-239-SCHEDULE"]["caveat"].lower())
        self.assertIn("not independently obtained", by_id["CLRM-TL-2025-09-03-ORDER299-CITED"]["caveat"].lower())
        snapshots = [x for x in unknown if x["event_type"] == "gazette_office_heading_and_operative_authority_snapshot"]
        self.assertEqual(len(snapshots), 6)
        self.assertTrue(all("mixed labels do not" in x["caveat"].lower() for x in snapshots))
        formation = next(x for x in rows if x["event_type"] == "formal_department_head_office_integration_and_establishment")
        self.assertIs(formation["immediate_effect"], True)

    def test_clrm_identity_timeline_keeps_september_orders_distinct_and_october_integration_formal(self):
        rows = load("office_identity_timeline.json")
        events = {x["event_id"]: x for x in rows}
        self.assertEqual(events["CLRM-TL-2025-09-04-ORDER300-CANCELS-ORDER299"]["document_reference"], "Order No.300, स्था.एक./पृ.वि./772728/2025")
        self.assertEqual(events["CLRM-TL-2025-09-08-ORDER299-CORRESPONDENCE-SEAL"]["document_reference"], "Order No.299, स्था.एक./पुलि./772728/2025")
        self.assertNotEqual(events["CLRM-TL-2025-09-04-ORDER300-CANCELS-ORDER299"]["document_reference"], events["CLRM-TL-2025-09-08-ORDER299-CORRESPONDENCE-SEAL"]["document_reference"])
        formation = events["CLRM-TL-2025-10-27-FORMAL-INTEGRATION"]
        self.assertTrue(formation["formal_office_establishment"])
        self.assertTrue(formation["immediate_effect"])
        self.assertEqual(formation["document_reference"], "Revenue Department Order F-3-3/2022/सात/4")
        self.assertIn("not independently obtained", events["CLRM-TL-2025-09-03-ORDER299-CITED"]["caveat"])

    def test_clrm_reorganisation_order_annexures_and_post_counts_are_scope_safe(self):
        order = load("office_reorganisation_orders.json")[0]
        self.assertEqual(order["order_date"], "2025-10-27")
        self.assertEqual(order["effective_from"], "2025-10-27")
        self.assertEqual(order["order_reference"], "F-3-3/2022/सात/4")
        self.assertEqual(len(order["predecessor_office_entity_ids"]), 2)
        annexure = order["annexure_1"]
        self.assertEqual(annexure["visible_post_category_count"], 22)
        self.assertEqual(annexure["commissioner_land_records_office_sanctioned_posts"], 110)
        self.assertEqual(annexure["principal_revenue_commissioner_office_sanctioned_posts"], 100)
        self.assertEqual(annexure["integrated_office_sanctioned_posts"], 210)
        self.assertEqual(annexure["assistant_grade_iii_category"]["integrated_office_posts"], 69)
        self.assertEqual(order["annexure_2"]["retrieval_status"], "referenced_in_main_order_not_obtained")
        self.assertEqual(order["annexure_3"]["retrieval_status"], "referenced_in_main_order_not_obtained")
        cadre = order["assistant_grade_iii_reconciliation"]
        self.assertEqual(cadre["assembly_reported_sanctioned_total"], 343)
        self.assertEqual(cadre["direct_recruitment_posts"] + cadre["promotion_posts"], 343)
        self.assertEqual(cadre["comparability_status"], "not_reconciled_distinct_reported_scope")
        self.assertIn("do not add", cadre["reconciliation_note"])

    def test_clrm_two_prior_department_head_offices_are_historical_components(self):
        entities = load("entities.json")
        relationships = load("relationships.json")
        old_ids = {"MP-HISTORICAL-OFFICE-COMMISSIONER-LAND-RECORDS","MP-HISTORICAL-OFFICE-PRINCIPAL-REVENUE-COMMISSIONER"}
        historic = [x for x in entities if x["entity_id"] in old_ids]
        self.assertEqual(len(historic), 2)
        self.assertTrue(all(x["effective_to"] == "2025-10-26" for x in historic))
        links = [x for x in relationships if x["from_entity_id"] in old_ids and x["to_entity_id"] == "MP-COMMISSIONERATE-LAND-RESOURCE-MANAGEMENT"]
        self.assertEqual(len(links), 2)
        self.assertTrue(all(x["effective_from"] == "2025-10-27" for x in links))
        current = next(x for x in entities if x["entity_id"] == "MP-COMMISSIONERATE-LAND-RESOURCE-MANAGEMENT")
        self.assertEqual(current["effective_from"], "2025-10-27")

    def test_no154_gad_followup_circular_is_transmission_not_another_schedule_amendment(self):
        sources = load("sources.json")
        claims = load("evidence_claims.json")
        rules = load("rules_version_register.json")
        source = next(x for x in sources if x["source_id"] == "SRC-GAD-FINANCE-ALLOCATION-NO154-FOLLOWUP-2026-06-19")
        claim = next(x for x in claims if x["claim_id"] == "CLM-GAD-FINANCE-ALLOCATION-NO154-FOLLOWUP-2026-06-19")
        order = next(x for x in rules["related_but_distinct_orders"] if x["document_reference"] == "GAD/2/0021/2024/GAD-101-(GAD)")
        self.assertTrue(source["page_image_retrieved"])
        self.assertFalse(source["pdf_bytes_retrieved"])
        self.assertEqual(claim["document_number"], "GAD/2/0021/2024/GAD-101-(GAD)")
        self.assertEqual(claim["related_gazette_number"], "154")
        self.assertIn("website upload", claim["claim_text"])
        self.assertIn("does not establish actual upload, recipient action, implementation, compliance", claim["scope_limit"])
        self.assertIn("not a further Schedule amendment", order["note"])
        self.assertNotIn("GAD-101-(GAD)", [str(x.get("number")) for x in rules["identified_amendments"]])

    def test_gazette_no110_adds_msmE_schedule_serial14_startup_incubation_policy_function(self):
        item = next(x for x in load("rules_schedule_amendments.json") if x["gazette_number"] == "110")
        source = next(x for x in load("sources.json") if x["source_id"] == "SRC-GAD-ALLOCATION-20240322-110")
        claim = next(x for x in load("evidence_claims.json") if x["claim_id"] == "CLM-GAD-ALLOCATION-20240322-110-INDEX")
        department = next(x for x in load("departments.json") if x["entity_id"] == "MP-DEPT-MSME")
        self.assertEqual(item["notification_number"], "GAD-2-0001-2024-GAD-1-01-(GAD)")
        self.assertEqual(item["department_entity_id"], "MP-DEPT-MSME")
        self.assertEqual(item["gazette_page_numbers_observed"], [219])
        self.assertTrue(item["complete_operative_text_visible_on_observed_page"])
        self.assertFalse(item["complete_document_extent_verified"])
        self.assertIsNone(item["legal_effective_from"])
        added = item["section_changes"][0]["insertions"]
        self.assertEqual(added[0]["serial"], "14")
        self.assertIn("स्टार्टअप एवं इन्क्यूबेशन सेंटर", added[0]["entry_hi"])
        self.assertTrue(source["page_image_retrieved"])
        self.assertFalse(source["original_government_press_pdf_verified"])
        self.assertEqual(claim["verification_status"], "gazette_page_219_image_read_complete_operative_text_and_signature_visible_original_pdf_hash_pending")
        self.assertIn("CLM-GAD-ALLOCATION-20240322-110-INDEX", department["evidence_ids"])

    def test_msme_startup_incubation_workflow_is_discovery_only_and_human_controlled(self):
        rows = load("msme_workflow_hypotheses.json")
        self.assertEqual(len(rows), 1)
        item = rows[0]
        self.assertEqual(item["department_entity_id"], "MP-DEPT-MSME")
        self.assertEqual(item["schedule_matrix_id"], "MP-GAD-BA-RULES-NO110-2024-03-22")
        self.assertEqual(item["schedule_serial"], "14")
        self.assertEqual(item["status"], "discovery_hypothesis_only")
        self.assertFalse(item["workflow_gap_confirmed"])
        self.assertFalse(item["competent_human_authority_verified"])
        self.assertFalse(item["applicable_rules_sop_and_forms_verified"])
        self.assertFalse(item["eoffice_routing_configuration_verified"])
        self.assertEqual(item["baseline_status"], "not_obtained")
        self.assertEqual(item["benefit_and_cost_status"], "not_calculated")
        self.assertEqual(item["procurement_route"], "not_assessed")
        self.assertTrue(any("approving" in x.lower() or "sanction" in x.lower() for x in item["prohibited_ai_actions"]))
        self.assertTrue(any("funding" in x.lower() or "financial" in x.lower() for x in item["security_and_privacy_requirements"]))

    def test_no154_finance_schedule_first_page_is_partial_and_has_eight_policy_subjects(self):
        item = next(x for x in load("rules_schedule_amendments.json") if x["gazette_number"] == "154")
        source = next(x for x in load("sources.json") if x["source_id"] == "SRC-GAD-ALLOCATION-20260612-154")
        claim = next(x for x in load("evidence_claims.json") if x["claim_id"] == "CLM-GAD-ALLOCATION-20260612-154-FINANCE-SCHEDULE")
        subjects = item["section_changes"][0]["policy_subjects_observed"]
        self.assertEqual(item["notification_number"], "GAD/2/0021/2024/GAD-I-01(GAD)")
        self.assertEqual(item["gazette_page_numbers_observed"], [307])
        self.assertEqual(len(subjects), 8)
        self.assertFalse(item["complete_document_extent_verified"])
        self.assertFalse(source["original_government_press_pdf_verified"])
        self.assertFalse(claim["complete_document_extent_verified"])

    def test_land_resource_management_commissionerate_is_schedule_listed_under_revenue_and_later_legislatively_referenced(self):
        entities = load("entities.json")
        offices = load("offices.json")
        departments = load("departments.json")
        commissioner = next(x for x in entities if x["entity_id"] == "MP-COMMISSIONERATE-LAND-RESOURCE-MANAGEMENT")
        revenue = next(x for x in entities if x["entity_id"] == "MP-DEPT-REVENUE")
        office = next(x for x in offices if x["office_id"] == "MP-COMMISSIONERATE-LAND-RESOURCE-MANAGEMENT")
        relationship = next(x for x in load("relationships.json") if x["relationship_id"] == "REL-REVENUE-DEPT-TO-LAND-RESOURCE-COMMISSIONER")
        self.assertEqual(commissioner["parent_entity_id"], revenue["entity_id"])
        self.assertEqual(commissioner["entity_type"], "commissionerate")
        self.assertEqual(office["parent_department_id"], "MP-DEPT-REVENUE")
        self.assertEqual(relationship["relationship_type"], "schedule_listed_office_under_department")
        self.assertTrue(all(x["classification_status"] == "schedule_heading_observed; full_current_GAD_reconciliation_pending" for x in departments if x["entity_id"] in {"MP-DEPT-REVENUE","MP-DEPT-FINANCE"}))
        self.assertIn("CLM-MPVIDHANSABHA-GEORESOURCE-COMMISSIONER-ORDER789-2026-07-12", office["claim_ids"])

    def test_no369_full_archive_text_has_48_cross_department_schedule_clauses(self):
        amendments = load("rules_schedule_amendments.json")
        item = next(x for x in amendments if x["gazette_number"] == "369")
        matrix = load("legal_function_allocation_matrix.json")
        source = next(x for x in load("sources.json") if x["source_id"] == "SRC-GAD-ALLOCATION-GAZETTE-2025-12-30")
        claim = next(x for x in load("evidence_claims.json") if x["claim_id"] == "CLM-GAD-ALLOCATION-GAZETTE-2025-12-30-SCHEDULE-DELTA")
        self.assertEqual(item["notification_number"], "GAD/2/0012/2024/GAD-1-01(GAD)")
        self.assertEqual(item["numbered_schedule_amendment_clauses"], 48)
        self.assertEqual(item["department_schedule_headings_touched"], 48)
        self.assertIsNone(item["department_entity_id"])
        self.assertEqual(len(item["clauses"]), 48)
        self.assertEqual(len(matrix), 48)
        self.assertEqual({x["clause_number"] for x in matrix}, set(range(1,49)))
        self.assertTrue(all(x["common_bnss_218_sanction_replacement"] for x in matrix))
        self.assertTrue(source["full_archive_pdf_text_retrieved"])
        self.assertEqual(claim["verification_status"], "complete_gazette_archive_text_extracted_48_schedule_amendment_clauses")
        self.assertFalse(source["original_government_press_pdf_verified"])
        self.assertTrue(item["no_department_count_change_inferred"])
        self.assertIsNone(item["legal_effective_from"])

    def test_no369_home_section217_and_law_department_code_allocation_exceptions_are_preserved(self):
        matrix = load("legal_function_allocation_matrix.json")
        home = next(x for x in matrix if x["clause_number"] == 2)
        law = next(x for x in matrix if x["clause_number"] == 18)
        home_text = " ".join(str(x) for x in home["special_functions"])
        law_text = " ".join(str(x) for x in law["special_functions"])
        self.assertIn("Section 217", home_text)
        self.assertIn("196", home_text)
        self.assertIn("197", home_text)
        self.assertIn("299", home_text)
        self.assertIn("Bharatiya Nyaya Sanhita", law_text)
        self.assertIn("Bharatiya Nagarik Suraksha Sanhita", law_text)
        self.assertIn("Bharatiya Sakshya Adhiniyam", law_text)
        self.assertEqual(next(x for x in matrix if x["clause_number"] == 46)["language_scope"], "Hindi version only, as explicitly stated in the English Gazette rendering")
        self.assertEqual(len(next(x for x in matrix if x["clause_number"] == 36)["special_functions"]), 2)

    def test_no369_prosecution_sanction_workflow_remains_hypothesis_not_ai_decision(self):
        items = load("statewide_legal_workflow_hypotheses.json")
        self.assertEqual(len(items), 1)
        item = items[0]
        self.assertEqual(item["scope_level"], "statewide")
        self.assertEqual(item["current_process_workflow_state"], "not_obtained")
        self.assertFalse(item["competent_sanctioning_authority_verified"])
        self.assertFalse(item["internal_role_and_delegation_matrix_verified"])
        self.assertFalse(item["workflow_gap_confirmed"])
        self.assertEqual(item["status"], "discovery_hypothesis_only")
        self.assertTrue(any("granting or refusing prosecution sanction" in x.lower() for x in item["forbidden_ai_actions"]))
        self.assertTrue(any("signing" in x.lower() for x in item["forbidden_ai_actions"]))

    def test_no157_parliamentary_affairs_maps_all_11_schedule_subjects_to_discovery_only_workflows(self):
        rows = load("department_workflow_hypotheses.json")
        amendment = next(x for x in load("rules_schedule_amendments.json") if x["gazette_number"] == "157")
        source = next(x for x in load("sources.json") if x["source_id"] == "SRC-GAD-ALLOCATION-20250619-157")
        claim = next(x for x in load("evidence_claims.json") if x["claim_id"] == "CLM-GAD-ALLOCATION-20250619-157-INDEX")
        self.assertEqual(len(rows), 11)
        self.assertEqual({x["schedule_serial"] for x in rows}, {str(i) for i in range(1, 12)})
        self.assertEqual(amendment["department_entity_id"], "MP-DEPT-PARLIAMENTARY")
        self.assertEqual(amendment["gazette_page_numbers_observed"], [313])
        self.assertFalse(amendment["complete_document_extent_verified"])
        self.assertTrue(source["page_image_retrieved"])
        self.assertFalse(source["original_government_press_pdf_verified"])
        self.assertEqual(claim["policy_subjects_observed_count"], 11)
        for item in rows:
            self.assertEqual(item["department_entity_id"], "MP-DEPT-PARLIAMENTARY")
            self.assertEqual(item["status"], "discovery_hypothesis_only")
            self.assertEqual(item["existing_process_workflow_state"], "not_obtained")
            self.assertFalse(item["workflow_gap_confirmed"])
            self.assertFalse(item["competent_human_authority_verified"])
            self.assertFalse(item["applicable_rules_sop_and_forms_verified"])
            self.assertFalse(item["eoffice_routing_configuration_verified"])
            self.assertEqual(item["baseline_status"], "not_obtained")
            self.assertEqual(item["benefit_and_cost_status"], "not_calculated")
            self.assertTrue(item["prohibited_ai_actions"])
            self.assertTrue(item["security_and_privacy_requirements"])
            self.assertTrue(item["data_requirements_for_validation"])

    def test_parliamentary_workflow_hypotheses_preserve_sensitive_decision_boundaries(self):
        rows = load("department_workflow_hypotheses.json")
        by_serial = {x["schedule_serial"]: x for x in rows}
        self.assertTrue(any("dissolve" in x.lower() or "prorogue" in x.lower() for x in by_serial["1"]["prohibited_ai_actions"]))
        self.assertTrue(any("time" in x.lower() and ("allocat" in x.lower() or "precedence" in x.lower()) for x in by_serial["3"]["prohibited_ai_actions"]))
        self.assertTrue(any("selecting" in x.lower() or "ranking" in x.lower() for x in by_serial["5"]["prohibited_ai_actions"]))
        self.assertTrue(any("selecting" in x.lower() or "ranking" in x.lower() for x in by_serial["6"]["prohibited_ai_actions"]))
        self.assertTrue(any("fulfilled" in x.lower() or "closing" in x.lower() for x in by_serial["8"]["prohibited_ai_actions"]))
        self.assertTrue(any("government's position" in x.lower() or "position" in x.lower() for x in by_serial["9"]["prohibited_ai_actions"]))
        self.assertTrue(any("cabinet" in x.lower() for x in by_serial["10"]["prohibited_ai_actions"]))

    def test_gazette_372_rule4_portfolio_assignments_are_separate_from_department_master(self):
        rows = load("ministerial_portfolio_assignments.json")
        source = next(x for x in load("sources.json") if x["source_id"] == "SRC-GAD-ALLOCATION-RULES-UNDER-2026-12-04-372")
        claim = next(x for x in load("evidence_claims.json") if x["claim_id"] == "CLM-GAD-ALLOCATION-RULES-UNDER-2026-12-04-372-INDEX")
        rules = load("rules_version_register.json")
        item = next(x for x in rules["related_but_distinct_orders"] if x["document_reference"] == "Gazette No.372")
        self.assertEqual(claim["rule_invoked"], "Rule 4")
        self.assertEqual(claim["verification_status"], "gazette_archive_text_extracted_rule4_ministerial_charge_assignment")
        self.assertEqual(len(rows), 2)
        self.assertEqual({x["assignment_row_number"] for x in rows}, {1, 26})
        self.assertEqual(rows[0]["public_official_name"], "Dr. Mohan Yadav")
        self.assertIn("General Administration", rows[0]["assigned_departments_and_business_items"])
        self.assertEqual(rows[1]["public_official_name"], "Shri Lakhan Patel")
        self.assertEqual(rows[1]["assigned_departments_and_business_items"], ["Anand Department", "Jail Department"])
        self.assertTrue(all(x["scope_classification"] == "ministerial_responsibility_not_department_legal_identity_or_rules_schedule" for x in rows))
        self.assertTrue(all(x["current_status_after_publication"] == "not_reverified_after_2026-12-04-notice" for x in rows))
        self.assertFalse(source["original_govtpress_pdf_verified"])
        self.assertTrue(source["archive_text_retrieved"])
        self.assertNotIn("372", [str(x["number"]) for x in rules["identified_amendments"]])
        self.assertTrue(item["not_schedule_amendment"])
        self.assertIsNone(rules["authoritative_department_count"])

    def test_jan_2026_gad_circular_is_follow_up_to_no369_not_new_amendment(self):
        rules = load("rules_version_register.json")
        source = next(x for x in load("sources.json") if x["source_id"] == "SRC-GAD-ALLOCATION-RULES-NO369-CIRCULAR-2026-01-07")
        claim = next(x for x in load("evidence_claims.json") if x["claim_id"] == "CLM-GAD-ALLOCATION-RULES-NO369-CIRCULAR-2026-01-07-META")
        item = next(x for x in rules["related_but_distinct_orders"] if x["document_reference"] == "GAD/2/0012/2024" and x["date"] == "2026-01-07")
        self.assertFalse(source["pdf_bytes_retrieved"])
        self.assertFalse(claim["pdf_bytes_retrieved"])
        self.assertIn("Gazette No.369", item["note"])
        self.assertNotIn("GAD/2/0012/2024", [str(x.get("number")) for x in rules["identified_amendments"]])

    def test_railway_project_work_allocation_circular_is_linked_to_gazette_no197_not_double_counted(self):
        sources = load("sources.json")
        claims = load("evidence_claims.json")
        rules = load("rules_version_register.json")
        source = next(x for x in sources if x["source_id"] == "SRC-GAD-RAILWAY-WORK-ALLOCATION-2024-07-12")
        claim = next(x for x in claims if x["claim_id"] == "CLM-GAD-RAILWAY-WORK-ALLOCATION-2024-07-12-META")
        no197 = next(x for x in rules["identified_amendments"] if x["date"] == "2024-07-10" and str(x["number"]) == "197")
        reconciliation = next(x for x in rules["document_identity_reconciliations"] if x["reconciliation_id"] == "DOC-ID-GAD-NO197-RAILWAY-WORK-ALLOCATION-2024-07-10_12")
        self.assertFalse(source["enabled"])
        self.assertEqual(claim["verification_status"], "linked_to_gazette_no197_by_shared_gad_reference_and_railway_schedule_subject_original_circular_pending")
        self.assertFalse(claim["pdf_bytes_retrieved"])
        self.assertEqual(no197["date"], "2024-07-10")
        self.assertEqual(reconciliation["related_circular_index_date"], "2024-07-12")
        self.assertTrue(reconciliation["do_not_count_as_two_schedule_amendments"])
        self.assertFalse(reconciliation["original_signed_circular_pdf_retrieved"])
        self.assertIsNone(rules["authoritative_department_count"])

    def test_no157_parliamentary_affairs_schedule_first_page_has_eleven_policy_subjects(self):
        amendments = load("rules_schedule_amendments.json")
        item = next(x for x in amendments if x["gazette_number"] == "157")
        source = next(x for x in load("sources.json") if x["source_id"] == "SRC-GAD-ALLOCATION-20250619-157")
        claim = next(x for x in load("evidence_claims.json") if x["claim_id"] == "CLM-GAD-ALLOCATION-20250619-157-INDEX")
        department = next(x for x in load("departments.json") if x["entity_id"] == "MP-DEPT-PARLIAMENTARY")
        self.assertEqual(item["notification_number"], "GAD-2-0012-2024-GAD-1-एक (GAD)")
        self.assertEqual(item["department_entity_id"], "MP-DEPT-PARLIAMENTARY")
        self.assertEqual(item["gazette_page_numbers_observed"], [313])
        subjects = item["section_changes"][0]["policy_subjects_observed"]
        self.assertEqual(len(subjects), 11)
        self.assertIn("Forty-Eight", item["schedule_heading_en"])
        self.assertFalse(item["complete_document_extent_verified"])
        self.assertFalse(source["original_government_press_pdf_verified"] if "original_government_press_pdf_verified" in source else True)
        self.assertTrue(source["page_image_retrieved"])
        self.assertEqual(claim["verification_status"], "gazette_page_image_read_parliamentary_affairs_schedule_first_page_eleven_policy_subjects_document_extent_pending")
        self.assertIn("CLM-GAD-ALLOCATION-20250619-157-INDEX", department["evidence_ids"])
        self.assertEqual(department["classification_status"], "schedule_heading_observed; full_current_GAD_reconciliation_pending")

    def test_july_2025_parliamentary_affairs_gad_circular_is_related_forwarding_letter_not_schedule_amendment(self):
        sources = load("sources.json")
        claims = load("evidence_claims.json")
        rules = load("rules_version_register.json")
        source = next(x for x in sources if x["source_id"] == "SRC-INDIANEMPLOYEES-GAD-PARLIAMENTARY-AFFAIRS-ALLOCATION-2025-07-08")
        claim = next(x for x in claims if x["claim_id"] == "CLM-MP-PARLIAMENTARY-AFFAIRS-WORK-ALLOCATION-GAZETTE-2025-06-19-META")
        order = next(x for x in rules["related_but_distinct_orders"] if x["document_reference"] == "GAD/2/0012/2024-GAD-1-01(GAD)")
        self.assertTrue(source["page_image_retrieved"])
        self.assertEqual(claim["document_number"], "GAD/2/0012/2024-GAD-1-01(GAD)")
        self.assertIn("website", claim["claim_text"])
        self.assertIn("does not prove", claim["scope_limit"])
        self.assertIn("not a separate amendment", order["note"])
        self.assertNotIn("GAD-1-01", [str(x.get("number")) for x in rules["identified_amendments"]])

    def test_parliamentary_affairs_department_entity_is_supported_by_schedule_heading(self):
        entity = next(x for x in load("entities.json") if x["entity_id"] == "MP-DEPT-PARLIAMENTARY")
        self.assertEqual(entity["entity_type"], "department")
        self.assertEqual(entity["name_hi"], "संसदीय कार्य विभाग")
        self.assertEqual(entity["classification_status"], "schedule_heading_observed_full_current_GAD_reconciliation_pending")
        self.assertIn("CLM-GAD-ALLOCATION-20250619-157-INDEX", entity["evidence_ids"])
        self.assertIsNone(load("rules_version_register.json")["authoritative_department_count"])


    def test_indore_eoffice_rollout_is_secondary_preparation_not_live_go_live_proof(self):
        item=next(x for x in load("statewide_policy_control_observations.json") if x["observation_id"]=="POL-INDORE-EOFFICE-ROLLOUT-PREPARATION-2025-03-16")
        self.assertEqual(item["evidence_grade"],"S")
        self.assertEqual(item["implementation_status"],"secondary_report_only_planned_go_live_not_verified")
        self.assertEqual(item["reported_training_count"],22)
        self.assertEqual(item["current_dec_2026_status"],"not_verified")
    def test_ai_hypotheses_obey_gad_non_blank_note_and_e_sign_human_control(self):
        rows=load("opportunity_hypotheses.json")
        for item in rows:
            self.assertIn("Blank Note",item["human_control"])
            self.assertIn("DSC/eSign",item["human_control"])
            self.assertIn("must never",item["human_control"])
            self.assertTrue(item["no_auto_decisions"])
    def test_indore_official_historical_plan_separates_five_revenue_tehsils_from_ten_subdivisions(self):
        rows=load("administrative_structure_observations.json")
        self.assertEqual(len(rows),1)
        item=rows[0]
        self.assertEqual(item["snapshot_date"],"2021-09-23")
        self.assertEqual(item["administrative_unit_counts"]["revenue_tehsils"],5)
        self.assertEqual(item["administrative_unit_counts"]["revenue_subdivisions"],10)
        self.assertEqual(item["textual_tehsil_claim"]["stated_count"],10)
        self.assertEqual(item["textual_tehsil_claim"]["visible_name_count"],9)
        self.assertEqual(item["current_dec_2026_status"],"not_verified")
    def test_indore_latest_published_tehsil_count_is_distinct_from_legal_roster(self):
        summary=load("indore_admin_pilot_summary.json")
        self.assertEqual(summary["latest_published_revenue_tehsil_count"],10)
        self.assertEqual(summary["latest_published_revenue_tehsil_count_as_of"],"2026-10-16")
        self.assertEqual(summary["best_supported_operational_revenue_tehsil_count"],10)
        self.assertIsNone(summary["legally_verified_current_revenue_tehsil_count"])
        self.assertFalse(summary["legally_verified_current_tehsil_roster"])
        self.assertFalse(summary["gazette_original_government_press_pdf_retrieved"])
    def test_indore_gazette_roster_has_ten_tehsils_five_created_effective_2019(self):
        rows=load("indore_current_revenue_tehsil_roster.json")
        self.assertEqual(len(rows),10)
        self.assertEqual(sum(x["formation_status"]=="new_tehsil_created_effective_2019_01_01" for x in rows),5)
        self.assertEqual({x["tehsil_name"] for x in rows},{"JUNI INDORE","KANADIA","BICHOLI HAPSI","MALHARGANJ","KHUDEL","RAU","DR. AMBEDKAR NAGAR (MHOW)","SANWER","DEPALPUR","HATOD"})
        self.assertTrue(all(x["effective_from"]=="2019-01-01" for x in rows))
        self.assertTrue(all(x["gazette_notification_no"]=="F-1-49/2018/VII/6" for x in rows))
    def test_indore_tehsil_roster_keeps_headquarters_and_lgd_provenance_separate(self):
        rows=load("indore_current_revenue_tehsil_roster.json")
        gazette_new={x["tehsil_name"]:x for x in rows if x["formation_status"]=="new_tehsil_created_effective_2019_01_01"}
        self.assertEqual(gazette_new["KANADIA"]["headquarters"],"Kanadia")
        self.assertEqual(gazette_new["BICHOLI HAPSI"]["headquarters"],"Bicholi Hapsi")
        self.assertEqual(gazette_new["MALHARGANJ"]["headquarters"],"Chhota Bangarda")
        self.assertEqual(gazette_new["KHUDEL"]["headquarters"],"Kajipalasia")
        self.assertEqual(gazette_new["RAU"]["headquarters"],"Rau")
        self.assertTrue(all(x["lgd_subdistrict_code"] is None for x in rows))
        self.assertTrue(all(x["jurisdiction_mapping_status"]=="pending_lgd_codes_patwari_halka_and_revenue_schedule_crosswalk" for x in rows))
        self.assertTrue(all(x["personal_data_stored"] is False for x in rows))
    def test_indore_gazette_jurisdiction_schedule_totals_are_source_derived(self):
        rows=load("indore_tehsil_gazette_jurisdiction_schedule.json")
        new=[x for x in rows if x["schedule_action"]=="new_tehsil_created"]
        self.assertEqual(len(new),5)
        self.assertEqual(sum(x["schedule_totals"]["patwari_halkas"] for x in new),83)
        self.assertEqual(sum(x["schedule_totals"]["villages"] for x in new),161)
        self.assertEqual(sum(len(x["incoming_components"]) for x in new),14)
        self.assertTrue(all(x["original_govtpress_pdf_retrieved"] is False for x in rows))
    def test_indore_rau_boundary_preserves_pigdamber_village_only_transfer(self):
        rows=load("indore_tehsil_gazette_jurisdiction_schedule.json")
        rau=next(x for x in rows if x["tehsil_name"]=="RAU")
        components=[c for c in rau["incoming_components"] if any("Pigdamber" in village for village in c["specific_villages"])]
        self.assertEqual(len(components),1)
        self.assertEqual(components[0]["source_tehsil"],"Mhow (Dr Ambedkar Nagar)")
        self.assertEqual(components[0]["patwari_halka_numbers"],[1,2,3])
        self.assertEqual(components[0]["specific_villages"],["Pigdamber (part of PH 3 only)"])
    def test_indore_revenue_department_counts_are_historical_not_live(self):
        src=next(x for x in load("sources.json") if x["source_id"]=="SRC-INDORE-REVENUE-SETUP")
        claim=next(x for x in load("evidence_claims.json") if x["claim_id"]=="CLM-INDORE-REVENUE-SETUP-20261223")
        self.assertEqual(src["page_last_updated"],"2022-02-25")
        self.assertIn("46 RI Circles",claim["claim_text"])
        self.assertIn("335 Patwari Halkas",claim["claim_text"])
        self.assertIn("online-only",claim["claim_text"])
    def test_indore_dhaaranadhikar_pdf_listing_is_partial_not_absence_evidence(self):
        src=next(x for x in load("sources.json") if x["source_id"]=="SRC-INDORE-TEHSIL-DHAARANADHIKAR-PDF-LIST")
        claim=next(x for x in load("evidence_claims.json") if x["claim_id"]=="CLM-INDORE-TEHSIL-DHAARANADHIKAR-PDF-LIST-2021-10-04")
        flag=next(x for x in load("administrative_unit_data_quality_flags.json") if x["flag_id"]=="DQ-INDORE-TEHSIL-DHAARANADHIKAR-PDF-COVERAGE")
        self.assertEqual(src["page_last_updated"],"2021-10-04")
        self.assertIn("eight",claim["claim_text"])
        self.assertIn("not establish",claim["claim_text"])
        self.assertIn("does not establish",flag["publication_rule"])
        self.assertEqual(load("indore_admin_pilot_summary.json")["tehsil_wise_dhaaranadhikar_pdf_listing_count"],8)
    def test_indore_demography_five_tehsil_count_is_stale_2019_snapshot(self):
        src=next(x for x in load("sources.json") if x["source_id"]=="SRC-INDORE-DEMOGRAPHY")
        claim=next(x for x in load("evidence_claims.json") if x["claim_id"]=="CLM-INDORE-DEMOGRAPHY-2026-07-30")
        self.assertIn("08 Aug 2019",src["scope"])
        self.assertEqual(src["page_last_updated"],"2019-08-08")
        self.assertEqual(claim["published_date"],"2019-08-08")
        self.assertIn("stale 2019 aggregate snapshot",claim["claim_text"])
    def test_indore_current_officer_directory_corroborates_ten_sdms_and_tehsildars(self):
        claim=next(x for x in load("evidence_claims.json") if x["claim_id"]=="CLM-INDORE-ROLE-DIRECTORY-2026-10-16")
        self.assertIn("10 SDM designation entries",claim["claim_text"])
        self.assertIn("10 Tehsildar designation entries",claim["claim_text"])
        self.assertEqual(claim["published_date"],"2026-10-16")
    def test_indore_tehsil_count_flag_explains_historical_not_current_conflict(self):
        flag=next(x for x in load("administrative_unit_data_quality_flags.json") if x["flag_id"]=="DQ-INDORE-TEHSIL-COUNT-CONFLICT")
        self.assertIn("08 Aug 2019",flag["issue"])
        self.assertIn("01 Jan 2019",flag["issue"])
        self.assertIn("10 SDMs and 10 Tehsildars",flag["issue"])
        self.assertIn("original GovtPress PDF",flag["publication_rule"])

    def test_indore_gazette_dashboard_widgets_have_matching_dom_targets(self):
        html=(ROOT/"index.html").read_text(encoding="utf-8")
        js=(ROOT/"assets/js/app.js").read_text(encoding="utf-8")
        self.assertIn('id="indore-gazette-schedule-summary"',html)
        self.assertIn('id="indore-tehsil-dhaaranadhikar-note"',html)
        self.assertIn('id="indore-gazette-jurisdiction-table"',html)
        self.assertIn('#indore-gazette-schedule-summary',js)
        self.assertIn('#indore-tehsil-dhaaranadhikar-note',js)
        self.assertIn('#indore-gazette-jurisdiction-table',js)
    def test_indore_gazette_jurisdiction_schedule_has_ten_tehsil_rows(self):
        rows=load("indore_tehsil_gazette_jurisdiction_schedule.json")
        self.assertEqual(len(rows),10)
        self.assertEqual(sum(x["schedule_action"]=="new_tehsil_created" for x in rows),5)
        self.assertEqual({x["tehsil_name"] for x in rows},{"JUNI INDORE","KANADIA","BICHOLI HAPSI","MALHARGANJ","KHUDEL","RAU","DR. AMBEDKAR NAGAR (MHOW)","SANWER","DEPALPUR","HATOD"})
        self.assertTrue(all(x["effective_from"]=="2019-01-01" for x in rows))
    def test_indore_new_tehsil_gazette_patwari_halka_schedule_is_traceable(self):
        rows=load("indore_tehsil_gazette_jurisdiction_schedule.json")
        new={x["tehsil_name"]:x for x in rows if x["schedule_action"]=="new_tehsil_created"}
        self.assertEqual(new["KANADIA"]["schedule_totals"],{"patwari_halkas":12,"villages":30})
        self.assertEqual(new["BICHOLI HAPSI"]["schedule_totals"],{"patwari_halkas":17,"villages":27})
        self.assertEqual(new["MALHARGANJ"]["headquarters"],"Chhota Bangarda")
        self.assertEqual(new["KHUDEL"]["headquarters"],"Kajipalasia")
        self.assertEqual(new["RAU"]["schedule_totals"],{"patwari_halkas":20,"villages":28})
        rau=new["RAU"]["incoming_components"]
        mhow=next(x for x in rau if x["source_tehsil"]=="Mhow (Dr Ambedkar Nagar)")
        self.assertEqual(mhow["specific_villages"],["Pigdamber (part of PH 3 only)"])
    def test_indore_old_tehsil_boundary_transfers_are_separately_registered(self):
        rows=load("indore_tehsil_gazette_jurisdiction_schedule.json")
        old={x["tehsil_name"]:x for x in rows if x["schedule_action"]=="existing_tehsil_limits_altered"}
        self.assertEqual(old["SANWER"]["outgoing_components"][0]["destination_tehsil"],"Malharganj")
        self.assertEqual(old["HATOD"]["outgoing_components"][0]["patwari_halka_numbers"],[17,36,37,38])
        self.assertEqual(old["DEPALPUR"]["outgoing_components"][0]["destination_tehsil"],"Rau")
        self.assertEqual(old["DR. AMBEDKAR NAGAR (MHOW)"]["outgoing_components"][0]["destination_tehsil"],"Rau")
        self.assertTrue(all(x["original_govtpress_pdf_retrieved"] is False for x in rows))
    def test_indore_lgd_source_page_crosschecks_all_ten_names_without_fabricating_codes(self):
        source = next(x for x in load("sources.json") if x["source_id"] == "SRC-IGOD-INDORE-SUBDISTRICTS-LGD")
        claim = next(x for x in load("evidence_claims.json") if x["claim_id"] == "CLM-IGOD-INDORE-LGD-SUBDISTRICTS-10-20261223")
        rows = load("indore_current_revenue_tehsil_roster.json")
        summary = load("indore_admin_pilot_summary.json")
        self.assertFalse(source["enabled"])
        self.assertEqual(claim["verification_status"], "official_lgd_source_name_listing_codes_not_displayed")
        self.assertEqual(len(claim["listed_names"]), 10)
        normalize = lambda value: "".join(ch for ch in value.upper() if ch.isalnum())
        self.assertEqual({normalize(x) for x in claim["listed_names"]}, {normalize(x["tehsil_name"]) for x in rows})
        self.assertTrue(all("SRC-IGOD-INDORE-SUBDISTRICTS-LGD" in x["source_ids"] for x in rows))
        self.assertTrue(all(x["lgd_name_crosscheck_status"] == "match_confirmed_on_igod_lgd_source_page" for x in rows))
        self.assertTrue(all(x["lgd_subdistrict_code"] is None for x in rows))
        self.assertEqual(summary["data_quality"]["lgd_names_crosschecked"], 10)
        self.assertEqual(summary["data_quality"]["lgd_codes_captured"], 0)
        self.assertFalse(summary["lgd_bulk_dataset_access_route"]["dataset_bytes_retrieved"])

    def test_ogd_subdistrict_csv_url_is_a_lead_not_imported_data(self):
        source = next(x for x in load("sources.json") if x["source_id"] == "SRC-OGD-LGD-SUBDISTRICT-CSV-URL")
        claim = next(x for x in load("evidence_claims.json") if x["claim_id"] == "CLM-OGD-LGD-SUBDISTRICT-CSV-LINK-20261223")
        route = load("indore_admin_pilot_summary.json")["lgd_bulk_dataset_access_route"]
        self.assertFalse(source["enabled"])
        self.assertTrue(source["url"].startswith("https://www.data.gov.in/"))
        self.assertEqual(claim["verification_status"], "official_csv_url_identified_not_fetched_api_key_route_observed")
        self.assertFalse(route["csv_fetch_succeeded"])
        self.assertFalse(route["dataset_bytes_retrieved"])
        self.assertIsNone(route["checksum"])
        self.assertFalse(route["schema_validated"])
        self.assertEqual(route["imported_records"], 0)
        self.assertEqual(load("indore_admin_pilot_summary.json")["data_quality"]["lgd_codes_captured"], 0)

    def test_lgd_ogd_catalog_route_is_not_misrepresented_as_retrieved_data(self):
        source = next(x for x in load("sources.json") if x["source_id"] == "SRC-OGD-LGD-CATALOG")
        claim = next(x for x in load("evidence_claims.json") if x["claim_id"] == "CLM-OGD-LGD-CATALOG-METADATA-20261222")
        self.assertFalse(source["enabled"])
        self.assertEqual(claim["verification_status"], "official_catalog_metadata_observed_dataset_bytes_not_retrieved")
        self.assertIn("sandbox", claim["scope_limit"].lower())
        self.assertFalse(load("indore_admin_pilot_summary.json")["lgd_bulk_dataset_access_route"]["dataset_bytes_retrieved"])

    def test_evidhansabha_is_recorded_as_existing_system_and_not_currently_reverified(self):
        source = next(x for x in load("sources.json") if x["source_id"] == "SRC-NIC-MP-STATE-PROFILE-EVIDHAN-2025-07")
        claim = next(x for x in load("evidence_claims.json") if x["claim_id"] == "CLM-NIC-EVIDHAN-SABHA-IMPLEMENTED-WORKFLOW-2025-07")
        system = next(x for x in load("digital_system_observations.json") if x["system_observation_id"] == "SYSOBS-EVIDHAN-SABHA-2025")
        coverage = next(x for x in load("system_coverage_observations.json") if x["observation_id"] == "SYS-COVERAGE-EVIDHAN-SABHA-NIC-2025-07")
        self.assertFalse(source["enabled"])
        self.assertEqual(claim["verification_status"], "official_nic_state_profile_reports_implemented_evidhansabha_workflow_and_54_department_onboarding_july2025")
        self.assertEqual(system["operational_status"], "implemented_as_reported_in_NIC_State_Profile_July_2025")
        self.assertEqual(system["reported_department_onboarding_count"], 54)
        self.assertEqual(system["employee_workflow_usage"], "not_verified")
        self.assertEqual(system["department_integrations"], "not_verified")
        self.assertEqual(coverage["statement_status"], "official_nic_state_profile_july_2025")
        self.assertEqual(coverage["current_dec_2026_status"], "not_verified")
        metrics = {x["metric"]: x["value"] for x in coverage["metric_values"]}
        self.assertEqual(metrics["Departments onboarded"], 54)
        self.assertEqual(metrics["Assurances"], 10220)
        self.assertEqual(metrics["MLA online questions"], 26209)
        self.assertEqual(metrics["MLA online non-official resolutions"], 88)

    def test_cag_parliamentary_affairs_audit_units_preserve_four_rows_without_inferred_legal_hierarchy(self):
        rows = load("department_auditable_unit_candidates.json")
        sources = load("sources.json")
        claims = load("evidence_claims.json")
        source = next(x for x in sources if x["source_id"] == "SRC-CAG-MP-PARLIAMENTARY-AFFAIRS-AUDITABLE-UNITS-LIST")
        claim = next(x for x in claims if x["claim_id"] == "CLM-CAG-MP-PA-FOUR-AUDITABLE-UNITS-2023")
        self.assertEqual(len(rows), 4)
        self.assertEqual({x["unit_candidate_id"]:x["ddo_code"] for x in rows}, {
            "PA-CAG-AUDIT-UNIT-01":"PS",
            "PA-CAG-AUDIT-UNIT-02":"514801002",
            "PA-CAG-AUDIT-UNIT-03":"514802001",
            "PA-CAG-AUDIT-UNIT-04":"Non_Treasury"
        })
        self.assertTrue(all(x["department_entity_id"] == "MP-DEPT-PARLIAMENTARY" for x in rows))
        self.assertTrue(all(x["legal_parentage_verified"] is False for x in rows))
        self.assertTrue(all(x["internal_reporting_line_verified"] is False for x in rows))
        self.assertTrue(all(x["current_dec_2026_status"] == "not_verified" for x in rows))
        self.assertTrue(all(x["personal_data_stored"] is False for x in rows))
        self.assertFalse(source["enabled"])
        self.assertEqual(claim["verification_status"], "official_cag_one_page_audit_unit_list_four_rows_extracted")
        self.assertIsNone(claim["pdf_issue_date"])

    def test_nic_march_and_july_2025_neva_evidhan_snapshots_are_not_conflated(self):
        source = next(x for x in load("sources.json") if x["source_id"] == "SRC-NIC-MP-STATE-PROFILE-MARCH-2025-NEVA")
        claim = next(x for x in load("evidence_claims.json") if x["claim_id"] == "CLM-NIC-MP-NEVA-IMPLEMENTATION-STATUS-AND-EVIDHAN-MOBILE-AUDIENCE-2025-03")
        system = next(x for x in load("digital_system_observations.json") if x["system_observation_id"] == "SYSOBS-EVIDHAN-SABHA-2025")
        march = next(x for x in system["historical_status_snapshots"] if x["snapshot"].startswith("March 2025"))
        july = next(x for x in system["historical_status_snapshots"] if x["snapshot"].startswith("July 2025"))
        self.assertFalse(source["enabled"])
        self.assertEqual(claim["reported_neva_status"], "implementation_initiated")
        self.assertIn("All 56 Department Officials", claim["evidhan_mobile_audience"])
        self.assertEqual(march["status_as_reported"], "implementation initiated")
        self.assertEqual(july["status_as_reported"], "Implemented")
        self.assertEqual(july["reported_department_onboarding_count"], 54)
        self.assertIn("not_fully_verified",system["project_identity_mapping_status"])
        self.assertEqual(system["employee_workflow_usage"], "not_verified")

    def test_vidhan_sabha_secretariat_is_separate_from_parliamentary_affairs_department(self):
        entities = load("entities.json")
        secretariat = next(x for x in entities if x["entity_id"] == "MP-VIDHAN-SABHA-SECRETARIAT")
        department = next(x for x in entities if x["entity_id"] == "MP-DEPT-PARLIAMENTARY")
        self.assertEqual(secretariat["entity_type"], "legislature_secretariat")
        self.assertIsNone(secretariat["parent_entity_id"])
        self.assertEqual(department["entity_type"], "department")
        self.assertNotEqual(secretariat["entity_id"], department["entity_id"])
        self.assertIn("not an executive department", secretariat["classification_status"])

    def test_parliamentary_system_crosswalk_covers_all_11_no157_functions_without_confirming_gaps(self):
        rows = load("department_system_crosswalk.json")
        hypotheses = [x for x in load("department_workflow_hypotheses.json") if x["department_entity_id"] == "MP-DEPT-PARLIAMENTARY"]
        self.assertEqual(len(rows), 11)
        self.assertEqual({x["schedule_serial"] for x in rows}, {str(n) for n in range(1,12)})
        self.assertEqual({x["hypothesis_id"] for x in rows}, {x["hypothesis_id"] for x in hypotheses})
        self.assertTrue(all(x["workflow_gap_confirmed"] is False for x in rows))
        self.assertTrue(all(x["duplicate_check_required"] is True for x in rows))
        assurance = next(x for x in rows if x["schedule_serial"] == "8")
        self.assertIn("10,220 assurance", assurance["existing_system_evidence"])
        interdepartmental = next(x for x in rows if x["schedule_serial"] == "11")
        self.assertEqual(interdepartmental["existing_system_overlap"], "partial_interdepartmental_reply_workflow")
        liaison = next(x for x in rows if x["schedule_serial"] == "4")
        self.assertEqual(liaison["existing_system_overlap"], "no_specific_capability_documented")

    def test_historical_indore_role_structure_contains_no_people_or_current_workforce_claims(self):
        rows=load("historical_role_structure_observations.json")
        self.assertEqual(len(rows),5)
        self.assertTrue(all(x["current_assignment"]=="not_verified" for x in rows))
        self.assertTrue(all(x["workforce_strength"] is None for x in rows))
        self.assertTrue(all(x["personal_data_stored"] is False for x in rows))
        self.assertIn("District Collector / District Magistrate",{x["role_family"] for x in rows})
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

    def test_tender_taxonomy_contains_unique_controlled_technology_categories(self):
        rows = load("tender_taxonomy.json")
        ids = [x["category_id"] for x in rows]
        self.assertGreaterEqual(len(rows), 15)
        self.assertEqual(len(ids), len(set(ids)))
        self.assertTrue(all(x["label_hi"] and x["label_en"] and len(x["inclusion_terms"]) >= 2 for x in rows))

    def test_tender_classifier_detects_direct_ai_and_software_procurement_as_candidates(self):
        result = classify_tender({
            "title": "Design, development and implementation of AI-enabled grievance analytics software and web portal",
            "description": "Includes natural language processing, dashboards and application support."
        })
        self.assertIn("AI_ML_GENAI", result["matched_category_ids"])
        self.assertIn("SOFTWARE_APPLICATION_PORTALS", result["matched_category_ids"])
        self.assertEqual(result["technology_relevance_candidate"], "direct_technology")
        self.assertEqual(result["classification_status"], "candidate_rule_based_unreviewed")
        self.assertTrue(result["human_review_required"])

    def test_tender_classifier_detects_embedded_smart_infrastructure_signals(self):
        result = classify_tender({
            "title": "Supply and installation of smart meters with telemetry and remote monitoring for water distribution",
            "description": "Includes IoT sensors and communication gateways."
        })
        self.assertIn("IOT_OT_SMART_SYSTEMS", result["matched_category_ids"])
        self.assertEqual(result["technology_relevance_candidate"], "embedded_technology_candidate")
        self.assertEqual(result["classification_status"], "candidate_rule_based_unreviewed")

    def test_tender_classifier_does_not_promote_plain_non_technology_title(self):
        result = classify_tender({
            "title": "Supply of school furniture and sports equipment",
            "description": "Wooden desks, chairs, racks and playground equipment."
        })
        self.assertEqual(result["matched_category_ids"], [])
        self.assertEqual(result["classification_status"], "needs_manual_review")
        self.assertEqual(result["technology_relevance_candidate"], "needs_manual_review")

    def test_tender_classifier_preserves_review_boundary_and_does_not_set_procurement_status(self):
        result = classify_tender({"title": "Comprehensive cyber security audit and VAPT services"})
        self.assertTrue(result["human_review_required"])
        self.assertNotIn("current_status", result)
        self.assertNotIn("verification_status", result)
        self.assertEqual(result["classification_version"], "keyword-taxonomy-1.0")


    def test_dashboard_opportunity_inventory_keeps_hypotheses_separate_from_confirmed_opportunities(self):
        indore = load("opportunity_hypotheses.json")
        department = load("department_workflow_hypotheses.json")
        msme = load("msme_workflow_hypotheses.json")
        statewide = load("statewide_legal_workflow_hypotheses.json")
        process_rows = load("process_surface_observations.json")
        self.assertEqual(len(indore) + len(department) + len(msme) + len(statewide), 18)
        self.assertTrue(all(x.get("status") == "discovery_hypothesis_only" for group in (indore, department, msme, statewide) for x in group))
        self.assertTrue(all(x.get("workflow_gap_confirmed") is False for group in (indore, department, msme, statewide) for x in group))
        self.assertEqual(len(process_rows), 9)
        self.assertTrue(all(x.get("candidate_status") == "research_candidate_only" for x in process_rows))
        self.assertTrue(all(x.get("volume") == "unknown" for x in process_rows))


    def test_mp_technology_procurement_sources_are_registered_but_not_activated(self):
        rows = load("sources.json")
        by_id = {x["source_id"]: x for x in rows}
        expected = {
            "SRC-MP-TENDERS": "https://mptenders.gov.in/nicgep/app",
            "SRC-GEM-PORTAL": "https://gem.gov.in",
            "SRC-CPPP-PORTAL": "https://eprocure.gov.in/eprocure/app"
        }
        for source_id, url in expected.items():
            self.assertIn(source_id, by_id)
            self.assertEqual(by_id[source_id]["url"], url)
            self.assertFalse(by_id[source_id]["enabled"])
            self.assertEqual(by_id[source_id]["terms_review_status"], "pending_manual_review")
            self.assertEqual(by_id[source_id]["monitoring_mode"], "manual_review_only")


    def test_mini_dpr_research_inputs_are_not_claimed_as_verified_gaps(self):
        groups = [
            load("opportunity_hypotheses.json"),
            load("department_workflow_hypotheses.json"),
            load("msme_workflow_hypotheses.json"),
            load("statewide_legal_workflow_hypotheses.json")
        ]
        records = [x for group in groups for x in group]
        self.assertEqual(len(records), 18)
        self.assertTrue(all(x.get("status") == "discovery_hypothesis_only" for x in records))
        self.assertTrue(all(x.get("workflow_gap_confirmed") is False for x in records))
        self.assertTrue(all((x.get("source_ids") or x.get("legal_basis_source_ids")) for x in records))

    def test_igod_department_directory_refresh_is_not_master_roster(self):
        sources = {x["source_id"]: x for x in load("sources.json")}
        claims = {x["claim_id"]: x for x in load("evidence_claims.json")}
        observations = {x["observation_id"]: x for x in load("directory_observations.json")}
        source = sources["SRC-IGOD-MP-DEPARTMENTS"]
        claim = claims["CLM-IGOD-MP-DEPARTMENTS-54-20261224"]
        obs = observations["OBS-IGOD-DEPARTMENTS-54-20261224"]
        self.assertEqual(source["last_verified_at"], "2026-12-24")
        self.assertFalse(source["enabled"])
        self.assertEqual(claim["displayed_result_count"], 54)
        self.assertFalse(claim["rendered_full_result_set"])
        self.assertFalse(claim["can_be_used_as_master_department_count"])
        self.assertEqual(obs["observed_value"], 54)
        self.assertEqual(obs["source_page_last_update"], "2026-12-24")
        self.assertFalse(obs["can_be_used_as_master_department_count"])


    def test_finance_department_five_directorate_graph_preserves_official_source_scope_and_igod_mismatch(self):
        entities = {x["entity_id"]: x for x in load("entities.json")}
        relationships = {x["relationship_id"]: x for x in load("relationships.json")}
        sources = {x["source_id"]: x for x in load("sources.json")}
        claims = {x["claim_id"]: x for x in load("evidence_claims.json")}
        directorate_ids = ["MP-HOD-FINANCE-DTA", "MP-HOD-FINANCE-DFMIS", "MP-HOD-FINANCE-DIF", "MP-HOD-FINANCE-LFA", "MP-HOD-FINANCE-DOPPFI"]
        self.assertEqual(len([x for x in entities.values() if x["entity_id"] in directorate_ids]), 5)
        self.assertEqual(claims["CLM-MP-FINANCE-FIVE-DIRECTORATES-OFFICIAL-2024"]["page_last_updated"], "2024-12-12")
        self.assertEqual(len(claims["CLM-MP-FINANCE-FIVE-DIRECTORATES-OFFICIAL-2024"]["directorate_names"]), 5)
        self.assertEqual(claims["CLM-IGOD-FINANCE-DIRECTORY-CLASSIFICATION-2026-12-24"]["directory_categories"]["boards"][0], "Directorate of Treasuries & Accounts, Madhya Pradesh")
        self.assertFalse(sources["SRC-MP-FINANCE-DOPPFI-ABOUT-US"]["enabled"])
        for entity_id in directorate_ids:
            entity = entities[entity_id]
            relationship = relationships["REL-FINANCE-DEPT-TO-" + entity_id.replace("MP-HOD-FINANCE-", "")]
            self.assertEqual(entity["parent_entity_id"], "MP-DEPT-FINANCE")
            self.assertIsNone(entity["effective_from"])
            self.assertEqual(relationship["from_entity_id"], "MP-DEPT-FINANCE")
            self.assertEqual(relationship["to_entity_id"], entity_id)
            self.assertIsNone(relationship["effective_from"])
            self.assertIn("2024-12-12", relationship["effective_date_status"])
        self.assertIn("Small Savings and State Lotteries", claims["CLM-IGOD-FINANCE-DIRECTORY-CLASSIFICATION-2026-12-24"]["directory_categories"]["directorates"][2])
        self.assertNotIn("Small Savings and State Lotteries", claims["CLM-MP-FINANCE-FIVE-DIRECTORATES-OFFICIAL-2024"]["directorate_names"])


    def test_energy_power_sector_graph_preserves_admin_control_holding_and_regulator_boundaries(self):
        entities = {x["entity_id"]: x for x in load("entities.json")}
        relationships = {x["relationship_id"]: x for x in load("relationships.json")}
        sources = {x["source_id"]: x for x in load("sources.json")}
        claims = {x["claim_id"]: x for x in load("evidence_claims.json")}
        power_ids = ["MP-PSU-POWER-MANAGEMENT", "MP-PSU-POWER-GENERATION", "MP-PSU-POWER-TRANSMISSION", "MP-PSU-DISCOM-EAST", "MP-PSU-DISCOM-CENTRAL", "MP-PSU-DISCOM-WEST", "MP-PSU-URJA-VIKAS"]
        for entity_id in power_ids:
            self.assertIn(entity_id, entities)
            self.assertIsNone(entities[entity_id]["parent_entity_id"])
        for suffix in ["MPPMCL", "EAST-DISCOM", "CENTRAL-DISCOM", "WEST-DISCOM"]:
            rel = relationships["REL-ENERGY-DEPT-TO-" + suffix]
            self.assertEqual(rel["from_entity_id"], "MP-DEPT-ENERGY")
            self.assertEqual(rel["relationship_type"], "administrative_control_over")
            self.assertEqual(rel["basis_claim_ids"], ["CLM-CAG-MP-DISCOM-ADMIN-CONTROL-2024"])
        for suffix in ["EAST-DISCOM", "CENTRAL-DISCOM", "WEST-DISCOM"]:
            rel = relationships["REL-MPPMCL-HOLDING-" + suffix]
            self.assertEqual(rel["from_entity_id"], "MP-PSU-POWER-MANAGEMENT")
            self.assertEqual(rel["relationship_type"], "holding_company_of")
        self.assertEqual(entities["MP-REGULATOR-ELECTRICITY"]["entity_type"], "commission")
        self.assertIsNone(entities["MP-REGULATOR-ELECTRICITY"]["parent_entity_id"])
        self.assertIsNone(entities["MP-ENTITY-STATE-LOAD-DESPATCH-CENTRE"]["parent_entity_id"])
        self.assertFalse(sources["SRC-MP-ENERGY-DEPARTMENT-PORTAL"]["enabled"])
        self.assertFalse(sources["SRC-MP-ENERGY-ESD-PORTAL"]["enabled"])
        self.assertIn("20 Aug 1998", claims["CLM-MPERC-FORMATION-1998-2003"]["claim_text"])
        self.assertIn("not legal ownership", claims["CLM-MP-ENERGY-PORTAL-UTILITY-LINKS-2026-12-25"]["claim_text"])


    def test_energy_existing_systems_inventory_and_processes_are_not_gap_or_automation_claims(self):
        systems = {x["system_observation_id"]: x for x in load("digital_system_observations.json")}
        processes = load("energy_sector_process_baseline.json")
        sources = {x["source_id"]: x for x in load("sources.json")}
        self.assertIn("SYSOBS-MP-MPMKVVCL-ORACLE-ERP-2010", systems)
        self.assertIn("SYSOBS-MP-SLDC-SCHEDULING-COMMERCIAL-2026", systems)
        self.assertIn("SYSOBS-MPERC-EFILING-2024", systems)
        self.assertEqual(len(processes), 6)
        for row in processes:
            self.assertEqual(row["process_volume"], "unknown")
            self.assertEqual(row["process_gap_status"], "not_assessed")
            self.assertFalse(row["approved_for_automation"])
        for key in ["SRC-MP-MPMKVVCL-ERP-INITIATIVES", "SRC-MP-SLDC-PORTAL-SCHEDULING-COMMERCIAL", "SRC-MPERC-EFILING-PORTAL-2024"]:
            self.assertFalse(sources[key]["enabled"])
            self.assertEqual(sources[key]["monitoring_mode"], "manual_review_only")


    def test_discom_cross_system_reconciliation_is_evidence_bounded(self):
        data = load("discom_cross_system_reconciliation.json")
        self.assertEqual(len(data["entities"]), 3)
        self.assertEqual({x["entity_id"] for x in data["entities"]}, {"MP-PSU-DISCOM-CENTRAL","MP-PSU-DISCOM-EAST","MP-PSU-DISCOM-WEST"})
        claims = {x["claim_id"]: x for x in load("evidence_claims.json")}
        for item in data["procurement_evidence"]:
            self.assertIn(item["source_id"], {x["source_id"] for x in load("sources.json")})
            self.assertEqual(item["award_status"], "not_verified")
        for claim_id in ["CLM-MPPKVVCL-EAST-ERP-TS1759-2026","CLM-MPPKVVCL-WEST-IT-TS1934-2026","CLM-MPPKVVCL-WEST-ORACLE-ATS-TS1978-2026","CLM-MPPKVVCL-WEST-DC-WAN-TS1976-2026","CLM-MPMKVVCL-CENTRAL-ORACLE-ATS-2025","CLM-MPPMCL-WEST-KFW-PIC-2026"]:
            self.assertIn(claim_id, claims)
        self.assertTrue(data["decision_controls"]["no_new_erp_recommendation"])
        self.assertTrue(data["decision_controls"]["no_live_grid_integration"])
        self.assertTrue(data["decision_controls"]["no_consumer_or_employee_personal_data_collected"])
        self.assertTrue(data["decision_controls"]["all_sources_manual_review_only"])


    def test_discom_procurement_tenders_are_unverified_candidates_not_awards(self):
        rows = load("tenders.json")
        selected = {x["tender_id"]: x for x in rows if x["tender_id"] in {"2026_PKVVC_539545_1","2026_MPPKV_476990_2","2026_MPPKV_511095_1","2026_MPPKV_510518_1","2025_MKVVC_412613_1","2026_MPPMC_502619_1"}}
        self.assertEqual(len(selected), 6)
        for row in selected.values():
            self.assertEqual(row["current_status"], "unknown")
            self.assertEqual(row["verification_status"], "pending")
            self.assertIsNone(row["last_verified_at"])
            self.assertEqual(row["classification_status"], "candidate_rule_based_unreviewed")
            self.assertEqual(row["review"]["review_status"], "needs_more_evidence")


    def test_energy_ecosystem_architecture_baseline_is_evidence_bounded(self):
        systems = {x["system_observation_id"]: x for x in load("digital_system_observations.json")}
        processes = load("energy_sector_process_baseline.json")
        sources = {x["source_id"]: x for x in load("sources.json")}
        claims = {x["claim_id"]: x for x in load("evidence_claims.json")}
        tenders = {x["tender_id"]: x for x in load("tenders.json")}
        for key in ["SYSOBS-MPPGCL-EGENCO-ERP-2024","SYSOBS-MPPTCL-SAP-ERP-MIGRATION-2026","SYSOBS-MPPTCL-SCADA-OFFICE-SUPPORT-2026","SYSOBS-MPPMCL-EMPLOYEE-APP-PORTFOLIO-2026"]:
            self.assertIn(key, systems)
        for key in ["CLM-MPPGCL-EGENCO-ERP-STATUS-OCT2024","CLM-MPPTCL-SAP-S4-MIGRATION-TENDER-2026","CLM-MPPTCL-SCADA-OPERATORS-TENDER-2026","CLM-MPPGCL-SCADA-UPGRADE-TENDER-2026","CLM-MP-SLDC-ABT-AMR-ENERGY-ACCOUNTING-2024","CLM-MP-GRID-CODE-ROLES-AND-HANDOFFS-2024","CLM-MPPMCL-PUBLIC-APPLICATION-CATALOGUE-2026","CLM-MPPGCL-WEB-PROJECT-MONITORING-TENDER-2026"]:
            self.assertIn(key, claims)
        for key in ["SRC-MP-MPPGCL-MYTP-EGENCO-2024","SRC-MP-MPPTCL-SAP-S4-TENDER-2026","SRC-MP-MPPTCL-SCADA-OPERATOR-TENDER-2026","SRC-MP-MPPGCL-SCADA-UPGRADE-TENDER-2026","SRC-MP-SLDC-OPERATING-PROCEDURE-2024","SRC-MP-MPEGC-2024","SRC-MPPMCL-EMPLOYEE-APPLICATION-PORTFOLIO-2026","SRC-MPPGCL-PROJECT-MONITORING-SYSTEM-TENDER-2026"]:
            self.assertFalse(sources[key]["enabled"])
            self.assertEqual(sources[key]["monitoring_mode"], "manual_review_only")
        self.assertGreaterEqual(len(processes), 6)
        for row in processes:
            self.assertEqual(row["process_volume"], "unknown")
            self.assertEqual(row["process_gap_status"], "not_assessed")
            self.assertFalse(row["approved_for_automation"])
        for key in ["2026_MPPTC_496243_1","2026_MPPTC_533652_1","2026_MPPTC_483722_1","2026_MPPGC_530872_1","2026_MPPGC_838981_1"]:
            self.assertEqual(tenders[key]["verification_status"], "officially_reported")
            self.assertIsNotNone(tenders[key]["last_verified_at"])
            self.assertEqual(tenders[key]["review"]["review_status"], "needs_more_evidence")
            self.assertEqual(tenders[key]["review"]["review_status"], "needs_more_evidence")


    def test_statewide_energy_ecosystem_baseline_preserves_system_and_ot_boundaries(self):
        data = load("energy_ecosystem_architecture_baseline.json")
        self.assertEqual(len(data["scope_entities"]), 7)
        self.assertEqual(len(data["cross_entity_handoffs"]), 7)
        self.assertEqual(len(data["procurement_candidates"]), 5)
        self.assertEqual(len(data["system_inventory"]), 16)
        self.assertTrue(data["decision_controls"]["no_live_scada_ems_ot_or_grid_access"])
        self.assertTrue(data["decision_controls"]["no_ai_in_dispatch_or_protection_controls"])
        self.assertTrue(data["decision_controls"]["all_tender_awards_unverified"])
        self.assertTrue(data["decision_controls"]["no_process_gap_or_savings_claimed"])
        self.assertEqual(next(x for x in data["procurement_candidates"] if x["tender_id"] == "2026_MPPTC_496243_1")["status"], "retendered_original_tender")
        self.assertEqual(next(x for x in data["procurement_candidates"] if x["tender_id"] == "2026_MPPGC_838981_1")["status"], "bid_opening_passed_outcome_unknown")


    def test_mppmcl_application_owner_inventory_is_link_evidence_not_owner_inference(self):
        data = load("mppmcl_application_owner_inventory.json")
        self.assertEqual(len(data["applications"]), 9)
        self.assertEqual(data["organisation_role_evidence"]["roles_observed"], ["CGM (IT)", "System Analyst"])
        self.assertTrue(data["decision_controls"]["no_login_attempted"])
        self.assertTrue(data["decision_controls"]["no_credentials_or_private_data_accessed"])
        self.assertTrue(data["decision_controls"]["all_owner_assignments_pending"])
        for app in data["applications"]:
            self.assertEqual(app["technical_owner"], "not_verified")
            self.assertEqual(app["business_owner"], "not_verified")
            self.assertEqual(app["data_controller"], "not_verified")
            self.assertEqual(app["system_of_record_status"], "not_verified")
            self.assertTrue(app["review_required"])

    def test_energy_tender_lifecycle_records_distinguish_retender_from_award(self):
        tenders = {x["tender_id"]: x for x in load("tenders.json")}
        self.assertEqual(tenders["2026_MPPTC_496243_1"]["current_status"], "retendered")
        self.assertTrue(any(x["event_type"] == "official_retender_corrigendum" for x in tenders["2026_MPPTC_496243_1"]["lifecycle_observations"]))
        self.assertEqual(tenders["2026_MPPTC_533652_1"]["current_status"], "unknown")
        self.assertTrue(any(x["event_type"] == "official_snap_bid_published" for x in tenders["2026_MPPTC_533652_1"]["lifecycle_observations"]))
        self.assertIn("2026_MPPGC_838981_1", tenders)
        for key in ["2026_MPPTC_533652_1","2026_MPPTC_483722_1","2026_MPPGC_530872_1","2026_MPPGC_838981_1"]:
            self.assertEqual(tenders[key]["current_status"], "unknown")
            self.assertTrue(all(x["award_status"] == "not_verified" for x in tenders[key]["lifecycle_observations"]))


    def test_mpptcl_sap_migration_scope_baseline_is_evidence_bounded(self):
        data = load("mpptcl_sap_migration_scope_baseline.json")
        self.assertEqual(len(data["scope_items"]), 9)
        self.assertEqual(data["procurement_outcome"]["award_status"], "not_verified")
        self.assertFalse(data["procurement_outcome"]["official_stage_result_documents_retrieved"])
        self.assertTrue(data["decision_controls"]["no_new_erp_recommendation"])
        self.assertTrue(data["decision_controls"]["no_unverified_ml_or_genai_claims"])
        self.assertTrue(data["decision_controls"]["no_live_network_or_ot_access"])
        self.assertTrue(all(x["implementation_status"] in {"not_verified", "scope_ambiguity_open", "not_in_use_as_per_prebid_response"} for x in data["scope_items"]))


    def test_mpptcl_sap_predecessor_consultancy_is_separate_and_secondary_until_primary_aoc(self):
        tenders = {x["tender_id"]: x for x in load("tenders.json")}
        sources = {x["source_id"]: x for x in load("sources.json")}
        claims = {x["claim_id"]: x for x in load("evidence_claims.json")}
        row = tenders["2025_MPPTC_398968_1"]
        self.assertEqual(row["verification_status"], "secondary_reported")
        self.assertEqual(row["current_status"], "award_reported_by_secondary_source_official_aoc_not_verified")
        self.assertEqual(row["evidence_ids"], ["CLM-MPPTCL-SAP-RISE-CONSULTANCY-AOC-SECONDARY-2025"])
        self.assertEqual(sources["SRC-MPPTCL-SAP-RISE-CONSULTANCY-AOC-2025"]["evidence_grade"], "V2")
        self.assertEqual(claims["CLM-MPPTCL-SAP-RISE-CONSULTANCY-AOC-SECONDARY-2025"]["verification_status"], "secondary_reported_official_aoc_not_retrieved")
        baseline = load("mpptcl_sap_migration_scope_baseline.json")
        self.assertIn("2025_MPPTC_398968_1", baseline["tender_ids"])
        self.assertFalse(baseline["procurement_outcome"]["predecessor_consultancy_tender"]["official_aoc_retrieved"])
        self.assertFalse(baseline["procurement_outcome"]["predecessor_consultancy_tender"]["deliverables_accepted"])

if __name__=="__main__": unittest.main()
