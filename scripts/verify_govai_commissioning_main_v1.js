"use strict";
// REVIEW ONLY: narrowly scoped public GitHub metadata read; no writes or database credential.
// An external owner-verified write/tag lock is required across this check and native execution.
const {execFileSync}=require("node:child_process");
const ROOT="https://api.github.com/repos/manish91082-coder/mp-govai-opportunity-observatory";
const REPO="manish91082-coder/mp-govai-opportunity-observatory",PATH=".github/workflows/validate.yml";
const SHA=/^[0-9a-f]{40}$/, ID=/^[1-9][0-9]{0,19}$/;
const JOBS=["Dataset integrity and schema validation","Evidence quality and provenance audit","Structure and regression test suite","Frontend, API and ingestion syntax"].sort();
const check=(ok)=>{if(!ok)throw Error("GOVAI_EXACT_MAIN_VALIDATION_DENIED");};
const currentRef=(r,sha)=>check(r?.ref==="refs/heads/main"&&r.object?.type==="commit"&&r.object.sha===sha);
function validate(meta,sha,runId){
 check(SHA.test(sha)&&ID.test(runId));
 currentRef(meta.first,sha);currentRef(meta.last,sha);
 const w=meta.workflow,r=meta.run,j=meta.jobs;
 check(w?.path===PATH&&w?.name==="Validate Observatory"&&w?.state==="active"&&Number.isSafeInteger(w.id));
 check(String(r?.id)===runId&&r.workflow_id===w.id&&r.path===PATH&&r.name==="Validate Observatory"&&r.event==="push"&&r.head_branch==="main"&&r.head_sha===sha&&r.status==="completed"&&r.conclusion==="success"&&r.run_attempt===1&&r.repository?.full_name===REPO&&r.head_repository?.full_name===REPO);
 check(j?.total_count===JOBS.length&&Array.isArray(j?.jobs)&&j.jobs.length===JOBS.length);
 check(j.jobs.map(x=>x.name).sort().join("\n")===JOBS.join("\n"));
 // GitHub attempt-specific jobs endpoint pins attempt 1; individual jobs may omit run_attempt.
 for(const x of j.jobs)check(String(x.run_id)===runId&&(x.run_attempt===undefined||x.run_attempt===1)&&x.head_sha===sha&&x.status==="completed"&&x.conclusion==="success");
 return true;
}
async function verify(env=process.env){
 const sha=env.GOVAI_VALIDATED_SHA,runId=env.GOVAI_VALIDATION_RUN_ID,token=env.GH_TOKEN;
 check(SHA.test(sha??"")&&ID.test(runId??"")&&typeof token==="string"&&token.length>0);
 check(env.GITHUB_REPOSITORY===REPO&&env.GITHUB_REF==="refs/heads/main"&&env.GITHUB_SHA===sha&&env.GITHUB_EVENT_NAME==="workflow_dispatch"&&env.GITHUB_RUN_ATTEMPT==="1"&&ID.test(env.GITHUB_RUN_ID??"")&&env.GITHUB_RUN_ID!==runId);
 check(execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim()===sha);
 async function get(path){
  const result=await fetch(ROOT+path,{headers:{Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2026-03-10"},redirect:"error",signal:AbortSignal.timeout(15000)});
  check(result.ok);return await result.json();
 }
 const first=await get("/git/ref/heads/main");currentRef(first,sha);
 const workflow=await get("/actions/workflows/validate.yml");
 const run=await get("/actions/runs/"+runId);
 const jobs=await get("/actions/runs/"+runId+"/attempts/1/jobs?per_page=100");
 // Fresh read immediately after validation run/jobs and immediately before next workflow step.
 const last=await get("/git/ref/heads/main");
 validate({first,workflow,run,jobs,last},sha,runId);
 console.log("GOVAI_EXACT_MAIN_VALIDATION_VERIFIED_READ_ONLY");
}
function selfTest(){
 const assert=require("node:assert/strict"),sha="a".repeat(40),id="12345",ref={ref:"refs/heads/main",object:{type:"commit",sha}};
 const base={first:ref,last:ref,workflow:{id:19,path:PATH,name:"Validate Observatory",state:"active"},run:{id:12345,workflow_id:19,path:PATH,name:"Validate Observatory",event:"push",head_branch:"main",head_sha:sha,status:"completed",conclusion:"success",run_attempt:1,repository:{full_name:REPO},head_repository:{full_name:REPO}},jobs:{total_count:4,jobs:JOBS.map(name=>({name,run_id:12345,run_attempt:1,head_sha:sha,status:"completed",conclusion:"success"}))}};
 assert.equal(validate(base,sha,id),true);const documented=structuredClone(base);for(const job of documented.jobs.jobs)delete job.run_attempt;assert.equal(validate(documented,sha,id),true);let count=2;
 for(const mutate of [
  x=>x.first.object.sha="b".repeat(40),x=>x.last.object.sha="b".repeat(40),x=>x.first.ref="refs/tags/main",
  x=>x.workflow.path=".github/workflows/other.yml",x=>x.workflow.state="disabled_manually",x=>x.run.workflow_id=20,
  x=>x.run.event="pull_request",x=>x.run.head_branch="other",x=>x.run.head_sha="b".repeat(40),x=>x.run.repository.full_name="foreign/repo",x=>x.run.head_repository.full_name="foreign/repo",
  x=>x.run.status="in_progress",x=>x.run.conclusion="failure",x=>x.run.run_attempt=2,x=>x.run.id=12346,x=>x.jobs.total_count=5,x=>x.jobs.jobs.pop(),
  x=>x.jobs.jobs[0].name=x.jobs.jobs[1].name,x=>x.jobs.jobs[0].conclusion="skipped",x=>x.jobs.jobs[0].run_attempt=2,x=>x.jobs.jobs[0].run_id=12346,x=>x.jobs.jobs[0].head_sha="b".repeat(40)
 ]){const x=structuredClone(base);mutate(x);assert.throws(()=>validate(x,sha,id),/GOVAI_EXACT_MAIN_VALIDATION_DENIED/);count++;}
 console.log("PASS "+count+" synthetic exact-main validation and denial checks; no network");
}
if(require.main===module){
 if(process.argv.length===3&&process.argv[2]==="--self-test")selfTest();
 else if(process.argv.length===2)verify().catch(()=>{console.error("GOVAI_EXACT_MAIN_VALIDATION_DENIED_NO_TOKEN_LOG");process.exitCode=1;});
 else process.exitCode=1;
}
module.exports={validate,verify};
