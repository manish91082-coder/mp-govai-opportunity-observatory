"use strict";
const assert=require("node:assert/strict"), {gateDsn,hash,TABLES}=require("./sync_public_json_insert_helpers_v2.js"),{diagnostic, safeError}=require("./govai-sync-diagnostic-v1.js"),{diagnosticReadOnly,MODE}=require("./sync_public_json_additive_v2.js");
(async()=>{
let count=0;
const host="ep-fictional-check.neon.tech",url="postgresql://govai_sync_writer:synthetic%40never-real@"+host+"/mp_govai?sslmode=verify-full";
const pin={id_sha:hash(host.split(".")[0]),host_sha:hash(host),type:"read_write",direct:true};
const reject=(raw,h,p,expected)=>{assert.throws(()=>gateDsn(raw,h,p),e=>diagnostic("DSN",e)===expected && !String(e).includes("synthetic"));count++};
const cfg=gateDsn(url,host,pin);assert.equal(cfg.password,"synthetic@never-real");count++;
assert.equal(typeof cfg.onnotice,"function"); assert.equal(cfg.debug,false);
const previous=console.log, writes=[];try{console.log=(...args)=>writes.push(args);cfg.onnotice({code:"01000",message:"SYNTHETIC_PRIVATE_NOTICE_SENTINEL",detail:"SYNTHETIC_PRIVATE_DETAIL_SENTINEL"});}finally{console.log=previous;}assert.deepEqual(writes,[]);count++;
reject(url.replace("postgresql:","http:"),host,pin,"DSN_SCHEME");
reject(url.replace("govai_sync_writer","other"),host,pin,"DSN_ROLE");
reject(url.replace("/mp_govai","/different"),host,pin,"DSN_DATABASE");
reject(url.replace(":synthetic%40never-real",""),host,pin,"DSN_PASSWORD");
reject(url.replace("verify-full","require"),host,pin,"DSN_QUERY");
reject(url+"&sslmode=verify-full",host,pin,"DSN_QUERY");
reject(url+"&channel_binding=require",host,pin,"DSN_QUERY");
reject(url.replace(host,host+":6432"),host,pin,"DSN_PORT");
reject(url.replace(host,"ep-wrong.neon.tech"),host,pin,"DSN_HOST");
reject(url,host.replace(".neon","-pooler.neon"),pin,"ENDPOINT");
reject(url,host,{...pin,direct:false},"ENDPOINT");

reject("DATABASE_URL='"+url+"'",host,pin,"DSN_FORMAT");
reject(url+"#secret",host,pin,"DSN_FORMAT");
for(const [code,expect] of [["28P01","CONNECT_AUTH"],["ERR_TLS_CERT_ALTNAME_INVALID","CONNECT_TLS"],["ENOTFOUND","CONNECT_UNREACHABLE"],["SECRET_RAW","CONNECT_UNKNOWN"]]){
 assert.equal(diagnostic("CONNECT",Object.assign(new Error("DSN: synthetic"),{code})),expect);count++;}
const names=Object.keys(TABLES), rowHash="a".repeat(64);
const scope={sourceSha:"a".repeat(40),manifestSha:"b".repeat(64),reviewSha:"c".repeat(64),runId:"1",endpointIdSha:pin.id_sha,endpointHostSha:pin.host_sha,baseline:Object.fromEntries(names.map(x=>[x,{count:0,sha:rowHash}])),allowedKeys:Object.fromEntries(names.map(x=>[x,[]])),held:{}};
const plan={plans:{}};
const admission={project_id:"bold-cake-45013752",branch_id:"br-frosty-pine-brnh1o9a",mode:MODE,source_sha:scope.sourceSha,manifest_sha:scope.manifestSha,review_sha:scope.reviewSha,run_id:scope.runId,endpoint_id_sha:scope.endpointIdSha,endpoint_host_sha:scope.endpointHostSha,current:true,baseline:scope.baseline,allowed_keys:scope.allowedKeys,held:scope.held};
function fixture(fault){let calls=0;const queries=[];return {queries,get calls(){return calls;},begin:async fn=>{
 calls++;if(fault==="auth")throw Object.assign(Error("not logged"),{code:"28P01"});
 const tx={json:x=>x,unsafe:async(q)=>{
  queries.push(q);assert(!/^(INSERT|UPDATE|DELETE|ALTER|CREATE|DROP|GRANT|REVOKE|LOCK) /i.test(q));
  if(q.startsWith("SET "))return [];
  if(q.startsWith("SELECT current_database"))return [{db:"mp_govai",role:fault==="role"?"other":"govai_sync_writer",elevated:false,memberships:0}];
  if(q.startsWith("SELECT has_schema_privilege"))return [{usage:true,create_schema:false,forbidden:fault==="acl"?1:0}];
  if(q.includes("other_create"))return [{other_create:0,other_relations:0,elevated_helpers:0,extra_sequences:0}];
  if(q.startsWith("SELECT project_id"))return [{...admission,current:fault!=="expired",run_id:fault==="admission"?"2":admission.run_id}];
  if(q.includes("FROM govai.sync_attempt_v2"))return fault==="attempt"?[{source_sha:scope.sourceSha,manifest_sha:scope.manifestSha,review_sha:scope.reviewSha,run_id:scope.runId}]:[];
  if(q.includes("FROM govai.sync_receipt_v2"))return [];
  if(q.startsWith("WITH r AS"))return [{row_count:fault==="baseline"?1:0,rowset_sha:rowHash}];
  if(q.startsWith("SELECT jsonb_build_array"))return [];
  throw Error("unexpected query");
 }};const result=await fn(tx);if(fault==="readack")throw Error("read-only ACK unknown");return result;
}}}
for(const [fault,expect] of [["none",null],["auth","CONNECT_AUTH"],["role","READ_ROLE"],["acl","READ_ROLE"],["admission","READ_ADMISSION"],["expired","READ_ADMISSION"],["attempt","READ_SCOPE"],["baseline","READ_SCOPE"],["readack","READ_SCOPE"]]){
 const db=fixture(fault);const got=await diagnosticReadOnly(db,plan,scope);assert.equal(db.calls,1);if(db.queries.length)assert.equal(db.queries[0],"SET TRANSACTION ISOLATION LEVEL SERIALIZABLE READ ONLY");
 if(expect)assert.deepEqual(got,{ok:false,category:expect});else assert.deepEqual(got,{ok:true});count++;
}
console.log("GOVAI_DIAGNOSTIC_OFFLINE_PASS "+count);
})().catch(()=>{console.error("DIAGNOSTIC_TEST_FAILED");process.exitCode=1;});
