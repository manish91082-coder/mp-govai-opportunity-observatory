"""Deterministic public discovery review queue. No network, DB, or publication.
Callers supply exact owner-admitted structured public observations, not scraped pages.
"""
from __future__ import annotations
import hashlib, json, re
from datetime import datetime, timezone, timedelta
from zoneinfo import ZoneInfo
from urllib.parse import urlsplit, parse_qsl, quote, unquote, urlencode
import unicodedata
IST=ZoneInfo("Asia/Kolkata")
KINDS={"TENDER","OPPORTUNITY_SIGNAL"}
TERMINAL={"CANCELLED","AWARDED","CLOSED","EXPIRED"}
STATES={"OPEN","CANCELLED","AWARDED","CLOSED","EXPIRED","UNKNOWN","SUSPENDED"}
HEX=re.compile(r"^[0-9a-f]{64}$")
SAFE_ID=re.compile(r"^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,127}$")
def digest(value):
    return hashlib.sha256(json.dumps(value,ensure_ascii=True,sort_keys=True,separators=(",",":"),allow_nan=False).encode()).hexdigest()
def aware(s):
    if not isinstance(s,str) or len(s)>40: return None
    try:
        d=datetime.fromisoformat(s.replace("Z","+00:00"))
        return d if d.tzinfo is not None and d.utcoffset() is not None else None
    except ValueError: return None
def safe_text(s,n):
    if not isinstance(s,str): return False
    try: return 0<len(s.encode("utf-8","strict"))<=n and not any(unicodedata.category(c).startswith("C") for c in s)
    except UnicodeError: return False
def id_ok(s): return isinstance(s,str) and SAFE_ID.fullmatch(s) is not None
def hash_ok(s): return isinstance(s,str) and HEX.fullmatch(s) is not None
def exact_url(u,host,query_keys=()):
    if not safe_text(u,2048) or not isinstance(host,str): return False
    if not re.fullmatch(r"[a-z0-9.-]+",host) or host.startswith(".") or ".." in host: return False
    if not isinstance(query_keys,(list,tuple)) or len(query_keys)>8 or any(not isinstance(k,str) or not re.fullmatch(r"[a-z][a-z0-9_]{0,31}",k) or re.search(r"token|password|secret|key|auth|session|signature|credential|cookie|nonce|api",k,re.I) for k in query_keys) or len(set(query_keys))!=len(query_keys): return False
    try:
        x=urlsplit(u)
        if x.scheme!="https" or x.hostname!=host or x.netloc!=host or x.fragment or x.username or x.password: return False
        if re.search(r"%(?![A-F0-9]{2})",x.path) or re.search(r"%(?:2F|5C|25)",x.path): return False
        decoded=unquote(x.path,encoding="utf-8",errors="strict")
        if not safe_text(decoded,1536) or "\\" in decoded or any(p in {".",".."} for p in decoded.split("/")) or quote(decoded,safe="/-._~")!=x.path: return False
        if not x.query: return u=="https://"+host+x.path
        pairs=parse_qsl(x.query,keep_blank_values=True,strict_parsing=True)
        if len(pairs)>8 or len({k for k,v in pairs})!=len(pairs) or any(k not in query_keys or not re.fullmatch(r"[A-Za-z0-9._~-]{1,48}",v) or re.search(r"token|password|secret|credential|bearer|session",v,re.I) or re.fullmatch(r"[A-Za-z0-9_-]{33,}",v) or v.count(".")>=2 for k,v in pairs): return False
        return u=="https://"+host+x.path+"?"+urlencode(sorted(pairs))
    except (ValueError,UnicodeError,TypeError): return False
def trusted_view(manifest,pin):
    # Admission is supplied by the independent owner-reviewed configuration, NEVER from the capture or receipt.
    # This module cannot authenticate deployment configuration itself; default pin=None is closed.
    if not hash_ok(pin) or not isinstance(manifest,dict) or set(manifest)!={"schema","sources","lifecycle"} or manifest.get("schema")!="GOVAI_TRUSTED_REVIEW_V2" or not isinstance(manifest.get("sources"),dict) or not isinstance(manifest.get("lifecycle"),list) or len(manifest["sources"])>1000 or len(manifest["lifecycle"])>10000: return None
    try: return manifest if digest(manifest)==pin else None
    except (ValueError,TypeError,UnicodeError): return None
