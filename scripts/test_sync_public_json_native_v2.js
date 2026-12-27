"use strict";
// Never accept connection strings, remote hosts, production data, or arbitrary fixture role.
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),postgres=require("postgres");
const {TABLES,queryFor,jsonbParam,hash}=require("./sync_public_json_insert_helpers_v2.js");
const {makePlan}=require("./sync_public_json_plan_v2.js");
const {MODE,stable,runAdditive}=require("./sync_public_json_additive_v2.js");
const fixed={host:"127.0.0.1",port:5432,database:"mp_govai",ssl:false,max:1,connect_timeout:5,idle_timeout:5,prepare:false};
if(process.env.GOVAI_DISPOSABLE_LOCAL_CI!=="1"||process.env.GITHUB_ACTIONS!=="true")throw Error("DISPOSABLE_FIXTURE_REQUIRED");
const owner=postgres({...fixed,username:"postgres",password:"govai_fixture_only"});
const writer=postgres({...fixed,username:"govai_sync_writer",password:"govai_writer_fixture_only"});
const ex={"entities":[{"entity_id":"E1","aliases":["A1"]},{"entity_id":"E2"}],"relationships":[{"relationship_id":"R1","from_entity_id":"E1","to_entity_id":"E2","basis_claim_ids":["C1"]}],"sources":[{"source_id":"S1","url":"https://example.invalid/a","enabled":false}],"evidence_claims":[{"claim_id":"C1","source_url":"https://example.invalid/a"}],"digital_system_observations":[{"system_observation_id":"Y1","owner_entity_candidate_id":"E1","source_claim_id":"C1"}],"statewide_process_observations":[{"process_observation_id":"P1","claim_ids":["C1"],"source_ids":["S1"]}],"process_surface_observations":[{"process_observation_id":"P2","source_claim_id":"C1"}],"tenders":[{"tender_id":"GEM/TEST/1","issuing_entity_id":"E1","evidence_ids":["C1"],"source_id":"S1"}],"opportunity_hypotheses":[{"hypothesis_id":"O1","source_ids":["S1"],"evidence_ids":["C1"]}]};
const tables=Object.keys(TABLES);
const root=path.join(__dirname,"..");
function key(t,x){return TABLES[t].keys.map(k=>x[k]);}
async function baselines(db){
 return db.begin(async tx=>{
  await tx.unsafe("SET TRANSACTION ISOLATION LEVEL SERIALIZABLE READ ONLY");await tx.unsafe("SET LOCAL timezone='UTC'");
  const out={};for(const t of tables){const rr=await tx.unsafe("WITH r AS (SELECT encode(sha256(convert_to(to_jsonb(a)::text,'UTF8')),'hex') h FROM govai."+t+" a) SELECT count(*)::int row_count,encode(sha256(convert_to(coalesce(string_agg(h,E'\\n' ORDER BY h COLLATE \"C\"),''),'UTF8')),'hex') rowset_sha FROM r");out[t]={count:rr[0].row_count,sha:rr[0].rowset_sha};}return out;
 });
}
async function newScope(data,tag,missing){
 const plan=makePlan(data,{mode:MODE,held:{},recordSha:x=>hash(stable(x))});assert.equal(plan.ok,true);
 const scope={endpointIdSha:hash("ep-ci-fixture"),endpointHostSha:hash("fixture-only-endpoint"),mode:MODE,sourceSha:hash("fixture:"+tag).slice(0,40),manifestSha:hash("manifest:"+tag),reviewSha:hash("review:"+tag),runId:String(1000+tag),runAttempt:"1",baseline:await baselines(owner),allowedKeys:Object.fromEntries(tables.map(t=>[t,missing[t]??[]])),held:{}};
 const rr=await owner.unsafe("INSERT INTO govai.sync_admission_v2(source_sha,manifest_sha,review_sha,project_id,branch_id,mode,run_id,endpoint_id_sha,endpoint_host_sha,expires_at,baseline,allowed_keys,held) VALUES($1,$2,$3,'bold-cake-45013752','br-frosty-pine-brnh1o9a',$4,$5,$6,$7,clock_timestamp()+interval '10 minutes',$8::jsonb,$9::jsonb,$10::jsonb) RETURNING 1 AS n",[scope.sourceSha,scope.manifestSha,scope.reviewSha,scope.mode,scope.runId,scope.endpointIdSha,scope.endpointHostSha,jsonbParam(owner,scope.baseline),jsonbParam(owner,scope.allowedKeys),jsonbParam(owner,scope.held)]);
 assert.equal(rr.length,1);return {plan,scope};
}
const counts=async()=> (await owner.unsafe("SELECT (SELECT count(*)::int FROM govai.institutions) AS institutions,(SELECT count(*)::int FROM govai.entity_aliases) AS aliases,(SELECT count(*)::int FROM govai.sync_attempt_v2) attempts,(SELECT count(*)::int FROM govai.sync_receipt_v2) receipts"))[0];
function lostAckPort(db,n){let writeCount=0;return {async begin(fn){let readOnly=false;const r=await db.begin(async tx=>fn({json:value=>tx.json(value),unsafe:(sql,p)=>{if(sql.startsWith("SET TRANSACTION")&&sql.endsWith("READ ONLY"))readOnly=true;return tx.unsafe(sql,p);}}));if(!readOnly&&++writeCount===n)throw Error("INJECTED_LOST_COMMIT_ACK");return r;}};}
async function main(){
 const ident=await owner.unsafe("SELECT current_database() db,current_user::text role,current_setting('server_version_num') server,inet_server_addr()::text addr");
 assert.equal(ident[0].db,"mp_govai");assert.equal(ident[0].role,"postgres");assert.equal(typeof ident[0].addr,"string"); // client destination is hard-coded loopback; service bridge address may vary
 assert.equal(Number(ident[0].server),170012);
 const obj={nested:{unicode:"हिंदी",enabled:true},rows:[1,null,"x"]},ary=[["A","B"],{count:2}];
 const roundtrip=await owner.unsafe("SELECT jsonb_typeof($1::jsonb) obj_kind,$1::jsonb obj,jsonb_typeof($2::jsonb) arr_kind,$2::jsonb arr,jsonb_typeof($3::jsonb) old_kind",[jsonbParam(owner,obj),jsonbParam(owner,ary),owner.json(JSON.stringify(obj))]);
 assert.equal(roundtrip[0].obj_kind,"object");assert.equal(roundtrip[0].arr_kind,"array");assert.equal(roundtrip[0].old_kind,"string");
 assert.deepEqual(roundtrip[0].obj,obj);assert.deepEqual(roundtrip[0].arr,ary);
 assert.throws(()=>jsonbParam(owner,JSON.stringify(obj)),/JSONB_NATIVE_VALUE_REQUIRED/);
 console.log("PASS native PostgreSQL.js JSONB object/array binds exactly once; old string shape rejected");
 // Verify no preexisting schema before synthetic create. Never drop/reuse hosted data.
 assert.equal((await owner.unsafe("SELECT count(*)::int n FROM pg_namespace WHERE nspname='govai'"))[0].n,0);
 await owner.unsafe(fs.readFileSync(path.join(root,"review-only/govai_sync_fixture_schema.sql"),"utf8")).simple();
 await owner.unsafe(fs.readFileSync(path.join(root,"review-only/govai_sync_admission_v2_unapplied.sql"),"utf8")).simple();
 await owner.unsafe("CREATE ROLE govai_sync_writer LOGIN NOINHERIT NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS PASSWORD 'govai_writer_fixture_only'");
 await owner.unsafe("GRANT USAGE ON SCHEMA govai TO govai_sync_writer");
 await owner.unsafe("GRANT SELECT,INSERT ON "+tables.map(t=>"govai."+t).join(",")+" TO govai_sync_writer");
 await owner.unsafe("GRANT SELECT ON govai.sync_admission_v2 TO govai_sync_writer");
 await owner.unsafe("GRANT SELECT,INSERT ON govai.sync_attempt_v2,govai.sync_receipt_v2 TO govai_sync_writer");
 await owner.unsafe("GRANT USAGE ON SEQUENCE govai.entity_aliases_alias_id_seq TO govai_sync_writer");
 const initial=makePlan(ex,{mode:MODE,held:{},recordSha:x=>hash(stable(x))});assert.equal(initial.ok,true);
 const e=initial.plans.institutions[0].record,iq=queryFor("institutions","insert",e,owner);await owner.unsafe(iq.text,iq.params);
 await owner.unsafe("INSERT INTO govai.entity_aliases(entity_id,alias,language_code) VALUES($1,$2,NULL)",[e.entity_id,"A1"]);
 const missing=Object.fromEntries(tables.map(t=>[t,(initial.plans[t]??[]).filter(x=>t!=="institutions"||x.record.entity_id!==e.entity_id).filter(x=>t!=="entity_aliases"||x.record.entity_id!==e.entity_id||x.record.alias!=="A1").map(x=>key(t,x.record))]));
 const a=await newScope(ex,1,missing),r=await runAdditive(writer,a.plan,a.scope);
 assert.equal(r.state,"COMMITTED");assert.equal(r.release,"PARTIAL_NOT_FULL");
 const after=await counts();assert.equal(after.institutions,2);assert.equal(after.aliases,1);assert.equal(after.attempts,1);assert.equal(after.receipts,1);
 assert.equal((await runAdditive(writer,a.plan,a.scope)).state,"COMMITTED_READ_ONLY");assert.deepEqual(await counts(),after);console.log("PASS native insert+exact replay legacy NULL alias preserved");
 const data2=JSON.parse(JSON.stringify(ex));data2.entities.push({entity_id:"E3",name:"third"});
 const b=await newScope(data2,2,{institutions:[["E3"]]});
 await owner.unsafe("UPDATE govai.institutions SET name='stale-fixture' WHERE entity_id='E1'");
 const stale=await runAdditive(writer,b.plan,b.scope);assert.equal(stale.state,"RESERVATION_UNKNOWN_NO_DISPATCH");assert.equal((await counts()).attempts,1);
 await owner.unsafe("UPDATE govai.institutions SET name=$1 WHERE entity_id='E1'",[e.name]);console.log("PASS native stale baseline denial");
 const c=await newScope(data2,3,{institutions:[["E3"]]});
 const lost=await runAdditive(lostAckPort(writer,2),c.plan,c.scope);assert.equal(lost.state,"EFFECT_UNKNOWN_NO_RETRY");assert.equal(lost.readback.state,"COMMITTED_READ_ONLY");assert.equal((await counts()).institutions,3);
 assert.equal((await runAdditive(writer,c.plan,c.scope)).state,"COMMITTED_READ_ONLY");console.log("PASS native durable effect ACK loss recovery");
 const data3=JSON.parse(JSON.stringify(data2));data3.entities.push({entity_id:"E4",name:"fourth"});
 const d=await newScope(data3,4,{institutions:[["E4"]]});
 assert.equal((await runAdditive(writer,d.plan,{...d.scope,endpointIdSha:hash("ep-wrong-fixture")})).ok,false);
 await owner.unsafe("GRANT UPDATE ON govai.institutions TO govai_sync_writer");
 assert.equal((await runAdditive(writer,d.plan,d.scope)).ok,false);await owner.unsafe("REVOKE UPDATE ON govai.institutions FROM govai_sync_writer");console.log("PASS native broad ACL denied");
 await owner.unsafe("CREATE TABLE public.fixture_cross_schema(dummy text)");await owner.unsafe("GRANT SELECT ON public.fixture_cross_schema TO govai_sync_writer");
 assert.equal((await runAdditive(writer,d.plan,d.scope)).ok,false);await owner.unsafe("REVOKE SELECT ON public.fixture_cross_schema FROM govai_sync_writer");console.log("PASS native cross-schema raw ACL denied");
 const reserve=await runAdditive(lostAckPort(writer,1),d.plan,d.scope);assert.equal(reserve.state,"RESERVATION_UNKNOWN_NO_DISPATCH");assert.equal(reserve.readback.state,"RESERVED_UNKNOWN_NO_RETRY");assert.equal((await counts()).institutions,3);
 assert.equal((await runAdditive(writer,d.plan,d.scope)).state,"RESERVED_UNKNOWN_NO_RETRY");
 const e2=await newScope(data3,5,{institutions:[["E4"]]});assert.equal((await runAdditive(writer,e2.plan,e2.scope)).ok,false);assert.equal((await counts()).institutions,3);console.log("PASS native reserve ACK loss + cross-scope no retry");
 console.log("NATIVE_DISPOSABLE_PG17_PASS");
}
main().catch(e=>{console.error("NATIVE_FIXTURE_FAILED",e.code||e.name);process.exitCode=1;}).finally(async()=>{await writer.end({timeout:5});await owner.end({timeout:5});});
