#!/usr/bin/env python3
"""Validate core Observatory datasets using the Python standard library."""
from __future__ import annotations
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
ARRAY_FILES=["tender_taxonomy","procurement_source_assessments","departments","entities","relationships","offices","workforce_aggregates","systems","vendors_public","processes","opportunities","solution_options","evidence_claims","tenders","tender_documents","scan_runs","changelog","sources","directory_observations","entity_crosswalk","organizational_observations","navigation_crosswalk","igod_directory_memberships","igod_department_profile_research_queue","igod_unmatched_department_heading_reconciliation","igod_department_detail_observations","igod_department_directory_relationships","igod_relationship_membership_reconciliation","igod_digital_service_candidates","system_process_hypotheses","system_owner_validation_queue","igod_entity_crosswalk","district_directory_candidates","division_directory_candidates","geography_directory_observations","district_division_relationships","igod_category_observations","procurement_policy_changes","igod_duplicate_audit","administrative_unit_candidates","administrative_unit_data_quality_flags","digital_system_observations","statewide_process_observations","system_relationship_observations","administrative_unit_name_crosswalk","role_family_observations","process_surface_observations","process_role_responsibility_map","implementation_readiness_requirements","eoffice_product_suite_reference","opportunity_hypotheses","system_coverage_observations","statewide_policy_control_observations","administrative_structure_observations","historical_role_structure_observations","indore_current_revenue_tehsil_roster","indore_tehsil_gazette_jurisdiction_schedule","ministerial_portfolio_assignments","rules_schedule_amendments","office_schedule_history","office_identity_timeline","office_reorganisation_orders","statewide_legal_workflow_hypotheses","legal_function_allocation_matrix","department_workflow_hypotheses","msme_workflow_hypotheses","department_system_crosswalk","department_auditable_unit_candidates","department_schedule_registry_crosswalk","system_responsibility_observations","department_enquiry_compliance_controls"]
ERRORS=[]
def load(name):
    path=ROOT/"data"/f"{name}.json"
    try: return json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc: ERRORS.append(f"{path.relative_to(ROOT)}: JSON parse error: {exc}"); return None
def require(record,keys,where):
    for key in keys:
        if key not in record or record[key] in (None,""): ERRORS.append(f"{where}: missing required field {key}")
