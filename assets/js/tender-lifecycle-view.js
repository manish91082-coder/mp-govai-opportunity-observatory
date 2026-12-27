/* Read-only UI projection of independently admitted tender lifecycle receipts.
 * No discovery, status inference from a deadline, or activation is performed here. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GovAITenderView=api;})(typeof globalThis==='object'?globalThis:this,function(){
  'use strict';
  const terminal=new Set(['CANCELLED','AWARDED','CLOSED','EXPIRED']);
  function awareMillis(value){
    if(typeof value!=='string')return null;
    const m=value.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,3})?(Z|[+-]\d{2}:\d{2})$/);if(!m)return null;
    const [y,mon,d,h,min,sec]=m.slice(1,7).map(Number);if(y<1000||mon<1||mon>12||d<1||d>new Date(Date.UTC(y,mon,0)).getUTCDate()||h>23||min>59||sec>59)return null;
    if(m[7]!=='Z'&&(+m[7].slice(1,3)>14||+m[7].slice(4,6)>59||(+m[7].slice(1,3)===14&&+m[7].slice(4,6)!==0)))return null;
    const n=Date.parse(value);return Number.isFinite(n)?n:null;
  }
  function istDate(ms){return Number.isFinite(ms)?new Date(ms+330*60*1000).toISOString().slice(0,10):'';}
  function isTech(row){return row?.classification_status==='human_reviewed_technology'&&row?.review?.review_status==='accepted'&&Array.isArray(row.category)&&row.category.length>0&&['direct_technology','embedded_technology_candidate'].includes(row.technology_relevance_candidate);}
  function projectTender(row,receipt,now,source){
    const result=(group,reason,checked=null,deadline=null)=>({group,reason,checked,deadline});
    if(!row||!row.tender_id||!Number.isFinite(now))return result('review','missing_record_or_clock');
    // Explicit receipt binds the specific tender. Receipt map is admitted separately from candidates.
    if(receipt && receipt.tender_id===row.tender_id&&receipt.authority==='OFFICIAL_LIFECYCLE_REVIEW'&&receipt.verified===true){
      const checked=awareMillis(receipt.checked_at), deadline=awareMillis(receipt.effective_deadline);
      if(checked===null||checked>now)return result('review','invalid_receipt_time');
      if(terminal.has(receipt.status))return result('archive','official_terminal_receipt',receipt.checked_at,receipt.effective_deadline||null);
      if(receipt.status!=='OPEN')return result('review','submission_open_not_verified',receipt.checked_at);
      if(receipt.corrigendum_state!=='CHECKED')return result('review','corrigenda_not_checked',receipt.checked_at);
      if(istDate(checked)!==istDate(now)||now-checked>86400000)return result('review','stale_receipt',receipt.checked_at);
      const recorded=awareMillis(row.revised_deadline||row.original_deadline);
      if(deadline===null||deadline<=now||recorded!==deadline)return result('review','effective_deadline_not_current_or_mismatch',receipt.checked_at,receipt.effective_deadline||null);
      if(row.verification_status!=='verified'||!isTech(row))return result('review','technology_or_record_review_pending',receipt.checked_at,receipt.effective_deadline);
      return result('active','official_open_fresh_current_technology',receipt.checked_at,receipt.effective_deadline);
    }
    // Retain a previously documented *historical original-retender event*, not an award/current-state inference.
    const originalRetender=Array.isArray(row.lifecycle_observations)&&row.lifecycle_observations.find(e=>e.event_type==='official_retender_corrigendum'&&e.source_checked==='official_public_tender_portal'&&awareMillis(e.observed_at)!==null&&awareMillis(e.observed_at)<=now);
    if(row.current_status==='retendered'&&row.verification_status==='officially_reported'&&source?.source_id===row.source_id&&source?.source_type==='official_state_eprocurement_tender_notice'&&originalRetender)return result('archive','historical_official_retender_original',originalRetender.observed_at,row.revised_deadline||row.original_deadline||null);
    if(row.classification_status==='rejected_non_technology'||row.classification_status==='non_technology_procurement_candidate'||row.technology_relevance_candidate==='non_technology_goods_candidate')return result('review','non_technology_or_exclusion_candidate');
    const recorded=awareMillis(row.revised_deadline||row.original_deadline);
    if(recorded!==null&&recorded<=now)return result('review','recorded_deadline_passed_latest_status_unknown',null,row.revised_deadline||row.original_deadline);
    return result('review','authoritative_open_receipt_missing');
  }
  function indexExactLiveRecords(records,type){const key=type==='tender'?'tender_id':type==='entity'?'entity_id':null;const result=new Map(),duplicate=new Set();if(!key)return result;for(const row of Array.isArray(records)?records:[]){const id=row?.[key];if(typeof id!=='string'||!id)continue;if(result.has(id)||duplicate.has(id)){result.delete(id);duplicate.add(id);continue;}if(row.record?.[key]===id)result.set(id,row);else duplicate.add(id);}return result;}
  return {projectTender,awareMillis,istDate,indexExactLiveRecords};
});