def permitted(source,admission,now):
    if not isinstance(source,dict) or source.get("enabled") is not True or source.get("terms_review_status")!="approved": return False
    if not isinstance(admission,dict) or set(admission)!={"source_id","catalog_sha","terms_sha","adapter","approved","expires_at","feed_url","query_keys","official_hosts"}: return False
    expiry=aware(admission["expires_at"])
    hosts=admission["official_hosts"]
    if not isinstance(hosts,list) or hosts!=[source.get("host")]: return False
    try:
        return (admission["source_id"]==source.get("source_id") and admission["catalog_sha"]==digest(source)
                and hash_ok(admission["terms_sha"]) and admission["adapter"]=="PUBLIC_STRUCTURED_EXPORT_V1"
                and admission["approved"] is True and expiry is not None and expiry>now
                and exact_url(admission["feed_url"],source.get("host"),admission["query_keys"]))
    except (ValueError,TypeError,UnicodeError): return False
# Reviewed lifecycle envelope maps exactly to immutable event and authoritative evidence hash.
def tender_payload(row,classification):
    # Deterministic normalized projection; display may only use this exact raw-derived shape.
    return {"reference_number":row.get("reference_number"),"description":row.get("description"),"title":row["title"],"title_hi":row.get("title_hi"),"title_en":row.get("title_en"),"issuer_as_published":row["issuer"],
                             "classification":classification,"source_status_observed":row["source_status"],"original_deadline_observed":row.get("original_deadline"),
                             "revised_deadline_observed":row.get("revised_deadline"),"deadline_kind_observed":"ONLINE_SUBMISSION","hardcopy_deadline_observed":row.get("hardcopy_deadline"),"technical_opening_at_observed":row.get("technical_opening_at"),"verified_lifecycle":False}
RECEIPT_KEYS={"identity_sha","version_sha","official_id","source_id","kind","source_row_sha","source_payload_sha","source_url","technology_verified","mp_scope_verified","authority","verified","status","checked_at","lifecycle_event_at","effective_deadline","deadline_kind","corrigendum_state","official_evidence_sha","corrigendum_evidence_sha"}
def reviewed_receipt(candidate,manifest,pin,now,source_catalog=None):
    view=trusted_view(manifest,pin)
    if not view or not isinstance(candidate,dict) or candidate.get("kind")!="TENDER" or not isinstance(candidate.get("payload"),dict) or candidate["payload"].get("classification")!="TECH_CANDIDATE": return None
    keys=("identity_sha","version_sha","official_id","source_id","kind","source_row_sha","source_payload_sha","source_url")
    if not all(hash_ok(candidate.get(k)) for k in ("identity_sha","version_sha","source_row_sha","source_payload_sha")) or not id_ok(candidate.get("official_id")) or not id_ok(candidate.get("source_id")): return None
    observed=aware(candidate.get("observed_at"))
    if not observed or observed>now or not isinstance(candidate.get("raw_record"),dict): return None
    try:
        if candidate["raw_record"].get("official_id")!=candidate["official_id"] or candidate["raw_record"].get("kind")!="TENDER" or candidate["raw_record"].get("official_url")!=candidate["source_url"] or digest(candidate["raw_record"])!=candidate["source_row_sha"] or digest([candidate["source_id"],"TENDER",candidate["official_id"]])!=candidate["identity_sha"] or digest([candidate["identity_sha"],candidate["raw_record"]])!=candidate["version_sha"]: return None
    except (ValueError,TypeError,UnicodeError): return None
    src=view["sources"].get(candidate["source_id"])
    # Current catalogue is supplied independently by trusted deployment code, not from candidate or receipt.
    source=source_catalog.get(candidate["source_id"]) if isinstance(source_catalog,dict) else None
    if not permitted(source,src,now):return None
    row=candidate["raw_record"]
    allowed={"kind","official_id","official_url","locator","title","issuer","description","reference_number","original_deadline","revised_deadline","hardcopy_deadline","technical_opening_at","source_status","title_hi","title_en"}
    if set(row)-allowed or not safe_text(row.get("title"),1024) or not safe_text(row.get("issuer"),512) or not isinstance(row.get("source_status"),str) or row["source_status"] not in STATES or not safe_text(row.get("locator"),128):return None
    if any(row.get(k) is not None and not safe_text(row[k],2048) for k in ("description","reference_number","title_hi","title_en")) or any(row.get(k) is not None and not aware(row[k]) for k in ("original_deadline","revised_deadline","hardcopy_deadline","technical_opening_at")):return None
    if row.get("locator")!=candidate.get("locator") or candidate["payload"]!=tender_payload(row,"TECH_CANDIDATE"):return None
    if not isinstance(src,dict) or not hash_ok(src.get("terms_sha")) or candidate.get("terms_sha")!=src["terms_sha"] or not isinstance(src.get("official_hosts"),list) or len(src["official_hosts"])!=1 or not exact_url(candidate.get("source_url"),src["official_hosts"][0],src.get("query_keys")): return None
    matched=[]
    for r in view["lifecycle"]:
        if not isinstance(r,dict) or not all(r.get(k)==candidate.get(k) for k in keys): continue
        checked,event_at=aware(r.get("checked_at")),aware(r.get("lifecycle_event_at"))
        if not checked or not event_at or checked<observed or checked>now or event_at>checked: return None
        matched.append((event_at,checked,r))
    if not matched: return None
    # Event publication chronology outranks date of later retrieval of an old notice.
    latest_event=max(x[0] for x in matched);same_event=[(checked,r) for event_at,checked,r in matched if event_at==latest_event]
    try:
        # Same event cannot carry contradictory status/deadline/evidence even with different retrieval dates.
        if len({digest({k:v for k,v in r.items() if k!="checked_at"}) for checked,r in same_event})!=1: return None
    except (ValueError,TypeError,UnicodeError): return None
    latest=max(checked for checked,r in same_event);same=[r for checked,r in same_event if checked==latest];r=same[0]
    def verified_fields(x):
        return (set(x)==RECEIPT_KEYS and x.get("technology_verified") is True and x.get("mp_scope_verified") is True and x.get("authority")=="OFFICIAL_LIFECYCLE_REVIEW" and x.get("verified") is True and x.get("corrigendum_state")=="CHECKED" and hash_ok(x.get("official_evidence_sha")) and hash_ok(x.get("corrigendum_evidence_sha")) and isinstance(x.get("status"),str) and x["status"] in STATES)
    if not verified_fields(r):return None
    if r["status"] not in TERMINAL and any(verified_fields(x) and x.get("status") in TERMINAL and x.get("deadline_kind") in (None,"ONLINE_SUBMISSION") for event,checked,x in matched):return None
    if r["status"]=="OPEN" and r.get("deadline_kind")!="ONLINE_SUBMISSION": return None
    if r["status"] in TERMINAL and r.get("deadline_kind") not in (None,"ONLINE_SUBMISSION"): return None
    return r
