/* Dated public issuer-list observation only. Separate from canonical tender records,
 * verified lifecycle, native DB, assistant, DPR and discovery authorization.
 * The exact static receipt bytes are independently SHA-256 checked by data.js. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GovAIOfficialListObservation=api;})(typeof globalThis==='object'?globalThis:this,function(){
  'use strict';
  const SOURCE='https://eprocure.gov.in/epublish/app?org=Madhya+Pradesh+Power+Generating+Company+Limited&page=FrontEndLatestActiveTendersOrgwise&service=page';
  const SHA='a9143053c3a05c3322d90d638b37cf1c8f9fd599dc23972504d73961dbcbaa8d';
  const FRESH_MS=12*60*60*1000;
  const IT=new Set(['2026_MPPGC_859914_1','2026_MPPGC_859384_1']);
  const OT=new Set(['2026_MPPGC_859172_1']);
  const str=(x,n)=>typeof x==='string'&&x.length>0&&x.length<=n&&!/[\u0000-\u001f\u007f]/.test(x);
  const hash=x=>typeof x==='string'&&/^[0-9a-f]{64}$/.test(x);
  const amount=x=>x===null||(Number.isSafeInteger(x)&&x>=0);
  const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function time(v){
    if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?(?:Z|\+00:00|\+05:30)$/.test(v))return null;
    const m=v.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/), [y,mo,d,h,mi,s]=m.slice(1).map(Number);
    if(y<1000||mo<1||mo>12||d<1||d>new Date(Date.UTC(y,mo,0)).getUTCDate()||h>23||mi>59||s>59)return null;
    const ms=Date.parse(v);return Number.isFinite(ms)?ms:null;
  }
  const ist=v=>new Date(time(v)+330*60000).toISOString().slice(0,19).replace('T',' ')+' IST';
  function validate(o){
    if(!o||o.schema!=='GovAI-owner-review-public-official-list-observation-v1'||o.source?.organization_list_url!==SOURCE||o.source?.visible_header_date!=='2026-12-28'||o.source?.ordinary_manual_navigation!==true||o.source?.no_next_page_visible_on_page_3!==true||JSON.stringify(o.source.rows_per_page)!=='[20,20,10]'||JSON.stringify(o.source.visible_numbering)!=='[1,2,3]'||o.proposed_intake_contract?.status!=='SOURCE_ONLY_REVIEW_NO_LIVE_AUTHORITY'||o.proposed_intake_contract?.max_freshness_hours_assumption!==12||o.counts?.official_list_observed!==50||o.counts?.distinct_tender_ids!==50||o.counts?.canonical_lifecycle_admitted!==0||!Array.isArray(o.rows)||o.rows.length!==50)return [];
    const ids=new Set(),digests=new Set(),pages=o.source.page_observations_utc;
    if(!Array.isArray(pages)||pages.length!==3||pages.some(v=>time(v)===null))return [];
    for(let i=0;i<o.rows.length;i++){
      const r=o.rows[i],page=i<20?1:i<40?2:3;
      if(!r||r.ordinal!==i+1||r.source_page!==page||r.source_url!==SOURCE||typeof r.tender_id!=='string'||!/^2026_MPPGC_\d{6}_[1-9]\d*$/.test(r.tender_id)||ids.has(r.tender_id)||!hash(r.normalized_row_sha256)||digests.has(r.normalized_row_sha256)||!str(r.title_verbatim_transcribed,2000)||!str(r.issuer,500)||!r.issuer.startsWith('Madhya Pradesh Power Generating Company Limited||')||!str(r.reference_number,250)||r.listing_label!=='Latest Active Tenders'||r.evidence_tier!=='OFFICIAL_ACTIVE_LIST_OBSERVED'||r.canonical_lifecycle!=='REVIEW_UNKNOWN'||r.eligibility_verified!==false||r.cancellation_award_reconciled!==false||![r.emd_inr,r.tender_fee_inr,r.tender_value_inr].every(amount))return [];
      const obs=time(r.observed_at_utc),oi=time(r.observed_at_ist),pub=time(r.published_at_ist),close=time(r.bid_submission_closes_at_ist),open=time(r.bid_opening_at_ist);
      if([obs,oi,pub,close,open].some(v=>v===null)||obs!==oi||obs!==time(pages[page-1])||!(pub<=obs&&obs<close&&close<=open)||!r.published_at_ist.endsWith('+05:30')||!r.bid_submission_closes_at_ist.endsWith('+05:30')||!r.bid_opening_at_ist.endsWith('+05:30'))return [];
      if(r.detail===null){if(r.emd_inr!==null||r.tender_fee_inr!==null||r.tender_value_inr!==null)return [];}
      else if(!r.detail||r.detail_matches_listed_identity_and_deadline!==true||r.detail.full_eligibility_known!==false||r.detail.emd_inr!==r.emd_inr||r.detail.tender_fee_inr!==r.tender_fee_inr||r.detail.tender_value_inr!==r.tender_value_inr||time(r.detail.observed_utc)===null||time(r.detail.observed_utc)<obs||!str(r.detail.eligibility_visible_text,100))return [];
      ids.add(r.tender_id);digests.add(r.normalized_row_sha256);
    }
    if(![...IT,...OT].every(id=>ids.has(id))||o.rows.filter(r=>r.detail!==null).length!==3||o.rows.filter(r=>r.emd_inr===null).length!==47||o.rows.filter(r=>r.emd_inr===0).length!==3||o.counts?.unknown_emd!==47||o.counts?.detail_checked!==3||o.counts?.eligibility_verified!==0)return [];
    return o.rows;
  }
  function project(r,now){
    const obs=time(r?.observed_at_utc),close=time(r?.bid_submission_closes_at_ist);
    if(obs===null||close===null||!Number.isFinite(now)||now<obs||close<=obs)return 'HOLD';
    if(now>=close)return 'LISTED_DEADLINE_ELAPSED';
    if(now-obs>FRESH_MS)return 'STALE_OBSERVATION';
    return 'FRESH_LIST_OBSERVATION';
  }
  function relevance(r){return IT.has(r?.tender_id)?'it':OT.has(r?.tender_id)?'ot':'other';}
  function render(o,now,lang='en',scope='it',q=''){
    const L=(h,e)=>lang==='hi'?h:e, rows=validate(o);
    if(!rows.length)return {available:false,total:0,shown:0,summary:L('आधिकारिक सूची का साक्ष्य उपलब्ध नहीं','Official list observation unavailable'),html:''};
    const counts={fresh:0,elapsed:0,stale:0,hold:0,it:0,ot:0,other:0};
    for(const r of rows){const p=project(r,now);counts[p==='FRESH_LIST_OBSERVATION'?'fresh':p==='LISTED_DEADLINE_ELAPSED'?'elapsed':p==='STALE_OBSERVATION'?'stale':'hold']++;counts[relevance(r)]++;}
    const term=String(q??'').trim().toLowerCase(),group=['it','ot','all'].includes(scope)?scope:'it';
    const selected=rows.filter(r=>(group==='all'||relevance(r)===group)&&[r.tender_id,r.reference_number,r.title_verbatim_transcribed,r.issuer].join(' ').toLowerCase().includes(term));
    const status={FRESH_LIST_OBSERVATION:L('हाल का सूची अवलोकन; खुली बोली पुनः सत्यापित नहीं','Recent list observation; open submission not reverified'),LISTED_DEADLINE_ELAPSED:L('दर्ज समय-सीमा बीती; नवीनतम स्थिति अज्ञात','Listed deadline elapsed; latest status unknown'),STALE_OBSERVATION:L('12 घंटे से पुराना सूची अवलोकन; पुनः जाँच आवश्यक','List observation older than 12 hours; recheck required'),HOLD:L('समय/अवलोकन अपुष्ट','Time or observation on hold')};
    const rel={it:L('शीर्षक-आधारित IT उम्मीदवार','Title-based IT candidate'),ot:L('औद्योगिक OT तकनीकी दायरा समीक्षा','Industrial OT scope review'),other:L('अन्य / IT दायरा सत्यापित नहीं','Other / IT scope not verified')};
    const unk=L('अज्ञात / अप्राप्त','Unknown / not obtained'),field=(k,v)=>'<div class="decision-field"><span>'+esc(k)+'</span><strong>'+esc(v)+'</strong></div>';
    const html=selected.map(r=>'<article class="tender-compact-card observed-list-card"><h4>'+esc(r.title_verbatim_transcribed)+'</h4><p class="muted">'+esc(r.tender_id+' · '+r.reference_number)+'</p><p>'+esc(r.issuer)+'</p><p><strong>'+esc(rel[relevance(r)]+' · '+status[project(r,now)])+'</strong></p><div class="tender-compact-fields">'+field(L('सूची में दर्ज जमा समय-सीमा','Listed submission deadline'),ist(r.bid_submission_closes_at_ist))+field('EMD',r.emd_inr===null?unk:r.emd_inr.toLocaleString('en-IN')+' INR')+'</div><details><summary>'+esc(L('दिनांक, पात्रता और स्रोत','Dates, eligibility and source'))+'</summary>'+field(L('दर्ज प्रकाशन','Listed publication'),ist(r.published_at_ist))+field(L('दर्ज बोली खोलना','Listed bid opening'),ist(r.bid_opening_at_ist))+field(L('सूची अवलोकन','List observed'),ist(r.observed_at_utc))+field(L('पात्रता (पूर्ण सत्यापन नहीं)','Eligibility (not fully verified)'),r.detail?.eligibility_visible_text||unk)+field(L('शुल्क','Recorded fee'),r.tender_fee_inr===null?unk:r.tender_fee_inr.toLocaleString('en-IN')+' INR')+(r.detail?.corrigendum_read===false?'<p>'+esc(L('समय-विस्तार दस्तावेज़ सूची में दिखा; सामग्री और प्रभावी समय-सीमा सत्यापित नहीं।','Extension document observed; content and effective deadline unverified.'))+'</p>':'')+'<p><a href="'+esc(SOURCE)+'" target="_blank" rel="noopener noreferrer">'+esc(L('आधिकारिक MPPGCL सूची (सीधा निविदा लिंक नहीं)','Official MPPGCL list (not exact tender link)'))+'</a> · '+esc(L('पृष्ठ ','Page ')+r.source_page)+'</p></details></article>').join('');
    return {available:true,total:rows.length,shown:selected.length,counts,summary:L('MPPGCL की आधिकारिक सूची का 50 रिकॉर्ड का दिनांकित अवलोकन — सभी खरीद श्रेणियाँ, सक्रिय सत्यापन नहीं','Dated official MPPGCL list observation: 50 records, all procurement categories, not verified open'),html};
  }
  return {SHA,SOURCE,FRESH_MS,time,validate,project,relevance,render};
});
