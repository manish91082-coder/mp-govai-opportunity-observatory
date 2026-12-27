"use strict";
const fs=require("node:fs"),path=require("node:path");
const PLAN=fs.readFileSync(path.join(__dirname,"sync_public_json_plan_v2.js"),"utf8"),GUARD=fs.readFileSync(path.join(__dirname,"sync_public_json_insert_helpers_v2.js"),"utf8"),R2=fs.readFileSync(path.join(__dirname,"sync_public_json_additive_v2.js"),"utf8"),RUNNER=fs.readFileSync(path.join(__dirname,"sync_public_json_to_postgres_v2.js"),"utf8"),EXAMPLE={"entities":[{"entity_id":"E1","aliases":["A1"]},{"entity_id":"E2"}],"relationships":[{"relationship_id":"R1","from_entity_id":"E1","to_entity_id":"E2","basis_claim_ids":["C1"]}],"sources":[{"source_id":"S1","url":"https://example.invalid/a","enabled":false}],"evidence_claims":[{"claim_id":"C1","source_url":"https://example.invalid/a"}],"digital_system_observations":[{"system_observation_id":"Y1","owner_entity_candidate_id":"E1","source_claim_id":"C1"}],"statewide_process_observations":[{"process_observation_id":"P1","claim_ids":["C1"],"source_ids":["S1"]}],"process_surface_observations":[{"process_observation_id":"P2","source_claim_id":"C1"}],"tenders":[{"tender_id":"GEM/TEST/1","issuing_entity_id":"E1","evidence_ids":["C1"],"source_id":"S1"}],"opportunity_hypotheses":[{"hypothesis_id":"O1","source_ids":["S1"],"evidence_ids":["C1"]}]};
(async()=>{
const assert=require("node:assert/strict"),crypto=require("node:crypto");
const P={exports:{}},G={exports:{}},V={exports:{}};
new Function("module",PLAN)(P);new Function("module","require",GUARD)(G,require);
new Function("module","require",R2)(V,n=>n==="./sync_public_json_insert_helpers_v2.js"?G.exports:require(n));
new Function("module","require",RUNNER);
const {makePlan}=P.exports,{MODE,stable,runAdditive,validateScope}=V.exports,{TABLES,hash,gateDsn,jsonbParam,queryFor}=G.exports;
let passed=0;const cp=x=>JSON.parse(JSON.stringify(x));
 // Model postgres.js 3.4.7 Parameter JSON serializer (serialize native value exactly once).
 const JSON_MARK=Symbol("typed-json");
 const mockJson=value=>({[JSON_MARK]:true,value});
 function decodedJson(p){assert.equal(p?.[JSON_MARK],true,"JSONB parameter must be explicitly typed");assert(p.value!==null&&typeof p.value==="object");return JSON.parse(JSON.stringify(p.value));}

function test(name,fn){fn();passed++;console.log("PASS "+name)}
async function at(name,fn){await fn();passed++;console.log("PASS "+name)}
const ex=EXAMPLE;
test("typed JSONB exactly once for object and array; pre-serialized string denied",()=>{const tx={json:mockJson},o={nested:{unicode:"हिंदी"},rows:[1,null,true]},a=[["a","b"]];
 assert.deepEqual(decodedJson(jsonbParam(tx,o)),o);assert.deepEqual(decodedJson(jsonbParam(tx,a)),a);
 for(const bad of [JSON.stringify(o),null,1,true,undefined])assert.throws(()=>jsonbParam(tx,bad),/JSONB_NATIVE_VALUE_REQUIRED/);
 assert.throws(()=>jsonbParam({},o),/JSONB_NATIVE_VALUE_REQUIRED/);
});
test("every fixed INSERT and equality value uses typed JSONB parameters",()=>{const p=makePlan(ex),tx={json:mockJson};for(const [t,cfg] of Object.entries(TABLES))for(const x of p.plans[t]??[]){for(const kind of ["insert","equal"]){const q=queryFor(t,kind,x.record,tx),cols=kind==="insert"?cfg.columns:[...cfg.keys,...cfg.columns.filter(c=>!cfg.keys.includes(c))];for(let i=0;i<cols.length;i++)if(cfg.json.includes(cols[i]))assert.deepEqual(decodedJson(q.params[i]),x.record[cols[i]]);else assert.equal(q.params[i],x.record[cols[i]]);}}});

test("strict valid fixture",()=>assert.equal(makePlan(ex).ok,true));
test("reject nonarray explicit link",()=>{const x=cp(ex);x.evidence_claims[0].source_ids="S1";assert.equal(makePlan(x).ok,false)});
test("reject duplicate explicit link",()=>{const x=cp(ex);x.relationships[0].basis_claim_ids=["C1","C1"];assert.equal(makePlan(x).errors.DUPLICATE_LINK,1)});
test("reject missing referenced system",()=>{const x=cp(ex);x.statewide_process_observations[0].system_observation_ids=["NO_SYSTEM"];assert.equal(makePlan(x).errors.UNKNOWN_PROCESS_SYSTEM,1)});
test("reject conflicting alias",()=>{const x=cp(ex);x.entities[1].aliases=["a1"];assert.equal(makePlan(x).errors.CONFLICTING_ALIAS,1)});
test("nonarray system link denied",()=>{const x=cp(ex);x.statewide_process_observations[0].system_observation_ids="Y1";assert.equal(makePlan(x).errors.INVALID_LINK_ARRAY,1)});
test("held source cannot be opted out without exact hash",()=>{const x=cp(ex);x.sources.push({...x.sources[0],source_id:"S2"});const c=x.evidence_claims[0],sha=hash(stable(c));const held={"evidence_claims:C1":{reason:"AMBIGUOUS_CLAIM_SOURCE_URL",raw_sha256:sha}};const r=makePlan(x,{mode:MODE,held,recordSha:y=>hash(stable(y))});assert.equal(r.ok,true);assert.equal(r.held.length,1);assert.equal(r.plans.evidence_claims[0].record.held,true);c.note="changed";assert.equal(makePlan(x,{mode:MODE,held,recordSha:y=>hash(stable(y))}).ok,false)});
test("unused hold denied",()=>{assert.equal(makePlan(ex,{mode:MODE,held:{"evidence_claims:C1":{reason:"AMBIGUOUS_CLAIM_SOURCE_URL",raw_sha256:"1".repeat(64)}}}).errors.UNUSED_HELD_AUTHORIZATION,1)});
const tables=Object.keys(TABLES),empty=()=>Object.fromEntries(tables.map(t=>[t,[]]));
function digest(rows){return {count:rows.length,sha:hash(stable(rows.map(stable).sort()))};}
const key=(t,r)=>TABLES[t].keys.map(k=>r[k]);
const base=empty();base.institutions=[{entity_id:"E0",record:{name:"existing"},scalar:"approved"}];
const plan={ok:true,mode:MODE,held:[],plans:{institutions:[{record:{entity_id:"E0",name:"existing",record:{name:"existing"}}},makePlan(ex).plans.institutions[0]]}};
const baseline=Object.fromEntries(tables.map(t=>[t,digest(base[t])])),allowedKeys=Object.fromEntries(tables.map(t=>[t,t==="institutions"?[["E1"]]:[]]));
const scope={endpointIdSha:hash("ep-fixture"),endpointHostSha:hash("ep-fixture.region.neon.tech"),mode:MODE,sourceSha:"a".repeat(40),manifestSha:"b".repeat(64),reviewSha:"c".repeat(64),runId:"123456789",runAttempt:"1",baseline,allowedKeys,held:{}};
test("partial exact roster permits additive only",()=>assert.equal(validateScope(plan,scope).institutions.length,1));
test("held candidate cannot enter insertion set",()=>{const p=cp(plan);p.plans.institutions[1].record.held=true;assert.throws(()=>validateScope(p,scope),/SCOPE_HELD_OR_UNKNOWN_INSERT/)});
test("run attempt >1 denied",()=>assert.throws(()=>validateScope(plan,{...scope,runAttempt:"2"}),/SCOPE_DENIED/));
const host="ep-fixture.region.neon.tech",ds="postgresql://govai_sync_writer:dummy@"+host+"/mp_govai?sslmode=verify-full",ep={id_sha:scope.endpointIdSha,host_sha:scope.endpointHostSha,type:"read_write",direct:true};
test("verified direct endpoint host hash binding",()=>assert.equal(gateDsn(ds,host,ep).host,host));
test("reject wrong endpoint hash",()=>assert.throws(()=>gateDsn(ds,host,{...ep,host_sha:"0".repeat(64)}),/DB_ENDPOINT_SCOPE_REQUIRED/));
test("reject pooler host even matching hash",()=>{const h="ep-fixture-pooler.region.neon.tech";assert.throws(()=>gateDsn(ds.replace(host,h),h,{...ep,id_sha:hash(h.split(".")[0]),host_sha:hash(h)}),/DB_ENDPOINT_SCOPE_REQUIRED/)});
test("reject mismatched endpoint ID hash",()=>assert.throws(()=>gateDsn(ds,host,{...ep,id_sha:hash("ep-elsewhere")}),/DB_ENDPOINT_SCOPE_REQUIRED/));
test("reject raw endpoint metadata in approved review",()=>{assert.throws(()=>gateDsn(ds,host,{...ep,id:"ep-fixture"}),/DB_ENDPOINT_SCOPE_REQUIRED/);assert.throws(()=>gateDsn(ds,host,{...ep,host}),/DB_ENDPOINT_SCOPE_REQUIRED/)});
test("reject read-only endpoint",()=>assert.throws(()=>gateDsn(ds,host,{...ep,type:"read_only"}),/DB_ENDPOINT_SCOPE_REQUIRED/));
test("reject scope without endpoint",()=>assert.throws(()=>validateScope(plan,{...scope,endpointIdSha:undefined}),/SCOPE_DENIED/));

function fake(opts={}){
 const state={rows:cp(base),attempts:[],receipts:[],effects:0,tx:0,writes:0};
 return {state,async begin(fn){
  const next=cp(state);next.tx++;let reserve=false,effect=false,readonly=false;
  const tx={json:mockJson,unsafe:async(sql,p=[])=>{
   if(sql.startsWith("SET TRANSACTION")){readonly=sql.endsWith("READ ONLY");return []}
   if(sql.startsWith("SET LOCAL"))return [];
   if(sql.startsWith("SELECT current_database"))return [{db:"mp_govai",role:"govai_sync_writer",elevated:opts.elevated===true,memberships:0}];
   if(sql.startsWith("SELECT (SELECT count(*)::int FROM pg_namespace"))return [{other_create:opts.otherCreate?1:0,other_relations:opts.otherTable?1:0,elevated_helpers:opts.elevatedHelper?1:0,extra_sequences:opts.extraSequence?1:0}];
   if(sql.startsWith("SELECT has_schema_privilege"))return [{usage:true,create_schema:false,forbidden:opts.badACL?1:0}];
   if(sql.includes("FROM govai.sync_admission_v2"))return [{project_id:"bold-cake-45013752",branch_id:opts.foreignBranch?"wrong":"br-frosty-pine-brnh1o9a",mode:MODE,manifest_sha:scope.manifestSha,review_sha:scope.reviewSha,run_id:scope.runId,endpoint_id_sha:opts.wrongEndpoint?hash("ep-wrong"):scope.endpointIdSha,endpoint_host_sha:scope.endpointHostSha,current:!opts.expired,baseline:scope.baseline,allowed_keys:scope.allowedKeys,held:scope.held}];
   if(sql.startsWith("SELECT count(*)::int AS n FROM govai.sync_attempt_v2"))return [{n:opts.otherPending?1:0}];
   if(sql.startsWith("SELECT nonce_sha FROM govai.sync_attempt_v2"))return next.attempts.map(x=>({nonce_sha:x.nonce_sha}));
   if(sql.includes("FROM govai.sync_attempt_v2"))return next.attempts;
   if(sql.includes("FROM govai.sync_receipt_v2"))return next.receipts;
   if(sql.startsWith("INSERT INTO govai.sync_attempt_v2")){
    assert.equal(readonly,false);if(next.attempts.length)return [];reserve=true;next.attempts.push({source_sha:p[0],manifest_sha:p[1],review_sha:p[2],run_id:p[3],nonce_sha:p[4]});next.writes++;return [{n:1}];}
   if(sql.startsWith("INSERT INTO govai.sync_receipt_v2")){
    assert.equal(readonly,false);effect=true;next.receipts.push({source_sha:p[0],manifest_sha:p[1],review_sha:p[2],run_id:p[3],status:p[4],counts:decodedJson(p[5]),post_rowset:decodedJson(p[6])});next.writes++;return [{n:1}];}
   const bm=sql.match(/FROM govai\.([a-z_]+) a/);
   if(sql.startsWith("WITH r AS")&&bm){
    const table=bm[1],exclude=p.length?decodedJson(p[0]):[];
    const rows=next.rows[table].filter(r=>!exclude.some(k=>stable(k)===stable(key(table,r))));
    const d=digest(rows);return [{row_count:d.count,rowset_sha:d.sha}];}
   if(sql.startsWith("SELECT jsonb_build_array(")&&bm)return next.rows[bm[1]].map(r=>({key:key(bm[1],r)}));
   const ins=sql.match(/^INSERT INTO govai\."([a-z_]+)"/);
   if(ins){assert.equal(readonly,false);if(opts.failEffect)throw Error("FORCED_EFFECT_FAILURE");const t=ins[1],r=Object.fromEntries(TABLES[t].columns.map((c,i)=>[c,TABLES[t].json.includes(c)?decodedJson(p[i]):p[i]]));if(next.rows[t].some(x=>stable(key(t,x))===stable(key(t,r))))return [];next.rows[t].push(r);next.effects++;next.writes++;return [{n:1}];}
   const eq=sql.match(/SELECT \(.+\) AS matches FROM govai\."([a-z_]+)"/);
   if(eq){const t=eq[1],r=next.rows[t].find(x=>stable(key(t,x))===stable(p.slice(0,TABLES[t].keys.length)));return r?[{matches:true}]:[];}
   throw Error("UNEXPECTED_QUERY");
  }};
  let result=await fn(tx);
  if(readonly){return result;}
  if(reserve&&opts.reserveRollbackUnknown)throw Error("UNKNOWN_BEFORE_COMMIT");
  Object.assign(state,next);
  if(reserve&&opts.staleAfterReserve)state.rows.institutions[0].scalar="changed outside";
  if(reserve&&opts.reserveAckLost)throw Error("UNKNOWN_AFTER_RESERVE_COMMIT");
  if(effect&&opts.effectAckLost)throw Error("UNKNOWN_AFTER_EFFECT_COMMIT");
  return result;
 }};
}
await at("one reserve commit then one insert and receipt",async()=>{const f=fake(),r=await runAdditive(f,plan,scope);assert.equal(r.state,"COMMITTED");assert.equal(r.release,"PARTIAL_NOT_FULL");assert.equal(f.state.attempts.length,1);assert.equal(f.state.effects,1);assert.equal(f.state.receipts.length,1);assert.equal(f.state.rows.institutions[0].scalar,"approved");const rr=await runAdditive(f,plan,scope);assert.equal(rr.state,"COMMITTED_READ_ONLY");assert.equal(f.state.effects,1)});
await at("lost reserve ACK no effect, next invocation read-only",async()=>{const f=fake({reserveAckLost:true}),r=await runAdditive(f,plan,scope);assert.equal(r.state,"RESERVATION_UNKNOWN_NO_DISPATCH");assert.equal(r.readback.state,"RESERVED_UNKNOWN_NO_RETRY");assert.equal(f.state.effects,0);const rr=await runAdditive(f,plan,scope);assert.equal(rr.state,"RESERVED_UNKNOWN_NO_RETRY");assert.equal(f.state.effects,0)});
await at("reserve unknown rollback no effect; different invocation denied by run identity",async()=>{const f=fake({reserveRollbackUnknown:true}),r=await runAdditive(f,plan,scope);assert.equal(r.readback.state,"NO_RESERVATION");assert.equal(f.state.attempts.length,0);const rr=await runAdditive(f,plan,{...scope,runId:"987654321"});assert.equal(rr.ok,false);assert.equal(f.state.effects,0)});
await at("reserve failure + same run rerun attempt denied",async()=>{const f=fake({reserveRollbackUnknown:true});await runAdditive(f,plan,scope);const rr=await runAdditive(f,plan,{...scope,runAttempt:"2"});assert.equal(rr.state,"SCOPE_DENIED_NO_CONNECTION");assert.equal(f.state.effects,0)});
await at("stale existing scalar after reservation no overwrite",async()=>{const f=fake({staleAfterReserve:true}),r=await runAdditive(f,plan,scope);assert.equal(r.state,"EFFECT_UNKNOWN_NO_RETRY");assert.equal(r.readback.state,"RESERVED_UNKNOWN_NO_RETRY");assert.equal(f.state.rows.institutions[0].scalar,"changed outside");assert.equal(f.state.effects,0)});
await at("stale existing raw before reserve denied",async()=>{const f=fake();f.state.rows.institutions[0].record.name="changed";const r=await runAdditive(f,plan,scope);assert.equal(r.state,"RESERVATION_UNKNOWN_NO_DISPATCH");assert.equal(f.state.attempts.length,0);assert.equal(f.state.effects,0)});
await at("effect ACK lost yields committed readback; no replay",async()=>{const f=fake({effectAckLost:true}),r=await runAdditive(f,plan,scope);assert.equal(r.state,"EFFECT_UNKNOWN_NO_RETRY");assert.equal(r.readback.state,"COMMITTED_READ_ONLY");assert.equal(f.state.effects,1);const rr=await runAdditive(f,plan,scope);assert.equal(rr.state,"COMMITTED_READ_ONLY");assert.equal(f.state.effects,1)});
await at("effect transaction failure retains reservation, no duplicate dispatch",async()=>{const f=fake({failEffect:true}),r=await runAdditive(f,plan,scope);assert.equal(r.readback.state,"RESERVED_UNKNOWN_NO_RETRY");assert.equal(f.state.effects,0);const rr=await runAdditive(f,plan,scope);assert.equal(rr.state,"RESERVED_UNKNOWN_NO_RETRY");assert.equal(f.state.effects,0)});
for(const [opt,label] of [["elevated","elevated role"],["badACL","wide ACL"],["foreignBranch","foreign branch"],["expired","expired admission"],["otherPending","different unresolved attempt"],["wrongEndpoint","wrong endpoint binding"],["otherCreate","foreign schema create"],["otherTable","foreign raw table"],["elevatedHelper","elevated helper"],["extraSequence","unrelated or writable sequence"]])await at("deny "+label,async()=>{const f=fake({[opt]:true}),r=await runAdditive(f,plan,scope);assert.equal(r.ok,false);assert.equal(f.state.attempts.length,0);assert.equal(f.state.effects,0)});
console.log("TOTAL "+passed);
})().catch(e=>{console.error(e.name+":"+e.message);process.exitCode=1;});