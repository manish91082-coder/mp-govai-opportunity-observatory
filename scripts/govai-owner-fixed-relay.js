"use strict";
// REVIEW ONLY source. No actual dispatch unless separately reviewed, registered and armed.
// The literal two targets are not user-controlled workflow paths.
const {validate}=require("./verify_govai_commissioning_main_v1.js");
const REPO="manish91082-coder/mp-govai-opportunity-observatory";
const API="https://api.github.com/repos/"+REPO;
// Owner login and triggering login are pinned; owner numeric ID not independently observed.
const OWNER="manish91082-coder",BOT="github-actions[bot]",BOT_ID=41898282;
const SHA=/^[a-f0-9]{40}$/,HASH=/^[a-f0-9]{64}$/,ID=/^[1-9][0-9]{0,19}$/;
const targets=Object.freeze({
 db:Object.freeze({prefix:"GOVAI_SYNC_RELAY_",launcher:"govai-sync-owner-relay.yml",target:"govai-sync-commissioning-once.yml",name:"GovAI exact additive commissioning once"}),
 provider:Object.freeze({prefix:"GOVAI_PROVIDER_RELAY_",launcher:"govai-provider-owner-relay.yml",target:"govai-provider-only-commissioning-once.yml",name:"GovAI fixed synthetic provider-only commissioning once"})
});
const deny=()=>{throw Error("RELAY_DENIED")};
const obj=x=>x&&typeof x==="object"&&!Array.isArray(x);
const exactRef=(x,sha)=>x?.ref==="refs/heads/main"&&x.object?.type==="commit"&&x.object.sha===sha;
const seal=x=>HASH.test(x??"")&&!/^0+$/.test(x);
function scope(kind,e){
 if(!Object.prototype.hasOwnProperty.call(targets,kind))return null;
 const t=targets[kind],s=e.GITHUB_SHA,id=e.GITHUB_RUN_ID,v=e.GOVAI_VALIDATION_RUN_ID;
 if(!t||e.GITHUB_ACTIONS!=="true"||e.RUNNER_ENVIRONMENT!=="github-hosted"||e.GITHUB_REPOSITORY!==REPO||e.GITHUB_REF!=="refs/heads/main"||e.GITHUB_WORKFLOW_REF!==REPO+"/.github/workflows/"+t.launcher+"@refs/heads/main"||e.GITHUB_WORKFLOW_SHA!==s||e.GITHUB_EVENT_NAME!=="workflow_dispatch"||e.GITHUB_ACTOR!==OWNER||e.GITHUB_TRIGGERING_ACTOR!==OWNER||!ID.test(e.GITHUB_ACTOR_ID??"")||e.GITHUB_RUN_ATTEMPT!=="1"||!ID.test(id??"")||!SHA.test(s??"")||!ID.test(v??"")||id===v||e.GOVAI_VALIDATED_SHA!==s||e.GOVAI_RELAY_REQUEST!=="true")return null;
 // These owner-reviewed nonsecret pins are not independent proof of effective platform settings.
 if(e[t.prefix+"ARMED"]!=="1"||e[t.prefix+"APPROVED_SHA"]!==s||e[t.prefix+"APPROVED_VALIDATION_RUN_ID"]!==v||!seal(e[t.prefix+"PROTECTION_REVIEW_SHA"]))return null;
 const token=e.GH_TOKEN;
 if(typeof token!=="string"||token.length<1||token.length>2048||token.trim()!==token||/[\u0000-\u001f\u007f]/.test(token))return null;
 return {t,s,id,v,token};
}
async function relay(kind,e,{fetcher=globalThis.fetch,head=()=>require("node:child_process").execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim()}={}){
 const q=scope(kind,e);
 if(!q)return {ok:false,state:"RELAY_SCOPE_DISABLED"};
 let attempted=false;
 try{
  if(head()!==q.s)deny();
  const headers={Authorization:"Bearer "+q.token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2026-03-10"};
  const get=async path=>{const r=await fetcher(API+path,{headers,redirect:"error",cache:"no-store",signal:AbortSignal.timeout(10000)});if(r.status!==200)deny();const x=await r.json();if(!obj(x))deny();return x;};
  const first=await get("/git/ref/heads/main");
  const launcher=await get("/actions/workflows/"+q.t.launcher);
  const self=await get("/actions/runs/"+q.id);
  if(launcher.path!==".github/workflows/"+q.t.launcher||launcher.state!=="active"||!Number.isSafeInteger(launcher.id)||launcher.id<1||String(self.id)!==q.id||self.workflow_id!==launcher.id||self.path!==launcher.path||self.event!=="workflow_dispatch"||self.head_branch!=="main"||self.head_sha!==q.s||self.run_attempt!==1||self.repository?.full_name!==REPO||self.head_repository?.full_name!==REPO||self.actor?.login!==OWNER||self.triggering_actor?.login!==OWNER||String(self.actor?.id)!==e.GITHUB_ACTOR_ID||String(self.triggering_actor?.id)!==e.GITHUB_ACTOR_ID||self.status!=="in_progress"||self.conclusion!==null)deny();
  const workflow=await get("/actions/workflows/validate.yml");
  const run=await get("/actions/runs/"+q.v);
  const jobs=await get("/actions/runs/"+q.v+"/attempts/1/jobs?per_page=100");
  const target=await get("/actions/workflows/"+q.t.target);
  if(target.path!==".github/workflows/"+q.t.target||target.name!==q.t.name||target.state!=="active"||!Number.isSafeInteger(target.id)||target.id<1)deny();
  const last=await get("/git/ref/heads/main");
  validate({first,workflow,run,jobs,last},q.s,q.v);
  // Fixed target, fixed typed input roster. Acknowledgment uncertainty consumes the operational attempt.
  attempted=true;
  const response=await fetcher(API+"/actions/workflows/"+q.t.target+"/dispatches",{method:"POST",headers:{...headers,"Content-Type":"application/json"},body:JSON.stringify({ref:"main",inputs:{arm_exact_run:true,validated_sha:q.s,validation_run_id:q.v}}),redirect:"error",signal:AbortSignal.timeout(10000)});
  if(response.status!==200)deny();
  const ack=await response.json();
  if(!obj(ack)||!Number.isSafeInteger(ack.workflow_run_id)||ack.workflow_run_id<1)deny();
  const rid=String(ack.workflow_run_id);
  if(!ID.test(rid)||rid===q.id||rid===q.v||ack.run_url!==API+"/actions/runs/"+rid||ack.html_url!=="https://github.com/"+REPO+"/actions/runs/"+rid)deny();
  // One immediate readback, no poll/retry on lag or error. An ACK alone cannot prove actor.
  const downstream=await get("/actions/runs/"+rid);
  if(String(downstream.id)!==rid||downstream.workflow_id!==target.id||downstream.path!==target.path||downstream.name!==q.t.name||downstream.event!=="workflow_dispatch"||downstream.head_branch!=="main"||downstream.head_sha!==q.s||downstream.run_attempt!==1||downstream.repository?.full_name!==REPO||downstream.head_repository?.full_name!==REPO||downstream.actor?.login!==BOT||downstream.actor?.id!==BOT_ID||downstream.triggering_actor?.login!==BOT||downstream.triggering_actor?.id!==BOT_ID||!["queued","waiting","pending","requested","in_progress"].includes(downstream.status)||downstream.conclusion!==null)deny();
  if(!exactRef(await get("/git/ref/heads/main"),q.s))deny();
  return {ok:true,state:"FIXED_BOT_RUN_VERIFIED_WAIT_FOR_INDEPENDENT_ADMISSION",target:kind,downstreamRunId:rid,sourceSha:q.s,validationRunId:q.v};
 }catch{return {ok:false,state:attempted?"RELAY_DISPATCH_UNKNOWN_OR_DENIED_NO_RETRY":"RELAY_PREFLIGHT_DENIED_NO_DISPATCH"};}
}

// A separate fixed read-only proof of the actual downstream principal. No secrets except
// the repo's ephemeral Github token; not an environment-review or approval operation.
async function verifyDownstreamPrincipal(kind,e,{fetcher=globalThis.fetch}={}){
 const t=Object.prototype.hasOwnProperty.call(targets,kind)?targets[kind]:null;
 const sha=e.GITHUB_SHA,id=e.GITHUB_RUN_ID,token=e.GH_TOKEN;
 if(!t||e.GITHUB_ACTIONS!=="true"||e.RUNNER_ENVIRONMENT!=="github-hosted"||e.GITHUB_REPOSITORY!==REPO||e.GITHUB_REF!=="refs/heads/main"||e.GITHUB_WORKFLOW_REF!==REPO+"/.github/workflows/"+t.target+"@refs/heads/main"||e.GITHUB_WORKFLOW_SHA!==sha||!SHA.test(sha??"")||!ID.test(id??"")||e.GITHUB_EVENT_NAME!=="workflow_dispatch"||e.GITHUB_RUN_ATTEMPT!=="1"||e.GITHUB_ACTOR!==BOT||e.GITHUB_TRIGGERING_ACTOR!==BOT||e.GITHUB_ACTOR_ID!==String(BOT_ID)||typeof token!=="string"||token.length<1||token.length>2048||token.trim()!==token||/[\u0000-\u001f\u007f]/.test(token))deny();
 const get=async path=>{const r=await fetcher(API+path,{headers:{Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2026-03-10"},redirect:"error",cache:"no-store",signal:AbortSignal.timeout(10000)});if(r.status!==200)deny();const x=await r.json();if(!obj(x))deny();return x;};
 const w=await get("/actions/workflows/"+t.target),r=await get("/actions/runs/"+id);
 if(w.path!==".github/workflows/"+t.target||w.name!==t.name||w.state!=="active"||!Number.isSafeInteger(w.id)||w.id<1||String(r.id)!==id||r.workflow_id!==w.id||r.path!==w.path||r.name!==t.name||r.event!=="workflow_dispatch"||r.head_branch!=="main"||r.head_sha!==sha||r.run_attempt!==1||r.repository?.full_name!==REPO||r.head_repository?.full_name!==REPO||r.actor?.login!==BOT||r.actor?.id!==BOT_ID||r.triggering_actor?.login!==BOT||r.triggering_actor?.id!==BOT_ID||r.status!=="in_progress"||r.conclusion!==null)deny();
 return true;
}
async function cli(){
 if(process.argv.length===3&&process.argv[2]==="verify-db"){await verifyDownstreamPrincipal("db",process.env);console.log("GOVAI_DB_BOT_PRINCIPAL_VERIFIED_READ_ONLY");return;}
 if(process.argv.length!==3||!Object.prototype.hasOwnProperty.call(targets,process.argv[2])){console.error("RELAY_SCOPE_DISABLED");process.exitCode=1;return;}
 const r=await relay(process.argv[2],process.env);
 console.log(JSON.stringify(r));if(!r.ok)process.exitCode=1;
}
if(require.main===module)cli().catch(()=>{console.error("RELAY_FAILED_NO_TOKEN_LOG");process.exitCode=1;});
module.exports={scope,relay,targets,verifyDownstreamPrincipal};