def lifecycle_projection(candidate,manifest,pin,now,source_catalog=None):
    r=reviewed_receipt(candidate,manifest,pin,now,source_catalog)
    if not r:return "REVIEW_UNKNOWN"
    if r["status"] in TERMINAL:return "ARCHIVE"
    # Standalone older version may not be activated if a different version claims a terminal state.
    # Only group projection verifies the bound terminal state with its immutable event.
    view=trusted_view(manifest,pin)
    if any(isinstance(x,dict) and x.get("identity_sha")==candidate["identity_sha"] and isinstance(x.get("status"),str) and x.get("status") in TERMINAL and x.get("version_sha")!=candidate["version_sha"] for x in view["lifecycle"]): return "REVIEW_UNKNOWN"
    latest,deadline=aware(r.get("checked_at")),aware(r.get("effective_deadline"))
    if r["status"]!="OPEN" or not deadline or latest.astimezone(IST).date()!=now.astimezone(IST).date() or now-latest>timedelta(hours=24): return "REVIEW_UNKNOWN"
    return "ARCHIVE" if deadline<=now else "ACTIVE"
def latest_lifecycle(events,manifest,pin,now,source_catalog=None):
    groups={}
    for e in events:
        if isinstance(e,dict) and hash_ok(e.get("identity_sha")): groups.setdefault(e["identity_sha"],[]).append(e)
    result={}
    for identity,items in sorted(groups.items()):
        dated=[(aware(e.get("observed_at")),e) for e in items]
        if any(ts is None or ts>now for ts,e in dated): result[identity]="REVIEW_UNKNOWN";continue
        # Any verified official terminal state is terminal for the exact identity. Later retrieval of an older
        # extension cannot resurrect it. A truly reinstated/re-tendered notice needs separate review/new identity.
        receipts=[reviewed_receipt(e,manifest,pin,now,source_catalog) for ts,e in dated]
        terminal_receipts=[r for r in receipts if r is not None and r["status"] in TERMINAL]
        if terminal_receipts:
            terminal_at=max(aware(r["lifecycle_event_at"]) for r in terminal_receipts)
            if any(r is not None and r["status"] not in TERMINAL and aware(r["lifecycle_event_at"])>=terminal_at for r in receipts):
                result[identity]="REVIEW_UNKNOWN";continue
            result[identity]="ARCHIVE";continue
        latest=max(ts for ts,e in dated)
        same=[e for ts,e in dated if ts==latest]
        versions={e.get("version_sha") for e in same if hash_ok(e.get("version_sha"))}
        if len(versions)!=1 or any(not hash_ok(e.get("version_sha")) for e in same): result[identity]="REVIEW_UNKNOWN";continue
        states={lifecycle_projection(e,manifest,pin,now,source_catalog) for e in same}
        result[identity]=next(iter(states)) if len(states)==1 else "REVIEW_UNKNOWN"
    return result
