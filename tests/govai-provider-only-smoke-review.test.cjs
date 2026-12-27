"use strict";
const fs=require("node:fs"),path=require("node:path");
const SOURCE=fs.readFileSync(path.join(__dirname,"..","scripts","govai-provider-only-smoke-review.js"),"utf8");
(async()=>{
const assert=require("node:assert/strict"),crypto=require("node:crypto"),M={exports:{}};
new Function("module","require",SOURCE)(M,require);
const {exactScope,reserveTag,runSingleProcess,REPO,REF}=M.exports;
const env={GITHUB_REPOSITORY:REPO,GITHUB_EVENT_NAME:"workflow_dispatch",GITHUB_REF:"refs/heads/main",GITHUB_RUN_ATTEMPT:"1",GITHUB_SHA:"a".repeat(40),GITHUB_RUN_ID:"1234567",GOVAI_PROVIDER_APPROVED_SHA:"a".repeat(40),GOVAI_PROVIDER_APPROVED_RUN_ID:"1234567",GOVAI_PROVIDER_ADMISSION_REVIEW_SHA:"b".repeat(64)},scope=exactScope(env),review="c".repeat(64),tagToken="SYNTHETIC_REPO_TOKEN",key="SYNTHETIC_PROVIDER_KEY";
const response=(x,status=200)=>new Response(JSON.stringify(x),{status});
let passed=0;const test=async(name,fn)=>{await fn();console.log("PASS "+name);passed++;};
function fixture(opt={}){
 const state={tag:opt.existing?{ref:REF,object:{type:"commit",sha:scope.sha}}:null,githubCalls:0,posts:0,providerCalls:0,afterClaimReads:0};
 const githubFetch=async(url,o)=>{
  state.githubCalls++;assert.equal(o.headers.Authorization,"Bearer "+tagToken);assert(!JSON.stringify(o.headers).includes(key));assert.equal(o.redirect,"error");
  if(url.endsWith("/git/ref/heads/main"))return response({ref:"refs/heads/main",object:{type:"commit",sha:opt.staleMain||(opt.advanceAfterCas&&state.tag)?"d".repeat(40):scope.sha}});
  if(url.includes("/actions/runs?"))return response({workflow_runs:opt.noValidation||(opt.validationChangesAfterCas&&state.tag)?[]:[{name:"Validate Observatory",head_sha:scope.sha,head_branch:"main",event:"push",conclusion:"success"}]});
  if(url.endsWith("/git/ref/tags/govai-gemini-provider-only-v1-consumed")){
   if(state.tag){state.afterClaimReads++;if(opt.readAfterFailure&&state.posts>0)throw Error("synthetic read failure");return response(state.tag)}
   return response({},404);
  }
  assert(url.endsWith("/git/refs"));assert.equal(o.method,"POST");state.posts++;assert.deepEqual(JSON.parse(o.body),{ref:REF,sha:scope.sha});
  if(opt.createDenied)return response({},422);
  if(opt.unknownRollback)throw Error("before hypothetical tag commit");
  if(state.tag)return response({},422);
  state.tag={ref:REF,object:{type:"commit",sha:scope.sha}};
  if(opt.unknownCommitted)throw Error("after hypothetical tag commit");
  if(opt.invalidAck)return response({ref:REF,object:{type:"commit",sha:"f".repeat(40)}},201);
  return response(state.tag,201);
 };
 const providerFetch=async(url,o)=>{
  state.providerCalls++;assert.equal(url,"https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent");assert.equal(o.headers["x-goog-api-key"],key);assert(!JSON.stringify(o.headers).includes(tagToken));assert.equal(o.redirect,"error");assert(state.tag);assert.deepEqual(JSON.parse(o.body),{systemInstruction:{parts:[{text:"Only repeat the fixed fictional public test marker. Do not add anything."}]},contents:[{role:"user",parts:[{text:"Return exactly GOVAI_SYNTHETIC_OK [SYNTHETIC-01]. This is fictional, not government evidence."}]}],generationConfig:{temperature:0,maxOutputTokens:128}});
  if(opt.providerUnknown)throw Error("synthetic uncertain");
  if(opt.status&&opt.status!==200)return response({},opt.status);
  const marker=opt.badMarker?"WRONG":opt.whitespace?" GOVAI_SYNTHETIC_OK [SYNTHETIC-01] ":"GOVAI_SYNTHETIC_OK [SYNTHETIC-01]",cand={finishReason:"STOP",content:{...(opt.noRole?{}:{role:opt.wrongRole?"user":"model"}),parts:opt.extraPart?[{text:marker},{inlineData:{mimeType:"text/plain",data:"eA=="}}]:[{text:marker,...(opt.extraField?{inlineData:{mimeType:"text/plain",data:"eA=="}}:{})}]},...(opt.candidateMeta??{})};
  return response({candidates:opt.multi?[cand,cand]:[cand],usageMetadata:{totalTokenCount:10},modelVersion:"gemini-3.5-flash-lite",...(opt.responseMeta??{})});
 };
 const args={scope,gateToken:tagToken,key,freeTierReviewSha:review,githubFetch,providerFetch};
 return {state,args};
}
await test("literal disabled CLI refuses before any environment/key read",async()=>{const mod={exports:{}},logs=[],p={exitCode:0,get env(){throw Error("environment must not be read while disabled");}},req=n=>require(n);req.main=mod;new Function("module","require","process","console",SOURCE)(mod,req,p,{log:x=>logs.push(x),error:x=>logs.push(x)});await Promise.resolve();assert.equal(p.exitCode,1);assert.deepEqual(logs,[JSON.stringify({ok:false,state:"SOURCE_REVIEW_ONLY_HARD_DISABLED"})]);});
await test("exact protected workflow run identity",()=>{assert(scope);for(const bad of [{GITHUB_RUN_ATTEMPT:"2"},{GITHUB_RUN_ID:"1234568"},{GITHUB_REF:"refs/heads/other"},{GITHUB_EVENT_NAME:"push"},{GITHUB_SHA:"d".repeat(40)},{GOVAI_PROVIDER_ADMISSION_REVIEW_SHA:"bad"}])assert.equal(exactScope({...env,...bad}),null);});
await test("known create201 + exact marker; no token cross-forwarding",async()=>{const f=fixture(),r=await runSingleProcess(f.args);assert.equal(r.ok,true);assert.equal(r.httpStatus,200);assert.equal(r.hostedRoute,"NOT_TESTED_OR_ACTIVATED");assert.equal(f.state.posts,1);assert.equal(f.state.providerCalls,1);assert(!JSON.stringify(r).includes(key));assert(!JSON.stringify(r).includes(tagToken));});
await test("two independent cold process calls, exactly one CAS and provider",async()=>{const f=fixture(),r=await Promise.all([runSingleProcess(f.args),runSingleProcess(f.args)]);assert.equal(r.filter(x=>x.ok).length,1);assert.equal(f.state.providerCalls,1);});
await test("existing same exact tag never authorizes provider",async()=>{const f=fixture({existing:true}),r=await runSingleProcess(f.args);assert.equal(r.state,"FIXED_TAG_ALREADY_CONSUMED_NO_RETRY");assert.equal(f.state.posts,0);assert.equal(f.state.providerCalls,0)});
await test("new invocation after known success denied by existing tag",async()=>{const f=fixture();await runSingleProcess(f.args);const r=await runSingleProcess(f.args);assert.equal(r.state,"FIXED_TAG_ALREADY_CONSUMED_NO_RETRY");assert.equal(f.state.providerCalls,1)});
for(const [opt,name] of [["staleMain","stale main"],["noValidation","missing CI"],["createDenied","CREATE 422"],["unknownRollback","unknown rollback"],["unknownCommitted","unknown committed ACK"],["invalidAck","wrong ref response SHA"],["readAfterFailure","postclaim read failure"]])await test("deny "+name,async()=>{const f=fixture({[opt]:true}),r=await runSingleProcess(f.args);assert.equal(r.ok,false);assert.equal(f.state.providerCalls,0);if(opt==="unknownCommitted"){const rr=await runSingleProcess(f.args);assert.equal(rr.state,"FIXED_TAG_ALREADY_CONSUMED_NO_RETRY");assert.equal(f.state.providerCalls,0);}});
await test("no free tier evidence, no tag or provider",async()=>{const f=fixture(),r=await runSingleProcess({...f.args,freeTierReviewSha:""});assert.equal(r.ok,false);assert.equal(f.state.githubCalls,0)});
await test("network timeout after provider dispatch consumes tag permanently",async()=>{const f=fixture({providerUnknown:true}),r=await runSingleProcess(f.args);assert.equal(r.ok,false);assert.equal(f.state.providerCalls,1);assert.equal((await runSingleProcess(f.args)).state,"FIXED_TAG_ALREADY_CONSUMED_NO_RETRY");assert.equal(f.state.providerCalls,1)});
for(const [opt,v,name] of [["status",429,"quota"],["status",403,"access denied"],["badMarker",true,"wrong marker"],["multi",true,"multiple candidates"]])await test("provider "+name+" no false success or retry",async()=>{const f=fixture({[opt]:v}),r=await runSingleProcess(f.args);assert.equal(r.ok,false);assert.equal(f.state.providerCalls,1);assert.equal((await runSingleProcess(f.args)).state,"FIXED_TAG_ALREADY_CONSUMED_NO_RETRY")});
await test("fake success helper with no actual fetch never counted",async()=>{const f=fixture(),r=await runSingleProcess({...f.args,helper:async()=>({ok:true,mode:"SYNTHETIC_PROVIDER_SMOKE_ONLY",model:"gemini-3.5-flash-lite",citation:"SYNTHETIC-01"})});assert.equal(r.ok,false);assert.equal(f.state.providerCalls,0)});
await test("attempted arbitrary provider prompt never dispatched",async()=>{const f=fixture(),r=await runSingleProcess({...f.args,helper:async({fetcher})=>{try{await fetcher("https://foreign.invalid/",{method:"POST"})}catch{}return {ok:true,mode:"SYNTHETIC_PROVIDER_SMOKE_ONLY",model:"gemini-3.5-flash-lite",citation:"SYNTHETIC-01"}}});assert.equal(r.ok,false);assert.equal(f.state.providerCalls,0)});

await test("caller nested inlineData body cannot alter fresh fixed marker request",async()=>{const f=fixture(),r=await runSingleProcess({...f.args,requestBody:{contents:[{parts:[{inlineData:{data:"private"}}]}]}});assert.equal(r.ok,false);assert.equal(f.state.githubCalls,0);assert.equal(f.state.providerCalls,0)});
await test("fake result helper cannot overrule actual HTTP200 wrong marker",async()=>{const f=fixture({badMarker:true}),r=await runSingleProcess({...f.args,helper:async()=>({ok:true,mode:"SYNTHETIC_PROVIDER_SMOKE_ONLY",citation:"SYNTHETIC-01"})});assert.equal(r.ok,false);assert.equal(f.state.providerCalls,0);const genuine=await runSingleProcess(f.args);assert.equal(genuine.ok,false);assert.equal(genuine.httpStatus,200);assert.equal(f.state.providerCalls,1)});
await test("nontext extra response part/key and wrong/missing role rejected",async()=>{for(const opt of [{extraPart:true},{extraField:true},{wrongRole:true},{noRole:true}]){const f=fixture(opt),r=await runSingleProcess(f.args);assert.equal(r.state,"TEST_PROVIDER_RESPONSE_INVALID");assert.equal(f.state.providerCalls,1)}});
await test("whitespace-modified marker rejects despite exact substring",async()=>{const f=fixture({whitespace:true}),r=await runSingleProcess(f.args);assert.equal(r.state,"TEST_PROVIDER_RESPONSE_INVALID");assert.equal(f.state.providerCalls,1)});
await test("main or exact validation advance after tag CAS blocks dispatch",async()=>{for(const opt of [{advanceAfterCas:true},{validationChangesAfterCas:true}]){const f=fixture(opt),r=await runSingleProcess(f.args);assert.equal(r.state,"POST_CAS_VALIDATED_MAIN_DENIED_NO_RETRY");assert.equal(f.state.posts,1);assert.equal(f.state.providerCalls,0);assert(f.state.tag)}});
await test("same repo token and provider key denied before any network",async()=>{const f=fixture(),r=await runSingleProcess({...f.args,key:tagToken});assert.equal(r.state,"PROVIDER_ADMISSION_DISABLED");assert.equal(f.state.githubCalls,0);assert.equal(f.state.providerCalls,0)});

await test("actual exact modelVersion required; wrong/missing/nonstring fails",async()=>{
 const positive=fixture({responseMeta:{responseId:"SYNTHETIC-RESPONSE",promptFeedback:{safetyRatings:[{category:"HARM_CATEGORY_HARASSMENT",probability:"NEGLIGIBLE",blocked:false}]},usageMetadata:{promptTokenCount:6,candidatesTokenCount:3,thoughtsTokenCount:1,totalTokenCount:10,promptTokensDetails:[{modality:"TEXT",tokenCount:6}],candidatesTokensDetails:[{modality:"TEXT",tokenCount:3}]}},candidateMeta:{index:0,tokenCount:3,avgLogprobs:-0.1,safetyRatings:[]}});
 const ok=await runSingleProcess(positive.args);assert.equal(ok.ok,true);assert.equal(ok.modelVersion,"gemini-3.5-flash-lite");
 for(const modelVersion of ["gemini-other",undefined,42,"gemini-3.5-flash-lite-001"]){const f=fixture({responseMeta:{modelVersion}}),r=await runSingleProcess(f.args);assert.equal(r.state,"TEST_PROVIDER_RESPONSE_INVALID");assert.equal(f.state.providerCalls,1);assert.equal((await runSingleProcess(f.args)).state,"FIXED_TAG_ALREADY_CONSUMED_NO_RETRY");}
});
await test("blocked or malformed prompt feedback with candidate fails",async()=>{
 for(const promptFeedback of [{blockReason:"SAFETY"},{blockReason:"BLOCK_REASON_UNSPECIFIED"},{blockReasonMessage:"blocked"},"bad",{safetyRatings:[{category:"HARM_CATEGORY_HARASSMENT",probability:"HIGH",blocked:true}]},{safetyRatings:"bad"}]){const f=fixture({responseMeta:{promptFeedback}}),r=await runSingleProcess(f.args);assert.equal(r.state,"TEST_PROVIDER_RESPONSE_INVALID");assert.equal(f.state.providerCalls,1);}
});
await test("usage metadata strict type, counts, contradictions and modalities",async()=>{
 for(const usageMetadata of ["bad",null,{totalTokenCount:"10"},{totalTokenCount:-1},{totalTokenCount:1.5},{toolUsePromptTokenCount:1},{cachedContentTokenCount:1},{promptTokensDetails:[{modality:"IMAGE",tokenCount:1}]},{promptTokenCount:6,candidatesTokenCount:3,totalTokenCount:8},{unknownField:1}]){const f=fixture({responseMeta:{usageMetadata}}),r=await runSingleProcess(f.args);assert.equal(r.state,"TEST_PROVIDER_RESPONSE_INVALID");assert.equal(f.state.providerCalls,1);}
 const badId=fixture({responseMeta:{responseId:123}});assert.equal((await runSingleProcess(badId.args)).state,"TEST_PROVIDER_RESPONSE_INVALID");
});
await test("candidate index must be zero if present; malformed optional metadata fails",async()=>{
 for(const candidateMeta of [{index:99},{index:"0"},{index:null},{index:-1},{tokenCount:"1"},{avgLogprobs:0.5},{finishMessage:"unexpected"},{safetyRatings:[{category:"HARM_CATEGORY_HARASSMENT",probability:"HIGH",blocked:true}]}]){const f=fixture({candidateMeta}),r=await runSingleProcess(f.args);assert.equal(r.state,"TEST_PROVIDER_RESPONSE_INVALID");assert.equal(f.state.providerCalls,1);}
});

await test("prompt TEXT subtotal 999 cannot contradict aggregate6 or total10",async()=>{for(const usageMetadata of [{promptTokenCount:6,candidatesTokenCount:3,thoughtsTokenCount:1,totalTokenCount:10,promptTokensDetails:[{modality:"TEXT",tokenCount:999}]},{totalTokenCount:10,promptTokensDetails:[{modality:"TEXT",tokenCount:999}]}]){const f=fixture({responseMeta:{usageMetadata}}),r=await runSingleProcess(f.args);assert.equal(r.state,"TEST_PROVIDER_RESPONSE_INVALID");assert.equal(f.state.providerCalls,1);assert.equal((await runSingleProcess(f.args)).state,"FIXED_TAG_ALREADY_CONSUMED_NO_RETRY")}});
await test("candidate TEXT subtotal 999 cannot contradict aggregate3 or total10",async()=>{for(const usageMetadata of [{promptTokenCount:6,candidatesTokenCount:3,thoughtsTokenCount:1,totalTokenCount:10,candidatesTokensDetails:[{modality:"TEXT",tokenCount:999}]},{totalTokenCount:10,candidatesTokensDetails:[{modality:"TEXT",tokenCount:999}]}]){const f=fixture({responseMeta:{usageMetadata}}),r=await runSingleProcess(f.args);assert.equal(r.state,"TEST_PROVIDER_RESPONSE_INVALID");assert.equal(f.state.providerCalls,1)}});
await test("candidate tokenCount999 cannot contradict candidatesTokenCount3 or total10",async()=>{for(const usageMetadata of [{promptTokenCount:6,candidatesTokenCount:3,thoughtsTokenCount:1,totalTokenCount:10},{totalTokenCount:10}]){const f=fixture({candidateMeta:{tokenCount:999},responseMeta:{usageMetadata}}),r=await runSingleProcess(f.args);assert.equal(r.state,"TEST_PROVIDER_RESPONSE_INVALID");assert.equal(f.state.providerCalls,1)}});
await test("nonempty exact marker cannot have supplied candidate tokenCount zero",async()=>{const f=fixture({candidateMeta:{tokenCount:0}}),r=await runSingleProcess(f.args);assert.equal(r.state,"TEST_PROVIDER_RESPONSE_INVALID");assert.equal(f.state.providerCalls,1);const good=fixture({candidateMeta:{tokenCount:3},responseMeta:{usageMetadata:{promptTokenCount:6,candidatesTokenCount:3,thoughtsTokenCount:1,totalTokenCount:10,promptTokensDetails:[{modality:"TEXT",tokenCount:6}],candidatesTokensDetails:[{modality:"TEXT",tokenCount:3}]}}});assert.equal((await runSingleProcess(good.args)).ok,true)});
console.log("TOTAL "+passed);
})().catch(e=>{console.error(e.name+":"+e.message);process.exitCode=1;});