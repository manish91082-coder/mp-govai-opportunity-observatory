/* Separate original-issuer evidence overlay. No canonical tender, receipt,
 * synchronization, assistant search, tool execution or database admission. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GovAITenderIssuerNoticeReview=api;})(typeof globalThis==='object'?globalThis:this,function(){
  "use strict";
  const ids=new Set(["MPHC-NIT-PR-IT-CSA-2026-200","MPHC-NIT-REG-IT-SA-2026-1865"]);
  const generic="https://mptenders.gov.in/";
  const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
  const str=(x,n=1800)=>typeof x==="string"&&x.length>0&&x.length<=n&&!/[\x00-\x1f\x7f]/.test(x);
  const clock=x=>typeof x==="string"&&/^202[67]-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+05:30$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(Date.parse(x)+330*60000).toISOString().slice(0,19)===x.slice(0,19);
  const amount=x=>Number.isSafeInteger(x)&&x>=0;
  function sourceURL(x){try{const u=new URL(x);if(u.protocol!=="https:"||u.username||u.password||u.search||u.port)return null;if(u.hostname==="www.mphc.gov.in"&&u.pathname==="/tenders"&&!u.hash)return u.href;if(u.hostname==="mphc.gov.in"&&u.pathname.startsWith("/storage/PDF/web_pdf/TN/")&&u.pathname.toLowerCase().endsWith(".pdf")&&/^#page=[1-9]\d{0,2}$/.test(u.hash)&&!/%(?:2f|5c|00|0a|0d)/i.test(u.pathname))return u.href;return null;}catch(_){return null;}}
  function validate(o){
    if(!o||o.schema_version!=="1.0"||o.scope!=="ISSUER_NOTICE_REVIEW_ONLY"||o.authority!=="NONE"||o.active!==false||o.sync_eligible!==false||o.recorded_at!=="2026-12-27"||!str(o.limitations))return [];
    const list=(x,n,k)=>Array.isArray(x)&&x.length===n&&new Set(x.map(y=>y?.[k])).size===n&&x.every(y=>str(y?.[k],160));
    if(!list(o.candidates,2,"tender_id")||!list(o.sources,6,"source_id")||!list(o.evidence_claims,6,"claim_id")||!list(o.source_relationships,6,"source_id")||!list(o.source_access_assessments,6,"source_id"))return [];
    const sources=new Map(o.sources.map(x=>[x.source_id,x]));if(new Set(o.sources.map(s=>s.url)).size!==6||o.sources.some(s=>!sourceURL(s.url)||!str(s.title)||s.enabled!==false||s.monitoring_mode!=="manual_review_only"||s.terms_review_status!=="pending_manual_review"||s.last_verified_at!==null))return [];
    const claims=new Map(o.evidence_claims.map(x=>[x.claim_id,x]));if(o.evidence_claims.some(c=>!str(c.claim_text)||!str(c.scope_limit)||c.review_required!==true||c.verification_status!=="official_search_index_only_detail_unretrieved"||!o.sources.some(s=>s.url===c.source_url)))return [];
    const seen=new Set();
    for(const r of o.candidates){
      if(!ids.has(r.tender_id)||!str(r.reference_number,80)||!str(r.title)||!str(r.description)||!str(r.issuer_name_as_published)||r.notice_date!=="2026-11-30"||r.current_status!=="unknown"||r.verification_status!=="pending"||r.classification_status!=="needs_manual_review"||r.review?.review_status!=="needs_more_evidence"||!["publish_date","revised_deadline","status_checked_at","last_verified_at","issuing_entity_id","processing_fee"].every(k=>r[k]===null)||r.official_portal_url!==generic||!Array.isArray(r.document_urls)||r.document_urls.length||!Array.isArray(r.source_document_ids)||r.source_document_ids.length||!sources.has(r.source_id)||!Array.isArray(r.evidence_ids)||r.evidence_ids.length<2||r.evidence_ids.length>4||!["original_deadline","original_hardcopy_deadline","bid_opening_date","pre_bid_date"].every(k=>clock(r[k]))||!(Date.parse(r.original_deadline)<Date.parse(r.original_hardcopy_deadline)&&Date.parse(r.original_hardcopy_deadline)<Date.parse(r.bid_opening_date))||!["estimated_value","emd_amount","tender_fee"].every(k=>amount(r[k]))||!(r.original_eligibility_summary===null||str(r.original_eligibility_summary)))return [];
      for(const id of r.evidence_ids){const c=claims.get(id);if(!c||seen.has(id))return [];seen.add(id);const s=o.sources.find(s=>s.url===c.source_url);if(!s||!o.source_relationships.some(x=>x.source_id===s.source_id&&x.related_tender_ids?.length===1&&x.related_tender_ids[0]===r.tender_id&&x.related_claim_ids?.length===1&&x.related_claim_ids[0]===id)||!o.source_access_assessments.some(x=>x.source_id===s.source_id&&x.automation_permission_status==="not_established"&&x.monitoring_decision==="manual_review_only"))return [];}
      if(!r.evidence_ids.some(id=>claims.get(id).source_url===sources.get(r.source_id).url))return [];
    }
    return seen.size===6?o.candidates:[];
  }
  function render(o,lang){
    const hi=lang==="hi",L=(h,e)=>hi?h:e,records=validate(o);
    if(!records.length)return {count:0,summary:L("मूल निविदा सूचना समीक्षा उपलब्ध नहीं","Original notice review unavailable"),html:""};
    const label=(h,e,v)=>'<div class="decision-field"><span>'+esc(L(h,e))+'</span><strong>'+esc(v)+'</strong></div>';
    const date=x=>x.replace("T"," ").slice(0,16)+" IST";
    const amount=x=>x.toLocaleString("en-IN")+" INR";
    const link=(u,title)=>'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a>';
    const unknown=L("अज्ञात / सत्यापन लंबित","Unknown / verification pending");
    const cards=records.map(r=>'<article class="panel"><h4>'+esc(r.title)+'</h4><p>'+esc(r.reference_number)+'</p><p><strong>'+esc(L("मूल जारी सूचना · वर्तमान खुली बोली अपुष्ट","Original issuer notice · current open submission NOT verified"))+'</strong></p>'+
      label("सूचना की मूल तिथि","Original notice date",r.notice_date)+label("पोर्टल प्रकाशन","Portal publication",unknown)+label("पूर्व-बोली","Original pre-bid",date(r.pre_bid_date))+label("मूल ऑनलाइन जमा","Original online submission",date(r.original_deadline))+label("मूल हार्डकॉपी जमा","Original separate hardcopy submission",date(r.original_hardcopy_deadline))+label("मूल तकनीकी बोली खोलना","Original technical opening",date(r.bid_opening_date))+label("संशोधित समय सीमा / वर्तमान स्थिति","Revised deadline / current status",unknown)+label("मूल अनुमान","Original estimate",amount(r.estimated_value))+label("मूल EMD","Original EMD",amount(r.emd_amount))+label("मूल दस्तावेज़ शुल्क","Original document fee",amount(r.tender_fee))+label("प्रोसेसिंग शुल्क","Processing fee",unknown)+label("मूल पात्रता (आंशिक, वर्तमान नहीं)","Original eligibility (partial, not current)",r.original_eligibility_summary||unknown)+
      '<p>'+esc(r.description)+'</p><p>'+link(generic,L("सामान्य eProc पोर्टल — सीधी निविदा कड़ी नहीं","General eProc portal — not exact tender link"))+'</p><ul>'+r.evidence_ids.map(id=>{const c=o.evidence_claims.find(x=>x.claim_id===id),s=o.sources.find(x=>x.url===c.source_url);return '<li>'+link(sourceURL(s.url),s.title)+'<p>'+esc(c.claim_text)+'</p></li>';}).join("")+'</ul></article>').join("");
    return {count:records.length,summary:L("2 अलग मूल निविदा सूचनाएँ — समीक्षा हेतु; सक्रिय या डेटाबेस सूची में नहीं","2 separate original issuer notices — review only; not active or database records"),html:'<p class="panel-sub">'+esc(L("सूचकांक से मूल सूचना/स्पष्टीकरण; मूल दस्तावेज़ की पूरी प्रति, वर्तमान स्थिति और पात्रता सत्यापित नहीं। ये कैननिकल निविदा गिनती में शामिल नहीं हैं।","Indexed original notice/clarification excerpts only; full original files, current lifecycle and eligibility are not verified. Not included in canonical tender counts."))+'</p>'+cards};
  }
  return {validate,render,sourceURL};
});
