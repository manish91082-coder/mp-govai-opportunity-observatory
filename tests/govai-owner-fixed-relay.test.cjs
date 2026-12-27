"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict");
const {relay,targets,verifyDownstreamPrincipal}=require("../scripts/govai-owner-fixed-relay.js");
const REPO="manish91082-coder/mp-govai-opportunity-observatory",API="https://api.github.com/repos/"+REPO,sha="a".repeat(40),BOT={login:"github-actions[bot]",id:41898282};
const names=["Dataset integrity and schema validation","Evidence quality and provenance audit","Structure and regression test suite","Frontend, API and ingestion syntax"];
function fixture(kind,opts={}){
 const t=targets[kind],prefix=t.prefix,env={GITHUB_ACTIONS:"true",RUNNER_ENVIRONMENT:"github-hosted",GITHUB_REPOSITORY:REPO,GITHUB_REF:"refs/heads/main",GITHUB_WORKFLOW_REF:REPO+"/.github/workflows/"+t.launcher+"@refs/heads/main",GITHUB_WORKFLOW_SHA:sha,GITHUB_SHA:sha,GITHUB_EVENT_NAME:"workflow_dispatch",GITHUB_ACTOR:"manish91082-coder",GITHUB_TRIGGERING_ACTOR:"manish91082-coder",GITHUB_ACTOR_ID:"123456",GITHUB_RUN_ATTEMPT:"1",GITHUB_RUN_ID:"111",GOVAI_RELAY_REQUEST:"true",GOVAI_VALIDATED_SHA:sha,GOVAI_VALIDATION_RUN_ID:"222",GH_TOKEN:"synthetic-repository-token",[prefix+"ARMED"]:"1",[prefix+"APPROVED_SHA"]:sha,[prefix+"APPROVED_VALIDATION_RUN_ID"]:"222",[prefix+"PROTECTION_REVIEW_SHA"]:"c".repeat(64)};
 const log=[];let refCalls=0;
 const ref={ref:"refs/heads/main",object:{type:"commit",sha}};
 const offer={id:44,path:".github/workflows/"+t.target,name:t.name,state:"active"};
 const downstream={id:333,workflow_id:44,path:offer.path,name:offer.name,event:"workflow_dispatch",head_branch:"main",head_sha:sha,run_attempt:1,repository:{full_name:REPO},head_repository:{full_name:REPO},actor:BOT,triggering_actor:BOT,status:"waiting",conclusion:null};
 const payload=(o,status=200)=>({status,json:async()=>structuredClone(o)});
 async function fetcher(url,request){
  log.push({url,method:request.method??"GET",body:request.body});
  assert.equal(request.redirect,"error");
  assert.equal(request.headers.Authorization,"Bearer "+env.GH_TOKEN);
  if(url===API+"/git/ref/heads/main"){refCalls++;return payload(opts.driftRef===refCalls?{...ref,object:{type:"commit",sha:"b".repeat(40)}}:ref)}
  if(url===API+"/actions/workflows/"+t.launcher)return payload({id:45,path:".github/workflows/"+t.launcher,state:"active"});
  if(url===API+"/actions/runs/111")return payload({id:111,workflow_id:45,path:".github/workflows/"+t.launcher,event:"workflow_dispatch",head_branch:"main",head_sha:sha,run_attempt:1,repository:{full_name:REPO},head_repository:{full_name:REPO},actor:{login:"manish91082-coder",id:123456},triggering_actor:{login:"manish91082-coder",id:123456},status:"in_progress",conclusion:null,...opts.self});
  if(url===API+"/actions/workflows/validate.yml")return payload({id:19,path:".github/workflows/validate.yml",name:"Validate Observatory",state:"active"});
  if(url===API+"/actions/runs/222")return payload({id:222,workflow_id:19,path:".github/workflows/validate.yml",name:"Validate Observatory",event:"push",head_branch:"main",head_sha:sha,status:"completed",conclusion:opts.failValidation?"failure":"success",run_attempt:1,repository:{full_name:REPO},head_repository:{full_name:REPO}});
  if(url===API+"/actions/runs/222/attempts/1/jobs?per_page=100")return payload({total_count:4,jobs:names.map(name=>({name,run_id:222,run_attempt:1,head_sha:sha,status:"completed",conclusion:"success"}))});
  if(url===API+"/actions/workflows/"+t.target)return payload({...offer,...opts.target});
  if(url===API+"/actions/workflows/"+t.target+"/dispatches"){
   assert.equal(request.method,"POST");
   assert.deepEqual(JSON.parse(request.body),{ref:"main",inputs:{arm_exact_run:true,validated_sha:sha,validation_run_id:"222"}});
   if(opts.throwPost)throw Error("ambiguous");
   return payload({workflow_run_id:333,run_url:API+"/actions/runs/333",html_url:"https://github.com/"+REPO+"/actions/runs/333",...opts.ack},opts.postStatus??200)
  }
  if(url===API+"/actions/runs/333"){if(opts.missingReadback)return payload({},404);return payload({...downstream,...opts.downstream})}
  throw Error("unexpected URL");
 }
 const invoke=()=>relay(kind,env,{fetcher,head:()=>opts.head??sha});
 return {env,log,invoke,posts:()=>log.filter(x=>x.method==="POST").length};
}
for(const k of ["db","provider"]){
 test(k+" exact one post and exact bot readback",async()=>{const f=fixture(k);const r=await f.invoke();assert.equal(r.ok,true);assert.equal(r.downstreamRunId,"333");assert.equal(f.posts(),1);});
 test(k+" owner/source/ref/run/attempt/protection guards deny before network",async()=>{
  const f0=fixture(k);
  for(const [key,bad] of Object.entries({GITHUB_ACTOR:"wrong",GITHUB_ACTOR_ID:"not-an-id",GITHUB_TRIGGERING_ACTOR:"wrong",GITHUB_RUN_ATTEMPT:"2",GITHUB_REF:"refs/tags/main",GITHUB_WORKFLOW_REF:"wrong",GITHUB_WORKFLOW_SHA:"b".repeat(40),GITHUB_RUN_ID:"222",GOVAI_VALIDATED_SHA:"b".repeat(40),GOVAI_RELAY_REQUEST:"false",[targets[k].prefix+"ARMED"]:"0",[targets[k].prefix+"PROTECTION_REVIEW_SHA"]:"0".repeat(64),[targets[k].prefix+"APPROVED_VALIDATION_RUN_ID"]:"999",GH_TOKEN:"\nsecret"})){
   const f=fixture(k);f.env[key]=bad;assert.equal((await f.invoke()).ok,false,key);assert.equal(f.log.length,0,key);
  }
 });
 test(k+" exact CI/current main/target denies before POST",async()=>{for(const o of [{failValidation:true},{driftRef:1},{driftRef:2},{target:{path:".github/workflows/wrong.yml"}},{head:"b".repeat(40)},{self:{actor:{login:"wrong",id:123456}}},{self:{run_attempt:2}}]){const f=fixture(k,o);assert.equal((await f.invoke()).ok,false);assert.equal(f.posts(),0)}});
 test(k+" ambiguous POST/ACK/readback fails closed once, no retry",async()=>{for(const o of [{throwPost:true},{postStatus:204},{ack:{workflow_run_id:111}},{ack:{run_url:"https://example.invalid"}},{missingReadback:true},{driftRef:3}]){const f=fixture(k,o);const r=await f.invoke();assert.equal(r.state,"RELAY_DISPATCH_UNKNOWN_OR_DENIED_NO_RETRY");assert.equal(f.posts(),1)}});
 test(k+" foreign actor/id/attempt/path/source/terminal readback denies",async()=>{for(const d of [{actor:{login:"wrong",id:41898282}},{actor:{login:BOT.login,id:1}},{triggering_actor:{login:BOT.login,id:1}},{run_attempt:2},{path:".github/workflows/wrong.yml"},{head_sha:"b".repeat(40)},{status:"completed",conclusion:"success"}]){const f=fixture(k,{downstream:d});assert.equal((await f.invoke()).ok,false);assert.equal(f.posts(),1)}});
}
test("unknown target and cross-target launcher/seals deny",async()=>{const f=fixture("db");assert.equal((await relay("other",f.env,{fetcher:()=>{throw Error("never")}})).ok,false);assert.equal((await relay("provider",f.env,{fetcher:()=>{throw Error("never")}})).ok,false)});

