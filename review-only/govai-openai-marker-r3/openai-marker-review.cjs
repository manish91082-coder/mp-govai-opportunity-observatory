"use strict";
// Local source review only. No network, credentials, workflow registration, or live adapter.
const crypto=require("node:crypto");
const fs=require("node:fs");
const path=require("node:path");
const {JOBS,VALIDATE_PATH,VALIDATE_ID,REPO}=require("./verify-govai-provider-five-job-review-v2.js");
const BASE="76078b0a1db7ff9e6c975bc75ce7ccd7f6c4744e";
const BASE_TREE="bcab9ce8a2c63eaf63bb2e63c2c1c168e967637f";
const BASE_VALIDATE_RUN="52134911107";
const FUTURE_PATH=".github/workflows/govai-openai-marker-once.yml";
const MARKER="GOVAI_OPENAI_SYNTHETIC_MARKER_V1";
const MODEL="gpt-6-luna";
const GLOBAL_FENCE="govai-openai-marker-v1"; // independent from Gemini/data sync, never per run
const MAX_INPUT=10000,MAX_OUTPUT=500;
const RESERVE_MICRO_USD=25000; // $0.025; full reservation retained even on unknown
const MAX_MICRO_USD=50000; // strict less than $0.05
const LIVE_ENABLED=false;
const sha=s=>crypto.createHash("sha256").update(s).digest("hex");
const exactId=x=>typeof x==="string"&&/^[1-9][0-9]{0,14}$/.test(x);
const exactSha=x=>typeof x==="string"&&/^[a-f0-9]{40}$/.test(x);
const exactDigest=x=>typeof x==="string"&&/^[a-f0-9]{64}$/.test(x);
const requireGate=ok=>{if(!ok)throw Error("GOVAI_OPENAI_REVIEW_DENIED");};
function request(){
 return {model:MODEL,input:"Synthetic QA only. Return exactly this marker, no other characters: "+MARKER,
 max_output_tokens:MAX_OUTPUT,store:false,tools:[],tool_choice:"none",stream:false,
 background:false,service_tier:"default",truncation:"disabled",reasoning:{effort:"none"}};
}
const REQUEST_SHA=sha(JSON.stringify(request()));
const FIXTURE_SHA=sha(JSON.stringify({marker:MARKER,request_sha256:REQUEST_SHA}));
// This is only shape validation of trusted metadata, not evidence authentication.
// Old Gemini workflow identity is expressly not accepted. Future workflow ID must be
// independently reviewed after registration; the code path remains disabled.
function verifyReview(meta,pins,downstream,nowMs){
 requireGate(Number.isSafeInteger(nowMs));
 requireGate(pins?.reviewBase===BASE&&pins.reviewBaseTree===BASE_TREE&&pins.reviewBaseValidateRun===BASE_VALIDATE_RUN);
 requireGate(exactSha(pins.sourceSha)&&pins.sourceSha!==BASE&&exactDigest(pins.packageSha)&&pins.fixtureSha===FIXTURE_SHA);
 requireGate(exactId(pins.validationRunId)&&exactId(pins.downstreamRunId)&&pins.validationRunId!==pins.downstreamRunId&&pins.validationRunId!==BASE_VALIDATE_RUN);
 requireGate(Number.isSafeInteger(pins.workflowId)&&pins.workflowId>0&&![VALIDATE_ID,470289064,470289068].includes(pins.workflowId));
 requireGate(Number.isSafeInteger(pins.expiryMs)&&pins.expiryMs>nowMs&&pins.expiryMs-nowMs<=900000);
 const s=pins.sourceSha,v=pins.validationRunId,d=pins.downstreamRunId;
 for(const r of [meta?.first,meta?.last])requireGate(r?.ref==="refs/heads/main"&&r.object?.type==="commit"&&r.object.sha===s);
 const w=meta?.workflow,r=meta?.run,j=meta?.jobs;
 requireGate(w?.id===VALIDATE_ID&&w.path===VALIDATE_PATH&&w.name==="Validate Observatory"&&w.state==="active");
 requireGate(String(r?.id)===v&&r.workflow_id===VALIDATE_ID&&r.path===VALIDATE_PATH&&r.name==="Validate Observatory"&&r.event==="push"&&r.head_sha===s&&r.head_branch==="main"&&r.run_attempt===1&&r.status==="completed"&&r.conclusion==="success"&&r.repository?.full_name===REPO&&r.head_repository?.full_name===REPO&&r.actor?.login==="manish91082-coder"&&r.triggering_actor?.login==="manish91082-coder");
 requireGate(j?.total_count===5&&Array.isArray(j.jobs)&&j.jobs.length===5&&j.jobs.map(x=>x?.name).sort().join("\n")===JOBS.join("\n"));
 for(const x of j.jobs)requireGate(String(x.run_id)===v&&x.run_attempt===1&&x.head_sha===s&&x.status==="completed"&&x.conclusion==="success");
 const bot=x=>x?.login==="github-actions[bot]"&&x.id===41898282;
 requireGate(String(downstream?.id)===d&&downstream.workflow_id===pins.workflowId&&downstream.path===FUTURE_PATH&&downstream.event==="workflow_dispatch"&&downstream.head_sha===s&&downstream.head_branch==="main"&&downstream.run_attempt===1&&downstream.repository?.full_name===REPO&&downstream.head_repository?.full_name===REPO&&bot(downstream.actor)&&bot(downstream.triggering_actor));
 // Owner approval, independent admission and current balance/protection evidence remain
 // external review prerequisites; booleans from a caller do not constitute them.
 return Object.freeze({fence:GLOBAL_FENCE,sourceSha:s,validationRunId:v,downstreamRunId:d,fixtureSha:FIXTURE_SHA,packageSha:pins.packageSha,expiryMs:pins.expiryMs,reserveMicroUsd:RESERVE_MICRO_USD});
}
// Fixed safe maximum is assessed at independently pinned standard rates, not a provider
// billing assurance. 0.1/0.5 USD per million means units of 0.1/0.5 microUSD/token.
function estimatedMicroUsd(input,output){
 requireGate(Number.isInteger(input)&&input>=1&&input<=MAX_INPUT&&Number.isInteger(output)&&output>=1&&output<=MAX_OUTPUT);
 return Math.ceil((input+output*5)/10);
}
// Current official REST Responses create/retrieve schema, deliberately reduced
// to the exact benign fields of this fixture. Unknown keys (even null) HOLD.
// SDK-only output_text and request-only background_options are NOT wire fields.
const plain=x=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.getPrototypeOf(x)===Object.prototype;
const keysOnly=(x,keys)=>plain(x)&&Object.keys(x).every(k=>keys.includes(k));
const has=(x,k)=>Object.hasOwn(x,k);
const nullable=(x,k)=>!has(x,k)||x[k]===null;
const missing=(x,k)=>!has(x,k);
const optional=(x,k,p)=>missing(x,k)||p(x[k]);
const emptyObj=x=>plain(x)&&Object.keys(x).length===0;
const REQUIRED_RESPONSE_FIELDS=Object.freeze(["id","object","access_programs","created_at","error","incomplete_details","instructions","metadata","model","output","parallel_tool_calls","temperature","tool_choice","tools","top_p","status","store","service_tier","max_output_tokens","truncation","reasoning","usage"]);
const OPTIONAL_RESPONSE_FIELDS=Object.freeze(["background","completed_at","conversation","image","input_transformations","max_tool_calls","moderation","previous_response_id","prompt","prompt_cache_diagnostics","prompt_cache_key","prompt_cache_options","prompt_cache_retention","safety_identifier","text","tool_usage","top_logprobs","user"]);
const allResponseFields=[...REQUIRED_RESPONSE_FIELDS,...OPTIONAL_RESPONSE_FIELDS];
const zeroFields=(o,required,optionalKeys=[])=>keysOnly(o,[...required,...optionalKeys])&&required.every(k=>has(o,k)&&o[k]===0)&&optionalKeys.every(k=>optional(o,k,v=>v===0));
function zeroToolUsage(o){
 return keysOnly(o,["image_gen","web_search"])&&has(o,"image_gen")&&has(o,"web_search")&&zeroFields(o.web_search,["num_requests"])&&
 keysOnly(o.image_gen,["input_tokens","input_tokens_details","output_tokens","total_tokens","cached_tokens","cached_tokens_details","output_tokens_details"])&&
 ["input_tokens","output_tokens","total_tokens"].every(k=>has(o.image_gen,k)&&o.image_gen[k]===0)&&
 zeroFields(o.image_gen.input_tokens_details,["image_tokens","text_tokens"])&&
 optional(o.image_gen,"cached_tokens",x=>x===0)&&optional(o.image_gen,"cached_tokens_details",x=>zeroFields(x,["cached_image_tokens","cached_text_tokens"]))&&optional(o.image_gen,"output_tokens_details",x=>zeroFields(x,["image_tokens","text_tokens"]));
}
function verifyTopLevel(body){
 requireGate(keysOnly(body,allResponseFields)&&REQUIRED_RESPONSE_FIELDS.every(k=>has(body,k)));
 requireGate(typeof body.id==="string"&&/^resp_[A-Za-z0-9_-]{1,128}$/.test(body.id)&&Number.isSafeInteger(body.created_at)&&body.created_at>0);
 requireGate(body.error===null&&body.incomplete_details===null&&body.instructions===null&&(body.metadata===null||emptyObj(body.metadata)));
 requireGate(body.access_programs===null||keysOnly(body.access_programs,["cyber"])&&body.access_programs.cyber==="standard");
 requireGate(typeof body.parallel_tool_calls==="boolean"&&body.temperature===1&&body.top_p===1);
 requireGate(optional(body,"completed_at",v=>v===null||Number.isSafeInteger(v)&&v>=body.created_at));
 for(const k of ["conversation","previous_response_id","prompt","prompt_cache_key","safety_identifier","user","moderation"])requireGate(nullable(body,k));
 for(const k of ["image","prompt_cache_diagnostics"])requireGate(missing(body,k)); // unrequested optional non-null official fields
 requireGate(optional(body,"input_transformations",v=>Array.isArray(v)&&v.length===0)&&optional(body,"max_tool_calls",v=>v===null||v===0)&&optional(body,"top_logprobs",v=>v===null||v===0));
 requireGate(optional(body,"text",v=>keysOnly(v,["format","verbosity"])&&optional(v,"format",f=>keysOnly(f,["type"])&&f.type==="text")&&optional(v,"verbosity",x=>x===null||x==="medium")));
 // Documented future-model default 24h retention is not a cache-write claim.
 // Only ordinary implicit default 30m configuration with no comparison is allowed.
 requireGate(optional(body,"prompt_cache_retention",v=>v===null||v==="24h")&&optional(body,"prompt_cache_options",v=>keysOnly(v,["mode","ttl","comparison_response_id"])&&v.mode==="implicit"&&v.ttl==="30m"&&nullable(v,"comparison_response_id")));
 requireGate(optional(body,"tool_usage",zeroToolUsage));
}
function responseReceipt(body) {
 verifyTopLevel(body);
 // Strict dedicated marker shape; no thought summaries, tools, citations, files, arbitrary text.
 requireGate(body?.object==="response"&&body.status==="completed"&&body.error==null&&body.incomplete_details==null&&body.model===MODEL&&body.store===false&&body.service_tier==="default");
 // Required exact response echoes; optional documented context fields may be
 // omitted only where the Responses schema allows omission. Null is accepted
 // only for fields documented nullable; contradictory context is always denied.
 requireGate(body.tool_choice==="none"&&body.truncation==="disabled"&&
   (body.background===undefined||body.background===false)&&
   (body.previous_response_id===undefined||body.previous_response_id===null)&&
   (body.conversation===undefined||body.conversation===null));
 const r=body.reasoning;
 requireGate(r!==null&&typeof r==="object"&&!Array.isArray(r)&&r.effort==="none"&&
   (r.summary===undefined||r.summary===null)&&
   (r.mode===undefined||r.mode==="standard")&&
   (r.context===undefined||r.context===null)&&
   Object.keys(r).every(k=>["effort","summary","mode","context"].includes(k)));
 requireGate(body.max_output_tokens===MAX_OUTPUT&&Array.isArray(body.tools)&&body.tools.length===0&&Array.isArray(body.output)&&body.output.length===1);
 const m=body.output[0];
 requireGate(m?.type==="message"&&m.role==="assistant"&&m.status==="completed"&&Array.isArray(m.content)&&m.content.length===1);
 const p=m.content[0];
 requireGate(p?.type==="output_text"&&p.text===MARKER&&Array.isArray(p.annotations)&&p.annotations.length===0&&Object.keys(p).every(k=>["type","text","annotations","logprobs"].includes(k)));
 requireGate(p.logprobs===undefined||Array.isArray(p.logprobs)&&p.logprobs.length===0);
 const u=body.usage;
 requireGate(u?.total_tokens===u?.input_tokens+u?.output_tokens);
 const c=estimatedMicroUsd(u.input_tokens,u.output_tokens);
 requireGate(keysOnly(u,["input_tokens","input_tokens_details","output_tokens","output_tokens_details","total_tokens"])&&
 keysOnly(u.input_tokens_details,["cached_tokens","cache_write_tokens","cache_write_tokens_details"])&&
 u.input_tokens_details.cached_tokens===0&&u.input_tokens_details.cache_write_tokens===0&&
 optional(u.input_tokens_details,"cache_write_tokens_details",v=>zeroFields(v,["ttl_12h_tokens","ttl_30m_tokens"]))&&
 zeroFields(u.output_tokens_details,["reasoning_tokens"])&&c<RESERVE_MICRO_USD);
 return Object.freeze({status:"MARKER_SHAPE_ONLY",inputTokens:u.input_tokens,outputTokens:u.output_tokens,estimatedMicroUsd:c,actualBilling:"UNVERIFIED"});
}
// Local disposable filesystem proof of a persistent pre-dispatch claim. This is NOT
// a multi-runner store. Never use runner-local files/artifacts/cache for real CI fencing.
function reserveLocalOnly(dir,claim) {
 requireGate(claim?.fence===GLOBAL_FENCE&&claim.reserveMicroUsd===RESERVE_MICRO_USD&&RESERVE_MICRO_USD<MAX_MICRO_USD&&exactSha(claim.sourceSha)&&exactId(claim.downstreamRunId)&&claim.fixtureSha===FIXTURE_SHA);
 let fd;
 try {
   const st=fs.lstatSync(dir);requireGate(st.isDirectory()&&!st.isSymbolicLink()&&(st.mode&0o077)===0);
   const file=path.join(dir,GLOBAL_FENCE+".claim");
   fd=fs.openSync(file,"wx",0o600);
   fs.writeFileSync(fd,JSON.stringify(claim)+"\n");
   fs.fsyncSync(fd);
   fs.closeSync(fd);fd=undefined;
   const dfd=fs.openSync(dir,"r");try{fs.fsyncSync(dfd);}finally{fs.closeSync(dfd);}
   return "LOCAL_DURABLE_CLAIM_ACK";
 } catch(e) {
   if(fd!==undefined){try{fs.closeSync(fd);}catch{}}
   // Even partial file / unknown acknowledgement permanently burns this local namespace.
   return e?.code==="EEXIST"?"HOLD_EXISTING":"HOLD_UNKNOWN";
 }
}
// The local caller is irrevocably consumed before *any* filesystem operation,
// including errors before an exclusive claim exists. A fresh process or another
// caller cannot infer a safe retry from an absent file: actual cross-process
// pre-create failure durability requires independent reviewed external admission.
function createLocalAttempt() {
 let consumed=false;
 return Object.freeze({reserve(dir,claim){
   if(consumed)return "HOLD_CALLER_CONSUMED";
   consumed=true;
   try{return reserveLocalOnly(dir,claim);}catch{return "HOLD_UNKNOWN";}
 }});
}
function authorizeLive(){requireGate(LIVE_ENABLED);}
module.exports={BASE,BASE_TREE,BASE_VALIDATE_RUN,FUTURE_PATH,MARKER,MODEL,GLOBAL_FENCE,MAX_INPUT,MAX_OUTPUT,RESERVE_MICRO_USD,MAX_MICRO_USD,FIXTURE_SHA,REQUEST_SHA,LIVE_ENABLED,request,verifyReview,estimatedMicroUsd,responseReceipt,createLocalAttempt,authorizeLive};
