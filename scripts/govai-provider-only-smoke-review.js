"use strict";
// Source-only review. This constant deliberately prevents CLI network execution.
const COMMISSIONED=false;
const {createHash}=require("node:crypto");
const REPO="manish91082-coder/mp-govai-opportunity-observatory",CLAIM="GOVAI_SYNTHETIC_TEST_V1",REF="refs/tags/govai-gemini-provider-only-v1-consumed",REF_PATH="tags/govai-gemini-provider-only-v1-consumed",API="https://api.github.com/repos/"+REPO;
const GEMINI="https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",MODEL="gemini-3.5-flash-lite",MARKER="SYNTHETIC-01";
const SHA=/^[a-f0-9]{40}$/,HASH=/^[a-f0-9]{64}$/,RUN=/^[1-9][0-9]{0,19}$/;
const hash=s=>createHash("sha256").update(s).digest("hex");
function exactScope(e){
 if(e.GITHUB_REPOSITORY!==REPO||e.GITHUB_EVENT_NAME!=="workflow_dispatch"||e.GITHUB_REF!=="refs/heads/main"||e.GITHUB_RUN_ATTEMPT!=="1"||!SHA.test(e.GITHUB_SHA??"")||!RUN.test(e.GITHUB_RUN_ID??"")||e.GOVAI_PROVIDER_APPROVED_SHA!==e.GITHUB_SHA||e.GOVAI_PROVIDER_APPROVED_RUN_ID!==e.GITHUB_RUN_ID||!HASH.test(e.GOVAI_PROVIDER_ADMISSION_REVIEW_SHA??""))return null;
 return Object.freeze({repo:REPO,sha:e.GITHUB_SHA,runId:e.GITHUB_RUN_ID,attempt:"1",reviewSha:e.GOVAI_PROVIDER_ADMISSION_REVIEW_SHA,claim:CLAIM,ref:REF});
}
function validScope(s){return s&&s.repo===REPO&&SHA.test(s.sha)&&RUN.test(s.runId)&&s.attempt==="1"&&HASH.test(s.reviewSha)&&s.claim===CLAIM&&s.ref===REF;}
function binding(s){return hash([s.repo,s.sha,s.runId,s.attempt,s.reviewSha,s.claim,s.ref].join("\n"));}
function boundedText(s,max=2048){return typeof s==="string"&&s.length>0&&s.length<=max&&s.trim()===s&&!/[\u0000-\u001f\u007f]/.test(s);}
async function body(response,max=32768){
 const reader=response?.body?.getReader?.();if(!reader)throw Error("INVALID_RESPONSE");
 let n=0;const chunks=[];
 for(;;){const {done,value}=await reader.read();if(done)break;if(!(value instanceof Uint8Array)||n+value.byteLength>max){try{await reader.cancel()}catch{}throw Error("INVALID_RESPONSE");}n+=value.byteLength;chunks.push(Buffer.from(value));}
 return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
const options=(token,method,extra={})=>({method,redirect:"error",cache:"no-store",headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28",...(method==="POST"?{"Content-Type":"application/json"}:{})},signal:AbortSignal.timeout(8000),...extra});
function exactRef(x,s){return x?.ref===REF&&x.object?.type==="commit"&&x.object?.sha===s.sha;}
async function checkMainAndValidation(s,token,fetcher){
 const a=await fetcher(API+"/git/ref/heads/main",options(token,"GET"));
 if(a?.status!==200)return false;const x=await body(a);
 if(x?.ref!=="refs/heads/main"||x.object?.type!=="commit"||x.object?.sha!==s.sha)return false;
 const b=await fetcher(API+"/actions/runs?head_sha="+s.sha+"&event=push&status=success&per_page=100",options(token,"GET"));
 if(b?.status!==200)return false;const y=await body(b,262144);
 return Array.isArray(y.workflow_runs)&&y.workflow_runs.some(r=>r.name==="Validate Observatory"&&r.head_sha===s.sha&&r.head_branch==="main"&&r.event==="push"&&r.conclusion==="success");
}
async function reserveTag({scope:s,token,fetcher}={}){
 if(!validScope(s)||!boundedText(token)||typeof fetcher!=="function")return {ok:false,state:"ADMISSION_DISABLED"};
 try{
  if(!await checkMainAndValidation(s,token,fetcher))return {ok:false,state:"VALIDATED_MAIN_REQUIRED"};
  const before=await fetcher(API+"/git/ref/"+REF_PATH,options(token,"GET"));
  if(before?.status===200)return {ok:false,state:"FIXED_TAG_ALREADY_CONSUMED_NO_RETRY"};
  if(before?.status!==404)return {ok:false,state:"TAG_READ_UNKNOWN_NO_RETRY"};
  // Exactly one POST. No arbitrary ref, tag name, destination, payload, retries or force update.
  const created=await fetcher(API+"/git/refs",options(token,"POST",{body:JSON.stringify({ref:REF,sha:s.sha})}));
  if(created?.status!==201)return {ok:false,state:"TAG_CREATE_NOT_ACKNOWLEDGED_NO_RETRY"};
  if(!exactRef(await body(created),s))return {ok:false,state:"TAG_CREATE_ACK_INVALID_NO_RETRY"};
  return {ok:true,state:"TAG_CAS_ACKNOWLEDGED",binding:binding(s),runId:s.runId,sha:s.sha};
 }catch{return {ok:false,state:"TAG_CREATE_OR_READ_UNKNOWN_NO_RETRY"}}
}
function gateMatches(g,s){return g?.ok===true&&g.state==="TAG_CAS_ACKNOWLEDGED"&&g.runId===s.runId&&g.sha===s.sha&&g.binding===binding(s);}
async function readTag(s,token,fetcher){
 try{const r=await fetcher(API+"/git/ref/"+REF_PATH,options(token,"GET"));return r?.status===200&&exactRef(await body(r),s);}catch{return false;}
}
// No request generator, caller prompt, or helper-supplied result is trusted.
// Every invocation builds exactly this fresh fixed nested request.
function fixedMarkerBody(){
 return {systemInstruction:{parts:[{text:"Only repeat the fixed fictional public test marker. Do not add anything."}]},contents:[{role:"user",parts:[{text:"Return exactly GOVAI_SYNTHETIC_OK [SYNTHETIC-01]. This is fictional, not government evidence."}]}],generationConfig:{temperature:0,maxOutputTokens:128}};
}
// Conservative subset of the official GenerateContentResponse schema. Optional
// metadata not explicitly understood here is unsupported and must fail closed.
const objectValue=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
const onlyKeys=(x,keys)=>objectValue(x)&&Object.keys(x).every(k=>keys.includes(k));
const tokenCount=x=>Number.isSafeInteger(x)&&x>=0;
const detailSubtotal=rows=>rows.reduce((sum,row)=>sum+row.tokenCount,0);
const CATEGORY=new Set(["HARM_CATEGORY_UNSPECIFIED","HARM_CATEGORY_HARASSMENT","HARM_CATEGORY_HATE_SPEECH","HARM_CATEGORY_SEXUALLY_EXPLICIT","HARM_CATEGORY_DANGEROUS_CONTENT","HARM_CATEGORY_JAILBREAK"]);
const PROBABILITY=new Set(["HARM_PROBABILITY_UNSPECIFIED","NEGLIGIBLE","LOW","MEDIUM","HIGH"]);
function safeRatings(x){
 if(!Array.isArray(x)||x.length>CATEGORY.size)return false;
 const seen=new Set();
 for(const r of x){
  if(!onlyKeys(r,["category","probability","blocked"])||!CATEGORY.has(r.category)||!PROBABILITY.has(r.probability)||seen.has(r.category)||(Object.hasOwn(r,"blocked")&&r.blocked!==false))return false;
  seen.add(r.category);
 }
 return true;
}
function validPromptFeedback(x){
 // Official API says a present blockReason means no candidates. Even unspecified
 // or a block message alongside a returned candidate is unsupported here.
 return onlyKeys(x,["safetyRatings"])&&(!Object.hasOwn(x,"safetyRatings")||safeRatings(x.safetyRatings));
}
function textTokenDetails(x){
 // Fixed request/response are text only. Other modalities are unsupported.
 return Array.isArray(x)&&x.length<=1&&x.every(d=>onlyKeys(d,["modality","tokenCount"])&&d.modality==="TEXT"&&tokenCount(d.tokenCount));
}
function validUsage(x){
 const numeric=["promptTokenCount","cachedContentTokenCount","candidatesTokenCount","toolUsePromptTokenCount","thoughtsTokenCount","totalTokenCount"];
 const detail=["promptTokensDetails","cacheTokensDetails","candidatesTokensDetails","toolUsePromptTokensDetails"];
 if(!onlyKeys(x,[...numeric,...detail]))return false;
 for(const k of numeric)if(Object.hasOwn(x,k)&&!tokenCount(x[k]))return false;
 for(const k of detail)if(Object.hasOwn(x,k)&&!textTokenDetails(x[k]))return false;
 // Text-only detail subtotals must agree with their supplied aggregate and never exceed total.
 for(const [detailKey,countKey] of [["promptTokensDetails","promptTokenCount"],["candidatesTokensDetails","candidatesTokenCount"]])if(Object.hasOwn(x,detailKey)){
  const subtotal=detailSubtotal(x[detailKey]);
  if(!tokenCount(subtotal)||(Object.hasOwn(x,countKey)&&subtotal!==x[countKey])||(Object.hasOwn(x,"totalTokenCount")&&subtotal>x.totalTokenCount))return false;
 }
 // No caching or tools are requested. Contradictory metadata is not accepted.
 if((x.cachedContentTokenCount??0)!==0||(x.toolUsePromptTokenCount??0)!==0||(x.cacheTokensDetails?.length??0)!==0||(x.toolUsePromptTokensDetails?.length??0)!==0)return false;
 if(Object.hasOwn(x,"totalTokenCount")){
  const total=x.totalTokenCount;
  for(const k of ["promptTokenCount","candidatesTokenCount","thoughtsTokenCount"])if(Object.hasOwn(x,k)&&x[k]>total)return false;
  if(Object.hasOwn(x,"promptTokenCount")&&Object.hasOwn(x,"candidatesTokenCount")&&total!==x.promptTokenCount+x.candidatesTokenCount+(x.thoughtsTokenCount??0))return false;
 }
 return true;
}
function markerResponse(parsed){
 if(!onlyKeys(parsed,["candidates","promptFeedback","usageMetadata","modelVersion","responseId"])||!Array.isArray(parsed.candidates)||parsed.candidates.length!==1)return false;
 // Requested endpoint alone cannot establish actual provider model. Only the exact
 // reviewed model-version label is allowed; missing/different/unsupported versions fail.
 if(parsed.modelVersion!==MODEL)return false;
 if(Object.hasOwn(parsed,"responseId")&&!boundedText(parsed.responseId,256))return false;
 if(Object.hasOwn(parsed,"promptFeedback")&&!validPromptFeedback(parsed.promptFeedback))return false;
 if(Object.hasOwn(parsed,"usageMetadata")&&!validUsage(parsed.usageMetadata))return false;
 const c=parsed.candidates[0];
 if(!onlyKeys(c,["content","finishReason","index","safetyRatings","avgLogprobs","tokenCount"])||c.finishReason!=="STOP"||!objectValue(c.content)||!Array.isArray(c.content.parts)||c.content.parts.length!==1)return false;
 if(Object.hasOwn(c,"index")&&c.index!==0)return false;
 if(Object.hasOwn(c,"safetyRatings")&&!safeRatings(c.safetyRatings))return false;
 // One nonempty marker candidate: supplied candidate token count must be positive,
 // reconcile with the single-candidate aggregate if provided, and never exceed total.
 if(Object.hasOwn(c,"tokenCount")){
  if(!tokenCount(c.tokenCount)||c.tokenCount===0)return false;
  const u=parsed.usageMetadata;
  if(u&&(Object.hasOwn(u,"candidatesTokenCount")&&c.tokenCount!==u.candidatesTokenCount||Object.hasOwn(u,"totalTokenCount")&&c.tokenCount>u.totalTokenCount))return false;
 }
 if(Object.hasOwn(c,"avgLogprobs")&&(!Number.isFinite(c.avgLogprobs)||c.avgLogprobs>0))return false;
 if(Object.keys(c.content).sort().join()!=="parts,role"||c.content.role!=="model")return false;
 const p=c.content.parts[0];
 // Exactly one plain text part. No thought, inline data, tool call, second part or trim.
 return objectValue(p)&&Object.keys(p).length===1&&Object.hasOwn(p,"text")&&p.text==="GOVAI_SYNTHETIC_OK [SYNTHETIC-01]";
}
function makeProviderRunner({consumeProviderAttempt=null}={}){
 let invoked=false;
 return async function providerOnly({scope:s,gate,readToken,key,freeTierReviewSha,githubFetch,providerFetch}={}){
  if(!validScope(s)||!gateMatches(gate,s)||!boundedText(readToken)||!boundedText(key,256)||readToken===key||!HASH.test(freeTierReviewSha??"")||typeof githubFetch!=="function"||typeof providerFetch!=="function")return {ok:false,state:"PROVIDER_ADMISSION_DISABLED"};
  if(invoked)return {ok:false,state:"PROCESS_REPLAY_DENIED"};
  invoked=true;
  if(typeof consumeProviderAttempt!=="function")return {ok:false,state:"DURABLE_PROVIDER_CONSUMER_UNWIRED"};
  let admitted=false;try{admitted=(await consumeProviderAttempt(Object.freeze({binding:binding(s),claim:CLAIM,sha:s.sha,runId:s.runId,attempt:"1",freeTierReviewSha})))===true;}catch{return {ok:false,state:"PROVIDER_CONSUME_UNKNOWN_NO_RETRY"}}
  if(!admitted)return {ok:false,state:"PROVIDER_CONSUME_DENIED_NO_RETRY"};
  // Refresh real current main + exact successful validation after CAS. Then verify tag
  // immediately before the provider dispatch. A protected main freeze is still required:
  // a read-check cannot eliminate TOCTOU with an unrelated privileged concurrent push.
  try{if(!await checkMainAndValidation(s,readToken,githubFetch))return {ok:false,state:"POST_CAS_VALIDATED_MAIN_DENIED_NO_RETRY"};}catch{return {ok:false,state:"POST_CAS_VALIDATED_MAIN_UNKNOWN_NO_RETRY"}}
  if(!await readTag(s,readToken,githubFetch))return {ok:false,state:"TAG_SCOPE_READ_DENIED"};
  let httpStatus=null;
  try{
   const r=await providerFetch(GEMINI,{method:"POST",redirect:"error",headers:{"x-goog-api-key":key,"Content-Type":"application/json"},body:JSON.stringify(fixedMarkerBody()),signal:AbortSignal.timeout(15000)});
   if(Number.isInteger(r?.status)&&r.status>=100&&r.status<=599)httpStatus=r.status;
   if(httpStatus!==200||r?.ok!==true)return {ok:false,state:httpStatus===429?"TEST_PROVIDER_QUOTA":httpStatus===401||httpStatus===403?"TEST_PROVIDER_ACCESS_DENIED":"TEST_PROVIDER_UNAVAILABLE",httpStatus,hostedRoute:"NOT_TESTED_OR_ACTIVATED"};
   let parsed;try{parsed=await body(r,16384);}catch{return {ok:false,state:"TEST_PROVIDER_RESPONSE_INVALID",httpStatus,hostedRoute:"NOT_TESTED_OR_ACTIVATED"};}
   if(markerResponse(parsed)!==true)return {ok:false,state:"TEST_PROVIDER_RESPONSE_INVALID",httpStatus,hostedRoute:"NOT_TESTED_OR_ACTIVATED"};
   return {ok:true,state:"PROVIDER_ONLY_MARKER_VERIFIED",httpStatus:200,model:MODEL,modelVersion:parsed.modelVersion,citation:MARKER,cost:"FREE_TIER_PRECHECK_REVIEWED_NOT_BILLING_PROOF",hostedRoute:"NOT_TESTED_OR_ACTIVATED"};
  }catch{return {ok:false,state:"TEST_PROVIDER_UNAVAILABLE",httpStatus,hostedRoute:"NOT_TESTED_OR_ACTIVATED"};}
 };
}
// Only this invocation can get the immutable create-201 ACK and proceed; no caller
// can provide a prior receipt, custom provider helper, request body or marker.
async function runSingleProcess(args={}){
 if(!args||typeof args!=="object"||Array.isArray(args)||Object.keys(args).some(k=>!["scope","gateToken","key","freeTierReviewSha","githubFetch","providerFetch"].includes(k)))return {ok:false,state:"PROVIDER_ADMISSION_DISABLED"};
 const {scope:s,gateToken,key,freeTierReviewSha,githubFetch,providerFetch}=args;
 if(!validScope(s)||!boundedText(gateToken)||!boundedText(key,256)||gateToken===key||!HASH.test(freeTierReviewSha??"")||typeof githubFetch!=="function"||typeof providerFetch!=="function")return {ok:false,state:"PROVIDER_ADMISSION_DISABLED"};
 const gate=await reserveTag({scope:s,token:gateToken,fetcher:githubFetch});
 if(gate.ok!==true)return gate;
 let used=false;
 const consume=async c=>{if(used||c.binding!==gate.binding||c.claim!==CLAIM||c.sha!==s.sha||c.runId!==s.runId||c.attempt!=="1"||c.freeTierReviewSha!==freeTierReviewSha)return false;used=true;return true;};
 return makeProviderRunner({consumeProviderAttempt:consume})({scope:s,gate,readToken:gateToken,key,freeTierReviewSha,githubFetch,providerFetch});
}
async function cli(){
 // Literal compile-time gate; environment flags alone cannot enable network.
 if(!COMMISSIONED){console.log(JSON.stringify({ok:false,state:"SOURCE_REVIEW_ONLY_HARD_DISABLED"}));process.exitCode=1;return;}
 const e=process.env,s=exactScope(e);
 if(!s||e.GOVAI_PROVIDER_PROTECTED_ENVIRONMENT!=="govai-provider-only-review"||e.GOVAI_PROVIDER_FREE_TIER_VERIFIED!=="1"||!HASH.test(e.GOVAI_PROVIDER_FREE_TIER_REVIEW_SHA??""))throw Error("PRECHECK_DENIED");
 const {execFileSync}=require("node:child_process");
 if(execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim()!==s.sha)throw Error("SOURCE_PIN_DENIED");
 const result=await runSingleProcess({scope:s,gateToken:e.GOVAI_PROVIDER_GITHUB_TOKEN,key:e.GOVAI_GEMINI_SMOKE_KEY,freeTierReviewSha:e.GOVAI_PROVIDER_FREE_TIER_REVIEW_SHA,githubFetch:globalThis.fetch,providerFetch:globalThis.fetch});
 // Whitelist outgoing fields: public marker/status only, not raw provider response or gate proof.
 console.log(JSON.stringify({ok:result.ok===true,state:result.state,httpStatus:result.httpStatus??null,model:result.ok===true?MODEL:undefined,modelVersion:result.ok===true?result.modelVersion:undefined,citation:result.ok===true?MARKER:undefined,cost:result.ok===true?result.cost:undefined,hostedRoute:"NOT_TESTED_OR_ACTIVATED"}));
 if(result.ok!==true)process.exitCode=1;
}
if(require.main===module)cli().catch(()=>{console.error("PROVIDER_ONLY_PRECHECK_FAILED_NO_SECRET_LOG");process.exitCode=1;});
module.exports={exactScope,binding,reserveTag,runSingleProcess,CLAIM,REPO,REF};