test("both downstream real metadata identities verified; wrong triggering actor numeric, wrong actor, attempt, source deny",async()=>{
 for(const kind of ["db","provider"]){
  const t=targets[kind],f=fixture(kind),e={...f.env,GITHUB_ACTOR:BOT.login,GITHUB_TRIGGERING_ACTOR:BOT.login,GITHUB_ACTOR_ID:String(BOT.id),GITHUB_WORKFLOW_REF:REPO+"/.github/workflows/"+t.target+"@refs/heads/main",GITHUB_RUN_ID:"333"};
  let reads=0;const meta={id:333,workflow_id:44,path:".github/workflows/"+t.target,name:t.name,event:"workflow_dispatch",head_branch:"main",head_sha:sha,run_attempt:1,repository:{full_name:REPO},head_repository:{full_name:REPO},actor:BOT,triggering_actor:BOT,status:"in_progress",conclusion:null};
  function get(mutate={}){return async(url,o)=>{reads++;assert.equal(o.method,undefined);assert.equal(o.redirect,"error");assert.equal(o.headers.Authorization,"Bearer "+e.GH_TOKEN);return {status:200,json:async()=>url===API+"/actions/workflows/"+t.target?{id:44,path:meta.path,name:meta.name,state:"active"}:url===API+"/actions/runs/333"?{...meta,...mutate}:assert.fail("unexpected URL")};};}
  assert.equal(await verifyDownstreamPrincipal(kind,e,{fetcher:get()}),true);assert.equal(reads,2);
  for(const x of [{triggering_actor:{login:BOT.login,id:999}},{actor:{login:BOT.login,id:999}},{run_attempt:2},{head_sha:"b".repeat(40)},{id:999},{path:".github/workflows/wrong.yml"},{status:"queued"}])await assert.rejects(verifyDownstreamPrincipal(kind,e,{fetcher:get(x)}));
  const before=reads;await assert.rejects(verifyDownstreamPrincipal(kind,{...e,GITHUB_TRIGGERING_ACTOR:"manish91082-coder"},{fetcher:get()}));assert.equal(reads,before);
 }
});
