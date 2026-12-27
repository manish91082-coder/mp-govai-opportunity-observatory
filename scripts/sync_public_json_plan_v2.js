"use strict";
// Pure, secret-free planning. No connection is opened until this succeeds.
const REQUIRED = Object.freeze(["entities","relationships","sources","evidence_claims","digital_system_observations","statewide_process_observations","process_surface_observations","tenders","opportunity_hypotheses"]);
const OWN = (o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const ID = /^[A-Za-z0-9][A-Za-z0-9._:/-]{0,199}$/;
const arr = x => Array.isArray(x)?x:[];
function makePlan(input, reviewed={}) {
 const partial=reviewed.mode==="ADDITIVE_ONLY_HELD_EXISTING";
 const held=[],seenHeld=new Set();
 function hold(table,id,x,reason){const k=table+":"+id,h=reviewed.held?.[k];if(!partial||!h||h.reason!==reason||typeof reviewed.recordSha!=="function"||reviewed.recordSha(x)!==h.raw_sha256)return false;seenHeld.add(k);held.push({table,id,reason,raw_sha256:h.raw_sha256});return true;}
 const errors = Object.create(null), fail=(code)=>{errors[code]=(errors[code]||0)+1;};
 const datasets={};
 for(const name of REQUIRED) {
  if(!OWN(input,name)||!Array.isArray(input[name])||input[name].length===0) {fail("MISSING_OR_EMPTY_DATASET");datasets[name]=[];}
  else datasets[name]=input[name];
 }
 const d=datasets, plans={};
 function index(rows,key) {
  const map=new Map();
  for(const x of rows) {
   if(!x||typeof x!=="object"||Array.isArray(x)){fail("INVALID_RECORD");continue;}
   const id=key(x);
   if(typeof id!=="string"||!ID.test(id)){fail("INVALID_ID");continue;}
   if(map.has(id)){fail("DUPLICATE_ID");continue;}
   map.set(id,x);
  } return map;
 }
 const entities=index(d.entities,x=>x.entity_id), relationships=index(d.relationships,x=>x.relationship_id);
 const sources=index(d.sources,x=>x.source_id), claims=index(d.evidence_claims,x=>x.claim_id);
 const systems=index(d.digital_system_observations,x=>x.system_observation_id);
 const processes=index([...d.statewide_process_observations,...d.process_surface_observations],x=>x.process_observation_id);
 const tenders=index(d.tenders,x=>x.tender_id), opportunities=index(d.opportunity_hypotheses,x=>x.opportunity_id||x.hypothesis_id);
 const byUrl=new Map();
 for(const [id,x] of sources) {
  if(typeof x.url!=="string"||!/^https?:\/\/[^ ]+$/.test(x.url)){fail("INVALID_SOURCE_URL");continue;}
  const list=byUrl.get(x.url)||[];list.push(id);byUrl.set(x.url,list);
  if(x.enabled!==false)fail("MONITOR_NOT_DISABLED");
 }
 function known(ids,index,code) {
  if(!Array.isArray(ids)){fail("INVALID_LINK_ARRAY");return [];}
  for(const id of ids)if(typeof id!=="string"||!index.has(id))fail(code);
  if(new Set(ids).size!==ids.length)fail("DUPLICATE_LINK");
  return ids.slice();
 }
 function field(x,k,index,code){if(!OWN(x,k))return [];return known(x[k],index,code);}
 function opt(v,index,code) { if(v===null||v===undefined)return null; if(typeof v!=="string"||!index.has(v)){fail(code);return null;}return v; }
 function row(table,key,obj){(plans[table]??=[]).push({key,record:obj});}
 const aliasOwners=new Map();
 for(const [id,x] of entities) {
  field(x,"evidence_ids",claims,"UNKNOWN_ENTITY_CLAIM");opt(x.parent_entity_id,entities,"UNKNOWN_ENTITY_PARENT");
  row("institutions",id,{entity_id:id,name:x.name||x.name_en||id,name_hi:x.name_hi||null,entity_type:x.entity_type||"unknown",legal_status:x.legal_form||null,verification_status:x.verification_status||"candidate",source_updated_at:x.last_reviewed_at||null,record:x});
  if(x.aliases!==undefined&&!Array.isArray(x.aliases))fail("INVALID_ALIAS_ARRAY");
  const seen=new Set();
  for(const alias of arr(x.aliases)){if(typeof alias!=="string"||!alias.trim()||alias.length>1000){fail("INVALID_ALIAS");continue;}if(seen.has(alias)){fail("DUPLICATE_ALIAS");continue;}const normalized=alias.normalize("NFKC").trim().toLowerCase();if(aliasOwners.has(normalized)&&aliasOwners.get(normalized)!==id)fail("CONFLICTING_ALIAS");aliasOwners.set(normalized,id);seen.add(alias);row("entity_aliases",[id,alias,"und"],{entity_id:id,alias,language_code:"und"});}
 }
 for(const [id,x] of relationships){
  const from=opt(x.from_entity_id,entities,"UNKNOWN_RELATIONSHIP_ENDPOINT"),to=opt(x.to_entity_id,entities,"UNKNOWN_RELATIONSHIP_ENDPOINT");
  if(!from||!to||from===to)fail("INVALID_RELATIONSHIP");
  row("entity_relationships",id,{relationship_id:id,from_entity_id:from,to_entity_id:to,relationship_type:x.relationship_type||"observed",verification_status:x.verification_status||"candidate",evidence_ids:field(x,"basis_claim_ids",claims,"UNKNOWN_RELATIONSHIP_CLAIM"),record:x});
 }
 for(const [id,x] of sources){opt(x.related_gazette_source_id,sources,"UNKNOWN_RELATED_SOURCE");opt(x.related_gazette_claim_id,claims,"UNKNOWN_RELATED_CLAIM");row("sources",id,{source_id:id,title:x.title||id,url:x.url,publisher:x.publisher||null,source_type:x.source_type||null,access_mode:x.monitoring_mode||"manual_review_only",enabled:false,last_verified_at:x.last_verified_at||null,record:x});}
 for(const [id,x] of claims){
  const declared=field(x,"source_ids",sources,"UNKNOWN_CLAIM_SOURCE");
  const explicit=known([...declared,...(x.source_id?[x.source_id]:[])],sources,"UNKNOWN_CLAIM_SOURCE");
  field(x,"related_source_ids",sources,"UNKNOWN_RELATED_SOURCE");field(x,"related_claim_ids",claims,"UNKNOWN_RELATED_CLAIM");
  for(const k of ["related_gazette_source_id","related_forwarding_circular_source_id","related_follow_up_circular_source_id"])opt(x[k],sources,"UNKNOWN_RELATED_SOURCE");
  for(const k of ["related_gazette_claim_id","related_forwarding_circular_claim_id","related_follow_up_circular_claim_id","compared_address_claim_id","compared_departmental_claim_id"])opt(x[k],claims,"UNKNOWN_RELATED_CLAIM");field(x,"later_official_effective_date_claim_ids",claims,"UNKNOWN_RELATED_CLAIM");
  let resolved=explicit;
  if(x.source_url){const urls=byUrl.get(x.source_url)||[];if(!urls.length)fail("UNKNOWN_CLAIM_URL");
   if(urls.length===1){resolved=[...new Set([...explicit,...urls])];}
   else if(!explicit.some(i=>urls.includes(i))){const decision=reviewed.claimSource?.[id];if(decision&&decision.source_url===x.source_url&&decision.claim_record_sha===reviewed.recordSha?.(x)&&urls.includes(decision.source_id)&&decision.source_record_sha===reviewed.recordSha?.(sources.get(decision.source_id)))resolved=[...new Set([...explicit,decision.source_id])];else if(hold("evidence_claims",id,x,"AMBIGUOUS_CLAIM_SOURCE_URL")){row("evidence_claims",id,{claim_id:id,record:x,held:true});continue;}else fail("AMBIGUOUS_CLAIM_SOURCE_URL");}
  }
  if(!resolved.length)fail("CLAIM_WITHOUT_SOURCE");
  row("evidence_claims",id,{claim_id:id,claim_text:x.claim_text||"",evidence_grade:x.evidence_grade||null,verification_status:x.verification_status||"unverified",source_ids:resolved,retrieved_at:x.retrieved_at||null,record:x});
 }
 for(const [id,x] of systems){
  field(x,"source_ids",sources,"UNKNOWN_SYSTEM_SOURCE");
  known(x.source_claim_id?[x.source_claim_id]:[],claims,"UNKNOWN_SYSTEM_CLAIM");
  if(x.owner_entity_candidate_id&&!entities.has(x.owner_entity_candidate_id)&&hold("systems",id,x,"UNKNOWN_SYSTEM_OWNER")){row("systems",id,{system_id:id,record:x,held:true});continue;}
  row("systems",id,{system_id:id,name:x.system_name||id,owner_entity_id:(()=>{const v=x.owner_entity_candidate_id;if(v&&!entities.has(v)){const decision=reviewed.systemOwner?.[id];if(decision&&decision.source_owner_id===v&&decision.system_record_sha===reviewed.recordSha?.(x)&&decision.disposition==="UNRESOLVED_NONINSTITUTION_OWNER"&&decision.relational_owner===null)return null;}return opt(v,entities,"UNKNOWN_SYSTEM_OWNER");})(),system_type:x.system_category||null,deployment_status:x.operational_status||"unverified",verification_status:x.employee_workflow_usage||"observation",record:x});
 }
 for(const [id,x] of processes){
  const currentEvidence=field(x,"claim_ids",claims,"UNKNOWN_PROCESS_CLAIM"),manualEvidence=field(x,"manual_claim_ids",claims,"UNKNOWN_PROCESS_CLAIM");
  const evidence=known([...currentEvidence,...manualEvidence],claims,"UNKNOWN_PROCESS_CLAIM");field(x,"system_observation_ids",systems,"UNKNOWN_PROCESS_SYSTEM");
  known(x.source_claim_id?[x.source_claim_id]:[],claims,"UNKNOWN_PROCESS_CLAIM");
  field(x,"source_ids",sources,"UNKNOWN_PROCESS_SOURCE");field(x,"manual_source_ids",sources,"UNKNOWN_PROCESS_SOURCE");known(x.source_id?[x.source_id]:[],sources,"UNKNOWN_PROCESS_SOURCE");
  row("process_observations",id,{process_id:id,entity_id:opt(x.entity_id||x.owner_entity_id,entities,"UNKNOWN_PROCESS_OWNER"),process_name:x.process_name||x.observed_process_topic||id,process_scope:x.scope_level||x.process_domain||null,lifecycle_status:x.candidate_status||x.evidence_status||"observation",evidence_ids:evidence,record:x});
 }
 for(const [id,x] of tenders){
  field(x,"evidence_ids",claims,"UNKNOWN_TENDER_CLAIM");
  known(x.source_id?[x.source_id]:[],sources,"UNKNOWN_TENDER_SOURCE");
  row("tenders",id,{tender_id:id,issuer_entity_id:opt(x.issuing_entity_id,entities,"UNKNOWN_TENDER_ISSUER"),reference_no:x.reference_number||null,title:x.title||id,lifecycle_status:x.current_status||"unknown",published_at:x.publish_date||null,deadline_at:x.revised_deadline||null,last_verified_at:x.last_verified_at||null,official_url:x.official_portal_url||null,record:x});
 }
 for(const [id,x] of opportunities){
  field(x,"source_ids",sources,"UNKNOWN_OPPORTUNITY_SOURCE");field(x,"process_ids",processes,"UNKNOWN_OPPORTUNITY_PROCESS");
  row("opportunity_hypotheses",id,{opportunity_id:id,entity_id:opt(x.entity_id,entities,"UNKNOWN_OPPORTUNITY_OWNER"),title:x.title||id,status:x.status||"discovery_hypothesis_only",solution_options:x.solution_options||[],evidence_ids:field(x,"evidence_ids",claims,"UNKNOWN_OPPORTUNITY_CLAIM"),record:x});
 }
 if(partial&&Object.keys(reviewed.held??{}).some(k=>!seenHeld.has(k)))fail("UNUSED_HELD_AUTHORIZATION");
 if(Object.keys(errors).length)return {ok:false,errors,plans:null,held:[]};
 return {ok:true,errors:{},plans,held,mode:partial?"ADDITIVE_ONLY_HELD_EXISTING":"FULL"};
}
module.exports={REQUIRED,makePlan};