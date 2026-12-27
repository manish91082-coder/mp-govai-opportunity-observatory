"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {exactProviderArm,runOnce,publicReceipt,REF}=require("../scripts/govai-provider-only-commissioning-once.js");
const {REPO,REF:TAG_REF}=require("../scripts/govai-provider-only-smoke-review.js");
const sha="a".repeat(40),run="100001",valid="100000",good={GITHUB_ACTIONS:"true",GITHUB_ACTOR:"github-actions[bot]",GITHUB_TRIGGERING_ACTOR:"github-actions[bot]",GITHUB_ACTOR_ID:"41898282",RUNNER_ENVIRONMENT:"github-hosted",GITHUB_REPOSITORY:REPO,GITHUB_EVENT_NAME:"workflow_dispatch",GITHUB_REF:"refs/heads/main",GITHUB_WORKFLOW_REF:REF,GITHUB_WORKFLOW_SHA:sha,GITHUB_RUN_ATTEMPT:"1",GITHUB_RUN_ID:run,GITHUB_SHA:sha,GOVAI_VALIDATED_SHA:sha,GOVAI_VALIDATION_RUN_ID:valid,GOVAI_PROVIDER_ARMED:"1",GOVAI_PROVIDER_PROTECTED_ENVIRONMENT:"govai-provider-only-review",GOVAI_PROVIDER_APPROVED_SHA:sha,GOVAI_PROVIDER_APPROVED_RUN_ID:run,GOVAI_PROVIDER_APPROVED_VALIDATION_RUN_ID:valid,GOVAI_PROVIDER_ADMISSION_REVIEW_SHA:"b".repeat(64),GOVAI_PROVIDER_FREE_TIER_VERIFIED:"1",GOVAI_PROVIDER_FREE_TIER_REVIEW_SHA:"c".repeat(64),GOVAI_PROVIDER_PROTECTION_REVIEW_SHA:"d".repeat(64)};
const creds={GOVAI_PROVIDER_GITHUB_TOKEN:"SYNTHETIC_REPO_TOKEN",GOVAI_GEMINI_SMOKE_KEY:"SYNTHETIC_ONLY_KEY"};
test("default-off or any missing environment pin denies before key or network",async()=>{assert(exactProviderArm(good));for(const k of Object.keys(good)){const e={...good};delete e[k];assert.equal(exactProviderArm(e),null,k);assert.equal(exactProviderArm({...good,[k]:"not_the_pin"}),null,k)}let reads=0;const invalid=new Proxy({...good,GOVAI_PROVIDER_ARMED:"0"},{get(t,k){if(/TOKEN|SMOKE_KEY/.test(String(k))){reads++;throw Error("secret read")}return t[k]}});const x=await runOnce(invalid,{verifyExact:()=>{throw Error("no network")},runProvider:()=>{throw Error("no provider")}});assert.equal(x.state,"PROVIDER_ARM_DISABLED");assert.equal(reads,0);});
test("identical or absent credentials abort before verifier, tag and provider",async()=>{for(const c of [{...creds,GOVAI_GEMINI_SMOKE_KEY:creds.GOVAI_PROVIDER_GITHUB_TOKEN},{...creds,GOVAI_GEMINI_SMOKE_KEY:""}]){let v=0,p=0;const o=await runOnce({...good,...c},{verifyExact:()=>{v++},runProvider:()=>{p++}});assert.equal(o.state,"PROVIDER_ARM_CREDENTIALS_DENIED");assert.equal(v+p,0);}});
test("exact validation fails before tag, provider and key forwarding",async()=>{let n=0;const f=v4Fixture();const o=await runOnce({...good,...creds},{verifyExact:async e=>{assert.equal(e.GH_TOKEN,creds.GOVAI_PROVIDER_GITHUB_TOKEN);assert(!JSON.stringify(e).includes(creds.GOVAI_GEMINI_SMOKE_KEY));throw Error("synthetic no validation"); },runProvider:()=>{n++},fetcher:f.fetcher});assert.equal(o.state,"PROVIDER_ARM_EXACT_VALIDATION_DENIED");assert.equal(n,0);});
const fixedUrl="https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";
function v4Fixture({drift=false,wrongTrigger=false}={}){
 let tag=null,verifyCount=0,posts=0,providers=0;
 const timeline=[],response=(obj,status=200)=>new Response(JSON.stringify(obj),{status});
 const verifyExact=async e=>{
  verifyCount++;timeline.push("exact:"+verifyCount);
  assert.equal(e.GOVAI_VALIDATION_RUN_ID,valid);assert.equal(e.GOVAI_VALIDATED_SHA,sha);
  assert.equal(e.GH_TOKEN,creds.GOVAI_PROVIDER_GITHUB_TOKEN);assert(!JSON.stringify(e).includes(creds.GOVAI_GEMINI_SMOKE_KEY));assert(Object.isFrozen(e));
  if(verifyCount===2){assert(tag);assert.equal(posts,1);if(drift)throw Error("same exact validation job now fails despite V4 successful-list still present");}
 };
 const fetcher=async(url,o)=>{
  if(url===fixedUrl){
   providers++;timeline.push("provider");assert.equal(verifyCount,2);assert.equal(o.headers["x-goog-api-key"],creds.GOVAI_GEMINI_SMOKE_KEY);assert(!JSON.stringify(o).includes(creds.GOVAI_PROVIDER_GITHUB_TOKEN));assert.equal(o.method,"POST");
   assert.deepEqual(JSON.parse(o.body),{systemInstruction:{parts:[{text:"Only repeat the fixed fictional public test marker. Do not add anything."}]},contents:[{role:"user",parts:[{text:"Return exactly GOVAI_SYNTHETIC_OK [SYNTHETIC-01]. This is fictional, not government evidence."}]}],generationConfig:{temperature:0,maxOutputTokens:128}});
   return response({candidates:[{finishReason:"STOP",content:{role:"model",parts:[{text:"GOVAI_SYNTHETIC_OK [SYNTHETIC-01]"}]}}],modelVersion:"gemini-3.5-flash-lite"});
  }
  assert(url.startsWith("https://api.github.com/repos/"+REPO+"/"));assert.equal(o.headers.Authorization,"Bearer "+creds.GOVAI_PROVIDER_GITHUB_TOKEN);assert(!JSON.stringify(o).includes(creds.GOVAI_GEMINI_SMOKE_KEY));
  if(url.endsWith("/actions/workflows/govai-provider-only-commissioning-once.yml"))return response({id:44,path:".github/workflows/govai-provider-only-commissioning-once.yml",name:"GovAI fixed synthetic provider-only commissioning once",state:"active"});
  if(url.endsWith("/actions/runs/"+run))return response({id:Number(run),workflow_id:44,path:".github/workflows/govai-provider-only-commissioning-once.yml",name:"GovAI fixed synthetic provider-only commissioning once",event:"workflow_dispatch",head_branch:"main",head_sha:sha,run_attempt:1,repository:{full_name:REPO},head_repository:{full_name:REPO},actor:{login:"github-actions[bot]",id:41898282},triggering_actor:{login:"github-actions[bot]",id:wrongTrigger?999:41898282},status:"in_progress",conclusion:null});
  if(url.endsWith("/git/ref/heads/main"))return response({ref:"refs/heads/main",object:{type:"commit",sha}});
  if(url.includes("/actions/runs?"))return response({workflow_runs:[{name:"Validate Observatory",head_sha:sha,head_branch:"main",event:"push",conclusion:"success"}]});
  if(url.endsWith("/git/ref/tags/govai-gemini-provider-only-v1-consumed")){if(tag)timeline.push("tag-read");return tag?response(tag):response({},404);}
  assert(url.endsWith("/git/refs"));assert.equal(o.method,"POST");assert.equal(tag,null);assert.deepEqual(JSON.parse(o.body),{ref:TAG_REF,sha});posts++;timeline.push("cas");tag={ref:TAG_REF,object:{type:"commit",sha}};return response(tag,201);
 };
 return {verifyExact,fetcher,timeline,get stats(){return {verifyCount,posts,providers,tag:!!tag}}};
}
test("after exact validation V4 consumes CAS, then exact pinned CI recheck immediately before sole fixed provider POST",async()=>{
 const f=v4Fixture(),result=await runOnce({...good,...creds},f);assert.equal(result.ok,true);
 assert.deepEqual(f.timeline,["exact:1","cas","tag-read","exact:2","provider"]);
 assert.deepEqual(f.stats,{verifyCount:2,posts:1,providers:1,tag:true});
 const p=publicReceipt(result);assert.equal(p.hostedRoute,"NOT_TESTED_OR_ACTIVATED");assert.equal(p.cost,"FREE_TIER_PRECHECK_REVIEWED_NOT_BILLING_PROOF");assert(!JSON.stringify(p).includes(creds.GOVAI_GEMINI_SMOKE_KEY));
});
test("post-CAS exact pinned CI drift denies actual provider despite V4 successful run-list; consumed tag and no repeat",async()=>{
 const f=v4Fixture({drift:true}),result=await runOnce({...good,...creds},f);assert.equal(result.ok,false);assert.equal(result.state,"PROVIDER_ARM_POST_CAS_EXACT_VALIDATION_DENIED_NO_RETRY");
 assert.deepEqual(f.timeline,["exact:1","cas","tag-read","exact:2"]);assert.deepEqual(f.stats,{verifyCount:2,posts:1,providers:0,tag:true});
 const again=await runOnce({...good,...creds},{...f,verifyExact:async()=>{}});assert.equal(again.state,"FIXED_TAG_ALREADY_CONSUMED_NO_RETRY");assert.equal(f.stats.providers,0);assert.equal(f.stats.posts,1);
});

test("receipt fails closed on missing or contradictory actual marker/version/status",()=>{const x={ok:true,state:"PROVIDER_ONLY_MARKER_VERIFIED",httpStatus:200,model:"gemini-3.5-flash-lite",modelVersion:"gemini-3.5-flash-lite",citation:"SYNTHETIC-01"};assert(publicReceipt(x).ok);for(const k of Object.keys(x)){const y={...x};delete y[k];assert(!publicReceipt(y).ok,k)}assert(!publicReceipt({...x,modelVersion:"other"}).ok);assert(!publicReceipt({...x,httpStatus:429}).ok);});

test("actual downstream triggering actor ID mismatch denies before CAS or provider",async()=>{const f=v4Fixture({wrongTrigger:true}),r=await runOnce({...good,...creds},f);assert.equal(r.state,"PROVIDER_ARM_EXACT_VALIDATION_DENIED");assert.equal(f.stats.posts,0);assert.equal(f.stats.providers,0);assert.equal(f.stats.verifyCount,0);});
