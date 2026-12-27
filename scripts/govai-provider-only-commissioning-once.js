"use strict";
// Separate owner-protected candidate wrapper. Original review CLI remains literal hard-off.
const {exactScope,runSingleProcess,REPO}=require("./govai-provider-only-smoke-review.js");
const {verify}=require("./verify_govai_commissioning_main_v1.js");
const {verifyDownstreamPrincipal}=require("./govai-owner-fixed-relay.js");
const REF=REPO+"/.github/workflows/govai-provider-only-commissioning-once.yml@refs/heads/main";
const HASH=/^[a-f0-9]{64}$/,ID=/^[1-9][0-9]{0,19}$/;
const seal=x=>HASH.test(x??"")&&!/^0+$/.test(x);
function exactProviderArm(e){
 if(e.GITHUB_ACTOR!=="github-actions[bot]"||e.GITHUB_TRIGGERING_ACTOR!=="github-actions[bot]"||e.GITHUB_ACTOR_ID!=="41898282"||e.GITHUB_ACTIONS!=="true"||e.RUNNER_ENVIRONMENT!=="github-hosted"||e.GITHUB_WORKFLOW_REF!==REF||e.GITHUB_WORKFLOW_SHA!==e.GITHUB_SHA||e.GOVAI_PROVIDER_ARMED!=="1"||e.GOVAI_PROVIDER_PROTECTED_ENVIRONMENT!=="govai-provider-only-review"||e.GOVAI_PROVIDER_FREE_TIER_VERIFIED!=="1")return null;
 const s=exactScope(e),validation=e.GOVAI_VALIDATION_RUN_ID;
 if(!s||e.GOVAI_VALIDATED_SHA!==s.sha||!ID.test(validation??"")||validation===s.runId||e.GOVAI_PROVIDER_APPROVED_VALIDATION_RUN_ID!==validation||!seal(e.GOVAI_PROVIDER_ADMISSION_REVIEW_SHA)||!seal(e.GOVAI_PROVIDER_FREE_TIER_REVIEW_SHA)||!seal(e.GOVAI_PROVIDER_PROTECTION_REVIEW_SHA))return null;
 return s;
}
const bounded=x=>typeof x==="string"&&x.length>0&&x.length<=2048&&x.trim()===x&&!/[\u0000-\u001f\u007f]/.test(x);
async function runOnce(e,{verifyExact=verify,runProvider=runSingleProcess,fetcher=globalThis.fetch}={}){
 const s=exactProviderArm(e);
 if(!s)return {ok:false,state:"PROVIDER_ARM_DISABLED"};
 const token=e.GOVAI_PROVIDER_GITHUB_TOKEN,key=e.GOVAI_GEMINI_SMOKE_KEY;
 // Reject same credentials before the first actual GitHub read.
 if(!bounded(token)||!bounded(key)||key.length>256||token===key)return {ok:false,state:"PROVIDER_ARM_CREDENTIALS_DENIED"};
 const validationEnv=Object.freeze({GOVAI_VALIDATED_SHA:s.sha,GOVAI_VALIDATION_RUN_ID:e.GOVAI_VALIDATION_RUN_ID,GH_TOKEN:token,GITHUB_REPOSITORY:e.GITHUB_REPOSITORY,GITHUB_REF:e.GITHUB_REF,GITHUB_SHA:e.GITHUB_SHA,GITHUB_EVENT_NAME:e.GITHUB_EVENT_NAME,GITHUB_RUN_ATTEMPT:e.GITHUB_RUN_ATTEMPT,GITHUB_RUN_ID:e.GITHUB_RUN_ID,GITHUB_ACTIONS:e.GITHUB_ACTIONS,RUNNER_ENVIRONMENT:e.RUNNER_ENVIRONMENT,GITHUB_WORKFLOW_REF:e.GITHUB_WORKFLOW_REF,GITHUB_WORKFLOW_SHA:e.GITHUB_WORKFLOW_SHA,GITHUB_ACTOR:e.GITHUB_ACTOR,GITHUB_TRIGGERING_ACTOR:e.GITHUB_TRIGGERING_ACTOR,GITHUB_ACTOR_ID:e.GITHUB_ACTOR_ID});
 try{
  // Exact reviewed validation run, four terminal jobs, checkout and current-main before CAS.
  await verifyDownstreamPrincipal("provider",validationEnv,{fetcher});
  await verifyExact(validationEnv);
 }catch{return {ok:false,state:"PROVIDER_ARM_EXACT_VALIDATION_DENIED"};}
 let entered=false,dispatched=false,postGateDenied=false;
 // V4 invokes this only after its known CAS ACK, post-CAS checks and exact tag read.
 // The second exact verifier is read-only, uses the same pinned metadata and never
 // sees the provider key. Retain the independently verified immutable main/tag locks.
 const gatedProviderFetch=async(url,options)=>{
  if(entered)throw Error("PROVIDER_ARM_POST_CAS_NO_RETRY");
  entered=true;
  if(url!=="https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent"||options?.method!=="POST"||options.redirect!=="error"||!options.headers||Object.keys(options.headers).sort().join(",")!=="Content-Type,x-goog-api-key"||options.headers["x-goog-api-key"]!==key||options.headers["Content-Type"]!=="application/json")throw Error("PROVIDER_ARM_FIXED_REQUEST_DENIED");
  try{await verifyExact(validationEnv)}catch{postGateDenied=true;throw Error("PROVIDER_ARM_POST_CAS_EXACT_VALIDATION_DENIED_NO_RETRY");}
  dispatched=true;
  return await fetcher(url,options);
 };
 try{
  const result=await runProvider({scope:s,gateToken:token,key,freeTierReviewSha:e.GOVAI_PROVIDER_FREE_TIER_REVIEW_SHA,githubFetch:fetcher,providerFetch:gatedProviderFetch});
  if(postGateDenied)return {ok:false,state:"PROVIDER_ARM_POST_CAS_EXACT_VALIDATION_DENIED_NO_RETRY"};
  if(result?.ok===true&&!dispatched)return {ok:false,state:"PROVIDER_ARM_RESPONSE_INVALID"};
  return result;
 }catch{return {ok:false,state:postGateDenied?"PROVIDER_ARM_POST_CAS_EXACT_VALIDATION_DENIED_NO_RETRY":"PROVIDER_ARM_UNKNOWN_NO_RETRY"};}
}
function publicReceipt(result){
 const ok=result?.ok===true&&result.state==="PROVIDER_ONLY_MARKER_VERIFIED"&&result.httpStatus===200&&result.model==="gemini-3.5-flash-lite"&&result.modelVersion==="gemini-3.5-flash-lite"&&result.citation==="SYNTHETIC-01";
 return {ok,state:ok?"PROVIDER_ONLY_MARKER_VERIFIED":result?.ok===true?"PROVIDER_ARM_RESPONSE_INVALID":/^[A-Z_]{1,100}$/.test(result?.state??"")?result.state:"PROVIDER_ARM_UNKNOWN_NO_RETRY",httpStatus:Number.isInteger(result?.httpStatus)?result.httpStatus:null,...(ok?{model:result.model,modelVersion:result.modelVersion,citation:result.citation,cost:"FREE_TIER_PRECHECK_REVIEWED_NOT_BILLING_PROOF"}:{}),hostedRoute:"NOT_TESTED_OR_ACTIVATED"};
}
async function cli(){
 const result=await runOnce(process.env);
 const receipt=publicReceipt(result);
 console.log(JSON.stringify(receipt));
 if(!receipt.ok)process.exitCode=1;
}
if(require.main===module)cli().catch(()=>{console.error("PROVIDER_ARM_FAILED_NO_SECRET_LOG");process.exitCode=1;});
module.exports={exactProviderArm,runOnce,publicReceipt,REF};
