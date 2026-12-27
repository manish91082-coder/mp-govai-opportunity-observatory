"use strict";
const {createHash}=require("node:crypto");
const hash=s=>createHash("sha256").update(s).digest("hex");
const TABLES=Object.freeze({
 institutions:{keys:["entity_id"],columns:"entity_id name name_hi entity_type legal_status verification_status source_updated_at record".split(" "),json:["record"]},
 entity_aliases:{keys:["entity_id","alias","language_code"],columns:["entity_id","alias","language_code"],json:[],appendOnly:true,preserveNativeOnly:true},
 entity_relationships:{keys:["relationship_id"],columns:"relationship_id from_entity_id to_entity_id relationship_type verification_status evidence_ids record".split(" "),json:["evidence_ids","record"]},
 sources:{keys:["source_id"],columns:"source_id title url publisher source_type access_mode enabled last_verified_at record".split(" "),json:["record"]},
 evidence_claims:{keys:["claim_id"],columns:"claim_id claim_text evidence_grade verification_status source_ids retrieved_at record".split(" "),json:["source_ids","record"]},
 systems:{keys:["system_id"],columns:"system_id name owner_entity_id system_type deployment_status verification_status record".split(" "),json:["record"]},
 process_observations:{keys:["process_id"],columns:"process_id entity_id process_name process_scope lifecycle_status evidence_ids record".split(" "),json:["evidence_ids","record"]},
 tenders:{keys:["tender_id"],columns:"tender_id issuer_entity_id reference_no title lifecycle_status published_at deadline_at last_verified_at official_url record".split(" "),json:["record"]},
 opportunity_hypotheses:{keys:["opportunity_id"],columns:"opportunity_id entity_id title status solution_options evidence_ids record".split(" "),json:["solution_options","evidence_ids","record"]}
});
const TYPES={source_updated_at:"date",last_verified_at:"date",retrieved_at:"timestamptz",published_at:"date",deadline_at:"timestamptz",enabled:"boolean"};
function identifier(v){if(!/^[a-z_][a-z0-9_]*$/.test(v))throw Error("BAD_FIXED_IDENTIFIER");return '"'+v+'"';}
function cast(column,t){return t.json.includes(column)?"jsonb":TYPES[column]||"text";}
function keyOf(columns,row){return JSON.stringify(columns.map(c=>row[c]));}
// postgres.js 3.4.7 serializes JSON/JSONB once. Never pre-stringify native objects or arrays.
function jsonbParam(tx,value){
 if((value===null||typeof value!=="object"||(!Array.isArray(value)&&Object.prototype.toString.call(value)!=="[object Object]"))||typeof tx?.json!=="function")throw Error("JSONB_NATIVE_VALUE_REQUIRED");
 return tx.json(value);
}
function queryFor(table,kind,row,tx){
 const t=TABLES[table];if(!t)throw Error("UNKNOWN_FIXED_TABLE");
 const name="govai."+identifier(table), cols=t.columns;
 const pk=t.keys.map(identifier), uq=cols.filter(c=>!t.keys.includes(c));
 const p=(c,i)=>"$"+(i+1)+"::"+cast(c,t);
 const params=(a)=>a.map(c=>t.json.includes(c)?jsonbParam(tx,row[c]):row[c]);
 if(kind==="insert")return {text:"INSERT INTO "+name+" ("+cols.map(identifier).join(",")+") VALUES ("+cols.map(p).join(",")+") ON CONFLICT ("+pk.join(",")+") DO NOTHING RETURNING 1 AS n",params:params(cols)};
 if(kind==="equal"){
  const where=t.keys.map((c,i)=>identifier(c)+"="+p(c,i)).join(" AND ");
  const equal=uq.length?uq.map((c,i)=>identifier(c)+" IS NOT DISTINCT FROM "+p(c,t.keys.length+i)).join(" AND "):"true";
  return {text:"SELECT ("+equal+") AS matches FROM "+name+" WHERE "+where,params:params([...t.keys,...uq])};
 }
 throw Error("INVALID_FIXED_OPERATION");
}
function gateDsn(raw,host,endpoint) {
 const {safeError}=require("./govai-sync-diagnostic-v1.js");
 const fail=c=>{throw safeError(c);};
 if(typeof host!=="string"||!/^[a-z0-9.-]+\.neon\.tech$/.test(host)||host.length>253)fail("DSN_HOST");
 const label=host.split(".")[0];
 if(!endpoint||Object.hasOwn(endpoint,"id")||Object.hasOwn(endpoint,"host")||!/^[0-9a-f]{64}$/.test(endpoint.id_sha??"")||!/^[0-9a-f]{64}$/.test(endpoint.host_sha??"")||endpoint.type!=="read_write"||endpoint.direct!==true||!/^ep-[a-z0-9-]{1,80}$/.test(label)||label.endsWith("-pooler")||hash(label)!==endpoint.id_sha||hash(host)!==endpoint.host_sha)fail("ENDPOINT");
 if(typeof raw!=="string"||raw.length>4096||/[\x00-\x20\x7f]/.test(raw))fail("DSN_FORMAT");
 let u;try{u=new URL(raw);}catch{fail("DSN_FORMAT");}
 if(u.protocol!=="postgresql:"&&u.protocol!=="postgres:")fail("DSN_SCHEME");
 if(u.hostname!==host)fail("DSN_HOST");
 if(u.port&&u.port!=="5432")fail("DSN_PORT");
 if(u.username!=="govai_sync_writer")fail("DSN_ROLE");
 if(u.pathname!=="/mp_govai")fail("DSN_DATABASE");
 if(!u.password)fail("DSN_PASSWORD");
 if(u.hash)fail("DSN_FORMAT");
 for(const [k,v] of u.searchParams)if(k!=="sslmode"||v!=="verify-full")fail("DSN_QUERY");
 if(u.searchParams.getAll("sslmode").length>1)fail("DSN_QUERY");
 let password;try{password=decodeURIComponent(u.password);}catch{fail("DSN_FORMAT");}
 if(!password||/[\x00-\x1f\x7f]/.test(password))fail("DSN_PASSWORD");
 return {host,port:5432,database:"mp_govai",username:"govai_sync_writer",password,ssl:{rejectUnauthorized:true,servername:host},max:1,prepare:false,connect_timeout:10,idle_timeout:20,onnotice:()=>{},debug:false};
}

module.exports={TABLES,queryFor,jsonbParam,gateDsn,hash};