def process(sources,manifest,pin,captures,known_versions,canonical_entity_ids,evidence_entity_map,now,intake):
    if now.tzinfo is None: raise ValueError("aware clock required")
    src={s["source_id"]:s for s in sources if isinstance(s,dict) and id_ok(s.get("source_id"))}
    if len(src)!=len(sources): raise ValueError("invalid or duplicate source id")
    view=trusted_view(manifest,pin);admissions=view["sources"] if view else {}
    result={"schema":"GOVAI_DAILY_REVIEW_V4","as_of_ist":now.astimezone(IST).isoformat(),"network_requests":0,
            "candidate_events":[],"source_receipts":[],"reject_counts":{},"unchanged":0,"canonical_writes":0,"published":False}
    def reject(reason): result["reject_counts"][reason]=result["reject_counts"].get(reason,0)+1
    if len(captures)>5000: raise ValueError("capture cap")
    seen=set(known_versions); by_source={}
    for c in captures:
        if not isinstance(c,dict) or not isinstance(c.get("source_id"),str): reject("CAPTURE_SHAPE");continue
        by_source.setdefault(c["source_id"],[]).append(c)
    for sid,s in sorted(src.items()):
        rows=by_source.pop(sid,[])
        if not permitted(s,admissions.get(sid),now):
            result["source_receipts"].append({"source_id":sid,"status":"DISABLED_OR_NOT_ADMITTED","captures":0});continue
        if not rows:
            result["source_receipts"].append({"source_id":sid,"status":"NO_CAPTURE_NOT_CHECKED","captures":0});continue
        # Bounded current structured captures. A rejected capture never implies no active tenders.
        accepted=0; capture_receipts=[]
        for c in rows[:20]:
            fields={"source_id","feed_url","checked_at","payload_sha","records"}
            checked=aware(c.get("checked_at"))
            records=c.get("records")
            if not isinstance(records,list) or len(records)>1000: reject("CAPTURE_DENIED");continue
            try:
                encoded=json.dumps(records,ensure_ascii=True,sort_keys=True,separators=(",",":"),allow_nan=False).encode()
                if len(encoded)>2_000_000: reject("CAPTURE_LIMIT");continue
                records_sha=hashlib.sha256(encoded).hexdigest()
            except (ValueError,TypeError,UnicodeError): reject("CAPTURE_INVALID_SERIALIZATION");continue
            if (set(c)!=fields or c.get("feed_url")!=admissions[sid]["feed_url"] or not checked or checked>now or
                now-checked>timedelta(hours=24) or not isinstance(records,list) or len(records)>1000 or
                not hash_ok(c.get("payload_sha")) or records_sha!=c["payload_sha"]):
                reject("CAPTURE_DENIED");continue
            accepted+=1
            capture_receipts.append({"checked_at":checked.isoformat(),"structured_records_sha":c["payload_sha"],"record_count":len(records),"status":"REVIEW_ONLY"})
            for row in records:
                if not isinstance(row,dict) or not isinstance(row.get("kind"),str) or row.get("kind") not in KINDS: reject("RECORD_SHAPE");continue
                kind=row["kind"]; key=row.get("official_id"); url=row.get("official_url"); locator=row.get("locator")
                if not id_ok(key) or not exact_url(url,s.get("host"),admissions[sid]["query_keys"]) or not safe_text(locator,128):
                    reject("PROVENANCE_DENIED");continue
                if kind=="TENDER":
                    allowed={"kind","official_id","official_url","locator","title","issuer","description","reference_number","original_deadline","revised_deadline","hardcopy_deadline","technical_opening_at","source_status","title_hi","title_en"}
                    if set(row)-allowed or not safe_text(row.get("title"),1024) or not safe_text(row.get("issuer"),512) or not isinstance(row.get("source_status"),str) or row.get("source_status") not in STATES:
                        reject("TENDER_FIELDS");continue
                    if any(row.get(k) is not None and not safe_text(row[k],2048) for k in ("description","reference_number","title_hi","title_en")) or any(row.get(k) is not None and not aware(row[k]) for k in ("original_deadline","revised_deadline","hardcopy_deadline","technical_opening_at")):
                        reject("TENDER_FIELDS");continue
                    # Existing canonical intake performs classification and issuer validation; no new classifier.
                    records_in=[{"source_id":sid,"title":row["title"],"issuer_name_as_published":row["issuer"],"official_portal_url":url,"portal_tender_id":key,
                                 "reference_number":row.get("reference_number"),"description":row.get("description"),"original_deadline":row.get("original_deadline"),
                                 "revised_deadline":row.get("revised_deadline"),"bid_opening_date":row.get("technical_opening_at"),"status":row["source_status"]}]
                    try: derived=intake(records_in)
                    except Exception: reject("INTAKE_DENIED");continue
                    if not isinstance(derived,dict) or derived.get("rejected") or not isinstance(derived.get("candidates",[]),list) or not isinstance(derived.get("review_queue",[]),list):
                        reject("INTAKE_DENIED");continue
                    candidates=derived.get("candidates",[])
                    review=derived.get("review_queue",[])
                    # Preserve exact source signal even if existing identity or classifier placed it in review.
                    derived_status="TECH_CANDIDATE" if len(candidates)==1 else "SCOPE_OR_DUPLICATE_REVIEW"
                    payload=tender_payload(row,derived_status)
                else:
                    allowed={"kind","official_id","official_url","locator","entity_id","evidence_ids","title","title_hi","title_en","problem_hypothesis","solution_hypothesis"}
                    refs=row.get("evidence_ids")
                    if set(row)-allowed or not id_ok(row.get("entity_id")) or row.get("entity_id") not in canonical_entity_ids or not isinstance(refs,list) or not 1<=len(refs)<=20 or any(not id_ok(x) or row["entity_id"] not in evidence_entity_map.get(x,()) for x in refs) or len(set(refs))!=len(refs) or not safe_text(row.get("title"),1024):
                        reject("OPPORTUNITY_EVIDENCE_DENIED");continue
                    if any(row.get(k) is not None and not safe_text(row[k],2048) for k in ("title_hi","title_en","problem_hypothesis","solution_hypothesis")):
                        reject("OPPORTUNITY_FIELDS");continue
                    payload={"entity_id":row["entity_id"],"evidence_ids":refs,"title":row["title"],"title_hi":row.get("title_hi"),"title_en":row.get("title_en"),
                             "problem_hypothesis":row.get("problem_hypothesis"),"solution_hypothesis":row.get("solution_hypothesis"),"existing_system_review_required":True,"workflow_gap_confirmed":False,"benefit_verified":False}
                try: identity=digest([sid,kind,key]); version=digest([identity,row]);row_sha=digest(row)
                except (ValueError,TypeError,UnicodeError): reject("RECORD_INVALID_SERIALIZATION");continue
                if version in seen: result["unchanged"]+=1;continue
                seen.add(version)
                result["candidate_events"].append({"identity_sha":identity,"version_sha":version,"source_id":sid,"kind":kind,"official_id":key,"source_url":url,"locator":locator,"terms_sha":admissions[sid]["terms_sha"],
                    "source_payload_sha":c["payload_sha"],"source_row_sha":row_sha,"raw_record":json.loads(json.dumps(row,ensure_ascii=True,allow_nan=False)),"observed_at":checked.isoformat(),"payload":payload,
                    "review_state":"PENDING","authority":"NONE","active":False,"canonical_write":False})
        if len(rows)>20: reject("CAPTURE_LIMIT")
        result["source_receipts"].append({"source_id":sid,"status":"CAPTURE_REVIEW_ONLY" if accepted else "CAPTURE_FAILED_NOT_CHECKED","captures":accepted,"capture_receipts":capture_receipts})
    if by_source: reject("UNREGISTERED_SOURCE")
    return result

def dry_run_catalog(path):
    from pathlib import Path
    sources=json.loads(Path(path).read_text(encoding="utf-8"))
    report=process(sources,None,None,[],set(),set(),{},datetime.now(timezone.utc),lambda _:None)
    return {"sources_total":len(sources),"not_admitted":len(report["source_receipts"]),"network_requests":0,"candidate_events":0,"canonical_writes":0,"published":False}
if __name__=="__main__":
    import argparse
    from pathlib import Path
    ap=argparse.ArgumentParser()
    ap.add_argument("--dry-run",action="store_true",required=True)
    args=ap.parse_args()
    print(json.dumps(dry_run_catalog(Path(__file__).resolve().parents[1]/"data"/"sources.json"),sort_keys=True))
