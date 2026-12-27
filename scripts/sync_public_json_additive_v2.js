"use strict";
// R2 is additive-only. No UPDATE/DELETE path exists in this module.
const {randomBytes}=require("node:crypto");
const {TABLES,queryFor,jsonbParam,gateDsn,hash}=require("./sync_public_json_insert_helpers_v2.js");
const SHA=/^[0-9a-f]{40}$/,HASH=/^[0-9a-f]{64}$/,RUN=/^[1-9][0-9]{0,19}$/;
const MODE="ADDITIVE_ONLY_HELD_EXISTING", RECEIPT_STATE="PARTIAL_ADDITIVE_RECONCILIATION";
function stable(x){if(Array.isArray(x))return "["+x.map(stable).join(",")+"]";if(x!==null&&typeof x==="object")return "{"+Object.keys(x).sort().map(k=>JSON.stringify(k)+":"+stable(x[k])).join(",")+"}";return JSON.stringify(x);}
const sorted=a=>a.map(stable).sort();
const equal=(a,b)=>stable(a)===stable(b);
const err=c=>{throw Error(c);};
function validateScope(plan,scope) {
 if(plan?.ok!==true||plan.mode!==MODE||scope.mode!==MODE||!SHA.test(scope.sourceSha)||!HASH.test(scope.manifestSha)||!HASH.test(scope.reviewSha)||!RUN.test(scope.runId)||scope.runAttempt!=="1"||!HASH.test(scope.endpointIdSha??"")||!HASH.test(scope.endpointHostSha??""))err("SCOPE_DENIED");
 if(Object.keys(scope.baseline??{}).sort().join()!==Object.keys(TABLES).sort().join()||Object.keys(scope.allowedKeys??{}).sort().join()!==Object.keys(TABLES).sort().join())err("SCOPE_ROSTER_DENIED");
 const map={};let total=0;
 for(const [table,t] of Object.entries(TABLES)){
  const baseline=scope.baseline[table],approved=scope.allowedKeys[table];
  if(!Number.isInteger(baseline?.count)||baseline.count<0||!HASH.test(baseline.sha)||!Array.isArray(approved))err("SCOPE_ROSTER_DENIED");
  const rows=plan.plans[table]??[],items=new Map();
  for(const x of rows){const key=t.keys.map(k=>x.record[k]);if(key.some(v=>typeof v!=="string"||!v.length)||items.has(stable(key)))err("SCOPE_ROSTER_DENIED");items.set(stable(key),x);}
  if(approved.length!==new Set(approved.map(stable)).size)err("SCOPE_ROSTER_DENIED");
  map[table]=approved.map(k=>{if(!Array.isArray(k)||k.length!==t.keys.length||k.some(v=>typeof v!=="string"||!v.length))err("SCOPE_ROSTER_DENIED");const row=items.get(stable(k));if(!row||row.record.held)err("SCOPE_HELD_OR_UNKNOWN_INSERT");return row;});
  total+=approved.length;
 }
 if(total===0||total>2000)err("SCOPE_ROSTER_DENIED");
 const held=scope.held??{};
 if(Object.keys(held).length!==plan.held.length||plan.held.some(h=>{const x=held[h.table+":"+h.id];return !x||x.reason!==h.reason||x.raw_sha256!==h.raw_sha256||!HASH.test(x.native_raw_sha);}))err("SCOPE_HELD_MISMATCH");
 return map;
}
async function roleCheck(tx){
 const r=await tx.unsafe("SELECT current_database() db,current_user::text AS role,rolsuper OR rolcreatedb OR rolcreaterole OR rolbypassrls OR rolreplication AS elevated,(SELECT count(*) FROM pg_auth_members WHERE member=pg_roles.oid)::int memberships FROM pg_roles WHERE rolname=current_user");
 if(r.length!==1||r[0].db!=="mp_govai"||r[0].role!=="govai_sync_writer"||r[0].elevated!==false||r[0].memberships!==0)err("DB_ROLE_DENIED");
 const allowed=Object.keys(TABLES).concat(["sync_admission_v2","sync_attempt_v2","sync_receipt_v2"]);
 const acl=await tx.unsafe("SELECT has_schema_privilege(current_user,'govai','USAGE') AS usage,has_schema_privilege(current_user,'govai','CREATE') AS create_schema,(SELECT count(*)::int FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='govai' AND c.relkind IN ('r','p','v','m','f') AND (pg_has_role(current_user,c.relowner,'MEMBER') OR has_table_privilege(current_user,c.oid,'UPDATE,DELETE,TRUNCATE,TRIGGER,REFERENCES') OR has_any_column_privilege(current_user,c.oid,'UPDATE,REFERENCES') OR (NOT(c.relname=ANY($1::text[])) AND (has_table_privilege(current_user,c.oid,'SELECT,INSERT') OR has_any_column_privilege(current_user,c.oid,'SELECT,INSERT'))) OR (c.relname='sync_admission_v2' AND (has_table_privilege(current_user,c.oid,'INSERT') OR has_any_column_privilege(current_user,c.oid,'INSERT'))))) AS forbidden",[allowed]);
 if(acl.length!==1||acl[0].usage!==true||acl[0].create_schema!==false||acl[0].forbidden!==0)err("DB_ROLE_ACL_DENIED");
 const wide=await tx.unsafe("SELECT (SELECT count(*)::int FROM pg_namespace n WHERE left(n.nspname,3)<>'pg_' AND n.nspname<>'information_schema' AND has_schema_privilege(current_user,n.oid,'CREATE')) other_create,(SELECT count(*)::int FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE left(n.nspname,3)<>'pg_' AND n.nspname NOT IN ('information_schema','govai') AND c.relkind IN ('r','p','v','m','f') AND (pg_has_role(current_user,c.relowner,'MEMBER') OR has_table_privilege(current_user,c.oid,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,TRIGGER,REFERENCES') OR has_any_column_privilege(current_user,c.oid,'SELECT,INSERT,UPDATE,REFERENCES'))) other_relations,(SELECT count(*)::int FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE left(n.nspname,3)<>'pg_' AND n.nspname<>'information_schema' AND p.prosecdef AND has_function_privilege(current_user,p.oid,'EXECUTE')) elevated_helpers,(SELECT count(*)::int FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE left(n.nspname,3)<>'pg_' AND n.nspname<>'information_schema' AND c.relkind='S' AND ((n.nspname<>'govai' OR c.relname<>'entity_aliases_alias_id_seq') AND (pg_has_role(current_user,c.relowner,'MEMBER') OR has_sequence_privilege(current_user,c.oid,'USAGE,SELECT,UPDATE')) OR (n.nspname='govai' AND c.relname='entity_aliases_alias_id_seq' AND (pg_has_role(current_user,c.relowner,'MEMBER') OR has_sequence_privilege(current_user,c.oid,'SELECT,UPDATE'))))) extra_sequences");
 if(wide.length!==1||wide[0].other_create!==0||wide[0].other_relations!==0||wide[0].elevated_helpers!==0||wide[0].extra_sequences!==0)err("DB_ROLE_WIDE_ACL_DENIED");
}
async function settings(tx,readOnly=false){
 // Must be first statement in each new transaction.
 await tx.unsafe("SET TRANSACTION ISOLATION LEVEL SERIALIZABLE "+(readOnly?"READ ONLY":"READ WRITE"));
 await tx.unsafe("SET LOCAL statement_timeout='45000ms'");
 await tx.unsafe("SET LOCAL lock_timeout='5000ms'");
 await tx.unsafe("SET LOCAL idle_in_transaction_session_timeout='60000ms'");
 await tx.unsafe("SET LOCAL timezone='UTC'");
}
async function admission(tx,scope){
 const r=await tx.unsafe("SELECT project_id,branch_id,mode,source_sha,manifest_sha,review_sha,run_id,endpoint_id_sha,endpoint_host_sha,CAST(expires_at AS text) expires_at,expires_at>clock_timestamp() current,baseline,allowed_keys,held FROM govai.sync_admission_v2 WHERE source_sha=$1",[scope.sourceSha]);
 if(r.length!==1)err("ADMISSION_DENIED");const a=r[0];
 if(a.project_id!=="bold-cake-45013752"||a.branch_id!=="br-frosty-pine-brnh1o9a"||a.mode!==MODE||a.manifest_sha!==scope.manifestSha||a.review_sha!==scope.reviewSha||a.run_id!==scope.runId||a.endpoint_id_sha!==scope.endpointIdSha||a.endpoint_host_sha!==scope.endpointHostSha||!equal(a.baseline,scope.baseline)||!equal(a.allowed_keys,scope.allowedKeys)||!equal(a.held,scope.held))err("ADMISSION_DENIED");
 return a;
}
function keyExpr(table){return "jsonb_build_array("+TABLES[table].keys.map(k=>'a."'+k+'"').join(",")+")";}
async function baseline(tx,scope,exclude={}){
 const seen={};
 for(const table of Object.keys(TABLES)){
  const expr=keyExpr(table),q="WITH r AS (SELECT encode(sha256(convert_to(to_jsonb(a)::text,'UTF8')),'hex') h FROM govai."+table+" a WHERE NOT EXISTS(SELECT 1 FROM jsonb_array_elements($1::jsonb) e(k) WHERE e.k="+expr+")) SELECT count(*)::int AS row_count,encode(sha256(convert_to(coalesce(string_agg(h,E'\\n' ORDER BY h COLLATE \"C\"),''),'UTF8')),'hex') AS rowset_sha FROM r";
  const rr=await tx.unsafe(q,[jsonbParam(tx,exclude[table]??[])]);
  if(rr.length!==1)err("BASELINE_DENIED");seen[table]={count:rr[0].row_count,sha:rr[0].rowset_sha};
  if(!equal(seen[table],scope.baseline[table]))err("STALE_NATIVE_BASELINE");
 }
 return seen;
}
async function fullRowset(tx){
 const result={};
 for(const table of Object.keys(TABLES)){
  const q="WITH r AS (SELECT encode(sha256(convert_to(to_jsonb(a)::text,'UTF8')),'hex') h FROM govai."+table+" a) SELECT count(*)::int AS row_count,encode(sha256(convert_to(coalesce(string_agg(h,E'\\n' ORDER BY h COLLATE \"C\"),''),'UTF8')),'hex') AS rowset_sha FROM r";
  const rows=await tx.unsafe(q);if(rows.length!==1)err("POSTWRITE_PARITY_FAILED");result[table]={count:rows[0].row_count,sha:rows[0].rowset_sha};
 }return result;
}
async function actualMissing(tx,plan,scope) {
 for(const [table,t] of Object.entries(TABLES)){
  const key=keyExpr(table);
  let keys=await tx.unsafe("SELECT "+key+" AS key FROM govai."+table+" a");
  const all=new Set(keys.map(x=>stable(x.key))), expected=(plan.plans[table]??[]).map(x=>t.keys.map(k=>x.record[k]));
  let missing;
  if(table==="entity_aliases"){
   // Existing legacy NULL language must not generate a second semantic alias.
   const semantic=keys.map(x=>x.key),seen=new Map();
   for(const k of semantic){const n=k[1].normalize("NFKC").trim().toLowerCase();const owners=seen.get(n)||new Set();owners.add(k[0]);seen.set(n,owners);}
   for(const k of expected){const n=k[1].normalize("NFKC").trim().toLowerCase();if([...seen.get(n)??[]].some(owner=>owner!==k[0]))err("NATIVE_ALIAS_CONFLICT");}
   missing=expected.filter(k=>!semantic.some(x=>x[0]===k[0]&&x[1]===k[1]));
  }else{
   if(keys.some(x=>!expected.some(k=>equal(k,x.key))))err("NATIVE_ONLY_PRIMARY_KEYS");
   missing=expected.filter(k=>!all.has(stable(k)));
  }
  if(!equal(sorted(missing),sorted(scope.allowedKeys[table])))err("STALE_MISSING_ROSTER");
 }
 for(const [key,h] of Object.entries(scope.held)){
  const i=key.indexOf(":"),table=key.slice(0,i),id=key.slice(i+1);
  if(!["evidence_claims","systems"].includes(table))err("SCOPE_HELD_MISMATCH");
  const idcol=TABLES[table].keys[0];
  const row=await tx.unsafe("SELECT encode(sha256(convert_to(record::text,'UTF8')),'hex') AS raw_sha FROM govai."+table+" WHERE "+idcol+"=$1",[id]);
  if(row.length!==1||row[0].raw_sha!==h.native_raw_sha)err("STALE_HELD_RECORD");
 }
}
async function statusInTx(tx,scope){
 const attempts=await tx.unsafe("SELECT source_sha,manifest_sha,review_sha,run_id FROM govai.sync_attempt_v2 WHERE source_sha=$1",[scope.sourceSha]);
 const receipts=await tx.unsafe("SELECT source_sha,manifest_sha,review_sha,run_id,status,counts,post_rowset FROM govai.sync_receipt_v2 WHERE source_sha=$1",[scope.sourceSha]);
 if(attempts.length>1||receipts.length>1||receipts.length&&!attempts.length)err("INCONSISTENT_RECEIPT");
 const match=r=>r.source_sha===scope.sourceSha&&r.manifest_sha===scope.manifestSha&&r.review_sha===scope.reviewSha&&r.run_id===scope.runId;
 if(attempts.length&&!match(attempts[0])||receipts.length&&(!match(receipts[0])||receipts[0].status!==RECEIPT_STATE))err("RECEIPT_SCOPE_MISMATCH");
 if(receipts.length)return {state:"COMMITTED_READ_ONLY",release:"PARTIAL_NOT_FULL",counts:receipts[0].counts,postRowset:receipts[0].post_rowset};
 if(attempts.length)return {state:"RESERVED_UNKNOWN_NO_RETRY"};
 return {state:"NO_RESERVATION"};
}
async function readStatus(db,scope){
 try{return await db.begin(async tx=>{await settings(tx,true);await roleCheck(tx);await admission(tx,scope);return await statusInTx(tx,scope);});}
 catch{return {state:"READBACK_BLOCKED_NO_RETRY"};}
}
async function diagnosticReadOnly(db,plan,scope) {
 const {diagnostic}=require("./govai-sync-diagnostic-v1.js");
 let stage="CONNECT";
 try {
  return await db.begin(async tx=>{
   // Connection is established before first SQL acknowledgement. Begin is READ ONLY before any reads.
   await tx.unsafe("SET TRANSACTION ISOLATION LEVEL SERIALIZABLE READ ONLY");
   stage="READ_UNKNOWN";
   await tx.unsafe("SET LOCAL statement_timeout='8000ms'");
   await tx.unsafe("SET LOCAL lock_timeout='2000ms'");
   await tx.unsafe("SET LOCAL idle_in_transaction_session_timeout='12000ms'");
   await tx.unsafe("SET LOCAL timezone='UTC'");
   stage="READ_ROLE";await roleCheck(tx);
   stage="READ_ADMISSION";const a=await admission(tx,scope);
   if(a.current!==true)return {ok:false,category:"READ_ADMISSION"};
   stage="READ_SCOPE";const status=await statusInTx(tx,scope);
   // No effect after existing/uncertain attempt, even if a previous receipt is valid.
   if(status.state!=="NO_RESERVATION")return {ok:false,category:"READ_SCOPE"};
   await baseline(tx,scope);await actualMissing(tx,plan,scope);
   return {ok:true};
  });
 }catch(e){return {ok:false,category:diagnostic(stage,e)};}
}

