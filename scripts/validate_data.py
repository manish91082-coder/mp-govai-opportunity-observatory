#!/usr/bin/env python3
"""Validate core Observatory datasets using the Python standard library."""
from __future__ import annotations
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
ARRAY_FILES=["departments","entities","relationships","offices","workforce_aggregates","systems","vendors_public","processes","opportunities","solution_options","evidence_claims","tenders","tender_documents","scan_runs","changelog","sources","directory_observations","entity_crosswalk","organizational_observations","navigation_crosswalk"]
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
        if name=="sources":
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
                if item.get("classification_status") == "merged_into_canonical_entity" and not item.get("canonical_entity_id"): ERRORS.append(f"departments[{i}]: merged alias needs canonical_entity_id")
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
        elif name=="tenders":
            seen=set()
            for i,item in enumerate(value):
                require(item,["tender_id","title","current_status","verification_status","official_portal_url","last_verified_at"],f"tenders[{i}]")
                if item.get("tender_id") in seen: ERRORS.append(f"tenders[{i}]: duplicate tender_id {item.get('tender_id')}")
                seen.add(item.get("tender_id"))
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
    if ERRORS:
        print("VALIDATION FAILED"); [print("- "+e) for e in ERRORS]; return 1
    print(f"VALIDATION PASSED | registered sources: {len(load('sources'))} | no fabricated entity/tender/opportunity totals")
    return 0
if __name__=="__main__": raise SystemExit(main())
