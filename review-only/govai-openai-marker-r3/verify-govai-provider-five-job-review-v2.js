"use strict";
// REVIEW ONLY. Pure metadata validation; no network, credential reads, runtime wiring,
// provider calls, tags, dispatch, database grants or authority. Do NOT replace historical V1.
const REPO="manish91082-coder/mp-govai-opportunity-observatory";
const VALIDATE_PATH=".github/workflows/validate.yml", VALIDATE_ID=465446026;
const DOWNSTREAM_PATH=".github/workflows/govai-provider-only-commissioning-once.yml", DOWNSTREAM_ID=470289064;
const JOBS=Object.freeze(["Dataset integrity and schema validation","Evidence quality and provenance audit","Structure and regression test suite","Frontend, API and ingestion syntax","Offline decision workbench desktop and mobile"].sort());
const OWNER="manish91082-coder",BOT="github-actions[bot]",BOT_ID=41898282;
const SHA=/^[a-f0-9]{40}$/,ID=/^[1-9][0-9]{0,14}$/;
const check=ok=>{if(!ok)throw Error("GOVAI_PROVIDER_V2_EXACT_VALIDATION_DENIED");};
const exactRef=(r,sha)=>check(r?.ref==="refs/heads/main"&&r.object?.type==="commit"&&r.object.sha===sha);
const exactOwner=a=>a?.login===OWNER;
const exactBot=a=>a?.login===BOT&&a.id===BOT_ID;
// Pins are explicitly from future independently reviewed authority, not from browser/request.
// This pure function does not authenticate pins or establish that authority; no live caller exists.
function validateFiveJobReview(meta,pins,downstream){
 const sha=pins?.sourceSha,id=pins?.validationRunId,runId=pins?.downstreamRunId;
 check(typeof sha==="string"&&SHA.test(sha)&&typeof id==="string"&&ID.test(id)&&typeof runId==="string"&&ID.test(runId)&&id!==runId);
 exactRef(meta?.first,sha);exactRef(meta?.last,sha);
 const w=meta?.workflow,r=meta?.run,j=meta?.jobs;
 check(w?.id===VALIDATE_ID&&w.path===VALIDATE_PATH&&w.name==="Validate Observatory"&&w.state==="active");
 check(String(r?.id)===id&&r.workflow_id===VALIDATE_ID&&r.path===VALIDATE_PATH&&r.name==="Validate Observatory"&&r.event==="push"&&r.head_branch==="main"&&r.head_sha===sha&&r.status==="completed"&&r.conclusion==="success"&&r.run_attempt===1&&r.repository?.full_name===REPO&&r.head_repository?.full_name===REPO&&exactOwner(r.actor)&&exactOwner(r.triggering_actor));
 check(j?.total_count===JOBS.length&&Array.isArray(j.jobs)&&j.jobs.length===JOBS.length&&j.jobs.map(x=>x?.name).sort().join("\n")===JOBS.join("\n"));
 for(const x of j.jobs)check(String(x.run_id)===id&&(x.run_attempt===undefined||x.run_attempt===1)&&x.head_sha===sha&&x.status==="completed"&&x.conclusion==="success");
 // Separate future protected provider-only invocation admission. Synthetic metadata in tests;
 // must actually come from GitHub via reviewed downstream principal verifier if ever mounted.
 check(String(downstream?.id)===runId&&downstream.workflow_id===DOWNSTREAM_ID&&downstream.path===DOWNSTREAM_PATH&&downstream.event==="workflow_dispatch"&&downstream.head_branch==="main"&&downstream.head_sha===sha&&downstream.run_attempt===1&&downstream.repository?.full_name===REPO&&downstream.head_repository?.full_name===REPO&&exactBot(downstream.actor)&&exactBot(downstream.triggering_actor));
 return true;
}
module.exports={validateFiveJobReview,JOBS,VALIDATE_PATH,VALIDATE_ID,DOWNSTREAM_PATH,DOWNSTREAM_ID,REPO};