async function runAdditive(db,plan,scope){
 let inserts;
 try{inserts=validateScope(plan,scope);}catch{return {ok:false,state:"SCOPE_DENIED_NO_CONNECTION"};}
 // Multiple jobs cannot share a nonce. Only the exact process that receives reserve COMMIT ACK can dispatch.
 const observed=await readStatus(db,scope);
 if(observed.state!=="NO_RESERVATION")return {ok:observed.state==="COMMITTED_READ_ONLY",...observed};
 const nonce=randomBytes(32).toString("hex"),nonceSha=hash(nonce);
 let reserve;
 try{
  reserve=await db.begin(async tx=>{
   await settings(tx);await roleCheck(tx);const a=await admission(tx,scope);
   const state=await statusInTx(tx,scope);if(state.state!=="NO_RESERVATION")return state;
   if(a.current!==true)err("ADMISSION_EXPIRED");
   const pending=await tx.unsafe("SELECT count(*)::int AS n FROM govai.sync_attempt_v2 a LEFT JOIN govai.sync_receipt_v2 r USING(source_sha) WHERE r.source_sha IS NULL AND a.source_sha<>$1",[scope.sourceSha]);
   if(pending.length!==1||pending[0].n!==0)err("UNRESOLVED_OTHER_ATTEMPT");
   await baseline(tx,scope);await actualMissing(tx,plan,scope);
   const rows=await tx.unsafe("INSERT INTO govai.sync_attempt_v2(source_sha,manifest_sha,review_sha,run_id,nonce_sha) VALUES($1,$2,$3,$4,$5) ON CONFLICT(source_sha) DO NOTHING RETURNING 1 AS n",[scope.sourceSha,scope.manifestSha,scope.reviewSha,scope.runId,nonceSha]);
   if(rows.length!==1)err("RESERVATION_CONFLICT");
   return {state:"RESERVATION_ACK_REQUIRED"};
  });
 }catch{return {ok:false,state:"RESERVATION_UNKNOWN_NO_DISPATCH",readback:await readStatus(db,scope)};}
 if(reserve.state!=="RESERVATION_ACK_REQUIRED")return {ok:reserve.state==="COMMITTED_READ_ONLY",...reserve};
 // Reserve transaction is acknowledged. No other invocation can take over this nonce.
 try{
  const receipt=await db.begin(async tx=>{
   await settings(tx);await roleCheck(tx);const a=await admission(tx,scope);
   if(a.current!==true)err("ADMISSION_EXPIRED");
   const reserved=await tx.unsafe("SELECT nonce_sha FROM govai.sync_attempt_v2 WHERE source_sha=$1 AND manifest_sha=$2 AND review_sha=$3 AND run_id=$4",[scope.sourceSha,scope.manifestSha,scope.reviewSha,scope.runId]);
   if(reserved.length!==1||reserved[0].nonce_sha!==nonceSha)err("RESERVATION_DENIED");
   if((await statusInTx(tx,scope)).state!=="RESERVED_UNKNOWN_NO_RETRY")err("RECEIPT_ALREADY_EXISTS");
   await baseline(tx,scope);await actualMissing(tx,plan,scope);
   const counts={};
   for(const [table,rows] of Object.entries(inserts)){
    counts[table]={inserted:0,preservedExisting:scope.baseline[table].count};
    for(const x of rows){
     if(table==="entity_aliases"){
      const ex=await tx.unsafe("SELECT 1 AS n FROM govai.entity_aliases WHERE entity_id=$1 AND alias=$2",[x.record.entity_id,x.record.alias]);
      if(ex.length)err("ALIAS_CONCURRENT_DRIFT");
     }
     const iq=queryFor(table,"insert",x.record,tx),rr=await tx.unsafe(iq.text,iq.params);
     if(rr.length!==1)err("INSERT_CONFLICT_NO_RETRY");
     const eq=queryFor(table,"equal",x.record,tx),read=await tx.unsafe(eq.text,eq.params);
     if(read.length!==1||read[0].matches!==true)err("POSTWRITE_PARITY_FAILED");
     counts[table].inserted++;
    }
   }
   // Every original row, including held/scalar/legacy aliases, must retain exact full hash.
   await baseline(tx,scope,scope.allowedKeys);
   const post=await fullRowset(tx);
   for(const t of Object.keys(post))if(post[t].count!==scope.baseline[t].count+counts[t].inserted)err("POSTWRITE_PARITY_FAILED");
   counts.held=plan.held.length;
   const ins=await tx.unsafe("INSERT INTO govai.sync_receipt_v2(source_sha,manifest_sha,review_sha,run_id,status,counts,post_rowset) VALUES($1,$2,$3,$4,$5,$6::jsonb,$7::jsonb) RETURNING 1 AS n",[scope.sourceSha,scope.manifestSha,scope.reviewSha,scope.runId,RECEIPT_STATE,jsonbParam(tx,counts),jsonbParam(tx,post)]);
   if(ins.length!==1)err("SYNC_RECEIPT_FAILED");
   return {ok:true,state:"COMMITTED",release:"PARTIAL_NOT_FULL",counts,postRowset:post};
  });
  return receipt;
 }catch{return {ok:false,state:"EFFECT_UNKNOWN_NO_RETRY",readback:await readStatus(db,scope)};}
}
module.exports={diagnosticReadOnly,MODE,stable,validateScope,runAdditive,readStatus,baseline,actualMissing};