def main():
    for name in ARRAY_FILES:
        value=load(name)
        if name=="tender_taxonomy":
            if not isinstance(value,list) or len(value)<15:
                ERRORS.append("tender_taxonomy.json must contain at least 15 technology categories")
            else:
                seen=set()
                for i,item in enumerate(value):
                    require(item,["category_id","label_en","label_hi","scope_type","description","inclusion_terms"],f"tender_taxonomy[{i}]")
                    category_id=item.get("category_id")
                    if category_id in seen: ERRORS.append(f"tender_taxonomy[{i}]: duplicate category_id {category_id}")
                    seen.add(category_id)
                    if item.get("scope_type") not in ("direct_or_embedded","embedded_signal"): ERRORS.append(f"tender_taxonomy[{i}]: invalid scope_type")
                    terms=item.get("inclusion_terms",[])
                    if not isinstance(terms,list) or len(terms)<2 or len({str(x).casefold() for x in terms})!=len(terms): ERRORS.append(f"tender_taxonomy[{i}]: inclusion_terms must be a non-duplicate list with at least two terms")
        elif name=="sources":
            if not isinstance(value,list): ERRORS.append("sources.json must be an array")
            else:
                for i,item in enumerate(value):
                    if not isinstance(item,dict): ERRORS.append(f"sources[{i}] must be an object"); continue
                    require(item,["source_id","publisher","title","url","host","enabled","terms_review_status"],f"sources[{i}]")
                    if item.get("enabled") and item.get("terms_review_status")!="approved": ERRORS.append(f"sources[{i}] enabled before terms review approval")
        elif not isinstance(value,list): ERRORS.append(f"{name}.json must be an array")
        elif name=="departments":
            seen=set()
            for i,item in enumerate(value):
                require(item,["entity_id","name","entity_type","verification_status","evidence_ids","last_reviewed_at"],f"departments[{i}]")
                if item.get("entity_id") in seen: ERRORS.append(f"departments[{i}]: duplicate entity_id {item.get('entity_id')}")
                seen.add(item.get("entity_id"))
                if item.get("record_status") != "directory_candidate": ERRORS.append(f"departments[{i}]: directory entries must remain candidates until GAD reconciliation")
                if item.get("verification_status") == "verified": ERRORS.append(f"departments[{i}]: directory-list evidence alone cannot mark a master department verified")
                if item.get("classification_status") in ("merged_into_canonical_entity","renamed_to_canonical_entity_pending_notification") and not item.get("canonical_entity_id"): ERRORS.append(f"departments[{i}]: merged alias needs canonical_entity_id")
        elif name=="directory_observations":
            for i,item in enumerate(value):
                require(item,["observation_id","source_id","observed_value","unit","as_of_date","can_be_used_as_master_department_count"],f"directory_observations[{i}]")
                if item.get("can_be_used_as_master_department_count") is not False: ERRORS.append(f"directory_observations[{i}]: directory count cannot be marked as master roster total")
        elif name=="entities":
            seen=set()
            for i,item in enumerate(value):
                require(item,["entity_id","name","entity_type","verification_status","evidence_ids","last_reviewed_at"],f"entities[{i}]")
                if item.get("entity_id") in seen: ERRORS.append(f"entities[{i}]: duplicate entity_id {item.get('entity_id')}")
                seen.add(item.get("entity_id"))
        elif name=="entity_crosswalk":
            for i,item in enumerate(value):
                require(item,["crosswalk_id","source_entity_id","canonical_entity_id","relationship_type","basis_claim_ids"],f"entity_crosswalk[{i}]")
                if item.get("relationship_type")=="merged_into" and not item.get("effective_date_status"): ERRORS.append(f"entity_crosswalk[{i}]: merge date caveat missing")
        elif name=="department_schedule_registry_crosswalk":
            seen_selector=set()
            for i,item in enumerate(value):
                require(item,["crosswalk_id","source_entity_id","source_label","source_directory","relationship_type","reconciliation_status","verification_status","evidence_ids","effective_date_status"],f"department_schedule_registry_crosswalk[{i}]")
                if item.get("source_entity_id") in seen_selector: ERRORS.append(f"department_schedule_registry_crosswalk[{i}]: selector label mapped more than once")
                seen_selector.add(item.get("source_entity_id"))
                if any(c not in {x.get("claim_id") for x in (load("evidence_claims") or [])} for c in item.get("evidence_ids",[])): ERRORS.append(f"department_schedule_registry_crosswalk[{i}]: missing evidence claim")
                if item.get("canonical_entity_id") is not None and item.get("canonical_entity_id") not in {x.get("entity_id") for x in (load("entities") or [])}: ERRORS.append(f"department_schedule_registry_crosswalk[{i}]: canonical entity is missing")
        elif name=="organizational_observations":
            for i,item in enumerate(value):
                require(item,["observation_id","entity_id","metric","unit","source_url","report_period","evidence_grade","interpretation"],f"organizational_observations[{i}]")
        elif name=="navigation_crosswalk":
            seen_navigation=set()
            seen_candidates=set()
            for i,item in enumerate(value):
                require(item,["navigation_id","portal_label_hi","portal_url","eservice_candidate_entity_id","mapping_status","mapping_confidence","evidence_id"],f"navigation_crosswalk[{i}]")
                if item.get("navigation_id") in seen_navigation: ERRORS.append(f"navigation_crosswalk[{i}]: duplicate navigation_id")
                if item.get("eservice_candidate_entity_id") in seen_candidates: ERRORS.append(f"navigation_crosswalk[{i}]: duplicate e-Service candidate mapping")
                seen_navigation.add(item.get("navigation_id"))
                seen_candidates.add(item.get("eservice_candidate_entity_id"))
        elif name=="igod_directory_memberships":
            seen=set()
            for i,item in enumerate(value):
                require(item,["membership_id","directory_category","directory_category_code","display_name","source_page_url","capture_status","source_evidence_id","record_status","legal_form_status","parent_relationship_status"],f"igod_directory_memberships[{i}]")
                if item.get("membership_id") in seen: ERRORS.append(f"igod_directory_memberships[{i}]: duplicate membership_id")
                seen.add(item.get("membership_id"))
                if item.get("record_status")!="raw_directory_membership_candidate": ERRORS.append(f"igod_directory_memberships[{i}]: keep raw membership as candidate until entity dedup/legal review")
                if item.get("legal_form_status")!="not_determined_from_directory_category": ERRORS.append(f"igod_directory_memberships[{i}]: do not infer legal form from IGOD category")
                if item.get("parent_entity_id") is not None: ERRORS.append(f"igod_directory_memberships[{i}]: parent must remain null until verified")
        elif name=="igod_department_profile_research_queue":
            known_candidates={x.get("entity_id") for x in (load("departments") or [])}
            known_sources={x.get("source_id") for x in (load("sources") or [])}
            known_observations={x.get("observation_id") for x in (load("igod_department_detail_observations") or [])}
            known_claims={x.get("claim_id") for x in (load("evidence_claims") or [])}
            seen=set()
            for i,item in enumerate(value):
                require(item,["queue_id","selector_candidate_entity_id","selector_candidate_name","source_inventory_id","igod_directory_source_id","profile_discovery_status","igod_name_match_status","next_action","nonexistence_inferred","legal_master_status"],f"igod_department_profile_research_queue[{i}]")
                candidate=item.get("selector_candidate_entity_id")
                if candidate in seen: ERRORS.append(f"igod_department_profile_research_queue[{i}]: duplicate selector candidate")
                seen.add(candidate)
                if candidate not in known_candidates: ERRORS.append(f"igod_department_profile_research_queue[{i}]: unknown department selector candidate")
                if item.get("source_inventory_id") not in known_sources or item.get("igod_directory_source_id") not in known_sources: ERRORS.append(f"igod_department_profile_research_queue[{i}]: source reference missing")
                if item.get("nonexistence_inferred") is not False: ERRORS.append(f"igod_department_profile_research_queue[{i}]: a missing profile URL cannot imply non-existence")
                if item.get("legal_master_status")!="not_established_by_igod_profile_discovery": ERRORS.append(f"igod_department_profile_research_queue[{i}]: profile discovery cannot certify legal master status")
                if item.get("profile_discovery_status")=="profile_found_and_reviewed":
                    if not item.get("igod_profile_url") or not item.get("igod_profile_organization_id") or item.get("observation_id") not in known_observations or item.get("evidence_claim_id") not in known_claims or item.get("profile_page_directly_retrieved") is not True: ERRORS.append(f"igod_department_profile_research_queue[{i}]: directly reviewed profile requires URL, ID, observation, claim and direct-retrieval=true")
                elif item.get("profile_discovery_status")=="profile_id_resolved_from_category_links":
                    if not item.get("igod_profile_url") or not item.get("igod_profile_organization_id") or item.get("observation_id") not in known_observations or item.get("evidence_claim_id") not in known_claims or item.get("profile_page_directly_retrieved") is not False: ERRORS.append(f"igod_department_profile_research_queue[{i}]: link-resolved profile requires URL, ID, observation, claim and direct-retrieval=false")
                elif item.get("profile_discovery_status")=="not_yet_located":
                    if any(item.get(k) is not None for k in ("igod_profile_url","igod_profile_organization_id","observation_id","evidence_claim_id")) or item.get("profile_page_directly_retrieved") is not False: ERRORS.append(f"igod_department_profile_research_queue[{i}]: unresolved profile fields must remain null/false")
                else: ERRORS.append(f"igod_department_profile_research_queue[{i}]: invalid discovery status")
            if seen != known_candidates: ERRORS.append("IGOD profile research queue must cover all 56 department selector candidates exactly once")
        elif name=="igod_unmatched_department_heading_reconciliation":
            known_candidates={x.get("entity_id") for x in (load("departments") or [])}
            known_sources={x.get("source_id") for x in (load("sources") or [])}
            known_claims={x.get("claim_id") for x in (load("evidence_claims") or [])}
            seen=set()
            for i,item in enumerate(value):
                require(item,["heading_record_id","igod_organization_id","directory_heading","selector_candidate_ids","resolution_status","profile_url_derived","profile_root_directly_retrieved","listed_categories","child_directory_entry_count","evidence_claim_id","source_ids","automatic_merge","legal_parentage_verified"],f"igod_unmatched_department_heading_reconciliation[{i}]")
                if item.get("heading_record_id") in seen: ERRORS.append(f"igod_unmatched_department_heading_reconciliation[{i}]: duplicate heading id")
                seen.add(item.get("heading_record_id"))
                if "canonical_selector_candidate_id" not in item: ERRORS.append(f"igod_unmatched_department_heading_reconciliation[{i}]: explicit null canonical mapping field required")
                if any(x not in known_candidates for x in item.get("selector_candidate_ids",[])): ERRORS.append(f"igod_unmatched_department_heading_reconciliation[{i}]: candidate reference missing")
                if any(x not in known_sources for x in item.get("source_ids",[])): ERRORS.append(f"igod_unmatched_department_heading_reconciliation[{i}]: source reference missing")
                if item.get("evidence_claim_id") not in known_claims: ERRORS.append(f"igod_unmatched_department_heading_reconciliation[{i}]: evidence claim missing")
                if item.get("canonical_selector_candidate_id") is not None: ERRORS.append(f"igod_unmatched_department_heading_reconciliation[{i}]: ambiguous heading must not have canonical mapping")
                if item.get("automatic_merge") is not False or item.get("legal_parentage_verified") is not False: ERRORS.append(f"igod_unmatched_department_heading_reconciliation[{i}]: no automatic merge or legal-parentage inference")
                if item.get("profile_root_directly_retrieved") is not False: ERRORS.append(f"igod_unmatched_department_heading_reconciliation[{i}]: root profile retrieval status must remain explicit")
                if item.get("child_directory_entry_count") != sum(x.get("result_count",0) for x in item.get("listed_categories",[])): ERRORS.append(f"igod_unmatched_department_heading_reconciliation[{i}]: category child totals mismatch")
            if len(value)!=2: ERRORS.append("expected two additional unmatched IGOD department listing headings")
        elif name=="igod_department_detail_observations":
            known_entities={x.get("entity_id") for x in (load("departments") or [])}
            known_sources={x.get("source_id") for x in (load("sources") or [])}
            known_claims={x.get("claim_id") for x in (load("evidence_claims") or [])}
            seen=set()
            for i,item in enumerate(value):
                require(item,["observation_id","parent_igod_organization_id","parent_display_name","detail_page_url","last_updated_displayed","retrieved_at","source_id","evidence_claim_id","category_counts","child_record_count","record_status","legal_parentage_verified"],f"igod_department_detail_observations[{i}]")
                if item.get("observation_id") in seen: ERRORS.append(f"igod_department_detail_observations[{i}]: duplicate observation id")
                seen.add(item.get("observation_id"))
                parent_id=item.get("parent_entity_candidate_id")
                if parent_id is not None and parent_id not in known_entities: ERRORS.append(f"igod_department_detail_observations[{i}]: parent candidate missing")
                if parent_id is None:
                    options=item.get("candidate_selector_entity_ids",[])
                    status=item.get("parent_resolution_status")
                    if status=="unresolved_multiple_candidates":
                        if len(options)<2 or any(x not in known_entities for x in options): ERRORS.append(f"igod_department_detail_observations[{i}]: unresolved parent must retain at least two valid selector candidates")
                    elif status=="no_selector_candidate_match":
                        if options: ERRORS.append(f"igod_department_detail_observations[{i}]: no-match parent must keep candidate list empty")
                    else: ERRORS.append(f"igod_department_detail_observations[{i}]: null parent resolution status is invalid")
                if item.get("source_id") not in known_sources: ERRORS.append(f"igod_department_detail_observations[{i}]: source missing")
                if item.get("evidence_claim_id") not in known_claims: ERRORS.append(f"igod_department_detail_observations[{i}]: claim missing")
                if item.get("legal_parentage_verified") is not False: ERRORS.append(f"igod_department_detail_observations[{i}]: IGOD detail cannot verify legal parentage")
                if item.get("child_record_count") != sum(item.get("category_counts",{}).values()): ERRORS.append(f"igod_department_detail_observations[{i}]: category total mismatch")
        elif name=="igod_department_directory_relationships":
            known_entities={x.get("entity_id") for x in (load("departments") or [])}
            known_memberships={x.get("membership_id") for x in (load("igod_directory_memberships") or [])}
            known_sources={x.get("source_id") for x in (load("sources") or [])}
            known_claims={x.get("claim_id") for x in (load("evidence_claims") or [])}
            seen=set()
            for i,item in enumerate(value):
                require(item,["relationship_id","parent_igod_organization_id","child_display_name","child_category_code","child_category_label","child_igod_category_url","relationship_type","evidence_source_ids","evidence_claim_ids","verification_status","relationship_scope","administrative_parentage_verified","legal_parentage_verified","ownership_verified","legal_personhood_verified","relationship_status"],f"igod_department_directory_relationships[{i}]")
                if item.get("relationship_id") in seen: ERRORS.append(f"igod_department_directory_relationships[{i}]: duplicate relationship id")
                seen.add(item.get("relationship_id"))
                parent_id=item.get("parent_entity_candidate_id")
                if parent_id is not None and parent_id not in known_entities: ERRORS.append(f"igod_department_directory_relationships[{i}]: parent candidate missing")
                if parent_id is None:
                    options=item.get("candidate_parent_entity_ids",[])
                    status=item.get("parent_resolution_status")
                    if status=="unresolved_multiple_candidates":
                        if len(options)<2 or any(x not in known_entities for x in options): ERRORS.append(f"igod_department_directory_relationships[{i}]: unresolved parent must retain at least two valid selector candidates")
                    elif status=="no_selector_candidate_match":
                        if options: ERRORS.append(f"igod_department_directory_relationships[{i}]: no-match parent must keep candidate list empty")
                    else: ERRORS.append(f"igod_department_directory_relationships[{i}]: null parent resolution status is invalid")
                if item.get("child_membership_id") is not None and item.get("child_membership_id") not in known_memberships: ERRORS.append(f"igod_department_directory_relationships[{i}]: child membership reference missing")
                if any(x not in known_sources for x in item.get("evidence_source_ids",[])): ERRORS.append(f"igod_department_directory_relationships[{i}]: evidence source missing")
                if any(x not in known_claims for x in item.get("evidence_claim_ids",[])): ERRORS.append(f"igod_department_directory_relationships[{i}]: evidence claim missing")
                for flag in ("administrative_parentage_verified","legal_parentage_verified","ownership_verified","legal_personhood_verified"):
                    if item.get(flag) is not False: ERRORS.append(f"igod_department_directory_relationships[{i}]: IGOD directory placement cannot set {flag}")
                if item.get("relationship_type") not in ("directory_listed_under_department","directory_listed_under_unresolved_department_label","directory_listed_under_unmapped_department_label") or item.get("relationship_scope")!="igod_directory_taxonomy_only": ERRORS.append(f"igod_department_directory_relationships[{i}]: invalid relationship scope")
                if parent_id is None and item.get("parent_resolution_status")=="unresolved_multiple_candidates" and item.get("relationship_type")!="directory_listed_under_unresolved_department_label": ERRORS.append(f"igod_department_directory_relationships[{i}]: multi-candidate parent must use unresolved-label type")
                if parent_id is None and item.get("parent_resolution_status")=="no_selector_candidate_match" and item.get("relationship_type")!="directory_listed_under_unmapped_department_label": ERRORS.append(f"igod_department_directory_relationships[{i}]: no-match parent must use unmapped-label type")
        elif name=="igod_relationship_membership_reconciliation":
            relationships=load("igod_department_directory_relationships") or []
            memberships=load("igod_directory_memberships") or []
            known_relationships={x.get("relationship_id") for x in relationships}
            known_memberships={x.get("membership_id") for x in memberships}
            seen=set()
            for i,item in enumerate(value):
                require(item,["reconciliation_id","relationship_id","child_display_name","match_basis","resolution_status","legal_entity_identity_inferred","automatic_merge","notes"],f"igod_relationship_membership_reconciliation[{i}]")
                rid=item.get("relationship_id")
                if rid in seen: ERRORS.append(f"igod_relationship_membership_reconciliation[{i}]: duplicate relationship ID")
                seen.add(rid)
                if rid not in known_relationships: ERRORS.append(f"igod_relationship_membership_reconciliation[{i}]: relationship missing")
                for key in ("linked_membership_id","candidate_membership_id"):
                    ref=item.get(key)
                    if ref is not None and ref not in known_memberships: ERRORS.append(f"igod_relationship_membership_reconciliation[{i}]: {key} does not exist")
                if item.get("legal_entity_identity_inferred") is not False or item.get("automatic_merge") is not False: ERRORS.append(f"igod_relationship_membership_reconciliation[{i}]: name matching cannot infer legal identity or auto-merge")
                status=item.get("resolution_status")
                if status=="single_suffix_variant_candidate_pending_manual_review":
                    if item.get("linked_membership_id") is not None or item.get("candidate_membership_id") is None: ERRORS.append(f"igod_relationship_membership_reconciliation[{i}]: suffix candidate must remain unlinked")
                elif status=="no_safe_name_match_detail_only":
                    if item.get("linked_membership_id") is not None or item.get("candidate_membership_id") is not None: ERRORS.append(f"igod_relationship_membership_reconciliation[{i}]: unmatched detail-only row cannot have membership link")
            if seen != known_relationships: ERRORS.append("IGOD child membership reconciliation must cover every directory relationship row exactly once")
        elif name=="igod_digital_service_candidates":
            relationships={x.get("relationship_id"):x for x in (load("igod_department_directory_relationships") or [])}
            known_departments={x.get("entity_id") for x in (load("departments") or [])}
            known_sources={x.get("source_id") for x in (load("sources") or [])}
            known_claims={x.get("claim_id") for x in (load("evidence_claims") or [])}
            seen=set()
            for i,item in enumerate(value):
                require(item,["candidate_id","igod_directory_label","department_candidate_id","department_category_page_url","source_relationship_id","evidence_claim_ids","evidence_source_ids","candidate_type","internal_workforce_use_status","deployment_status","opportunity_status","automatic_opportunity_generation"],f"igod_digital_service_candidates[{i}]")
                if item.get("candidate_id") in seen: ERRORS.append(f"igod_digital_service_candidates[{i}]: duplicate candidate ID")
                seen.add(item.get("candidate_id"))
                rel=relationships.get(item.get("source_relationship_id"))
                if not rel: ERRORS.append(f"igod_digital_service_candidates[{i}]: source relationship missing")
                elif item.get("igod_directory_label")!=rel.get("child_display_name") or item.get("department_candidate_id")!=rel.get("parent_entity_candidate_id"): ERRORS.append(f"igod_digital_service_candidates[{i}]: name/department mismatch against relationship")
                if item.get("department_candidate_id") not in known_departments: ERRORS.append(f"igod_digital_service_candidates[{i}]: department candidate missing")
                if any(x not in known_sources for x in item.get("evidence_source_ids",[])): ERRORS.append(f"igod_digital_service_candidates[{i}]: source missing")
                if any(x not in known_claims for x in item.get("evidence_claim_ids",[])): ERRORS.append(f"igod_digital_service_candidates[{i}]: evidence claim missing")
                if item.get("opportunity_status")!="not_a_verified_automation_opportunity" or item.get("automatic_opportunity_generation") is not False: ERRORS.append(f"igod_digital_service_candidates[{i}]: discovery lead cannot be promoted to verified opportunity")
            leads_by_label={x.get("igod_directory_label"):x for x in value}
            emandi=leads_by_label.get("e-Mandi Portal, Madhya Pradesh")
            if not emandi or emandi.get("internal_workforce_use_status")!="current_official_employee_role_links_and_historical_employee_manual_observed; active_current_use_not_verified" or not {"CLM-EMANDI-MP-ROLE-LOGIN-SURFACE-20261224","CLM-EMANDI-MP-SECRETARY-MANUAL-WORKFLOWS-20261224"}.issubset(set(emandi.get("evidence_claim_ids",[]))): ERRORS.append("e-Mandi must preserve current role-link evidence plus historical manual caveat and active-use unknown")
            euparjan=leads_by_label.get("e-Uparjan, Online Procurement Monitoring System, Madhya Pradesh")
            if not euparjan or "CLM-EUPARJAN-MP-CURRENT-PUBLIC-PROCESS-20261224" not in euparjan.get("evidence_claim_ids",[]) or "Aadhaar-linked or bank data" not in euparjan.get("notes",""): ERRORS.append("e-Uparjan public-process and personal-data exclusion caveats missing")
            safari=leads_by_label.get("Safari Reservation Portal, Madhya Pradesh")
            if not safari or safari.get("project_scope_treatment")!="citizen_facing_dependency_only_no_new_internal_workforce_opportunity" or "CLM-MP-FOREST-SAFARI-CITIZEN-BOOKING-20261224" not in safari.get("evidence_claim_ids",[]): ERRORS.append("Safari booking must remain citizen-facing dependency, not internal opportunity")
            if len(value)!=14: ERRORS.append("expected fourteen IGOD digital service/platform discovery leads")
        elif name=="system_process_hypotheses":
            candidates={x.get("candidate_id"):x for x in (load("igod_digital_service_candidates") or [])}
            known_sources={x.get("source_id") for x in (load("sources") or [])}
            known_claims={x.get("claim_id") for x in (load("evidence_claims") or [])}
            seen=set()
            for i,item in enumerate(value):
                require(item,["hypothesis_id","system_candidate_id","system_name","process_name","process_domain","documented_actor_roles","workflow_steps","source_urls","evidence_claim_ids","current_production_status","current_employee_usage","process_volume","current_sop_status","integration_status","process_gap_status","candidate_status","automation_opportunity_status","approved_for_automation","personal_data_values_collected"],f"system_process_hypotheses[{i}]")
                if item.get("hypothesis_id") in seen: ERRORS.append(f"system_process_hypotheses[{i}]: duplicate hypothesis ID")
                seen.add(item.get("hypothesis_id"))
                if item.get("system_candidate_id") not in candidates: ERRORS.append(f"system_process_hypotheses[{i}]: system candidate missing")
                if any(x not in known_claims for x in item.get("evidence_claim_ids",[])): ERRORS.append(f"system_process_hypotheses[{i}]: evidence claim missing")
                if item.get("current_production_status")!="not_verified" or item.get("current_employee_usage")!="not_verified" or item.get("process_volume")!="unknown" or item.get("current_sop_status")!="not_verified" or item.get("integration_status")!="not_verified" or item.get("process_gap_status")!="not_assessed": ERRORS.append(f"system_process_hypotheses[{i}]: historical process must preserve current-state unknowns")
                if item.get("candidate_status")!="historical_process_candidate_only" or item.get("automation_opportunity_status")!="not_assessed_no_verified_gap" or item.get("approved_for_automation") is not False: ERRORS.append(f"system_process_hypotheses[{i}]: process hypothesis cannot be promoted to opportunity")
                if item.get("personal_data_values_collected") is not False: ERRORS.append(f"system_process_hypotheses[{i}]: personal data values must not be stored")
            if len(value)!=4: ERRORS.append("expected four historical eMandi process hypotheses")
        elif name=="system_owner_validation_queue":
            known_candidates={x.get("candidate_id") for x in (load("igod_digital_service_candidates") or [])}
            known_systems={x.get("system_observation_id") for x in (load("digital_system_observations") or [])}
            known_claims={x.get("claim_id") for x in (load("evidence_claims") or [])}
            for i,item in enumerate(value):
                require(item,["validation_id","system_candidate_id","system_name","priority","nominated_owner_verified","owner_identity_status","validation_status","external_contact_status","request_template_path","linked_evidence_claim_ids","required_confirmation_topics","privacy_and_security_boundaries","acceptance_gate","approved_to_send"],f"system_owner_validation_queue[{i}]")
                if item.get("system_candidate_id") not in known_candidates and item.get("system_candidate_id") not in known_systems: ERRORS.append(f"system_owner_validation_queue[{i}]: candidate/system reference missing")
                if any(x not in known_claims for x in item.get("linked_evidence_claim_ids",[])): ERRORS.append(f"system_owner_validation_queue[{i}]: evidence claim missing")
                if item.get("validation_status")!="draft_not_sent" or item.get("external_contact_status")!="not_contacted" or item.get("approved_to_send") is not False or item.get("nominated_owner_verified") is not False: ERRORS.append(f"system_owner_validation_queue[{i}]: owner validation must remain draft-only and unsent")
            if len(value)!=3: ERRORS.append("expected eMandi, cross-system HR and Rule 30A P1 owner-validation queue records")
        elif name=="igod_entity_crosswalk":
            memberships=load("igod_directory_memberships") or []
            known_memberships={x.get("membership_id") for x in memberships}
            known_entities={x.get("entity_id") for x in (load("entities") or [])}
            seen=set()
            for i,item in enumerate(value):
                require(item,["crosswalk_id","membership_id","source_display_name","directory_category_code","candidate_entity_ids","candidate_match_details","match_basis","resolution_status","automatic_merge","legal_form_inferred","parent_relationship_inferred"],f"igod_entity_crosswalk[{i}]")
                if item.get("membership_id") in seen: ERRORS.append(f"igod_entity_crosswalk[{i}]: duplicate membership_id")
                seen.add(item.get("membership_id"))
                if item.get("membership_id") not in known_memberships: ERRORS.append(f"igod_entity_crosswalk[{i}]: unknown directory membership")
                ids=item.get("candidate_entity_ids",[])
                details=item.get("candidate_match_details",[])
                if any(x not in known_entities for x in ids): ERRORS.append(f"igod_entity_crosswalk[{i}]: candidate entity missing")
                if [x.get("entity_id") for x in details] != ids: ERRORS.append(f"igod_entity_crosswalk[{i}]: match details must align to candidate IDs")
                if item.get("automatic_merge") is not False or item.get("legal_form_inferred") is not False or item.get("parent_relationship_inferred") is not False: ERRORS.append(f"igod_entity_crosswalk[{i}]: a name match cannot infer merge, legal form or parentage")
                if ids and (item.get("match_basis")!="normalized_registered_alias_exact" or item.get("resolution_status")!="candidate_historical_alias_requires_manual_review"): ERRORS.append(f"igod_entity_crosswalk[{i}]: alias candidate must remain manual-review-only")
                if not ids and (item.get("match_basis")!="none" or item.get("resolution_status")!="no_safe_candidate_name_match"): ERRORS.append(f"igod_entity_crosswalk[{i}]: unmatched names must remain explicitly unresolved")
            if seen != known_memberships: ERRORS.append("igod_entity_crosswalk must contain exactly one row for every raw IGOD membership")
        elif name=="district_directory_candidates":
            seen=set()
            positions=set()
            for i,item in enumerate(value):
                require(item,["district_candidate_id","display_name","source_id","source_url","source_evidence_id","state_portal_position","capture_status","record_status"],f"district_directory_candidates[{i}]")
                if item.get("district_candidate_id") in seen: ERRORS.append(f"district_directory_candidates[{i}]: duplicate district candidate id")
                if item.get("state_portal_position") in positions: ERRORS.append(f"district_directory_candidates[{i}]: duplicate state portal position")
                seen.add(item.get("district_candidate_id"))
                positions.add(item.get("state_portal_position"))
                if item.get("capture_status")!="complete_state_portal_listing": ERRORS.append(f"district_directory_candidates[{i}]: state portal listing capture flag missing")
                if item.get("source_id")!="SRC-MP-DISTRICT-PORTAL": ERRORS.append(f"district_directory_candidates[{i}]: unexpected source id")
        elif name=="division_directory_candidates":
            seen=set()
            for i,item in enumerate(value):
                require(item,["division_candidate_id","display_name","source_id","source_url","source_evidence_id","division_portal_url","record_status"],f"division_directory_candidates[{i}]")
                if item.get("division_candidate_id") in seen: ERRORS.append(f"division_directory_candidates[{i}]: duplicate division id")
                seen.add(item.get("division_candidate_id"))
        elif name=="geography_directory_observations":
            for i,item in enumerate(value):
                require(item,["observation_id","source_id","category_label","result_count","captured_named_entries","source_url","evidence_id"],f"geography_directory_observations[{i}]")
        elif name=="district_division_relationships":
            seen_districts=set()
            for i,item in enumerate(value):
                require(item,["relationship_id","district_candidate_id","division_candidate_id","candidate_parent_division_id","relationship_type","verification_status","relationship_status","source_id","source_url","source_evidence_id"],f"district_division_relationships[{i}]")
                if item.get("district_candidate_id") in seen_districts: ERRORS.append(f"district_division_relationships[{i}]: more than one division edge for district")
                seen_districts.add(item.get("district_candidate_id"))
                if item.get("verification_status")=="contradictory" and item.get("parent_division_id") is not None: ERRORS.append(f"district_division_relationships[{i}]: conflict-pending parent_division_id must remain null")
        elif name=="igod_category_observations":
            for i,item in enumerate(value):
                require(item,["category_code","category_label","result_count","source_page_url","page_last_updated","captured_named_entries","capture_status","evidence_id"],f"igod_category_observations[{i}]")
                if item.get("captured_named_entries",0)>item.get("result_count",0): ERRORS.append(f"igod_category_observations[{i}]: captured names exceed page result count")
        elif name=="igod_duplicate_audit":
            for i,item in enumerate(value):
                require(item,["audit_id","audit_date","raw_membership_count","normalized_unique_display_names","exact_normalized_duplicate_group_count","listed_website_count","unique_website_domains","repeated_website_domain_group_count","records_without_listed_website","possible_relationship_reviews","conclusion"],f"igod_duplicate_audit[{i}]")
                if item.get("exact_normalized_duplicate_group_count") != 0: ERRORS.append(f"igod_duplicate_audit[{i}]: exact duplicate groups require review")
                if item.get("repeated_website_domain_group_count") != 0: ERRORS.append(f"igod_duplicate_audit[{i}]: repeated website domains require review")
        elif name=="administrative_unit_candidates":
            seen=set()
            for i,item in enumerate(value):
                require(item,["candidate_id","district_candidate_id","unit_type","display_name","source_id","source_url","source_claim_id","record_status","current_status"],f"administrative_unit_candidates[{i}]")
                if item.get("candidate_id") in seen: ERRORS.append(f"administrative_unit_candidates[{i}]: duplicate candidate_id")
                seen.add(item.get("candidate_id"))
                if item.get("unit_type")=="revenue_tehsil" and item.get("current_status")!="gazette_notified_or_continued_and_current_directory_listed_lgd_mapping_pending": ERRORS.append(f"administrative_unit_candidates[{i}]: tehsil roster must reflect Gazette/current-directory status while keeping LGD mapping pending")
        elif name=="role_family_observations":
            seen=set()
            for i,item in enumerate(value):
                require(item,["observation_id","district_candidate_id","department_or_function","role_family","directory_entry_count","unit","source_id","source_claim_id","status","not_workforce_strength","personal_data_stored"],f"role_family_observations[{i}]")
                if item.get("observation_id") in seen: ERRORS.append(f"role_family_observations[{i}]: duplicate observation_id")
                seen.add(item.get("observation_id"))
                if item.get("not_workforce_strength") is not True: ERRORS.append(f"role_family_observations[{i}]: role directory count must not be treated as workforce strength")
                if item.get("personal_data_stored") is not False: ERRORS.append(f"role_family_observations[{i}]: personal data must not be stored")
        elif name=="process_surface_observations":
            seen=set()
            for i,item in enumerate(value):
                require(item,["process_observation_id","district_candidate_id","process_domain","observed_process_topic","source_id","source_claim_id","evidence_status","workflow_steps","roles","volume","candidate_status","automation_class_candidates"],f"process_surface_observations[{i}]")
                if item.get("process_observation_id") in seen: ERRORS.append(f"process_surface_observations[{i}]: duplicate observation id")
                seen.add(item.get("process_observation_id"))
                if not isinstance(item.get("workflow_steps"),str) or len(item.get("workflow_steps",""))<120: ERRORS.append(f"process_surface_observations[{i}]: manual-derived workflow description must be captured with sufficient detail")
                if not isinstance(item.get("roles"),str) or len(item.get("roles",""))<20 or item.get("volume")!="unknown": ERRORS.append(f"process_surface_observations[{i}]: generic manual-described role categories may be recorded but actual volume must remain unknown")
                if item.get("local_deployment_verification")!="not_verified": ERRORS.append(f"process_surface_observations[{i}]: local deployment must remain unverified")
                if not item.get("manual_source_ids") or not item.get("manual_claim_ids"): ERRORS.append(f"process_surface_observations[{i}]: extracted workflow must point to manual source and claim")
                if item.get("candidate_status")!="research_candidate_only": ERRORS.append(f"process_surface_observations[{i}]: catalogue topics are not verified workflow opportunities")
        elif name=="administrative_structure_observations":
            seen=set()
            for i,item in enumerate(value):
                require(item,["observation_id","district_candidate_id","snapshot_date","observation_type","administrative_unit_counts","textual_tehsil_claim","hierarchy_description","current_dec_2026_status","source_id","claim_ids"],f"administrative_structure_observations[{i}]")
                if item.get("observation_id") in seen: ERRORS.append(f"administrative_structure_observations[{i}]: duplicate observation id")
                seen.add(item.get("observation_id"))
                if item.get("current_dec_2026_status")!="not_verified": ERRORS.append(f"administrative_structure_observations[{i}]: historical structure must not imply current status")
                counts=item.get("administrative_unit_counts",{})
                if counts.get("revenue_tehsils")!=5 or counts.get("revenue_subdivisions")!=10: ERRORS.append(f"administrative_structure_observations[{i}]: preserve table distinction 5 tehsils vs 10 subdivisions")
                text_claim=item.get("textual_tehsil_claim",{})
                if text_claim.get("stated_count")!=10 or text_claim.get("visible_name_count")!=9: ERRORS.append(f"administrative_structure_observations[{i}]: source internal narrative/name mismatch must remain visible")
        elif name=="historical_role_structure_observations":
            seen=set()
            for i,item in enumerate(value):
                require(item,["observation_id","district_candidate_id","department_or_function","role_family","responsibility","source_id","source_claim_id","source_snapshot_date","role_status","current_assignment","personal_data_stored"],f"historical_role_structure_observations[{i}]")
                if "workforce_strength" not in item or item.get("workforce_strength") is not None: ERRORS.append(f"historical_role_structure_observations[{i}]: workforce_strength must be explicitly present as null when no sourced workforce count is available")
                if item.get("observation_id") in seen: ERRORS.append(f"historical_role_structure_observations[{i}]: duplicate observation id")
                seen.add(item.get("observation_id"))
                if item.get("current_assignment")!="not_verified" or item.get("workforce_strength") is not None or item.get("personal_data_stored") is not False: ERRORS.append(f"historical_role_structure_observations[{i}]: keep historical role only, no workforce or personal data")
        elif name=="statewide_policy_control_observations":
            seen=set()
            for i,item in enumerate(value):
                require(item,["observation_id","observation_type","issuer","document_number","issued_on","scope","directive_summary","source_id","claim_ids","evidence_grade","reviewed_at"],f"statewide_policy_control_observations[{i}]")
                if item.get("observation_id") in seen: ERRORS.append(f"statewide_policy_control_observations[{i}]: duplicate observation id")
                seen.add(item.get("observation_id"))
                if item.get("current_compliance_status") not in (None,"not_verified") and item.get("implementation_status") not in ("not_verified","content_not_retrieved","secondary_report_only_planned_go_live_not_verified"): ERRORS.append(f"statewide_policy_control_observations[{i}]: do not infer current implementation from order/report")
                if item.get("observation_id")=="POL-MP-EOFFICE-ESIGN-2025-02-14":
                    if item.get("human_approval_required") is not True or item.get("ai_signing_allowed") is not False or item.get("ai_approval_allowed") is not False or item.get("ai_dispatch_allowed") is not False: ERRORS.append("GAD eSign control must prohibit AI signing/approval/dispatch and require human approval")
                    if "Blank Note" not in " ".join(item.get("control_requirements",[])): ERRORS.append("GAD eSign control must preserve Blank Note prohibition")
                    if "Aadhaar" not in item.get("data_protection_rule","") or "OTP" not in item.get("data_protection_rule",""): ERRORS.append("GAD eSign privacy rule must prohibit Aadhaar/OTP ingestion")
        elif name=="office_identity_timeline":
            seen=set()
            source_ids={x.get("source_id") for x in load("sources") or []}
            claim_ids={x.get("claim_id") for x in load("evidence_claims") or []}
            for i,item in enumerate(value):
                require(item,["event_id","event_date","event_type","identity_dimension","legal_effect_summary","formal_office_establishment","source_ids","claim_ids","evidence_grade","caveat"],f"office_identity_timeline[{i}]")
                if "immediate_effect" not in item: ERRORS.append(f"office_identity_timeline[{i}]: missing required field immediate_effect")
                elif item.get("immediate_effect") is not None and not isinstance(item.get("immediate_effect"), bool): ERRORS.append(f"office_identity_timeline[{i}]: immediate_effect must be true, false or null")
                if item.get("event_id") in seen: ERRORS.append(f"office_identity_timeline[{i}]: duplicate event_id")
                seen.add(item.get("event_id"))
                if not item.get("source_ids") or not set(item.get("source_ids",[])).issubset(source_ids): ERRORS.append(f"office_identity_timeline[{i}]: unresolved source IDs")
                if not item.get("claim_ids") or not set(item.get("claim_ids",[])).issubset(claim_ids): ERRORS.append(f"office_identity_timeline[{i}]: unresolved claim IDs")
                if item.get("event_type")=="formal_department_head_office_integration_and_establishment" and (item.get("event_date")!="2025-10-27" or item.get("formal_office_establishment") is not True or item.get("immediate_effect") is not True): ERRORS.append("CLRM formal integration event must preserve 27 Oct 2025 immediate-effect status")
                if item.get("event_type")=="cancellation_of_prior_nomenclature_order" and item.get("event_date")!="2025-09-04": ERRORS.append("CLRM No.300 cancellation event date mismatch")
            if not any(x.get("event_type")=="formal_department_head_office_integration_and_establishment" for x in value): ERRORS.append("CLRM formal integration event missing")
        elif name=="office_reorganisation_orders":
            source_ids={x.get("source_id") for x in load("sources") or []}
            claim_ids={x.get("claim_id") for x in load("evidence_claims") or []}
            entity_ids={x.get("entity_id") for x in load("entities") or []}
            for i,item in enumerate(value):
                require(item,["order_id","order_reference","order_date","effective_from","issuer","predecessor_office_entity_ids","integrated_office_entity_id","operative_clauses","immediate_effect","annexure_1","annexure_2","annexure_3","source_id","claim_id","evidence_grade","status"],f"office_reorganisation_orders[{i}]")
                if item.get("integrated_office_entity_id") not in entity_ids: ERRORS.append(f"office_reorganisation_orders[{i}]: integrated office entity unresolved")
                if len(item.get("predecessor_office_entity_ids",[]))<2 or not set(item.get("predecessor_office_entity_ids",[])).issubset(entity_ids): ERRORS.append(f"office_reorganisation_orders[{i}]: two predecessor office entities required")
                if item.get("source_id") not in source_ids or item.get("claim_id") not in claim_ids: ERRORS.append(f"office_reorganisation_orders[{i}]: unresolved source/claim")
                if item.get("order_date")!="2025-10-27" or item.get("effective_from")!="2025-10-27" or item.get("immediate_effect") is not True: ERRORS.append(f"office_reorganisation_orders[{i}]: immediate-effect formation date mismatch")
                ann=item.get("annexure_1",{})
                if (ann.get("visible_post_category_count"),ann.get("commissioner_land_records_office_sanctioned_posts"),ann.get("principal_revenue_commissioner_office_sanctioned_posts"),ann.get("integrated_office_sanctioned_posts"))!=(22,110,100,210): ERRORS.append(f"office_reorganisation_orders[{i}]: Annexure 1 aggregate count mismatch")
                if ann.get("assistant_grade_iii_category",{}).get("integrated_office_posts")!=69: ERRORS.append(f"office_reorganisation_orders[{i}]: Annexure 1 Assistant Grade III row mismatch")
                if item.get("annexure_2",{}).get("retrieval_status")!="referenced_in_main_order_not_obtained" or item.get("annexure_3",{}).get("retrieval_status")!="referenced_in_main_order_not_obtained": ERRORS.append(f"office_reorganisation_orders[{i}]: Annexures 2/3 must remain pending")
                cadre=item.get("assistant_grade_iii_reconciliation",{})
                if (cadre.get("assembly_reported_sanctioned_total"),cadre.get("direct_recruitment_posts"),cadre.get("promotion_posts"))!=(343,257,86): ERRORS.append(f"office_reorganisation_orders[{i}]: Assembly cadre snapshot mismatch")
                if cadre.get("comparability_status")!="not_reconciled_distinct_reported_scope": ERRORS.append(f"office_reorganisation_orders[{i}]: 69 and 343 must remain separate scopes")
        elif name=="office_schedule_history":
            seen=set()
            source_ids={x.get("source_id") for x in load("sources") or []}
            claim_ids={x.get("claim_id") for x in load("evidence_claims") or []}
            entity_ids={x.get("entity_id") for x in load("entities") or []}
            current_office_ids={x.get("office_id") for x in load("offices") or []}
            for i,item in enumerate(value):
                require(item,["event_id","office_name","office_name_hi","department_entity_id","schedule_heading","schedule_section","schedule_serial","event_type","gazette_number","gazette_date","notification_number","effective_date_status","current_operational_status","abolition_status","successor_relationship_status","source_ids","claim_ids","evidence_grade"],f"office_schedule_history[{i}]")
                if "legal_effective_from" not in item: ERRORS.append(f"office_schedule_history[{i}]: missing required field legal_effective_from")
                if item.get("event_id") in seen: ERRORS.append(f"office_schedule_history[{i}]: duplicate event_id")
                seen.add(item.get("event_id"))
                if item.get("gazette_number")!="239" or item.get("notification_number")!="GAD-2-0003-2025-GAD-I-01(GAD)": ERRORS.append(f"office_schedule_history[{i}]: Gazette No.239 provenance mismatch")
                if item.get("department_entity_id") not in entity_ids: ERRORS.append(f"office_schedule_history[{i}]: unresolved department entity")
                if item.get("event_type") not in ("removed_from_schedule","added_to_schedule"): ERRORS.append(f"office_schedule_history[{i}]: invalid Schedule event type")
                if item.get("legal_effective_from") is not None: ERRORS.append(f"office_schedule_history[{i}]: effective date must remain null pending commencement verification")
                if item.get("abolition_status")=="not_established_by_this_schedule_amendment" and item.get("event_type")!="removed_from_schedule": ERRORS.append(f"office_schedule_history[{i}]: abolition caveat applies to removals only")
                if item.get("successor_relationship_status") not in {"not_established","formally_integrated_into_combined_office_by_2025-10-27-order"}: ERRORS.append(f"office_schedule_history[{i}]: invalid successor/integration status")
                if item.get("successor_relationship_status")=="formally_integrated_into_combined_office_by_2025-10-27-order" and (item.get("current_office_record_id")!="MP-COMMISSIONERATE-LAND-RESOURCE-MANAGEMENT" or item.get("integration_order_id")!="REV-CLRM-INTEGRATION-2025-10-27"): ERRORS.append(f"office_schedule_history[{i}]: formal integration must link CLRM office and integration order")
                if item.get("current_office_record_id") is not None and item.get("current_office_record_id") not in current_office_ids: ERRORS.append(f"office_schedule_history[{i}]: current office reference unresolved")
                if not item.get("source_ids") or not set(item.get("source_ids",[])).issubset(source_ids): ERRORS.append(f"office_schedule_history[{i}]: unresolved source IDs")
                if not item.get("claim_ids") or not set(item.get("claim_ids",[])).issubset(claim_ids): ERRORS.append(f"office_schedule_history[{i}]: unresolved claim IDs")
            if len(value)!=3 or {x.get("schedule_serial") for x in value}!={"05","07","08"}: ERRORS.append("office_schedule_history: No.239 office rows must be the two removals (05,07) and one addition (08)")
        elif name=="rules_schedule_amendments":
            seen=set()
            source_ids={x.get("source_id") for x in load("sources") or []}
            claim_ids={x.get("claim_id") for x in load("evidence_claims") or []}
            entity_ids={x.get("entity_id") for x in load("entities") or []}
            for i,item in enumerate(value):
                required=["amendment_id","gazette_number","gazette_date","notification_number","schedule_heading_hi","section_changes","effect_classification","source_id","claim_id","evidence_grade","verification_status"]
                if item.get("gazette_number") != "369": required.append("department_entity_id")
                elif "department_entity_id" not in item: ERRORS.append(f"rules_schedule_amendments[{i}]: missing required field department_entity_id (null is valid for cross-department amendment)")
                require(item,required,f"rules_schedule_amendments[{i}]")
                if item.get("amendment_id") in seen: ERRORS.append(f"rules_schedule_amendments[{i}]: duplicate amendment_id")
                seen.add(item.get("amendment_id"))
                if item.get("source_id") not in source_ids or item.get("claim_id") not in claim_ids: ERRORS.append(f"rules_schedule_amendments[{i}]: unresolved source/claim linkage")
                if item.get("gazette_number") != "369" and item.get("department_entity_id") not in entity_ids: ERRORS.append(f"rules_schedule_amendments[{i}]: department entity must exist")
                if item.get("gazette_number") == "369" and item.get("department_entity_id") is not None: ERRORS.append("No.369 must remain a cross-department Schedule amendment, not a single department")
                if item.get("gazette_number")=="30":
                    if item.get("notification_number")!="F-1-05-2020-एक (1) (as transcribed from Gazette page 59; exact normalization pending)": ERRORS.append("No.30 printed GAD reference / transcription status mismatch")
                    if item.get("department_entity_id")!="MP-DEPT-HEALTH_MEDICAL": ERRORS.append("No.30 must map the PHFW/Medical Education merger to the canonical PHME entity")
                    if item.get("gazette_page_numbers_observed")!=[59]: ERRORS.append("No.30 image provenance must preserve Gazette page 59")
                    if item.get("complete_document_extent_verified") is not False: ERRORS.append("No.30 complete notification extent must remain unverified")
                    if item.get("legal_effective_from") is not None: ERRORS.append("No.30 effective date must remain null until commencement clause is verified")
                    if item.get("same_underlying_instrument_as_phme_merger_reference_likely") is not True: ERRORS.append("No.30/PHME cross-reference reconciliation must be explicit")
                    if item.get("no_separate_phme_merger_event_to_be_counted") is not True: ERRORS.append("No.30 and PHME merger reference must not be counted as two legal changes")
                    parts=str(item.get("section_changes"))
                    if "लोक स्वास्थ्य एवं परिवार कल्याण" not in parts or "लोक स्वास्थ्य एवं चिकित्सा शिक्षा" not in parts: ERRORS.append("No.30 PHFW-to-PHME Schedule replacement missing")
                    if "normalization_status" not in parts: ERRORS.append("No.30 low-confidence deleted Rule 2/Schedule literal must remain unnormalized")
                if item.get("gazette_number")=="279":
                    if item.get("notification_number")!="GAD/2/0005/2024/GAD-1-01(GAD)": ERRORS.append("No.279 notification reference mismatch")
                    if item.get("department_entity_id")!="MP-DEPT-ANIMAL_HUSBANDRY": ERRORS.append("No.279 must map to the Animal Husbandry and Dairy Schedule candidate")
                    if item.get("gazette_page_numbers_observed")!=[557]: ERRORS.append("No.279 must preserve Gazette page 557")
                    if item.get("complete_document_extent_verified") is not False: ERRORS.append("No.279 full document extent must remain pending")
                    if len(item.get("section_changes",[])[0].get("policy_subjects_observed",[]))!=3: ERRORS.append("No.279 must retain three observed Animal Husbandry policy subjects")
                    if item.get("legal_effective_from") is not None: ERRORS.append("No.279 effective date must remain null until commencement is verified")
                if item.get("gazette_number")=="280":
                    if item.get("notification_number")!="GAD/2/0006/2024/GAD-1-01(GAD)": ERRORS.append("No.280 notification reference mismatch")
                    if item.get("department_entity_id")!="MP-DEPT-ENERGY": ERRORS.append("No.280 must map to Energy Department")
                    if item.get("gazette_page_numbers_observed")!=[559]: ERRORS.append("No.280 must preserve Gazette page 559")
                    if item.get("complete_document_extent_verified") is not False: ERRORS.append("No.280 full document extent must remain pending")
                    if len(item.get("section_changes",[])[0].get("policy_subjects_observed",[]))!=4: ERRORS.append("No.280 must retain four observed Energy policy subjects")
                    if item.get("legal_effective_from") is not None: ERRORS.append("No.280 effective date must remain null until commencement is verified")
                if item.get("gazette_number")=="317":
                    if item.get("notification_number")!="GAD/2/0010/2024/GAD-1-01(GAD)": ERRORS.append("No.317 notification reference mismatch")
                    if item.get("department_entity_id")!="MP-DEPT-BGTRR": ERRORS.append("No.317 must map to Bhopal Gas Tragedy Relief and Rehabilitation Department")
                    if item.get("gazette_page_numbers_observed")!=[633]: ERRORS.append("No.317 must preserve Gazette page 633")
                    if item.get("complete_document_extent_verified") is not False: ERRORS.append("No.317 full document extent must remain pending")
                    if len(item.get("section_changes",[])[0].get("policy_subjects_observed",[]))!=3: ERRORS.append("No.317 must retain three observed Bhopal Gas Tragedy policy subjects")
                    if item.get("legal_effective_from") is not None: ERRORS.append("No.317 effective date must remain null until commencement is verified")
                if item.get("gazette_number")=="197":
                    if item.get("notification_number")!="GAD-2-0008-2024-GAD-1-एक-(GAD)": ERRORS.append("No.197 notification reference mismatch")
                    if item.get("gazette_page_numbers_observed")!=[393]: ERRORS.append("No.197 image provenance must preserve Gazette page 393")
                    if item.get("department_entity_id")!="MP-DEPT-PWD" or item.get("related_department_entity_ids")!=["MP-DEPT-TRANSPORT"]: ERRORS.append("No.197 must preserve both PWD addition and Transport deletion")
                    if item.get("complete_operative_text_visible_on_observed_page") is not True: ERRORS.append("No.197 visible operative page should be marked complete")
                    if item.get("complete_document_extent_verified") is not False: ERRORS.append("No.197 full document extent must remain unverified")
                    if item.get("legal_effective_from") is not None: ERRORS.append("No.197 effective date must remain null until commencement is verified")
                    if item.get("transport_deleted_serial_6_subject_known") is not False or item.get("function_transfer_from_transport_to_pwd_confirmed") is not False: ERRORS.append("No.197 must not invent deleted Transport serial 6 wording or infer a function transfer")
                    parts=str(item.get("section_changes"))
                    if "रेल लाइन" not in parts or "रेल विभाग" not in parts: ERRORS.append("No.197 PWD railway-line policy subject missing")
                    if not any(x.get("reconciliation_id")=="DOC-ID-GAD-NO197-RAILWAY-WORK-ALLOCATION-2024-07-10_12" and x.get("do_not_count_as_two_schedule_amendments") is True for x in (load("rules_version_register") or {}).get("document_identity_reconciliations",[])): ERRORS.append("No.197 / 12 Jul railway circular document identity reconciliation missing")
                if item.get("gazette_number")=="239":
                    if item.get("notification_number")!="GAD-2-0003-2025-GAD-I-01(GAD)": ERRORS.append("No.239 notification reference mismatch")
                    if not item.get("complete_operative_text_visible_on_observed_page"): ERRORS.append("No.239 observed operative page should be marked complete")
                    if item.get("legal_effective_from") is not None: ERRORS.append("No.239 effective date must remain null until commencement is verified")
                    parts=str(item.get("section_changes"))
                    if "Principal Revenue Commissioner" not in parts or "Commissioner, Land Resource Management" not in parts: ERRORS.append("No.239 Schedule delta incomplete")
                    if item.get("no_predecessor_successor_link_inferred") is not True: ERRORS.append("No.239 must not infer predecessor/successor")
                if item.get("gazette_number")=="157":
                    if item.get("notification_number")!="GAD-2-0012-2024-GAD-1-एक (GAD)": ERRORS.append("No.157 notification reference mismatch")
                    if item.get("department_entity_id")!="MP-DEPT-PARLIAMENTARY": ERRORS.append("No.157 must link to Parliamentary Affairs Department")
                    if item.get("gazette_page_numbers_observed")!=[313]: ERRORS.append("No.157 observation must preserve page 313 provenance")
                    subjects=item.get("section_changes",[])[0].get("policy_subjects_observed",[])
                    if len(subjects)!=11: ERRORS.append("No.157 must retain all 11 visible Parliamentary Affairs policy subjects")
                    if item.get("complete_document_extent_verified") is not False: ERRORS.append("No.157 continuation/full document extent must remain unverified")
                    if item.get("legal_effective_from") is not None: ERRORS.append("No.157 effective date must remain null pending full text")
                if item.get("gazette_number")=="154":
                    if item.get("notification_number")!="GAD/2/0021/2024/GAD-I-01(GAD)": ERRORS.append("No.154 notification reference mismatch")
                    if item.get("complete_document_extent_verified") is not False: ERRORS.append("No.154 complete extent must remain unverified")
                    if len(item.get("section_changes",[])[0].get("policy_subjects_observed",[]))!=8: ERRORS.append("No.154 must retain eight observed Finance policy subjects")
        elif name=="legal_function_allocation_matrix":
            seen=set()
            department_ids={x.get("entity_id") for x in load("departments") or []}
            entity_ids={x.get("entity_id") for x in load("entities") or []}
            source_ids={x.get("source_id") for x in load("sources") or []}
            claim_ids={x.get("claim_id") for x in load("evidence_claims") or []}
            for i,item in enumerate(value):
                require(item,["matrix_row_id","gazette_number","gazette_date","clause_number","department_schedule_heading","department_candidate_id","schedule_entry_reference","common_bnss_218_sanction_replacement","source_id","claim_id"],f"legal_function_allocation_matrix[{i}]")
                if item.get("matrix_row_id") in seen: ERRORS.append(f"legal_function_allocation_matrix[{i}]: duplicate matrix_row_id")
                seen.add(item.get("matrix_row_id"))
                if item.get("department_candidate_id") not in department_ids and item.get("department_candidate_id") not in entity_ids: ERRORS.append(f"legal_function_allocation_matrix[{i}]: department candidate ID missing")
                if item.get("source_id") not in source_ids or item.get("claim_id") not in claim_ids: ERRORS.append(f"legal_function_allocation_matrix[{i}]: unresolved source/claim")
            if len(value)!=48 or {x.get("clause_number") for x in value}!=set(range(1,49)): ERRORS.append("No.369 legal function matrix must contain exactly 48 unique numbered clauses")
            home=next((x for x in value if x.get("clause_number")==2),{})
            law=next((x for x in value if x.get("clause_number")==18),{})
            if not any("Section 217" in str(x) for x in home.get("special_functions",[])): ERRORS.append("No.369 Home clause must preserve BNSS Section 217 prior permission pathway")
            if len(law.get("special_functions",[]))<5: ERRORS.append("No.369 Law Department clause must preserve multi-part BNS/BNSS/BSA changes")
            if next((x for x in value if x.get("clause_number")==46),{}).get("language_scope")!="Hindi version only, as explicitly stated in the English Gazette rendering": ERRORS.append("No.369 clause 46 must retain Hindi-version-only caveat")
        elif name=="msme_workflow_hypotheses":
            seen=set()
            source_ids={x.get("source_id") for x in load("sources") or []}
            claim_ids={x.get("claim_id") for x in load("evidence_claims") or []}
            matrix_ids={x.get("amendment_id") for x in load("rules_schedule_amendments") or []}
            entity_ids={x.get("entity_id") for x in load("entities") or []}
            for i,item in enumerate(value):
                require(item,["hypothesis_id","scope_level","department_entity_id","schedule_matrix_id","gazette_number","gazette_date","schedule_serial","official_function_hi","official_function_en","candidate_workflow_title","candidate_workflow_stages_to_validate","existing_process_workflow_state","current_system_and_eoffice_capability","responsible_section_or_role_verified","competent_human_authority_verified","applicable_rules_sop_and_forms_verified","eoffice_routing_configuration_verified","workflow_gap_confirmed","status","evidence_grade","source_ids","claim_ids","evidence_scope","candidate_ai_support","human_decision_requirements","prohibited_ai_actions","sensitivity_tier","security_and_privacy_requirements","data_requirements_for_validation","candidate_metrics","baseline_status","benefit_and_cost_status","procurement_route","duplicate_check_required","rejection_conditions","verification_status","next_research_action"],f"msme_workflow_hypotheses[{i}]")
                if item.get("hypothesis_id") in seen: ERRORS.append(f"msme_workflow_hypotheses[{i}]: duplicate hypothesis_id")
                seen.add(item.get("hypothesis_id"))
                if item.get("scope_level")!="department" or item.get("department_entity_id")!="MP-DEPT-MSME": ERRORS.append("MSME startup/incubation workflow hypothesis must stay scoped to MP-DEPT-MSME")
                if item.get("schedule_matrix_id") not in matrix_ids or item.get("gazette_number")!="110" or item.get("schedule_serial")!="14": ERRORS.append("MSME workflow hypothesis must link to Gazette No.110 Schedule serial 14")
                if item.get("department_entity_id") not in entity_ids: ERRORS.append("MSME department entity must exist")
                if item.get("source_ids")!=["SRC-GAD-ALLOCATION-20240322-110"] or item.get("claim_ids")!=["CLM-GAD-ALLOCATION-20240322-110-INDEX"]: ERRORS.append("MSME workflow hypothesis must link to No.110 source and claim")
                if item.get("existing_process_workflow_state")!="not_obtained" or item.get("current_system_and_eoffice_capability")!="not_obtained": ERRORS.append("MSME current process and system must remain unverified")
                if any(item.get(k) is not False for k in ["responsible_section_or_role_verified","competent_human_authority_verified","applicable_rules_sop_and_forms_verified","eoffice_routing_configuration_verified","workflow_gap_confirmed"]): ERRORS.append("MSME branch, authority, SOP, eOffice and gap status must remain unverified")
                if item.get("status")!="discovery_hypothesis_only" or item.get("verification_status")!="not_verified": ERRORS.append("MSME workflow hypothesis must remain discovery-only")
                if item.get("baseline_status")!="not_obtained" or item.get("benefit_and_cost_status")!="not_calculated" or item.get("procurement_route")!="not_assessed": ERRORS.append("MSME workflow must not claim baseline, benefits, costs or procurement before validation")
                if item.get("duplicate_check_required") is not True: ERRORS.append("MSME workflow requires duplicate-system check")
                forbidden=" ".join(item.get("prohibited_ai_actions",[])).lower()
                if not any(k in forbidden for k in ["approving","grant","fund","sanction"]): ERRORS.append("MSME workflow human funding/selection boundaries missing")
            if len(value)!=1 or {x.get("schedule_serial") for x in value}!={"14"}: ERRORS.append("MSME discovery dataset must contain one hypothesis for visible Gazette No.110 serial 14")
        elif name=="department_workflow_hypotheses":
            seen=set()
            source_ids={x.get("source_id") for x in load("sources") or []}
            claim_ids={x.get("claim_id") for x in load("evidence_claims") or []}
            matrix_ids={x.get("amendment_id") for x in load("rules_schedule_amendments") or []}
            entity_ids={x.get("entity_id") for x in load("entities") or []}
            for i,item in enumerate(value):
                require(item,["hypothesis_id","scope_level","department_entity_id","schedule_matrix_id","gazette_number","gazette_date","schedule_serial","official_function_hi","official_function_en","candidate_workflow_title","candidate_workflow_stages_to_validate","existing_process_workflow_state","current_system_and_eoffice_capability","responsible_section_or_role_verified","competent_human_authority_verified","applicable_rules_sop_and_forms_verified","eoffice_routing_configuration_verified","workflow_gap_confirmed","status","evidence_grade","source_ids","claim_ids","evidence_scope","candidate_ai_support","human_decision_requirements","prohibited_ai_actions","sensitivity_tier","security_and_privacy_requirements","data_requirements_for_validation","candidate_metrics","baseline_status","benefit_and_cost_status","procurement_route","duplicate_check_required","rejection_conditions","verification_status","next_research_action"],f"department_workflow_hypotheses[{i}]")
                if item.get("hypothesis_id") in seen: ERRORS.append(f"department_workflow_hypotheses[{i}]: duplicate hypothesis_id")
                seen.add(item.get("hypothesis_id"))
                if item.get("scope_level")!="department" or item.get("department_entity_id")!="MP-DEPT-PARLIAMENTARY": ERRORS.append("Parliamentary Affairs workflow hypotheses must stay scoped to MP-DEPT-PARLIAMENTARY")
                if item.get("schedule_matrix_id") not in matrix_ids or item.get("gazette_number")!="157": ERRORS.append("Parliamentary Affairs workflow hypothesis must link to Gazette No.157 Schedule matrix")
                if item.get("department_entity_id") not in entity_ids: ERRORS.append("Parliamentary Affairs department entity must exist")
                if item.get("existing_process_workflow_state")!="not_obtained" or item.get("current_system_and_eoffice_capability")!="not_obtained": ERRORS.append("Do not infer current Parliamentary Affairs workflow/system from Schedule text")
                if any(item.get(k) is not False for k in ["responsible_section_or_role_verified","competent_human_authority_verified","applicable_rules_sop_and_forms_verified","eoffice_routing_configuration_verified","workflow_gap_confirmed"]): ERRORS.append("Parliamentary Affairs owners, SOPs, eOffice and workflow gaps must remain unverified")
                if item.get("status")!="discovery_hypothesis_only" or item.get("verification_status")!="not_verified": ERRORS.append("Parliamentary Affairs entries must remain discovery-only")
                if item.get("baseline_status")!="not_obtained" or item.get("benefit_and_cost_status")!="not_calculated" or item.get("procurement_route")!="not_assessed": ERRORS.append("Do not calculate benefits/costs or procurement before baseline/verification")
                if item.get("duplicate_check_required") is not True: ERRORS.append("Parliamentary Affairs hypothesis duplicate check required")
                pa_required_sources={"SRC-GAD-ALLOCATION-20250619-157"}
                pa_allowed_sources=pa_required_sources | {"SRC-NIC-MP-STATE-PROFILE-EVIDHAN-2025-07","SRC-MPVIDHANSABHA-RTI-MANUAL-2022-11-16","SRC-MPVIDHANSABHA-RULES-PROCEDURE-17E-2023-02","SRC-MPVIDHANSABHA-SECRETARIAT-ORGANOGRAM-LIVE","SRC-CAG-MP-PARLIAMENTARY-AFFAIRS-FUNCTIONS-AND-AUDIT-UNITS-2023-07","SRC-CAG-MP-PARLIAMENTARY-AFFAIRS-AUDITABLE-UNITS-LIST","SRC-NIC-MP-STATE-PROFILE-MARCH-2025-NEVA"}
                pa_required_claims={"CLM-GAD-ALLOCATION-20250619-157-INDEX"}
                pa_allowed_claims=pa_required_claims | {"CLM-NIC-EVIDHAN-SABHA-IMPLEMENTED-WORKFLOW-2025-07","CLM-MPVS-SECRETARIAT-RECORDS-AND-FILE-PROCESS-2022-11-16","CLM-MPVS-RULES-QUESTIONS-AND-ASSURANCES-2023","CLM-MPVS-SECRETARIAT-BRANCH-INTERFACE-2026-12-24","CLM-CAG-MP-PARLIAMENTARY-AFFAIRS-ESTABLISHED-1986-MANDATE","CLM-CAG-MP-PA-FOUR-AUDITABLE-UNITS-2023","CLM-NIC-MP-NEVA-IMPLEMENTATION-STATUS-AND-EVIDHAN-MOBILE-AUDIENCE-2025-03"}
                if not pa_required_sources.issubset(set(item.get("source_ids",[]))) or not set(item.get("source_ids",[])).issubset(pa_allowed_sources) or not pa_required_claims.issubset(set(item.get("claim_ids",[]))) or not set(item.get("claim_ids",[])).issubset(pa_allowed_claims): ERRORS.append("Parliamentary Affairs hypotheses must retain No.157 as primary evidence and use only approved supporting source/claim IDs")
                forbidden=" ".join(item.get("prohibited_ai_actions",[])).lower()
                if not any(k in forbidden for k in ["selecting","deciding","approving","issuing","political","cabinet","constitutional"]): ERRORS.append(f"department_workflow_hypotheses[{i}]: human decision prohibitions missing")
            if len(value)!=11 or {x.get("schedule_serial") for x in value}!={str(i) for i in range(1,12)}: ERRORS.append("Parliamentary Affairs workflow hypotheses must map exactly to the 11 visible No.157 policy subjects")
        elif name=="statewide_legal_workflow_hypotheses":
            seen=set()
            source_ids={x.get("source_id") for x in load("sources") or []}
            claim_ids={x.get("claim_id") for x in load("evidence_claims") or []}
            matrix_ids={x.get("amendment_id") for x in load("rules_schedule_amendments") or []}
            for i,item in enumerate(value):
                require(item,["hypothesis_id","scope_level","title","legal_trigger","legal_basis_source_ids","legal_basis_claim_ids","schedule_matrix_id","affected_department_ids","current_process_workflow_state","competent_sanctioning_authority_verified","internal_role_and_delegation_matrix_verified","workflow_gap_confirmed","status","process_steps_to_validate","candidate_ai_support","forbidden_ai_actions","human_decision_requirements","security_and_privacy_requirements","data_requirements_for_validation","verification_status"],f"statewide_legal_workflow_hypotheses[{i}]")
                if item.get("hypothesis_id") in seen: ERRORS.append(f"statewide_legal_workflow_hypotheses[{i}]: duplicate hypothesis_id")
                seen.add(item.get("hypothesis_id"))
                if item.get("scope_level")!="statewide" or item.get("current_process_workflow_state")!="not_obtained": ERRORS.append("Statewide legal workflow must remain discovery scope until actual workflow is acquired")
                if item.get("competent_sanctioning_authority_verified") is not False or item.get("internal_role_and_delegation_matrix_verified") is not False: ERRORS.append("Do not infer competent signatory or delegation from Schedule alone")
                if item.get("workflow_gap_confirmed") is not False or item.get("status")!="discovery_hypothesis_only": ERRORS.append("Workflow gap must remain unconfirmed")
                if item.get("schedule_matrix_id") not in matrix_ids: ERRORS.append("Statewide legal workflow must link to its Schedule amendment matrix")
                if any(x not in source_ids for x in item.get("legal_basis_source_ids",[])) or any(x not in claim_ids for x in item.get("legal_basis_claim_ids",[])): ERRORS.append("Statewide legal workflow source/claim linkage missing")
                forbidden=" ".join(item.get("forbidden_ai_actions",[])).lower()
                if "sanction" not in forbidden or "signing" not in forbidden or "approving" not in forbidden: ERRORS.append("Human statutory decision and signing boundary must remain explicit")
        elif name=="ministerial_portfolio_assignments":
            seen=set()
            source_ids={x.get("source_id") for x in load("sources") or []}
            claim_ids={x.get("claim_id") for x in load("evidence_claims") or []}
            for i,item in enumerate(value):
                require(item,["assignment_id","notification_no","gazette_no","gazette_date","issued_on","rule_invoked","modification_type","modified_notifications","public_official_name","portfolio_role","assigned_departments_and_business_items","assignment_row_number","scope_classification","current_status_after_publication","source_id","claim_id","evidence_grade","original_government_press_pdf_verified","personal_data_stored"],f"ministerial_portfolio_assignments[{i}]")
                if item.get("assignment_id") in seen: ERRORS.append(f"ministerial_portfolio_assignments[{i}]: duplicate assignment_id")
                seen.add(item.get("assignment_id"))
                if item.get("gazette_no")!="372" or item.get("rule_invoked")!="Rule 4": ERRORS.append(f"ministerial_portfolio_assignments[{i}]: Gazette No.372 / Rule 4 provenance mismatch")
                if item.get("scope_classification")!="ministerial_responsibility_not_department_legal_identity_or_rules_schedule": ERRORS.append(f"ministerial_portfolio_assignments[{i}]: keep ministerial charge distinct from legal department identity / Schedule")
                if item.get("current_status_after_publication")!="not_reverified_after_2026-12-04-notice": ERRORS.append(f"ministerial_portfolio_assignments[{i}]: do not claim current portfolio beyond Gazette date")
                if item.get("original_government_press_pdf_verified") is not False or item.get("personal_data_stored") is not False: ERRORS.append(f"ministerial_portfolio_assignments[{i}]: preserve original-PDF caveat and no personal data")
                if item.get("source_id") not in source_ids or item.get("claim_id") not in claim_ids: ERRORS.append(f"ministerial_portfolio_assignments[{i}]: unresolved source/claim linkage")
            if len(value)!=2 or {x.get("assignment_row_number") for x in value}!={1,26}: ERRORS.append("ministerial_portfolio_assignments: Gazette No.372 observed rows must remain the two specifically extracted rows (1 and 26)")
        elif name=="system_coverage_observations":
            seen=set()
            for i,item in enumerate(value):
                require(item,["observation_id","system_name","system_category","scope","snapshot_date","metric_values","statement_status","source_id","claim_id","verification_grade","current_dec_2026_status"],f"system_coverage_observations[{i}]")
                if item.get("observation_id") in seen: ERRORS.append(f"system_coverage_observations[{i}]: duplicate observation id")
                seen.add(item.get("observation_id"))
                if item.get("statement_status") not in {"uncorrected_assembly_proceedings_not_for_publication","official_nic_state_profile_july_2025","official_nic_state_profile_september_2026","official_department_directorate_letter_2026-02-03","official_state_department_portal_nodal_roster_retrieved_2026-12-24"}: ERRORS.append(f"system_coverage_observations[{i}]: statement provenance/status must be explicit")
                if item.get("statement_status")=="official_state_department_portal_nodal_roster_retrieved_2026-12-24":
                    if item.get("source_id")!="SRC-MP-DE-NODAL-ROSTER-2026-12-24" or item.get("snapshot_date")!="2026-12-24": ERRORS.append(f"system_coverage_observations[{i}]: DE portal roster must preserve source/retrieval date")
                    if item.get("current_dec_2026_status")!="not_verified": ERRORS.append(f"system_coverage_observations[{i}]: roster rows cannot prove current appointments or use")
                    metrics={x.get("metric"):x.get("value") for x in item.get("metric_values",[])}
                    if metrics.get("Department rows displayed")!=52 or metrics.get("Rows with non-placeholder officer/role entry")!=11 or metrics.get("Test placeholder rows")!=1 or metrics.get("Rows marked appointment awaited")!=40: ERRORS.append(f"system_coverage_observations[{i}]: preserve 52 / 11 / 1 / 40 roster counts")
                    if "no page-specific last-updated timestamp" not in item.get("notes","").lower(): ERRORS.append(f"system_coverage_observations[{i}]: preserve roster update-date caveat")
                if item.get("statement_status")=="official_department_directorate_letter_2026-02-03":
                    if item.get("source_id")!="SRC-MP-SOCIAL-JUSTICE-EHRMS-LETTER-2026-02-03" or item.get("snapshot_date")!="2026-02-03": ERRORS.append(f"system_coverage_observations[{i}]: Social Justice eHRMS row must retain the exact 03 Feb 2026 source/date")
                    if item.get("current_dec_2026_status")!="not_verified": ERRORS.append(f"system_coverage_observations[{i}]: directorate snapshot cannot prove current Dec 2026 status")
                    if not any(x.get("metric")=="Officer/employee information registered in eHRMS" and x.get("value")==640 for x in item.get("metric_values",[])): ERRORS.append(f"system_coverage_observations[{i}]: preserve the 640 registration figure and its unit/caveat")
                    if not any(x.get("metric")=="FY 2025-26 annual property declarations uploaded" and x.get("value")==1 for x in item.get("metric_values",[])): ERRORS.append(f"system_coverage_observations[{i}]: preserve the single property-return upload separately from ACR")
                if item.get("statement_status")=="uncorrected_assembly_proceedings_not_for_publication" and item.get("source_id")!="SRC-MP-ASSEMBLY-PROCEEDINGS-2026-02-23": ERRORS.append(f"system_coverage_observations[{i}]: Assembly transcript rows must retain source-specific caveat")
                if item.get("statement_status")=="official_nic_state_profile_july_2025":
                    if item.get("source_id")!="SRC-NIC-MP-STATE-PROFILE-EVIDHAN-2025-07": ERRORS.append(f"system_coverage_observations[{i}]: NIC profile row source mismatch")
                    if item.get("snapshot_date_precision")!="publication_month_only; source does not specify metric-period basis": ERRORS.append(f"system_coverage_observations[{i}]: preserve month-only snapshot and metric-period caveat")
                if item.get("statement_status")=="official_nic_state_profile_september_2026":
                    if item.get("source_id")!="SRC-NIC-MP-STATE-PROFILE-SEPT-2026": ERRORS.append(f"system_coverage_observations[{i}]: September NIC profile source mismatch")
                    if item.get("snapshot_date")!="2026-09-01" or item.get("snapshot_date_precision")!="publication_month_only; source does not specify metric-period basis": ERRORS.append(f"system_coverage_observations[{i}]: preserve September 2026 publication-month precision")
                if item.get("current_dec_2026_status")!="not_verified": ERRORS.append(f"system_coverage_observations[{i}]: do not present dated snapshot as Dec 2026 live status")
        elif name=="department_enquiry_compliance_controls":
            seen=set()
            source_ids={x.get("source_id") for x in (load("sources") or [])}
            claim_ids={x.get("claim_id") for x in (load("evidence_claims") or [])}
            system_ids={x.get("system_observation_id") for x in (load("digital_system_observations") or [])}
            required=["control_id","control_name","legal_basis","statutory_requirement","existing_portal_evidence","evidence_status","linked_system_ids","claim_ids","source_ids","accountable_role_hypothesis","acceptance_criteria","owner_confirmation_required","verification_status","human_authority_boundary","privacy_security_boundary","duplicate_build_decision","next_validation_action"]
            for i,item in enumerate(value):
                require(item,required,f"department_enquiry_compliance_controls[{i}]")
                if item.get("control_id") in seen: ERRORS.append(f"department_enquiry_compliance_controls[{i}]: duplicate control_id")
                seen.add(item.get("control_id"))
                if not set(item.get("linked_system_ids",[])).issubset(system_ids): ERRORS.append(f"department_enquiry_compliance_controls[{i}]: unknown system reference")
                if any(x not in source_ids for x in item.get("source_ids",[])): ERRORS.append(f"department_enquiry_compliance_controls[{i}]: unresolved source reference")
                if any(x not in claim_ids for x in item.get("claim_ids",[])): ERRORS.append(f"department_enquiry_compliance_controls[{i}]: unresolved claim reference")
                if item.get("owner_confirmation_required") is not True or item.get("verification_status")!="not_verified": ERRORS.append(f"department_enquiry_compliance_controls[{i}]: owner confirmation and not_verified gate must remain")
                if item.get("duplicate_build_decision")!="retain_existing_portal_pending_assessment": ERRORS.append(f"department_enquiry_compliance_controls[{i}]: no duplicate portal build before assessment")
                if not item.get("human_authority_boundary") or not item.get("privacy_security_boundary") or not item.get("acceptance_criteria"): ERRORS.append(f"department_enquiry_compliance_controls[{i}]: governance safeguards missing")
            if len(value)!=21: ERRORS.append("department_enquiry_compliance_controls: expected 21 statutory, historical-policy and Rule 30A/CCA lifecycle controls")
            de21=next((x for x in value if x.get("control_id")=="DE-CCA-21"),None)
            if not de21 or "CLM-MP-GAD-DE-PORTAL-PENDING-CASES-ONLINE-2024-04-30" not in de21.get("claim_ids",[]) or de21.get("verification_status")!="not_verified": ERRORS.append("DE-CCA-21 must preserve historic GAD portal instruction as unverified and source-linked")
        elif name=="department_auditable_unit_candidates":
            seen=set()
            source_ids={x.get("source_id") for x in load("sources") or []}
            claim_ids={x.get("claim_id") for x in load("evidence_claims") or []}
            entity_ids={x.get("entity_id") for x in load("entities") or []}
            expected={
                "PA-CAG-AUDIT-UNIT-01":"PS",
                "PA-CAG-AUDIT-UNIT-02":"514801002",
                "PA-CAG-AUDIT-UNIT-03":"514802001",
                "PA-CAG-AUDIT-UNIT-04":"Non_Treasury"
            }
            for i,item in enumerate(value):
                require(item,["unit_candidate_id","department_entity_id","listed_department_name","ddo_code","unit_name","unit_type_candidate","audit_classification","source_id","claim_id","current_dec_2026_status","legal_parentage_verified","internal_reporting_line_verified","personal_data_stored"],f"department_auditable_unit_candidates[{i}]")
                if item.get("unit_candidate_id") in seen: ERRORS.append(f"department_auditable_unit_candidates[{i}]: duplicate unit candidate id")
                seen.add(item.get("unit_candidate_id"))
                if item.get("department_entity_id")!="MP-DEPT-PARLIAMENTARY" or item.get("department_entity_id") not in entity_ids: ERRORS.append(f"department_auditable_unit_candidates[{i}]: PA department entity must exist")
                if item.get("source_id") not in source_ids or item.get("claim_id") not in claim_ids: ERRORS.append(f"department_auditable_unit_candidates[{i}]: unresolved CAG source/claim link")
                if item.get("current_dec_2026_status")!="not_verified" or item.get("legal_parentage_verified") is not False or item.get("internal_reporting_line_verified") is not False: ERRORS.append(f"department_auditable_unit_candidates[{i}]: do not promote CAG audit grouping to current legal hierarchy")
                if item.get("personal_data_stored") is not False: ERRORS.append(f"department_auditable_unit_candidates[{i}]: personal data must not be stored")
                if item.get("audit_classification") not in {"Apex","Auditable"}: ERRORS.append(f"department_auditable_unit_candidates[{i}]: invalid CAG audit classification")
            if len(value)!=4 or {x.get("unit_candidate_id"):x.get("ddo_code") for x in value}!=expected: ERRORS.append("department_auditable_unit_candidates: preserve the four CAG rows and exact DDO identifiers")
        elif name=="department_system_crosswalk":
            seen=set()
            source_ids={x.get("source_id") for x in load("sources") or []}
            claim_ids={x.get("claim_id") for x in load("evidence_claims") or []}
            hypothesis_ids={x.get("hypothesis_id") for x in load("department_workflow_hypotheses") or []}
            system_ids={x.get("system_observation_id") for x in load("digital_system_observations") or []}
            for i,item in enumerate(value):
                require(item,["crosswalk_id","department_entity_id","hypothesis_id","schedule_serial","system_observation_id","existing_system_overlap","existing_system_evidence","scope_limit","uncovered_or_unverified","duplicate_automation_gate","overlap_status","workflow_gap_confirmed","baseline_status","duplicate_check_required","source_ids","claim_ids"],f"department_system_crosswalk[{i}]")
                if item.get("crosswalk_id") in seen: ERRORS.append(f"department_system_crosswalk[{i}]: duplicate crosswalk_id")
                seen.add(item.get("crosswalk_id"))
                if item.get("department_entity_id")!="MP-DEPT-PARLIAMENTARY": ERRORS.append(f"department_system_crosswalk[{i}]: only the PA Department is expected")
                if item.get("hypothesis_id") not in hypothesis_ids: ERRORS.append(f"department_system_crosswalk[{i}]: missing No.157 workflow hypothesis")
                if item.get("system_observation_id") not in system_ids: ERRORS.append(f"department_system_crosswalk[{i}]: missing existing-system observation")
                if not set(item.get("source_ids",[])).issubset(source_ids) or not set(item.get("claim_ids",[])).issubset(claim_ids): ERRORS.append(f"department_system_crosswalk[{i}]: unresolved source/claim references")
                if item.get("workflow_gap_confirmed") is not False or item.get("baseline_status")!="not_obtained" or item.get("duplicate_check_required") is not True: ERRORS.append(f"department_system_crosswalk[{i}]: do not confirm gap or skip duplicate check")
            if len(value)!=11 or {x.get("schedule_serial") for x in value}!={str(n) for n in range(1,12)}: ERRORS.append("department_system_crosswalk: require one row for each of 11 No.157 Schedule subjects")
        elif name=="opportunity_hypotheses":
            seen=set()
            for i,item in enumerate(value):
                require(item,["hypothesis_id","district_candidate_id","title","problem_hypothesis","evidence_basis","evidence_ids","source_ids","process_ids","verification_status","workflow_gap_confirmed","status","solution_options","preferred_first_test","human_control","data_requirements","candidate_metrics","benefit_and_cost_status","duplicate_check_required","procurement_route","rejection_conditions","no_auto_decisions"],f"opportunity_hypotheses[{i}]")
                if item.get("hypothesis_id") in seen: ERRORS.append(f"opportunity_hypotheses[{i}]: duplicate hypothesis_id")
                seen.add(item.get("hypothesis_id"))
                if item.get("status")!="discovery_hypothesis_only": ERRORS.append(f"opportunity_hypotheses[{i}]: must remain discovery_hypothesis_only")
                if item.get("verification_status")!="not_verified" or item.get("workflow_gap_confirmed") is not False: ERRORS.append(f"opportunity_hypotheses[{i}]: do not claim a confirmed workflow gap")
                if item.get("benefit_and_cost_status")!="not_calculated_baseline_missing": ERRORS.append(f"opportunity_hypotheses[{i}]: do not claim benefit/cost without baseline")
                if item.get("no_auto_decisions") is not True or item.get("duplicate_check_required") is not True: ERRORS.append(f"opportunity_hypotheses[{i}]: human-control and duplication guardrails required")
                if not isinstance(item.get("solution_options"),list) or not item.get("solution_options"): ERRORS.append(f"opportunity_hypotheses[{i}]: at least one solution alternative required")
        elif name=="process_role_responsibility_map":
            seen=set()
            for i,item in enumerate(value):
                require(item,["role_observation_id","district_candidate_id","role_family","responsibility","basis","source_id","claim_id","role_status","current_local_assignment","person_data_stored"],f"process_role_responsibility_map[{i}]")
                if item.get("role_observation_id") in seen: ERRORS.append(f"process_role_responsibility_map[{i}]: duplicate role observation id")
                seen.add(item.get("role_observation_id"))
                if item.get("person_data_stored") is not False: ERRORS.append(f"process_role_responsibility_map[{i}]: no personal data may be stored")
                if item.get("current_local_assignment")!="not_verified": ERRORS.append(f"process_role_responsibility_map[{i}]: historical role descriptions do not establish current local assignments")
        elif name=="implementation_readiness_requirements":
            seen=set()
            for i,item in enumerate(value):
                require(item,["requirement_id","domain","requirement","historical_description","source_basis","verification_status","implementation_guardrail","source_id","claim_id","current_indore_execution"],f"implementation_readiness_requirements[{i}]")
                if item.get("requirement_id") in seen: ERRORS.append(f"implementation_readiness_requirements[{i}]: duplicate requirement id")
                seen.add(item.get("requirement_id"))
                if item.get("current_indore_execution")!="not_verified": ERRORS.append(f"implementation_readiness_requirements[{i}]: historical checklist must not be treated as current execution")
                if item.get("requirement_id","").startswith("IT-") and item.get("verification_status")!="historical_specification_not_currently_approved": ERRORS.append(f"implementation_readiness_requirements[{i}]: legacy IT spec must not become current procurement requirement")
        elif name=="eoffice_product_suite_reference":
            seen=set()
            for i,item in enumerate(value):
                require(item,["module","description","source_id","claim_id","reference_type","deployment_status_indore","deployment_status_statewide","evidence_grade"],f"eoffice_product_suite_reference[{i}]")
                if item.get("module") in seen: ERRORS.append(f"eoffice_product_suite_reference[{i}]: duplicate module")
                seen.add(item.get("module"))
                if item.get("deployment_status_indore")!="not_verified" or item.get("deployment_status_statewide")!="not_verified": ERRORS.append(f"eoffice_product_suite_reference[{i}]: generic catalogue cannot establish live deployment")
        elif name=="indore_tehsil_gazette_jurisdiction_schedule":
            seen=set()
            expected={"JUNI INDORE","KANADIA","BICHOLI HAPSI","MALHARGANJ","KHUDEL","RAU","DR. AMBEDKAR NAGAR (MHOW)","SANWER","DEPALPUR","HATOD"}
            for i,item in enumerate(value):
                require(item,["schedule_id","district_candidate_id","tehsil_name","schedule_action","effective_from","gazette_notification_no","gazette_date","gazette_published_on","incoming_components","outgoing_components","source_id","claim_id","original_govtpress_pdf_retrieved","lgd_crosswalk_status"],f"indore_tehsil_gazette_jurisdiction_schedule[{i}]")
                if item.get("schedule_id") in seen: ERRORS.append(f"indore_tehsil_gazette_jurisdiction_schedule[{i}]: duplicate schedule id")
                seen.add(item.get("schedule_id"))
                if item.get("effective_from")!="2019-01-01" or item.get("gazette_notification_no")!="F-1-49/2018/VII/6": ERRORS.append(f"indore_tehsil_gazette_jurisdiction_schedule[{i}]: notification date/effective date mismatch")
                if item.get("source_id") not in {x.get("source_id") for x in (load("sources") or [])}: ERRORS.append(f"indore_tehsil_gazette_jurisdiction_schedule[{i}]: source reference missing")
                if item.get("claim_id") not in {x.get("claim_id") for x in (load("evidence_claims") or [])}: ERRORS.append(f"indore_tehsil_gazette_jurisdiction_schedule[{i}]: claim reference missing")
                if item.get("original_govtpress_pdf_retrieved") is not False or item.get("lgd_crosswalk_status")!="pending": ERRORS.append(f"indore_tehsil_gazette_jurisdiction_schedule[{i}]: preserve original PDF/LGD caveats")
                for component in item.get("incoming_components",[])+item.get("outgoing_components",[]):
                    if not component.get("revenue_inspector_circle") or not isinstance(component.get("patwari_halka_numbers"),list) or not component.get("patwari_halka_numbers"): ERRORS.append(f"indore_tehsil_gazette_jurisdiction_schedule[{i}]: incomplete RIC/PH component")
            if {x.get("tehsil_name") for x in value}!=expected: ERRORS.append("Indore Gazette jurisdiction schedule must cover all ten current tehsil names")
            if sum(1 for x in value if x.get("schedule_action")=="new_tehsil_created")!=5: ERRORS.append("Indore Gazette schedule must contain five new tehsil rows")
            if sum(len(x.get("incoming_components",[])) for x in value if x.get("schedule_action")=="new_tehsil_created")!=14: ERRORS.append("Indore Gazette new-tehsil schedule component count must be 14")
            new_tehsil_rows=[x for x in value if x.get("schedule_action")=="new_tehsil_created"]
            if sum((x.get("schedule_totals") or {}).get("patwari_halkas",0) for x in new_tehsil_rows)!=83: ERRORS.append("Indore Gazette new-tehsil transfer schedule must total 83 Patwari Halkas")
            if sum((x.get("schedule_totals") or {}).get("villages",0) for x in new_tehsil_rows)!=161: ERRORS.append("Indore Gazette new-tehsil transfer schedule must total 161 villages")
            if sum(1 for x in value if x.get("schedule_action")=="existing_tehsil_limits_altered" and x.get("outgoing_components"))!=4: ERRORS.append("Indore Gazette schedule must retain four explicit outgoing-component rows for Mhow, Sanwer, Depalpur and Hatod; Juni Indore is the renamed residual Indore area")
            affected_prior={p for x in value for p in x.get("prior_tehsil_names",[])}
            if not {"Indore","Mhow (Dr Ambedkar Nagar)","Sanwer","Depalpur","Hatod"}.issubset(affected_prior): ERRORS.append("Indore Gazette schedule must preserve all five affected pre-reorganisation tehsil names")
            rau=next((x for x in new_tehsil_rows if x.get("tehsil_name")=="RAU"),{})
            pigdamber=[c for c in rau.get("incoming_components",[]) if any("Pigdamber" in village for village in c.get("specific_villages",[]))]
            if len(pigdamber)!=1 or pigdamber[0].get("patwari_halka_numbers")!=[1,2,3]: ERRORS.append("Rau Gazette schedule must preserve the Mhow PH 3 Pigdamber village-only scope")
        elif name=="indore_current_revenue_tehsil_roster":
            seen=set()
            expected={"JUNI INDORE","KANADIA","BICHOLI HAPSI","MALHARGANJ","KHUDEL","RAU","DR. AMBEDKAR NAGAR (MHOW)","SANWER","DEPALPUR","HATOD"}
            for i,item in enumerate(value):
                require(item,["roster_id","district_candidate_id","tehsil_name","normalized_name","formation_status","gazette_notification_no","gazette_date","effective_from","gazette_summary","source_ids","claim_ids","current_official_directory_status","sd_m_office_directory_present","tehsildar_office_directory_present","lgd_code_status","jurisdiction_mapping_status","legal_evidence_status","personal_data_stored"],f"indore_current_revenue_tehsil_roster[{i}]")
                if item.get("roster_id") in seen: ERRORS.append(f"indore_current_revenue_tehsil_roster[{i}]: duplicate roster id")
                seen.add(item.get("roster_id"))
                if item.get("effective_from")!="2019-01-01" or item.get("gazette_notification_no")!="F-1-49/2018/VII/6": ERRORS.append(f"indore_current_revenue_tehsil_roster[{i}]: Gazette effective date/reference mismatch")
                if item.get("current_official_directory_status")!="listed_on_district_tehsil_page_and_or_2026_officer_directory": ERRORS.append(f"indore_current_revenue_tehsil_roster[{i}]: current official directory cross-check missing")
                if item.get("sd_m_office_directory_present") is not True or item.get("tehsildar_office_directory_present") is not True: ERRORS.append(f"indore_current_revenue_tehsil_roster[{i}]: expected SDM and Tehsildar directory designation evidence")
                if "lgd_subdistrict_code" not in item or item.get("lgd_subdistrict_code") is not None or item.get("lgd_code_status")!="not_captured": ERRORS.append(f"indore_current_revenue_tehsil_roster[{i}]: keep LGD code explicitly null until captured from an official source")
                if item.get("personal_data_stored") is not False: ERRORS.append(f"indore_current_revenue_tehsil_roster[{i}]: personal data must not be stored")
                if any(x not in {y.get("source_id") for y in (load("sources") or [])} for x in item.get("source_ids",[])): ERRORS.append(f"indore_current_revenue_tehsil_roster[{i}]: source reference missing")
                if any(x not in {y.get("claim_id") for y in (load("evidence_claims") or [])} for x in item.get("claim_ids",[])): ERRORS.append(f"indore_current_revenue_tehsil_roster[{i}]: evidence claim reference missing")
            if {x.get("tehsil_name") for x in value}!=expected: ERRORS.append("Indore current revenue tehsil roster must preserve the ten Gazette/directory-listed names")
            if sum(1 for x in value if x.get("formation_status")=="new_tehsil_created_effective_2019_01_01")!=5: ERRORS.append("Indore 2019 Gazette created five new tehsils")
            if len(value)!=10: ERRORS.append("Indore current revenue tehsil roster must contain 10 rows")
        elif name=="administrative_unit_name_crosswalk":
            seen=set()
            for i,item in enumerate(value):
                require(item,["crosswalk_id","district_candidate_id","tehsil_candidate_id","subdivision_candidate_id","tehsil_label","subdivision_label","label_match_status","relationship_type","administrative_equivalence_status","parent_link_created"],f"administrative_unit_name_crosswalk[{i}]")
                if item.get("crosswalk_id") in seen: ERRORS.append(f"administrative_unit_name_crosswalk[{i}]: duplicate crosswalk id")
                seen.add(item.get("crosswalk_id"))
                if item.get("relationship_type")!="name_match_only" or item.get("parent_link_created") is not False: ERRORS.append(f"administrative_unit_name_crosswalk[{i}]: do not infer administrative equivalence from name match")
        elif name=="administrative_unit_data_quality_flags":
            seen=set()
            for i,item in enumerate(value):
                require(item,["flag_id","severity","issue","resolution_status","publication_rule"],f"administrative_unit_data_quality_flags[{i}]")
                if item.get("flag_id") in seen: ERRORS.append(f"administrative_unit_data_quality_flags[{i}]: duplicate flag id")
                seen.add(item.get("flag_id"))
        elif name=="digital_system_observations":
            for i,item in enumerate(value):
                require(item,["system_observation_id","system_name","system_category","official_description_url","source_claim_id","operational_status","employee_workflow_usage","department_integrations","evidence_grade"],f"digital_system_observations[{i}]")
                if "public_portal_url" not in item or (item.get("public_portal_url") is not None and not str(item.get("public_portal_url")).startswith("https://") and not str(item.get("public_portal_url")).startswith("http://")): ERRORS.append(f"digital_system_observations[{i}]: portal URL must be a valid URL or explicitly null")
                if item.get("employee_workflow_usage")!="not_verified": ERRORS.append(f"digital_system_observations[{i}]: public page alone cannot verify employee workflow use")
                if item.get("department_integrations")!="not_verified": ERRORS.append(f"digital_system_observations[{i}]: public page alone cannot prove integrations")

        elif name=="statewide_process_observations":
            seen=set()
            sources={x.get("source_id") for x in (load("sources") or [])}
            claims={x.get("claim_id") for x in (load("evidence_claims") or [])}
            system_ids={x.get("system_observation_id") for x in (load("digital_system_observations") or [])}
            expected={"PROC-STATE-EUTTAR-QUESTION-REPLY-2026-09","PROC-STATE-EUTTAR-ASSURANCE-MODULES-2026-09","PROC-STATE-CS-MONIT-REPLY-2026-09","PROC-STATE-CS-MEETING-REQUEST-APPROVAL-2026-09","PROC-STATE-ECABINET-AGENDA-MEETING-2026-09","PROC-STATE-CM-DASHBOARD-WORKFLOW-PORTFOLIO-2026-09"}
            for i,item in enumerate(value):
                require(item,["process_observation_id","process_name","scope_level","scope_description","system_observation_ids","source_ids","claim_ids","process_domain","workflow_summary","documented_steps","sequence_completeness","roles_as_published","roles_not_published","trigger_and_frequency","inputs_and_outputs","current_workflow_verification","candidate_status","verified_gap","automation_decision","human_control_boundary","data_and_security_boundary","unresolved_questions","next_validation_actions","current_volume","evidence_grade","last_reviewed_at","person_data_stored"],f"statewide_process_observations[{i}]")
                if item.get("process_observation_id") in seen: ERRORS.append(f"statewide_process_observations[{i}]: duplicate process_observation_id")
                seen.add(item.get("process_observation_id"))
                if not set(item.get("system_observation_ids",[])).issubset(system_ids): ERRORS.append(f"statewide_process_observations[{i}]: unknown digital system reference")
                if not set(item.get("source_ids",[])).issubset(sources): ERRORS.append(f"statewide_process_observations[{i}]: unresolved source reference")
                if not set(item.get("claim_ids",[])).issubset(claims): ERRORS.append(f"statewide_process_observations[{i}]: unresolved claim reference")
                if item.get("current_workflow_verification")!="not_verified_after_2026-09" or item.get("candidate_status")!="public_system_workflow_observation_only": ERRORS.append(f"statewide_process_observations[{i}]: observation must remain unverified")
                if item.get("verified_gap") is not False or item.get("current_volume")!="unknown": ERRORS.append(f"statewide_process_observations[{i}]: no gap or current volume may be inferred")
                if item.get("person_data_stored") is not False: ERRORS.append(f"statewide_process_observations[{i}]: personal data must not be stored")
                if not item.get("automation_decision") or not item.get("human_control_boundary") or not item.get("data_and_security_boundary"): ERRORS.append(f"statewide_process_observations[{i}]: governance boundaries missing")
            if {x.get("process_observation_id") for x in value}!=expected: ERRORS.append("statewide_process_observations: exact six NIC-backed observations required")
        elif name=="system_responsibility_observations":
            seen=set()
            known_systems={x.get("system_observation_id") for x in (load("digital_system_observations") or [])}
            known_sources={x.get("source_id") for x in (load("sources") or [])}
            known_claims={x.get("claim_id") for x in (load("evidence_claims") or [])}
            required_roles={"policy_owner","administrative_owner","process_owner","application_developer","implementation_agency","hosting_and_operations","data_controller","record_authority"}
            for i,item in enumerate(value):
                require(item,["responsibility_observation_id","system_observation_id","system_name","roles","source_ids","claim_ids","owner_identity_verified","current_dec_2026_assignment_verified","notes","next_validation_actions"],f"system_responsibility_observations[{i}]")
                if item.get("responsibility_observation_id") in seen: ERRORS.append(f"system_responsibility_observations[{i}]: duplicate responsibility_observation_id")
                seen.add(item.get("responsibility_observation_id"))
                if item.get("system_observation_id") not in known_systems: ERRORS.append(f"system_responsibility_observations[{i}]: unknown digital system reference")
                if set((item.get("roles") or {}).keys())!=required_roles: ERRORS.append(f"system_responsibility_observations[{i}]: responsibility roles must be separated into eight required domains")
                for role_name,role in (item.get("roles") or {}).items():
                    require(role,["status","named_as_published","note"],f"system_responsibility_observations[{i}].roles.{role_name}")
                    if not isinstance(role.get("named_as_published"),list): ERRORS.append(f"system_responsibility_observations[{i}].roles.{role_name}: named_as_published must be an array")
                if any(x not in known_sources for x in item.get("source_ids",[])): ERRORS.append(f"system_responsibility_observations[{i}]: unresolved source reference")
                if any(x not in known_claims for x in item.get("claim_ids",[])): ERRORS.append(f"system_responsibility_observations[{i}]: unresolved claim reference")
                if item.get("owner_identity_verified") is not False or item.get("current_dec_2026_assignment_verified") is not False: ERRORS.append(f"system_responsibility_observations[{i}]: public attribution must not be promoted to current legal owner/assignment")
            if len(value)!=7: ERRORS.append("system_responsibility_observations: expected seven HR/workforce system responsibility rows")
        elif name=="system_relationship_observations":
            seen=set()
            sources={x.get("source_id") for x in (load("sources") or [])}
            claims={x.get("claim_id") for x in (load("evidence_claims") or [])}
            systems={x.get("system_observation_id") for x in (load("digital_system_observations") or [])}
            for i,item in enumerate(value):
                require(item,["relationship_id","system_a_id","system_b_id","relationship_type","relationship_status","evidence_basis","overlap_scope","no_duplicate_build_rule","unresolved_items","source_ids","claim_ids","evidence_grade","reviewed_at"],f"system_relationship_observations[{i}]")
                if item.get("relationship_id") in seen: ERRORS.append(f"system_relationship_observations[{i}]: duplicate relationship_id")
                seen.add(item.get("relationship_id"))
                if item.get("system_a_id") not in systems or item.get("system_b_id") not in systems: ERRORS.append(f"system_relationship_observations[{i}]: system reference missing")
                if item.get("relationship_status") not in {"identity_mapping_unresolved","integration_and_boundary_not_published","product_and_data_lineage_unresolved"}: ERRORS.append(f"system_relationship_observations[{i}]: unresolved relationship state missing")
                if not set(item.get("source_ids",[])).issubset(sources) or not set(item.get("claim_ids",[])).issubset(claims): ERRORS.append(f"system_relationship_observations[{i}]: source/claim reference unresolved")
                if not item.get("no_duplicate_build_rule") or not item.get("unresolved_items"): ERRORS.append(f"system_relationship_observations[{i}]: duplicate prevention rule missing")
            if len(value)!=10: ERRORS.append("system_relationship_observations: expected ten explicit unresolved identity/integration/functional-overlap records")
        elif name=="procurement_policy_changes":
            for i,item in enumerate(value):
                require(item,["policy_change_id","policy_name","change_type","cabinet_decision_date","previous_allocated_department","cabinet_approved_allocated_department","status","source_claim_ids","scope_limit","required_verification"],f"procurement_policy_changes[{i}]")
                if item.get("status")=="cabinet_approved_notification_pending" and item.get("effective_from") is not None: ERRORS.append(f"procurement_policy_changes[{i}]: effective_from must remain null while notification is pending")

        elif name=="procurement_source_assessments":
            seen=set()
            known_sources={x.get("source_id"):x for x in (load("sources") or [])}
            for i,item in enumerate(value):
                require(item,["assessment_id","source_id","reviewed_at","robots_status","automation_permission_status","monitoring_decision","evidence_urls","limitations","next_gate"],f"procurement_source_assessments[{i}]")
                if item.get("assessment_id") in seen: ERRORS.append(f"procurement_source_assessments[{i}]: duplicate assessment_id")
                seen.add(item.get("assessment_id"))
                source=known_sources.get(item.get("source_id"))
                if source is None: ERRORS.append(f"procurement_source_assessments[{i}]: source_id is not registered")
                elif item.get("monitoring_decision")!="approved_for_automated_monitoring" and source.get("enabled"): ERRORS.append(f"procurement_source_assessments[{i}]: source enabled without approved access assessment")
                if item.get("monitoring_decision")!="approved_for_automated_monitoring" and item.get("automation_permission_status")=="confirmed": ERRORS.append(f"procurement_source_assessments[{i}]: permission state conflicts with manual-review decision")
        elif name=="tenders":
            seen=set()
            for i,item in enumerate(value):
                required=["tender_id","title","issuer_name_as_published","issuer_resolution_status","source_id","official_portal_url","category","technology_relevance_candidate","classification_status","current_status","verification_status","first_discovered_at","evidence_ids"]
                for key in required:
                    if key not in item or item[key] in (None,""): ERRORS.append(f"tenders[{i}]: missing required field {key}")
                if "issuing_entity_id" not in item or "last_verified_at" not in item: ERRORS.append(f"tenders[{i}]: nullable issuer/verification fields must still be present")
                if item.get("tender_id") in seen: ERRORS.append(f"tenders[{i}]: duplicate tender_id {item.get('tender_id')}")
                seen.add(item.get("tender_id"))
                source_ids={x.get("source_id") for x in (load("sources") or [])}
                entity_ids={x.get("entity_id") for x in (load("entities") or [])} | {x.get("entity_id") for x in (load("departments") or [])}
                category_ids={x.get("category_id") for x in (load("tender_taxonomy") or [])}
                if item.get("source_id") not in source_ids: ERRORS.append(f"tenders[{i}]: source reference is not registered")
                if item.get("issuing_entity_id") is not None and item.get("issuing_entity_id") not in entity_ids: ERRORS.append(f"tenders[{i}]: issuing entity reference is unresolved")
                if item.get("issuer_resolution_status")=="unresolved" and item.get("issuing_entity_id") is not None: ERRORS.append(f"tenders[{i}]: unresolved issuer must not carry canonical entity ID")
                if not isinstance(item.get("category"),list) or not set(item.get("category",[])).issubset(category_ids): ERRORS.append(f"tenders[{i}]: category is outside the controlled taxonomy")
                if item.get("last_verified_at") is None and (item.get("current_status")!="unknown" or item.get("verification_status")!="pending"): ERRORS.append(f"tenders[{i}]: unverified intake must remain unknown/pending")
                if item.get("classification_status")=="human_reviewed_technology" and item.get("review",{}).get("review_status")!="accepted": ERRORS.append(f"tenders[{i}]: human-reviewed classification needs accepted review")
        elif name=="opportunities":
            seen=set()
            for i,item in enumerate(value):
                require(item,["opportunity_id","entity_id","title","problem_statement","solution_options","verification_status","evidence_ids"],f"opportunities[{i}]")
                if item.get("opportunity_id") in seen: ERRORS.append(f"opportunities[{i}]: duplicate opportunity_id {item.get('opportunity_id')}")
                seen.add(item.get("opportunity_id"))
    config=load("dashboard_config")
    if not isinstance(config,dict): ERRORS.append("dashboard_config.json must be an object")
    rules_version=load("rules_version_register")
    if not isinstance(rules_version,dict): ERRORS.append("rules_version_register.json must be an object")
    elif rules_version.get("authoritative_department_count") is not None: ERRORS.append("rules_version_register must not assert an authoritative department count before GAD reconciliation")
    pending_rules=load("rules_version_register")
    if not isinstance(pending_rules,dict) or len(pending_rules.get("cabinet_approvals_pending_publication",[]))<2:
        ERRORS.append("rules_version_register must retain the two 17 Mar 2026 cabinet approvals pending publication")
    duplicate_audit=load("igod_duplicate_audit") or []
    memberships_for_audit=load("igod_directory_memberships") or []
    if len(duplicate_audit)!=1: ERRORS.append("expected one IGOD duplicate audit record")
    elif duplicate_audit[0].get("raw_membership_count")!=len(memberships_for_audit): ERRORS.append("IGOD duplicate audit raw count does not match raw membership dataset")
    category_rows=load("igod_category_observations") or []
    if len(category_rows)!=11: ERRORS.append("expected 11 IGOD category observations including departments and districts")
    memberships=load("igod_directory_memberships") or []
    expected_memberships=sum(x.get("captured_named_entries",0) for x in category_rows if x.get("category_code") not in ("departments","districts"))
    if len(memberships)!=expected_memberships: ERRORS.append(f"IGOD membership rows {len(memberships)} do not match captured named-entry total {expected_memberships}")
    districts=load("district_directory_candidates") or []
    if len(districts)!=55: ERRORS.append("expected 55 district candidates from the official MP District Portal")
    if len({x.get("state_portal_position") for x in districts})!=55: ERRORS.append("expected 55 unique state portal district positions")
    if sum(1 for x in districts if x.get("igod_crosscheck",{}).get("present_in_first_25_igod_records"))!=25: ERRORS.append("expected 25 district names cross-checked against IGOD's first visible group")
    divisions=load("division_directory_candidates") or []
    if len(divisions)!=10: ERRORS.append("expected 10 divisions from the official MP District Portal")
    if len({x.get("division_portal_url") for x in divisions})!=10: ERRORS.append("expected 10 unique division portal URLs")
    division_ids={x.get("division_candidate_id") for x in divisions}
    district_ids={x.get("district_candidate_id") for x in districts}
    rels=load("district_division_relationships") or []
    if len(rels)!=55: ERRORS.append("expected 55 district-to-division relationship candidates")
    if len({x.get("district_candidate_id") for x in rels})!=55: ERRORS.append("every district must appear once in the district-to-division relationship dataset")
    district_by_id={x.get("district_candidate_id"):x for x in districts}
    division_by_id={x.get("division_candidate_id"):x for x in divisions}
    source_ids={x.get("source_id") for x in (load("sources") or [])}
    claim_ids={x.get("claim_id") for x in (load("evidence_claims") or [])}
    for i,item in enumerate(rels):
        district_id=item.get("district_candidate_id")
        candidate_division_id=item.get("candidate_parent_division_id")
        parent_division_id=item.get("parent_division_id")
        if district_id not in district_ids: ERRORS.append(f"district_division_relationships[{i}]: unknown district id")
        if candidate_division_id not in division_ids: ERRORS.append(f"district_division_relationships[{i}]: unknown candidate division id")
        if parent_division_id is not None and parent_division_id not in division_ids: ERRORS.append(f"district_division_relationships[{i}]: unknown assigned parent division id")
        district=district_by_id.get(district_id)
        division=division_by_id.get(candidate_division_id)
        if district and item.get("district_name")!=district.get("display_name"): ERRORS.append(f"district_division_relationships[{i}]: district name does not match district registry")
        if division and item.get("division_name")!=division.get("display_name"): ERRORS.append(f"district_division_relationships[{i}]: division name does not match division registry")
        if item.get("source_id") not in source_ids: ERRORS.append(f"district_division_relationships[{i}]: primary source id is not registered")
        if item.get("source_evidence_id") not in claim_ids: ERRORS.append(f"district_division_relationships[{i}]: primary evidence claim id is not registered")
        for source_id in item.get("supporting_source_ids",[]):
            if source_id not in source_ids: ERRORS.append(f"district_division_relationships[{i}]: supporting source id is not registered")
        for claim_id in item.get("supporting_evidence_ids",[]):
            if claim_id not in claim_ids: ERRORS.append(f"district_division_relationships[{i}]: supporting evidence claim id is not registered")
        if parent_division_id is not None:
            if parent_division_id!=candidate_division_id: ERRORS.append(f"district_division_relationships[{i}]: assigned parent must match the candidate division")
            if district and district.get("parent_division_id")!=parent_division_id: ERRORS.append(f"district_division_relationships[{i}]: district registry parent does not match relationship registry")
            if item.get("verification_status") not in ("officially_reported","verified"): ERRORS.append(f"district_division_relationships[{i}]: assigned parent requires an officially reported or verified evidence status")
            if item.get("relationship_status") not in ("source_linked_candidate","verified"): ERRORS.append(f"district_division_relationships[{i}]: assigned parent requires a source-linked or verified relationship status")
        else:
            if district and district.get("parent_division_id") is not None: ERRORS.append(f"district_division_relationships[{i}]: unassigned relationship conflicts with district registry parent")
            if item.get("verification_status") not in ("contradictory","pending"): ERRORS.append(f"district_division_relationships[{i}]: unassigned parent must remain contradictory or pending")
            if item.get("relationship_status") not in ("source_conflict_pending_primary_order","pending"): ERRORS.append(f"district_division_relationships[{i}]: unassigned parent must retain a conflict or pending status")
    if sum(1 for x in rels if x.get("parent_division_id") is not None)+sum(1 for x in rels if x.get("parent_division_id") is None)!=len(rels):
        ERRORS.append("district parent assignment states must account for every relationship row")
    category_by_code={x.get("category_code"):x for x in category_rows}
    expected={"directorates":15,"attached":4,"commissions":7,"statutory":9,"boards":25,"psus":7,"academies":24,"schemes":15,"others":40,"districts":55}
    for code,total in expected.items():
        row=category_by_code.get(code)
        if not row or row.get("result_count")!=total: ERRORS.append(f"IGOD category {code} expected {total} directory results")
    if category_by_code.get("others",{}).get("captured_named_entries")!=30: ERRORS.append("Others category must retain partial visible capture count 30/40")
    if category_by_code.get("districts",{}).get("captured_named_entries")!=25: ERRORS.append("Districts category must retain partial visible capture count 25/55")
    admin_units=load("administrative_unit_candidates") or []
    if len(admin_units)!=24: ERRORS.append("Indore pilot must retain 24 source-listed administrative-unit candidates")
    if sum(1 for x in admin_units if x.get("unit_type")=="revenue_tehsil")!=10: ERRORS.append("Indore pilot must preserve 10 older tehsil names as candidates")
    if sum(1 for x in admin_units if x.get("unit_type")=="revenue_subdivision")!=10: ERRORS.append("Indore pilot must preserve 10 subdivision names")
    if sum(1 for x in admin_units if x.get("unit_type")=="development_block")!=4: ERRORS.append("Indore pilot must preserve 4 development-block names")
    name_crosswalk=load("administrative_unit_name_crosswalk") or []
    if len(name_crosswalk)!=10: ERRORS.append("Indore name-only tehsil/subdivision crosswalk must contain 10 candidates")
    if any(x.get("parent_link_created") is not False for x in name_crosswalk): ERRORS.append("Indore name match candidates must not create parent/equivalence links")
    unit_flags=load("administrative_unit_data_quality_flags") or []
    if len(unit_flags)!=14: ERRORS.append("Indore pilot must keep fourteen explicit source-quality flags")
    required_indore_flags={"DQ-INDORE-TEHSIL-COUNT-CONFLICT","DQ-INDORE-GAZETTE-ORIGINAL-PDF-UNVERIFIED","DQ-INDORE-TEHSIL-DHAARANADHIKAR-PDF-COVERAGE"}
    if not required_indore_flags.issubset({x.get("flag_id") for x in unit_flags}): ERRORS.append("Indore Gazette and partial Dhaaranadhikar PDF coverage flags missing")
    summary_flags=load("indore_admin_pilot_summary")
    if not isinstance(summary_flags,dict) or summary_flags.get("open_flags")!=len(unit_flags) or summary_flags.get("data_quality",{}).get("open_flags")!=len(unit_flags): ERRORS.append("Indore summary open flag counts must match the data-quality register")

    if not any(x.get("flag_id")=="DQ-INDORE-TEHSIL-COUNT-CONFLICT" for x in unit_flags): ERRORS.append("Indore tehsil count conflict must remain flagged")
    lgd_sources=[x for x in (load("sources") or []) if x.get("source_id")=="SRC-LGD-MAIN"]
    if len(lgd_sources)!=1 or lgd_sources[0].get("enabled") is not False: ERRORS.append("LGD source must be registered and remain manual/disabled pending access review")
    systems=load("digital_system_observations") or []
    required_system_observations={"SYSOBS-INDORE-GIS-2026","SYSOBS-INDORE-EOFFICE-RESOURCES-2026","SYSOBS-EVIDHAN-SABHA-2025"}
    if not required_system_observations.issubset({x.get("system_observation_id") for x in systems}): ERRORS.append("expected Indore GIS, eOffice and e-VidhanSabha public system observations")
    eoffice_system=next((x for x in systems if x.get("system_name")=="eOffice (district resource catalogue)"),{})
    if eoffice_system.get("manual_review_status")!="historical_published_manual_content_reviewed" or eoffice_system.get("sensitive_examples_excluded") is not True: ERRORS.append("eOffice manuals must be marked historical and sensitive example values excluded")
    if any(x.get("employee_workflow_usage")!="not_verified" or x.get("department_integrations")!="not_verified" for x in systems): ERRORS.append("public descriptions cannot establish internal employee usage or integrations")
    required_statewide_systems={"SYSOBS-MP-EUTTAR-2026-09","SYSOBS-MP-CS-OFFICE-MIS-2026-09","SYSOBS-MP-ECABINET-2026-09","SYSOBS-MP-CM-DASHBOARD-2026-09"}
    if not required_statewide_systems.issubset({x.get("system_observation_id") for x in systems}): ERRORS.append("four NIC September 2026 statewide systems missing")
    if any(x.get("owner_entity_candidate_id") is not None or x.get("owner_entity_mapping_status")!="not_resolved_to_canonical_owner" for x in systems if x.get("system_observation_id") in required_statewide_systems): ERRORS.append("do not invent canonical owner entity mapping for statewide NIC systems")
    if any(x.get("current_dec_2026_status")!="not_verified" for x in (load("system_coverage_observations") or []) if x.get("statement_status")=="official_nic_state_profile_september_2026"): ERRORS.append("September NIC observations must remain unverified for Dec 2026")
    roles=load("role_family_observations") or []
    if len(roles)!=3: ERRORS.append("expected three Indore role-family aggregate observations")
    expected_roles={"Sub-Divisional Magistrate (SDM)":10,"Tehsildar":10,"Chief Executive Officer, Janpad Panchayat":4}
    if {x.get("role_family"):x.get("directory_entry_count") for x in roles}!=expected_roles: ERRORS.append("Indore role-family directory counts do not match expected role aggregates")
    if any(x.get("personal_data_stored") is not False or x.get("not_workforce_strength") is not True for x in roles): ERRORS.append("role-family observations must exclude personal data and remain distinct from workforce strength")
    process_surfaces=load("process_surface_observations") or []
    if len(process_surfaces)!=9: ERRORS.append("expected nine eOffice process-surface research candidates")
    if any(x.get("candidate_status")!="research_candidate_only" for x in process_surfaces): ERRORS.append("eOffice resource topics must not be promoted to verified opportunities")
    source_ids={x.get("source_id") for x in (load("sources") or [])}
    claim_ids={x.get("claim_id") for x in (load("evidence_claims") or [])}
    for i,item in enumerate(process_surfaces):
        if any(s not in source_ids for s in item.get("manual_source_ids",[])): ERRORS.append(f"process_surface_observations[{i}]: manual source reference missing")
        if any(c not in claim_ids for c in item.get("manual_claim_ids",[])): ERRORS.append(f"process_surface_observations[{i}]: manual evidence claim missing")
    if not any(x.get("flag_id")=="DQ-INDORE-EOFFICE-SENSITIVE-EXAMPLES" for x in unit_flags): ERRORS.append("sensitive legacy eOffice examples must remain excluded and flagged")
    role_map=load("process_role_responsibility_map") or []
    if len(role_map)!=8: ERRORS.append("expected eight historical eOffice role-responsibility observations")
    if any(x.get("person_data_stored") is not False or x.get("current_local_assignment")!="not_verified" for x in role_map): ERRORS.append("historical role map must exclude people data and remain current-assignment pending")
    readiness=load("implementation_readiness_requirements") or []
    if len(readiness)!=19: ERRORS.append("expected 19 historical eOffice implementation-readiness requirements")
    if any(x.get("current_indore_execution")!="not_verified" for x in readiness): ERRORS.append("historical checklist must not be represented as current local implementation")
    if any(x.get("requirement_id","").startswith("IT-") and x.get("verification_status")!="historical_specification_not_currently_approved" for x in readiness): ERRORS.append("legacy IT requirements must not be current procurement baseline")
    product_suite=load("eoffice_product_suite_reference") or []
    if len(product_suite)!=7: ERRORS.append("expected seven generic eOffice product suite modules")
    if any(x.get("deployment_status_indore")!="not_verified" or x.get("deployment_status_statewide")!="not_verified" for x in product_suite): ERRORS.append("generic eOffice modules must not be marked deployed without evidence")
    if not any(x.get("flag_id")=="DQ-INDORE-EOFFICE-PENDENCY-STATE-SEMANTICS" for x in unit_flags): ERRORS.append("parked-file pendency KPI caveat must remain flagged")
    summary=load("indore_admin_pilot_summary")
    if not isinstance(summary,dict) or summary.get("data_quality",{}).get("confirmed_current_tehsil_count") is not None: ERRORS.append("Indore pilot summary must not invent a current tehsil count")
    structure_obs=load("administrative_structure_observations") or []
    if len(structure_obs)!=1: ERRORS.append("expected one Indore 2021 official administrative structure observation")
    known_sources={x.get("source_id") for x in (load("sources") or [])}
    known_claims={x.get("claim_id") for x in (load("evidence_claims") or [])}
    historical_roles=load("historical_role_structure_observations") or []
    if len(historical_roles)!=5: ERRORS.append("expected five historical Indore administrative role-family observations")
    if any(x.get("current_assignment")!="not_verified" or x.get("personal_data_stored") is not False for x in historical_roles): ERRORS.append("historical Indore role structure must not claim current assignments or store personal data")
    for i,item in enumerate(historical_roles):
        if item.get("source_id") not in known_sources: ERRORS.append(f"historical_role_structure_observations[{i}]: source missing")
        if item.get("source_claim_id") not in known_claims: ERRORS.append(f"historical_role_structure_observations[{i}]: claim missing")
    structure=structure_obs[0] if structure_obs else {}
    if structure.get("current_dec_2026_status")!="not_verified": ERRORS.append("Indore 2021 organization structure must remain historical")
    indore_summary=load("indore_admin_pilot_summary")
    if not isinstance(indore_summary,dict) or indore_summary.get("latest_published_revenue_tehsil_count")!=10 or indore_summary.get("latest_published_revenue_tehsil_count_as_of")!="2026-10-16": ERRORS.append("best-supported Indore ten-tehsil roster should be corroborated by the directory updated 16 Oct 2026")
    if indore_summary.get("legally_verified_current_revenue_tehsil_count") is not None or indore_summary.get("legally_verified_current_tehsil_roster") is not False: ERRORS.append("legal final sign-off must remain pending the original Government Press Gazette PDF")
    if indore_summary.get("best_supported_operational_revenue_tehsil_count")!=10 or indore_summary.get("gazette_notified_new_tehsil_count")!=5 or indore_summary.get("gazette_effective_from")!="2019-01-01": ERRORS.append("Indore Gazette and current roster reconciliation fields mismatch")
    if indore_summary.get("gazette_original_government_press_pdf_retrieved") is not False: ERRORS.append("do not claim the original Government Press Gazette PDF was retrieved")
    if indore_summary.get("gazette_jurisdiction_schedule_rows")!=10 or indore_summary.get("gazette_new_tehsil_schedule_rows")!=5 or indore_summary.get("gazette_preexisting_tehsil_limit_change_rows")!=5: ERRORS.append("Indore Gazette ten-row jurisdiction schedule summary mismatch")
    if indore_summary.get("gazette_incoming_ric_ph_component_rows")!=14 or indore_summary.get("gazette_transferred_patwari_halkas")!=83 or indore_summary.get("gazette_transferred_villages")!=161: ERRORS.append("Indore Gazette 14-component / 83-PH / 161-village schedule totals mismatch")
    if indore_summary.get("revenue_department_page_ri_circle_count")!=46 or indore_summary.get("revenue_department_page_patwari_halka_count")!=335 or indore_summary.get("revenue_department_page_last_updated")!="2022-02-25": ERRORS.append("Indore Revenue Department 46 RI Circle / 335 PH snapshot must retain its 25 Feb 2022 date")
    if indore_summary.get("tehsil_wise_dhaaranadhikar_pdf_listing_count")!=8 or indore_summary.get("tehsil_wise_dhaaranadhikar_pdf_listing_expected")!=10 or indore_summary.get("tehsil_wise_dhaaranadhikar_page_last_updated")!="2021-10-04": ERRORS.append("Indore Dhaaranadhikar PDF directory must retain the dated 8-of-10 partial coverage status")
    policy_controls=load("statewide_policy_control_observations") or []
    expected_policy_ids={
        "POL-MP-EOFFICE-ESIGN-2025-02-14",
        "POL-MP-EOFFICE-ROLLOUT-2025-01-09",
        "POL-MP-EOFFICE-DISTRICT-DIVISION-ORDER-2025-01-16",
        "POL-INDORE-EOFFICE-ROLLOUT-PREPARATION-2025-03-16",
        "POL-MP-GAD-EOFFICE-MINISTRY-STEERING-COMMITTEE-2025-06-02",
        "POL-MP-GAD-EOFFICE-HOD-DISTRICT-DIVISION-2025-06-11",
        "POL-MP-GAD-EOFFICE-DISTRICT-DIVISION-2025-07-02",
        "POL-MP-CCA-RULE14-7-VIDEO-CONFERENCE-2026-03-09",
        "POL-MP-CCA-RULE30-SERVICE-MODES-2026-03-09",
        "POL-MP-CCA-RULE30A-DEPARTMENT-PORTAL-2026-03-09",
        "POL-MP-DE-PORTAL-IMPLEMENTATION-2024-04-30",
        "POL-MP-DE-RULE10-ONLINE-SCN-INDEX-2023-07-14"
    }
    if {x.get("observation_id") for x in policy_controls} != expected_policy_ids: ERRORS.append("statewide policy control observations must match the twelve source-linked eOffice, CCA and departmental-enquiry portal records")
    known_sources={x.get("source_id") for x in (load("sources") or [])}
    known_claims={x.get("claim_id") for x in (load("evidence_claims") or [])}
    for i,item in enumerate(policy_controls):
        if item.get("source_id") not in known_sources: ERRORS.append(f"statewide_policy_control_observations[{i}]: source reference missing")
        if any(c not in known_claims for c in item.get("claim_ids",[])): ERRORS.append(f"statewide_policy_control_observations[{i}]: evidence claim reference missing")
    esign=next((x for x in policy_controls if x.get("observation_id")=="POL-MP-EOFFICE-ESIGN-2025-02-14"),None)
    if not esign or esign.get("current_compliance_status")!="not_verified" or esign.get("ai_signing_allowed") is not False: ERRORS.append("primary GAD eSign mandate or its AI restrictions missing")
    if not any(x.get("observation_id")=="POL-INDORE-EOFFICE-ROLLOUT-PREPARATION-2025-03-16" and x.get("implementation_status")=="secondary_report_only_planned_go_live_not_verified" for x in policy_controls): ERRORS.append("Indore local rollout report must remain secondary and unverified")
    if not any(x.get("observation_id")=="POL-MP-EOFFICE-DISTRICT-DIVISION-ORDER-2025-01-16" and x.get("implementation_status")=="content_not_retrieved" for x in policy_controls): ERRORS.append("Jan 16 GAD order must remain content-unread until original is obtained")
    coverage=load("system_coverage_observations") or []
    required_coverage_observations={"SYS-COVERAGE-MP-EOFFICE-2026-02-23","SYS-COVERAGE-MP-KMS-2026-02-23","SYS-COVERAGE-MP-SPARROW-2026-02-23","SYS-COVERAGE-EVIDHAN-SABHA-NIC-2025-07"}
    if not required_coverage_observations.issubset({x.get("observation_id") for x in coverage}): ERRORS.append("expected eOffice, KMS, SPARROW and e-VidhanSabha dated coverage observations")
    known_source_ids={x.get("source_id") for x in (load("sources") or [])}
    known_claim_ids={x.get("claim_id") for x in (load("evidence_claims") or [])}
    for i,item in enumerate(coverage):
        if item.get("source_id") not in known_source_ids: ERRORS.append(f"system_coverage_observations[{i}]: missing source reference")
        if item.get("claim_id") not in known_claim_ids: ERRORS.append(f"system_coverage_observations[{i}]: missing claim reference")
    eoffice_snapshot=next((x for x in coverage if x.get("system_name")=="NIC eOffice / eFile"),{})
    eoffice_metrics={x.get("metric"):x.get("value") for x in eoffice_snapshot.get("metric_values",[])}
    if eoffice_metrics.get("Mantralaya departments with eOffice/eFile")!=56 or eoffice_metrics.get("Heads of Departments with eOffice/eFile")!=276 or eoffice_metrics.get("Divisions with eOffice/eFile")!=10 or eoffice_metrics.get("Districts with eOffice/eFile")!=55: ERRORS.append("eOffice statewide Feb 2026 snapshot metrics mismatch")
    kms_snapshot=next((x for x in coverage if x.get("system_name")=="NIC eOffice KMS"),{})
    if not any(x.get("metric")=="Departments with KMS digitisation/upload reported" and x.get("value")==41 for x in kms_snapshot.get("metric_values",[])): ERRORS.append("KMS statewide 41-department snapshot missing")
    sparrow_snapshot=next((x for x in coverage if x.get("system_name")=="SPARROW / APAR online"),{})
    if not any(x.get("metric")=="Departments using SPARROW" and x.get("value")==26 for x in sparrow_snapshot.get("metric_values",[])): ERRORS.append("SPARROW statewide 26-department snapshot missing")
    hypotheses=load("opportunity_hypotheses") or []
    if len(hypotheses)!=5: ERRORS.append("expected five Indore eOffice discovery hypotheses")
    known_source_ids={x.get("source_id") for x in (load("sources") or [])}
    known_claim_ids={x.get("claim_id") for x in (load("evidence_claims") or [])}
    known_process_ids={x.get("process_observation_id") for x in (load("process_surface_observations") or [])}
    for i,item in enumerate(hypotheses):
        if any(x not in known_source_ids for x in item.get("source_ids",[])): ERRORS.append(f"opportunity_hypotheses[{i}]: missing source reference")
        if any(x not in known_claim_ids for x in item.get("evidence_ids",[])): ERRORS.append(f"opportunity_hypotheses[{i}]: missing evidence claim reference")
        if any(x not in known_process_ids for x in item.get("process_ids",[])): ERRORS.append(f"opportunity_hypotheses[{i}]: missing process reference")
    summary=load("indore_admin_pilot_summary")
    if not isinstance(summary,dict): ERRORS.append("indore_admin_pilot_summary.json must be an object")
    else:
        if summary.get("opportunity_hypothesis_count")!=5: ERRORS.append("Indore summary must report five discovery hypotheses")
        if summary.get("approved_opportunity_count")!=0: ERRORS.append("no hypothesis has been approved as a verified opportunity")
        if summary.get("confirmed_workflow_gap_count")!=0: ERRORS.append("no workflow gap has been confirmed yet")
        if summary.get("hypotheses_are_discovery_only") is not True: ERRORS.append("Indore hypotheses must remain discovery-only")
    igod_disclaimer=next((x for x in (load("evidence_claims") or []) if x.get("claim_id")=="CLM-IGOD-DIRECTORY-SCOPE-DISCLAIMER-2026"),None)
    if not igod_disclaimer or "not be construed as a statement of law" not in igod_disclaimer.get("claim_text",""): ERRORS.append("IGOD non-legal-use disclaimer must remain in evidence register")
    nav_summary=load("navigation_crosswalk_summary")

    if not isinstance(nav_summary,dict): ERRORS.append("navigation_crosswalk_summary.json must be an object")
    else:
        if nav_summary.get("observed_link_count") != 47: ERRORS.append("navigation crosswalk expected 47 observed MP portal links")
        if nav_summary.get("crosswalk_record_count") != 47: ERRORS.append("navigation crosswalk must contain 47 portal rows")
        if nav_summary.get("target_selector_count") != 56: ERRORS.append("navigation crosswalk selector comparison must preserve 56 e-Service labels")
        if nav_summary.get("unmatched_count") != 9: ERRORS.append("navigation crosswalk currently expects 9 unmatched selector entries")
        if not nav_summary.get("unmatched_interpretation"): ERRORS.append("navigation crosswalk must explain unmatched entries are not proof of non-existence")
    navigation=load("navigation_crosswalk") or []
    selector_ids={x.get("entity_id") for x in (load("departments") or [])}
    for i,item in enumerate(navigation):
        if item.get("eservice_candidate_entity_id") not in selector_ids: ERRORS.append(f"navigation_crosswalk[{i}]: target is not an e-Service selector candidate")
    reconciliation=load("registry_reconciliation")
    if not isinstance(reconciliation,dict): ERRORS.append("registry_reconciliation.json must be an object")
    elif reconciliation.get("authoritative_master_department_count") is not None: ERRORS.append("authoritative department count must remain null until GAD reconciliation completes")
    crosswalk=load("entity_crosswalk")
    departments=load("departments") or []
    entities=load("entities") or []
    if isinstance(crosswalk,list):
        department_ids={x.get("entity_id") for x in departments}
        entity_ids={x.get("entity_id") for x in entities}
        for i,item in enumerate(crosswalk):
            if item.get("source_entity_id") not in department_ids: ERRORS.append(f"entity_crosswalk[{i}]: source entity is missing from departments.json")
            if item.get("canonical_entity_id") not in entity_ids: ERRORS.append(f"entity_crosswalk[{i}]: canonical target is missing from entities.json")
    schedule_crosswalk=load("department_schedule_registry_crosswalk") or []
    selector_rows=load("departments") or []
    selector_ids={x.get("entity_id") for x in selector_rows}
    entity_ids={x.get("entity_id") for x in (load("entities") or [])}
    matrix=[x for x in (load("legal_function_allocation_matrix") or []) if str(x.get("gazette_number"))=="369"]
    matrix_by_id={x.get("department_candidate_id"):x for x in matrix}
    if len(selector_rows)!=56: ERRORS.append("partial department registry crosswalk expects 56 e-Service selector labels")
    if len(schedule_crosswalk)!=56: ERRORS.append("department Schedule registry crosswalk must contain one row per 56 selector labels")
    if {x.get("source_entity_id") for x in schedule_crosswalk}!=selector_ids: ERRORS.append("department Schedule crosswalk must cover all and only the 56 selector candidates")
    direct=[x for x in schedule_crosswalk if x.get("relationship_type")=="schedule_heading_observed_direct_match"]
    if len(matrix)!=48 or len(matrix_by_id)!=48: ERRORS.append("Gazette No.369 matrix must retain 48 unique amendment clauses/headings")
    if len(direct)!=47: ERRORS.append("expected 47 direct selector-to-No.369 candidate matches")
    for item in direct:
        m=matrix_by_id.get(item.get("source_entity_id"))
        if not m or item.get("canonical_entity_id")!=item.get("source_entity_id") or item.get("schedule_clause_number")!=m.get("clause_number"): ERRORS.append("direct Schedule crosswalk identity/clause mismatch: "+str(item.get("source_entity_id")))
    if not set(matrix_by_id).issubset(entity_ids): ERRORS.append("all 48 No.369 Schedule candidate identities must exist in entities.json")
    phme_aliases=[x for x in schedule_crosswalk if x.get("relationship_type")=="legacy_alias_merged_into_canonical"]
    if {x.get("source_entity_id") for x in phme_aliases}!={"MP-DEPT-HEALTH_FAMILY","MP-DEPT-MEDICAL_ED"} or any(x.get("canonical_entity_id")!="MP-DEPT-HEALTH_MEDICAL" for x in phme_aliases): ERRORS.append("PHME legacy selector labels must crosswalk to one canonical candidate")
    if len(phme_aliases)!=2: ERRORS.append("expected two legacy selector aliases for PHME")
    extra_headings=[x for x in schedule_crosswalk if x.get("relationship_type")=="additional_schedule_heading_observed"]
    if {x.get("source_entity_id") for x in extra_headings}!={"MP-DEPT-ENERGY","MP-DEPT-BGTRR","MP-DEPT-PARLIAMENTARY"}: ERRORS.append("Energy, BGTRR and Parliamentary Affairs No.280/317/157 heading evidence must remain separate")
    animal=next((x for x in schedule_crosswalk if x.get("source_entity_id")=="MP-DEPT-ANIMAL_HUSBANDRY"),{})
    if animal.get("relationship_type")!="historical_schedule_heading_candidate" or animal.get("verification_status")!="secondary" or animal.get("effective_from") is not None: ERRORS.append("Animal Husbandry 2024 Schedule heading and pending 2026 rename must remain distinct")
    unmatched={x.get("source_entity_id") for x in schedule_crosswalk if x.get("relationship_type")=="unmatched_in_reviewed_amendment_ledger"}
    if unmatched!={"MP-DEPT-FOREST","MP-DEPT-PANCHAYAT_RURAL"}: ERRORS.append("Forest/Panchayat unmatched status must remain bounded to reviewed amendment ledger, not absence")
    personnel=next((x for x in schedule_crosswalk if x.get("source_entity_id")=="MP-DEPT-GAD_PERSONNEL"),{})
    if personnel.get("canonical_entity_id") is not None or personnel.get("relationship_type")!="possible_functional_unit_not_separate_department": ERRORS.append("GAD Personnel selector entry must not become a separate department entity")
    partial=(load("registry_reconciliation") or {}).get("partial_schedule_identity_reconciliation",{})
    counts=partial.get("selector_crosswalk",{})
    if counts.get("crosswalk_records")!=56 or counts.get("no369_direct_label_matches")!=47 or counts.get("distinct_schedule_heading_candidates_observed_across_reviewed_instruments")!=52: ERRORS.append("registry reconciliation partial crosswalk counts do not match the evidence registry")
    if partial.get("authoritative_master_department_count") is not None or (load("registry_reconciliation") or {}).get("authoritative_master_department_count") is not None: ERRORS.append("partial Schedule reconciliation must never populate the authoritative department master count")
    portal_source=next((x for x in (load("sources") or []) if x.get("source_id")=="SRC-MP-GOVTPRESS-GAZETTE-SEARCH-PORTAL"),{})
    portal_claim=next((x for x in (load("evidence_claims") or []) if x.get("claim_id")=="CLM-MP-GOVTPRESS-GAZETTE-PORTAL-OBSERVED-2026-12-24"),{})
    if not portal_source or portal_source.get("enabled") is not False or portal_source.get("monitoring_mode")!="manual_review_only" or portal_source.get("terms_review_status")!="pending_manual_review": ERRORS.append("official Government Press search portal must remain manual-review-only and disabled")
    if not portal_claim or portal_claim.get("individual_gazette_pdf_retrieved") is not False or portal_claim.get("unattended_access_permission_established") is not False: ERRORS.append("official Gazette portal claim must not imply individual PDF retrieval or automated access permission")
    if ERRORS:
        print("VALIDATION FAILED"); [print("- "+e) for e in ERRORS]; return 1
    print(f"VALIDATION PASSED | registered sources: {len(load('sources'))} | no fabricated entity/tender/opportunity totals")
    return 0
if __name__=="__main__": raise SystemExit(main())
