"use strict";
const fs=require("node:fs"),path=require("node:path"),{execFileSync}=require("node:child_process");
const {REQUIRED,makePlan}=require("./sync_public_json_plan_v2.js");
const {gateDsn,hash}=require("./sync_public_json_insert_helpers_v2.js");
const {MODE,stable,validateScope,runAdditive,readStatus,diagnosticReadOnly}=require("./sync_public_json_additive_v2.js");
const {exactSyncArm,exactReviewHash}=require("./govai-sync-commissioning-guard.js");
const {diagnostic}=require("./govai-sync-diagnostic-v1.js");
let stage="ARM";
const SHA=/^[0-9a-f]{40}$/,RUN=/^[1-9][0-9]{0,19}$/;
function exactRead(root,commit,p){
 const raw=fs.readFileSync(path.join(root,p),"utf8");
 const git=execFileSync("git",["show",commit+":"+p],{encoding:"utf8",maxBuffer:5*1024*1024});
 if(raw!==git)throw Error("SOURCE_NOT_EXACT_COMMIT");return raw;
}
async function main(){
 if(!exactSyncArm(process.env))throw Error("SYNC_ARM_DISABLED");
 if(process.argv.length!==2)throw Error("EXACT_ONE_SHOT_ONLY");
 const sha=process.env.GOVAI_VALIDATED_SHA,runId=process.env.GITHUB_RUN_ID,attempt=process.env.GITHUB_RUN_ATTEMPT;
 // Marker alone is not proof of protected environment approval. Future workflow must use independently reviewed protected environment with restricted main branch and scoped secret, and native admission pins exact run and endpoint.
 if(process.env.GOVAI_SYNC_PROTECTED_ENVIRONMENT!=="govai-sync-review")throw Error("PROTECTED_ENVIRONMENT_REQUIRED");
 if(!SHA.test(sha??"")||!RUN.test(runId??"")||attempt!=="1"||process.env.GITHUB_EVENT_NAME!=="workflow_dispatch"||process.env.GITHUB_REPOSITORY!=="manish91082-coder/mp-govai-opportunity-observatory"||process.env.GITHUB_SHA!==sha||process.env.GITHUB_REF!=="refs/heads/main"||execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim()!==sha)throw Error("EXACT_VALIDATED_MAIN_RUN_REQUIRED");
 stage="SOURCE";
 const root=path.join(__dirname,".."),reviewPath="data/sync-additive-review.json";
 stage="REVIEW";
 const reviewRaw=exactRead(root,sha,reviewPath),review=JSON.parse(reviewRaw);
 if(review.authority!=="OWNER_REVIEWED_SYNC_RESOLUTION"||review.state!=="APPROVED"||review.mode!==MODE)throw Error("REVIEW_NOT_APPROVED");
 stage="SOURCE";
 const datasets={},files=[];
 for(const name of REQUIRED){
  const p="data/"+name+".json",raw=exactRead(root,sha,p);datasets[name]=JSON.parse(raw);
  files.push({name,sha:hash(raw),count:Array.isArray(datasets[name])?datasets[name].length:null});
 }
 if(stable(files)!==stable(review.snapshotFiles))throw Error("SNAPSHOT_ROSTER_MISMATCH");
 // R2 deliberately does not activate reviewed claim/source substitutions; holds are explicit only.
 stage="PLAN";
 const plan=makePlan(datasets,{mode:MODE,held:review.held,recordSha:x=>hash(stable(x))});
 if(!plan.ok){console.log(JSON.stringify({ok:false,state:"PLAN_DENIED_NO_CONNECTION",category:"PLAN"}));process.exitCode=1;return;}
 stage="ENDPOINT";
 const endpoint=review.endpoint;
 if(!endpoint||endpoint.project!=="bold-cake-45013752"||endpoint.branch!=="br-frosty-pine-brnh1o9a"||Object.keys(endpoint).sort().join()!=="branch,direct,host_sha,id_sha,project,type"||!/^[0-9a-f]{64}$/.test(endpoint.id_sha??"")||endpoint.host_sha!==hash(process.env.GOVAI_SYNC_HOST??"")||endpoint.type!=="read_write"||endpoint.direct!==true)throw Error("REVIEWED_PROVIDER_ENDPOINT_REQUIRED");
 stage="REVIEW";
 const reviewSha=hash(reviewRaw),manifestSha=hash(stable({files,reviewSha,mode:MODE}));
 if(!exactReviewHash(reviewSha,manifestSha))throw Error("EXACT_OWNER_REVIEW_HASH_REQUIRED");
 const scope={mode:MODE,sourceSha:sha,manifestSha,reviewSha,runId,runAttempt:attempt,endpointIdSha:endpoint.id_sha,endpointHostSha:endpoint.host_sha,baseline:review.baseline,allowedKeys:review.allowedKeys,held:review.held};
 stage="SCOPE";
 validateScope(plan,scope);
 stage="DSN";
 const cfg=gateDsn(process.env.GOVAI_SYNC_DATABASE_URL,process.env.GOVAI_SYNC_HOST,endpoint);
 stage="DRIVER";
 const postgres=require("postgres"),db=postgres(cfg);
 try{
  const check=await diagnosticReadOnly(db,plan,scope);
  if(!check.ok){console.error("GOVAI_SYNC_DIAGNOSTIC_"+check.category);process.exitCode=1;return;}
  stage="EFFECT_OR_CLOSE_UNKNOWN";
  const result=await runAdditive(db,plan,scope);
  console.log(JSON.stringify(result));if(!result.ok&&result.state!=="COMMITTED_READ_ONLY")process.exitCode=1;
 }finally{stage="EFFECT_OR_CLOSE_UNKNOWN";await db.end({timeout:5});}
}
if(require.main===module)main().catch(e=>{console.error("GOVAI_SYNC_DIAGNOSTIC_"+diagnostic(stage,e));process.exitCode=1;});
