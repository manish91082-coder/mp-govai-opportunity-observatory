#!/usr/bin/env python3
"""Validate core Observatory datasets using the Python standard library."""
from __future__ import annotations
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
ARRAY_FILES=["departments","entities","relationships","offices","workforce_aggregates","systems","vendors_public","processes","opportunities","solution_options","evidence_claims","tenders","tender_documents","scan_runs","changelog","sources"]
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
        elif name=="entities":
            seen=set()
            for i,item in enumerate(value):
                require(item,["entity_id","name","entity_type","verification_status","evidence_ids","last_reviewed_at"],f"entities[{i}]")
                if item.get("entity_id") in seen: ERRORS.append(f"entities[{i}]: duplicate entity_id {item.get('entity_id')}")
                seen.add(item.get("entity_id"))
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
    if ERRORS:
        print("VALIDATION FAILED"); [print("- "+e) for e in ERRORS]; return 1
    print(f"VALIDATION PASSED | registered sources: {len(load('sources'))} | no fabricated entity/tender/opportunity totals")
    return 0
if __name__=="__main__": raise SystemExit(main())
