#!/usr/bin/env python3
"""Conservative public source metadata watcher. No page bodies are persisted."""
from __future__ import annotations
import argparse, datetime as dt, hashlib, json, socket, time
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.error import HTTPError, URLError
import urllib.robotparser

ROOT=Path(__file__).resolve().parents[1]
CATALOG=ROOT/"data"/"sources.json"
STATE=ROOT/"state"/"source_snapshots.json"
OUT=ROOT/"reports"/"daily_source_report.json"
UA="MPGovAI-Observatory/0.1 (polite public metadata monitoring)"

class SameHostRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        old=(urlparse(req.full_url).hostname or "").lower()
        new=(urlparse(newurl).hostname or "").lower()
        if old != new: raise URLError("cross-host redirect blocked by source allowlist")
        return super().redirect_request(req, fp, code, msg, headers, newurl)

def read_json(path, default):
    if not path.exists(): return default
    try: return json.loads(path.read_text(encoding="utf-8"))
    except Exception: return default

def get_bytes(url, headers=None, timeout=12):
    req=Request(url, headers={"User-Agent":UA, **(headers or {})})
    with build_opener(SameHostRedirect()).open(req, timeout=timeout) as response:
        return response.status, dict(response.headers.items()), response.read(2_000_001)

def robots_allowed(url):
    p=urlparse(url); robots=f"{p.scheme}://{p.netloc}/robots.txt"
    parser=urllib.robotparser.RobotFileParser()
    try:
        status,_,body=get_bytes(robots,timeout=8)
        if status != 200: return False, f"robots.txt HTTP {status}; skipped conservatively"
        parser.parse(body.decode("utf-8",errors="replace").splitlines())
        allowed=parser.can_fetch(UA,url)
        return allowed, "robots allowed" if allowed else "robots disallowed"
    except Exception as exc:
        return False, f"robots.txt unverifiable ({type(exc).__name__}); skipped conservatively"

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--dry-run",action="store_true",help="performs no page requests")
    args=ap.parse_args()
    catalog=read_json(CATALOG,[]); prior=read_json(STATE,{})
    now=dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")
    report={"run_at":now,"mode":"dry_run" if args.dry_run else "metadata_hash_only","records":[],"policy":"No page body storage; source changes require human verification."}
    last_host=None
    for source in catalog:
        if not source.get("enabled") or source.get("terms_review_status")!="approved" or source.get("monitoring_mode")!="metadata_hash_only":
            report["records"].append({"source_id":source.get("source_id"),"result":"skipped","reason":"disabled or terms review not approved"}); continue
        url=source.get("url",""); parsed=urlparse(url); host=(parsed.hostname or "").lower()
        if parsed.scheme!="https" or host!=str(source.get("host","")).lower():
            report["records"].append({"source_id":source.get("source_id"),"result":"blocked","reason":"URL/host allowlist mismatch"}); continue
        if args.dry_run:
            report["records"].append({"source_id":source.get("source_id"),"result":"dry_run_ready","url":url}); continue
        if last_host==host: time.sleep(2)
        last_host=host
        allowed,reason=robots_allowed(url)
        if not allowed:
            report["records"].append({"source_id":source.get("source_id"),"result":"skipped","reason":reason}); continue
        old=prior.get(source["source_id"],{}); headers={}
        if old.get("etag"): headers["If-None-Match"]=old["etag"]
        if old.get("last_modified"): headers["If-Modified-Since"]=old["last_modified"]
        try:
            status,rh,body=get_bytes(url,headers=headers)
            if len(body)>2_000_000:
                report["records"].append({"source_id":source["source_id"],"url":url,"result":"skipped_body_too_large"}); continue
            digest=hashlib.sha256(body).hexdigest()
            changed=old.get("sha256") is not None and old.get("sha256")!=digest
            rec={"source_id":source["source_id"],"url":url,"checked_at":now,"http_status":status,"sha256":digest,"etag":rh.get("ETag"),"last_modified":rh.get("Last-Modified"),"bytes_checked":len(body),"change_detected":changed,"result":"changed_review_required" if changed else ("baseline_created" if not old else "unchanged")}
            prior[source["source_id"]]={k:rec.get(k) for k in ["url","checked_at","http_status","sha256","etag","last_modified"]}
            report["records"].append(rec)
        except HTTPError as exc:
            if exc.code==304 and source["source_id"] in prior:
                prior[source["source_id"]]["checked_at"]=now
                report["records"].append({"source_id":source["source_id"],"url":url,"result":"not_modified","http_status":304})
            else:
                report["records"].append({"source_id":source["source_id"],"url":url,"result":"http_error","http_status":exc.code,"reason":"Request rejected; repeated 403/429/5xx require source disable and review"})
        except (URLError,TimeoutError,socket.timeout) as exc:
            report["records"].append({"source_id":source["source_id"],"url":url,"result":"network_error","reason":type(exc).__name__})
        except Exception as exc:
            report["records"].append({"source_id":source["source_id"],"url":url,"result":"error","reason":type(exc).__name__})
    checked={"baseline_created","unchanged","changed_review_required","not_modified","http_error","network_error","error","skipped_body_too_large"}
    if not args.dry_run and any(x.get("result") in checked for x in report["records"]):
        STATE.parent.mkdir(parents=True,exist_ok=True); OUT.parent.mkdir(parents=True,exist_ok=True)
        STATE.write_text(json.dumps(prior,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
        OUT.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    elif not args.dry_run:
        print("No approved/enabled sources checked; no review artifact or PR should be created.")
    print(json.dumps(report,ensure_ascii=False,indent=2)); return 0

if __name__=="__main__": raise SystemExit(main())
