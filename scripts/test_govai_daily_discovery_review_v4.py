from datetime import datetime,timezone,timedelta
from copy import deepcopy
import sys, json, unittest
from types import ModuleType
from govai_daily_discovery_review_v4 import *
NOW=datetime(2026,12,27,10,0,tzinfo=timezone.utc)
class Tests(unittest.TestCase):
 def setUp(self):
  self.source={"source_id":"SYNTHETIC-1","host":"example.invalid","enabled":True,"terms_review_status":"approved"}
  self.feed="https://example.invalid/feed"
  self.ad={"source_id":"SYNTHETIC-1","catalog_sha":digest(self.source),"terms_sha":"a"*64,"adapter":"PUBLIC_STRUCTURED_EXPORT_V1","approved":True,"expires_at":"2026-12-28T10:00:00Z","feed_url":self.feed,"query_keys":["page"],"official_hosts":["example.invalid"]}
  self.row={"kind":"TENDER","official_id":"S1","official_url":"https://example.invalid/detail","locator":"row1","title":"IT technical support","issuer":"Fictional issuer","source_status":"OPEN","original_deadline":"2026-12-28T10:00:00Z"}
  self.opp={"kind":"OPPORTUNITY_SIGNAL","official_id":"O1","official_url":"https://example.invalid/evidence","locator":"row2","entity_id":"E1","evidence_ids":["V1"],"title":"Possible document handling opportunity"}
 def project(self,c,v,pin,now):
  return lifecycle_projection(c,v,pin,now,{"SYNTHETIC-1":self.source})
 def latest(self,events,v,pin,now):
  return latest_lifecycle(events,v,pin,now,{"SYNTHETIC-1":self.source})
 def runp(self,rows,known=(),source=None,ad=None,edit=None):
  cap={"source_id":"SYNTHETIC-1","feed_url":self.feed,"checked_at":NOW.isoformat(),"records":rows,"payload_sha":digest(rows)}
  if edit: cap.update(edit)
  view={"schema":"GOVAI_TRUSTED_REVIEW_V2","sources":{"SYNTHETIC-1":ad or self.ad},"lifecycle":[]}
  return process([source or self.source],view,digest(view),[cap],known,{"E1","E2"},{"V1":{"E1"}},NOW,lambda x:{"candidates":[{}],"review_queue":[],"rejected":[]})
 def test_disabled(self):
  s=dict(self.source,enabled=False);self.assertEqual(self.runp([self.row],source=s)["candidate_events"],[])
 def test_no_terms(self): self.assertEqual(self.runp([self.row],ad=dict(self.ad,approved=False))["candidate_events"],[])
 def test_catalog_pin(self): self.assertEqual(self.runp([self.row],ad=dict(self.ad,catalog_sha="0"*64))["candidate_events"],[])
 def test_expired_admission(self): self.assertEqual(self.runp([self.row],ad=dict(self.ad,expires_at=NOW.isoformat()))["candidate_events"],[])
 def test_hash(self): self.assertIn("CAPTURE_DENIED",self.runp([self.row],edit={"payload_sha":"b"*64})["reject_counts"])
 def test_stale(self): self.assertIn("CAPTURE_DENIED",self.runp([self.row],edit={"checked_at":(NOW-timedelta(days=2)).isoformat()})["reject_counts"])
 def test_future(self): self.assertIn("CAPTURE_DENIED",self.runp([self.row],edit={"checked_at":(NOW+timedelta(seconds=1)).isoformat()})["reject_counts"])
 def test_cross_host(self): self.assertIn("PROVENANCE_DENIED",self.runp([dict(self.row,official_url="https://other.invalid/a")])["reject_counts"])
 def test_credential_url(self): self.assertIn("PROVENANCE_DENIED",self.runp([dict(self.row,official_url="https://u:p@example.invalid/a")])["reject_counts"])
 def test_candidate(self):
  r=self.runp([self.row]);e=r["candidate_events"][0];self.assertFalse(e["active"]);self.assertEqual(e["authority"],"NONE");self.assertFalse(e["payload"]["verified_lifecycle"]);self.assertEqual(r["canonical_writes"],0)
 def test_duplicate(self):
  r=self.runp([self.row,self.row]);self.assertEqual(len(r["candidate_events"]),1);self.assertEqual(r["unchanged"],1)
 def test_replay(self):
  e=self.runp([self.row])["candidate_events"][0];r=self.runp([self.row],[e["version_sha"]]);self.assertEqual(r["candidate_events"],[]);self.assertEqual(r["unchanged"],1)
 def test_new_version(self):
  a=self.runp([self.row])["candidate_events"][0];b=self.runp([dict(self.row,source_status="CANCELLED")],[a["version_sha"]])["candidate_events"][0];self.assertEqual(a["identity_sha"],b["identity_sha"]);self.assertNotEqual(a["version_sha"],b["version_sha"])
 def test_bad_date(self): self.assertIn("TENDER_FIELDS",self.runp([dict(self.row,original_deadline="2026-12-28")])["reject_counts"])
 def test_no_inference_translation(self): self.assertIsNone(self.runp([self.row])["candidate_events"][0]["payload"]["title_hi"])
 def test_opportunity(self):
  p=self.runp([self.opp])["candidate_events"][0]["payload"];self.assertFalse(p["workflow_gap_confirmed"]);self.assertTrue(p["existing_system_review_required"])
 def test_foreign_evidence(self): self.assertIn("OPPORTUNITY_EVIDENCE_DENIED",self.runp([dict(self.opp,entity_id="E2")])["reject_counts"])
 def bound(self,c=None,**changes):
  if c is None: c=self.runp([self.row])["candidate_events"][0]
  x={k:c[k] for k in ("identity_sha","version_sha","official_id","source_id","kind","source_row_sha","source_payload_sha","source_url")}
  x.update({"status":"OPEN","verified":True,"authority":"OFFICIAL_LIFECYCLE_REVIEW","corrigendum_state":"CHECKED","checked_at":NOW.isoformat(),"lifecycle_event_at":"2026-12-26T00:00:00Z","deadline_kind":"ONLINE_SUBMISSION","effective_deadline":(NOW+timedelta(hours=1)).isoformat(),"technology_verified":True,"mp_scope_verified":True,"official_evidence_sha":"a"*64,"corrigendum_evidence_sha":"b"*64});x.update(changes)
  v={"schema":"GOVAI_TRUSTED_REVIEW_V2","sources":{"SYNTHETIC-1":self.ad},"lifecycle":[x]}
  return c,v
 def lifecycle(self,**kw):
  c,v=self.bound(**kw);return self.project(c,v,digest(v),NOW)
 def test_unverified_status(self): self.assertEqual(self.project({"status":"OPEN"},None,None,NOW),"REVIEW_UNKNOWN")
 def test_active(self): self.assertEqual(self.lifecycle(),"ACTIVE")
 def test_expiry(self): self.assertEqual(self.lifecycle(effective_deadline=NOW.isoformat()),"ARCHIVE")
 def test_cancellation(self): self.assertEqual(self.lifecycle(status="CANCELLED"),"ARCHIVE")
 def test_award(self): self.assertEqual(self.lifecycle(status="AWARDED"),"ARCHIVE")
 def test_untrusted_terminal(self): self.assertEqual(self.lifecycle(status="AWARDED",authority="NONE"),"REVIEW_UNKNOWN")
 def test_prev_ist_day(self):
  c=self.runp([self.row])["candidate_events"][0];c["observed_at"]="2026-12-26T15:00:00Z";c,v=self.bound(c,checked_at="2026-12-26T18:00:00Z");self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_future_checked(self): self.assertEqual(self.lifecycle(checked_at="2026-12-27T10:01:00Z"),"REVIEW_UNKNOWN")
 def test_future_terminal(self): self.assertEqual(self.lifecycle(status="AWARDED",checked_at="2026-12-27T10:01:00Z"),"REVIEW_UNKNOWN")
 def test_corrigendum(self): self.assertEqual(self.lifecycle(corrigendum_state="UNKNOWN"),"REVIEW_UNKNOWN")
 def test_unknown_deadline(self): self.assertEqual(self.lifecycle(effective_deadline=None),"REVIEW_UNKNOWN")
 def test_midnight_ist(self):
  c=self.runp([self.row])["candidate_events"][0];c["observed_at"]="2026-12-26T18:30:00Z";c,v=self.bound(c,checked_at="2026-12-26T18:30:00Z");self.assertEqual(self.project(c,v,digest(v),NOW),"ACTIVE")
 def test_untrusted_manifest(self):
  c,v=self.bound();self.assertEqual(self.project(c,v,"0"*64,NOW),"REVIEW_UNKNOWN")
 def test_wrong_version(self): self.assertEqual(self.lifecycle(version_sha="0"*64),"REVIEW_UNKNOWN")
 def test_wrong_identity(self): self.assertEqual(self.lifecycle(identity_sha="0"*64),"REVIEW_UNKNOWN")
 def test_wrong_evidence(self): self.assertEqual(self.lifecycle(official_evidence_sha=None),"REVIEW_UNKNOWN")
 def test_wrong_corrigendum_evidence(self): self.assertEqual(self.lifecycle(corrigendum_evidence_sha=None),"REVIEW_UNKNOWN")
 def test_tech_false(self): self.assertEqual(self.lifecycle(technology_verified=False),"REVIEW_UNKNOWN")
 def test_mp_false(self): self.assertEqual(self.lifecycle(mp_scope_verified=False),"REVIEW_UNKNOWN")
 def test_opportunity_lifecycle(self):
  c=self.runp([self.opp])["candidate_events"][0];c,v=self.bound(c);self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_unclassified(self):
  c,v=self.bound();c["payload"]["classification"]="SCOPE_OR_DUPLICATE_REVIEW";self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_raw_tamper(self):
  c,v=self.bound();c["raw_record"]["title"]="different";self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_ref_preserved(self):
  row=dict(self.row,reference_number="RFP-2",description="Exact description")
  p=self.runp([row])["candidate_events"][0];self.assertEqual(p["raw_record"],row);self.assertEqual(p["payload"]["reference_number"],"RFP-2");self.assertEqual(p["payload"]["description"],"Exact description")
 def test_status_list_contained(self):
  r=self.runp([dict(self.row,source_status=[]),self.row]);self.assertEqual(len(r["candidate_events"]),1);self.assertEqual(r["reject_counts"],{"TENDER_FIELDS":1})
 def test_lone_surrogate_contained(self):
  r=self.runp([dict(self.row,title="bad"+chr(0xd800)),self.row]);self.assertEqual(len(r["candidate_events"]),1);self.assertEqual(r["reject_counts"],{"TENDER_FIELDS":1})
 def test_nan_capture_contained(self):
  good={"source_id":"SYNTHETIC-1","feed_url":self.feed,"checked_at":NOW.isoformat(),"records":[self.row],"payload_sha":digest([self.row])}
  bad=dict(good,records=[dict(self.row,title=float("nan"))])
  v={"schema":"GOVAI_TRUSTED_REVIEW_V2","sources":{"SYNTHETIC-1":self.ad},"lifecycle":[]}
  r=process([self.source],v,digest(v),[bad,good],[],{"E1"},{},NOW,lambda x:{"candidates":[{}],"rejected":[]});self.assertEqual(len(r["candidate_events"]),1);self.assertEqual(r["reject_counts"],{"CAPTURE_INVALID_SERIALIZATION":1})
 def test_query_approved(self): self.assertEqual(len(self.runp([dict(self.row,official_url="https://example.invalid/detail?page=2")])["candidate_events"]),1)
 def test_query_unapproved(self): self.assertIn("PROVENANCE_DENIED",self.runp([dict(self.row,official_url="https://example.invalid/detail?password=x")])["reject_counts"])
 def test_credential_key_cannot_admit(self):
  self.assertEqual(self.runp([self.row],ad=dict(self.ad,query_keys=["token"]))["candidate_events"],[])
 def test_encoded_control(self): self.assertIn("PROVENANCE_DENIED",self.runp([dict(self.row,official_url="https://example.invalid/detail?page=%0A")])["reject_counts"])
 def test_encoded_path_control(self): self.assertIn("PROVENANCE_DENIED",self.runp([dict(self.row,official_url="https://example.invalid/%0A")])["reject_counts"])
 def test_credential_like_value(self): self.assertIn("PROVENANCE_DENIED",self.runp([dict(self.row,official_url="https://example.invalid/detail?page=secret_token")])["reject_counts"])
 def test_opaque_query_value(self): self.assertIn("PROVENANCE_DENIED",self.runp([dict(self.row,official_url="https://example.invalid/detail?page="+("a"*40))])["reject_counts"])
 def test_duplicate_query(self): self.assertIn("PROVENANCE_DENIED",self.runp([dict(self.row,official_url="https://example.invalid/detail?page=1&page=2")])["reject_counts"])
 def test_conflicting_receipts(self):
  c,v=self.bound();v["lifecycle"].append(dict(v["lifecycle"][0],status="CANCELLED"));self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_latest_candidate_conflict(self):
  c,v=self.bound();other=self.runp([dict(self.row,source_status="CANCELLED")])["candidate_events"][0];self.assertEqual(self.latest([c,other],v,digest(v),NOW)[c["identity_sha"]],"REVIEW_UNKNOWN")
 def test_latest_candidate_unknown_no_old_fallback(self):
  c,v=self.bound();c["observed_at"]="2026-12-27T09:00:00Z";other=self.runp([dict(self.row,source_status="CANCELLED")])["candidate_events"][0];self.assertEqual(self.latest([other,c],v,digest(v),NOW)[c["identity_sha"]],"REVIEW_UNKNOWN")
 def test_later_invalid_receipt_no_fallback(self):
  c,v=self.bound();c["observed_at"]="2026-12-27T08:00:00Z";r=dict(v["lifecycle"][0],checked_at="2026-12-27T09:00:00Z");v["lifecycle"]=[r,dict(v["lifecycle"][0],official_evidence_sha=None)];self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_old_bound_terminal_archive(self):
  c,v=self.bound(status="CANCELLED");c["observed_at"]="2026-12-26T09:00:00Z";v["lifecycle"][0]["checked_at"]="2026-12-26T10:00:00Z";self.assertEqual(self.project(c,v,digest(v),NOW),"ARCHIVE")
 def test_self_asserted_source_pin_denied(self):
  cap={"source_id":"SYNTHETIC-1","feed_url":self.feed,"checked_at":NOW.isoformat(),"records":[self.row],"payload_sha":digest([self.row])}
  v={"schema":"GOVAI_TRUSTED_REVIEW_V2","sources":{"SYNTHETIC-1":self.ad},"lifecycle":[]}
  r=process([self.source],v,None,[cap],[],set(),{},NOW,lambda x:{"candidates":[{}]});self.assertEqual(r["candidate_events"],[])
 def test_three_submission_clocks(self):
  # Synthetic structure reflecting official document distinction, not current lifecycle admission.
  row=dict(self.row,original_deadline="2027-01-04T18:00:00+05:30",hardcopy_deadline="2027-01-05T17:00:00+05:30",technical_opening_at="2027-01-06T11:00:00+05:30")
  c=self.runp([row])["candidate_events"][0];p=c["payload"]
  self.assertEqual(p["original_deadline_observed"],row["original_deadline"]);self.assertEqual(p["hardcopy_deadline_observed"],row["hardcopy_deadline"]);self.assertEqual(p["technical_opening_at_observed"],row["technical_opening_at"]);self.assertEqual(p["deadline_kind_observed"],"ONLINE_SUBMISSION")
  self.assertFalse(c["active"]);self.assertEqual(self.project(c,None,None,NOW),"REVIEW_UNKNOWN")
 def test_hardcopy_no_online_extension(self):
  self.assertEqual(self.lifecycle(deadline_kind="HARDCOPY_SUBMISSION"),"REVIEW_UNKNOWN")
 def test_opening_no_online_extension(self):
  self.assertEqual(self.lifecycle(deadline_kind="TECHNICAL_OPENING"),"REVIEW_UNKNOWN")
 def test_bad_hardcopy_clock(self): self.assertIn("TENDER_FIELDS",self.runp([dict(self.row,hardcopy_deadline="2027-01-05")])["reject_counts"])
 def test_event_future(self): self.assertEqual(self.lifecycle(lifecycle_event_at=(NOW+timedelta(seconds=1)).isoformat()),"REVIEW_UNKNOWN")
 def test_cancel_over_earlier_extension_retrieved_later(self):
  old=self.runp([dict(self.row,revised_deadline="2027-01-15T18:00:00+05:30")])["candidate_events"][0]
  cancel=self.runp([dict(self.row,source_status="CANCELLED")])["candidate_events"][0]
  cancel["observed_at"]="2026-12-27T09:00:00Z"
  old,v=self.bound(old,lifecycle_event_at="2026-12-25T12:00:00Z",checked_at=NOW.isoformat())
  cancel,w=self.bound(cancel,status="CANCELLED",lifecycle_event_at="2026-12-26T12:00:00Z",checked_at="2026-12-27T09:00:00Z",effective_deadline=None,deadline_kind=None)
  v["lifecycle"]+=w["lifecycle"]
  self.assertEqual(self.project(old,v,digest(v),NOW),"REVIEW_UNKNOWN")
  self.assertEqual(self.latest([cancel,old],v,digest(v),NOW)[old["identity_sha"]],"ARCHIVE")
 def test_reinstatement_same_identity_holds(self):
  old=self.runp([self.row])["candidate_events"][0];cancel=self.runp([dict(self.row,source_status="CANCELLED")])["candidate_events"][0]
  cancel["observed_at"]="2026-12-27T09:00:00Z"
  old,v=self.bound(old,lifecycle_event_at="2026-12-27T09:30:00Z")
  cancel,w=self.bound(cancel,status="CANCELLED",lifecycle_event_at="2026-12-26T12:00:00Z",checked_at="2026-12-27T09:00:00Z",effective_deadline=None,deadline_kind=None)
  v["lifecycle"]+=w["lifecycle"];self.assertEqual(self.latest([old,cancel],v,digest(v),NOW)[old["identity_sha"]],"REVIEW_UNKNOWN")
 def test_same_version_cancellation_sticky(self):
  c,v=self.bound(lifecycle_event_at="2026-12-27T09:30:00Z");c["observed_at"]="2026-12-27T09:00:00Z"
  earlier=dict(v["lifecycle"][0],status="CANCELLED",lifecycle_event_at="2026-12-26T12:00:00Z",checked_at="2026-12-27T09:00:00Z",effective_deadline=None,deadline_kind=None)
  v["lifecycle"].append(earlier);self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_unbound_cancel_not_archive(self):
  c,v=self.bound(status="CANCELLED",version_sha="0"*64,deadline_kind=None,effective_deadline=None)
  self.assertEqual(self.latest([c],v,digest(v),NOW)[c["identity_sha"]],"REVIEW_UNKNOWN")
 def test_projection_requires_current_catalog(self):
  c,v=self.bound();self.assertEqual(lifecycle_projection(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_projection_disabled_catalog(self):
  c,v=self.bound();self.source["enabled"]=False;self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_projection_pending_terms_catalog(self):
  c,v=self.bound();self.source["terms_review_status"]="pending_manual_review";self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_projection_source_approval_false(self):
  c,v=self.bound();v["sources"]["SYNTHETIC-1"]["approved"]=False;self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_projection_source_expired(self):
  c,v=self.bound();v["sources"]["SYNTHETIC-1"]["expires_at"]=NOW.isoformat();self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_projection_adapter_wrong(self):
  c,v=self.bound();v["sources"]["SYNTHETIC-1"]["adapter"]="unreviewed";self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_projection_wrong_catalog_sha(self):
  c,v=self.bound();v["sources"]["SYNTHETIC-1"]["catalog_sha"]="bad";self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_projection_catalog_drift(self):
  c,v=self.bound();self.source["title"]="changed";self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_payload_title_tamper(self):
  c,v=self.bound();c["payload"]["title"]="fake title";self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_payload_issuer_tamper(self):
  c,v=self.bound();c["payload"]["issuer_as_published"]="fake issuer";self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_payload_deadline_tamper(self):
  c,v=self.bound();c["payload"]["hardcopy_deadline_observed"]="2027-01-99";self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_payload_extra_field(self):
  c,v=self.bound();c["payload"]["private"]="fake";self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_locator_tamper(self):
  c,v=self.bound();c["locator"]="fake locator";self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
 def test_all_terminal_sticky(self):
  for terminal in ("AWARDED","CLOSED","EXPIRED"):
   with self.subTest(terminal=terminal):
    old=self.runp([self.row])["candidate_events"][0]
    end=self.runp([dict(self.row,source_status=terminal)])["candidate_events"][0];end["observed_at"]="2026-12-27T09:00:00Z"
    old,v=self.bound(old,lifecycle_event_at="2026-12-27T09:30:00Z")
    end,w=self.bound(end,status=terminal,lifecycle_event_at="2026-12-26T12:00:00Z",checked_at="2026-12-27T09:00:00Z",effective_deadline=None,deadline_kind=None)
    v["lifecycle"]+=w["lifecycle"];self.assertEqual(self.latest([old,end],v,digest(v),NOW)[old["identity_sha"]],"REVIEW_UNKNOWN")
 def test_all_terminal_old_extension_never_active(self):
  for terminal in ("AWARDED","CLOSED","EXPIRED"):
   with self.subTest(terminal=terminal):
    old=self.runp([self.row])["candidate_events"][0]
    end=self.runp([dict(self.row,source_status=terminal)])["candidate_events"][0];end["observed_at"]="2026-12-27T09:00:00Z"
    old,v=self.bound(old,lifecycle_event_at="2026-12-25T12:00:00Z")
    end,w=self.bound(end,status=terminal,lifecycle_event_at="2026-12-26T12:00:00Z",checked_at="2026-12-27T09:00:00Z",effective_deadline=None,deadline_kind=None)
    v["lifecycle"]+=w["lifecycle"];self.assertEqual(self.project(old,v,digest(v),NOW),"REVIEW_UNKNOWN");self.assertEqual(self.latest([old,end],v,digest(v),NOW)[old["identity_sha"]],"ARCHIVE")
 def test_same_version_all_terminal_sticky(self):
  for terminal in ("AWARDED","CLOSED","EXPIRED"):
   with self.subTest(terminal=terminal):
    c,v=self.bound(lifecycle_event_at="2026-12-27T09:30:00Z");c["observed_at"]="2026-12-27T09:00:00Z"
    v["lifecycle"].append(dict(v["lifecycle"][0],status=terminal,lifecycle_event_at="2026-12-26T12:00:00Z",checked_at="2026-12-27T09:00:00Z",effective_deadline=None,deadline_kind=None))
    self.assertEqual(self.project(c,v,digest(v),NOW),"REVIEW_UNKNOWN")
if __name__=="__main__": unittest.main()
