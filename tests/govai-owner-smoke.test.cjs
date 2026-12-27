"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict");
const {generateKeyPairSync,sign}=require("node:crypto");
const {CLAIM,ROUTE,MODEL,configuration,verifyOwner,loadJwks,fixedDbOptions,createDb,handlerFactory}=require("../lib/govai-owner-smoke-admission.js");
const env={GOVAI_SMOKE_ENABLED:"1",VERCEL:"1",VERCEL_ENV:"preview",VERCEL_TARGET_ENV:"preview",GOVAI_SMOKE_TEAM_SLUG:"synthetic-team",GOVAI_SMOKE_TEAM_ID:"team_SYNTHETIC",GOVAI_SMOKE_PROJECT_NAME:"synthetic-project",GOVAI_SMOKE_PROJECT_ID:"prj_SYNTHETIC",GOVAI_SMOKE_OWNER_USER_ID:"SYNTHETIC_USER",GOVAI_SMOKE_REPO_OWNER:"synthetic-owner",GOVAI_SMOKE_REPO:"synthetic-repo",GOVAI_SMOKE_BRANCH:"govai-owner-smoke-fixture",GOVAI_SMOKE_COMMIT_SHA:"a".repeat(40),GOVAI_SMOKE_DB_HOST:"ep-synthetic.neon.tech",VERCEL_DEPLOYMENT_ID:"dpl_SYNTHETIC",GOVAI_GEMINI_SMOKE_KEY:"SYNTHETIC_NOT_A_REAL_KEY",GOVAI_SMOKE_DSN:"postgresql://govai_smoke_login:synthetic-password@ep-synthetic.neon.tech/mp_govai_smoke?sslmode=verify-full",VERCEL_PROJECT_ID:"prj_SYNTHETIC",VERCEL_PROJECT_NAME:"synthetic-project",VERCEL_GIT_PROVIDER:"github",VERCEL_GIT_REPO_OWNER:"synthetic-owner",VERCEL_GIT_REPO_SLUG:"synthetic-repo",VERCEL_GIT_COMMIT_REF:"govai-owner-smoke-fixture",VERCEL_GIT_COMMIT_SHA:"a".repeat(40),GOVAI_SMOKE_OIDC_ISSUER_MODE:"team"};
const n=1780000000,{privateKey,publicKey}=generateKeyPairSync("rsa",{modulusLength:2048}),other=generateKeyPairSync("rsa",{modulusLength:2048});
const kid="synthetic-key",jwk={...publicKey.export({format:"jwk"}),kid,alg:"RS256",use:"sig",key_ops:["verify"]},cfg=configuration(env);
assert(cfg);
const claims={iss:cfg.issuer,aud:cfg.audience,sub:cfg.subject,owner:cfg.team,owner_id:cfg.ownerId,project:cfg.project,project_id:cfg.projectId,environment:"development",user_id:cfg.actor,iat:n-10,nbf:n-10,exp:n+1000};
const b64=o=>Buffer.from(JSON.stringify(o)).toString("base64url");
const token=(delta={},head={},key=privateKey)=>{const input=b64({alg:"RS256",typ:"JWT",kid,...head})+"."+b64({...claims,...delta});return input+"."+sign("RSA-SHA256",Buffer.from(input),key).toString("base64url")};
const auth=(t,c=cfg,keys=[jwk])=>verifyOwner(t,c,{now:()=>n,jwks:async()=>({keys})});
function req({proof=token(),method="POST",url=ROUTE,body={action:CLAIM},headers={}}={}){return {method,url,body,headers:{'content-length':String(Buffer.byteLength(JSON.stringify(body))),'content-type':'application/json','x-govai-owner-proof':proof,...headers}}}
async function invoke(handler,r=req()){let out={headers:{}};await handler(r,{setHeader(k,v){out.headers[k]=v},status(code){out.status=code;return{json(data){out.data=data;return out}}}});assert.equal(out.headers["Cache-Control"],"no-store");return out}
function fakeDb({wrongBinding=false,unknown=false,rollbackUnknown=false,finishUnknown=false,failOpen=false,externalUnknown=false}={}){
 const stats={open:0,reserve:0,finish:0,close:0,fetch:0,gate:0,gateState:"ARMED",nonce:null,state:"ARMED",outcome:null};
 const externalAttemptGate=async ctx=>{stats.gate++;assert.match(ctx.nonce,/^[a-f0-9]{64}$/);if(stats.gateState!=="ARMED")return false;stats.gateState="CONSUMED";stats.nonce=ctx.nonce;if(externalUnknown)throw Error("SYNTHETIC_EXTERNAL_UNKNOWN");return true};
 const openDb=()=>{stats.open++;if(failOpen)throw Error("SYNTHETIC_SECRET_NEVER_EXPOSE");return{
  async reserve(c){stats.reserve++;assert.equal(c.claim,CLAIM);assert.equal(c.sha,env.VERCEL_GIT_COMMIT_SHA);assert.match(c.actorHash,/^[a-f0-9]{64}$/);assert.equal(c.nonce,stats.nonce);if(wrongBinding||stats.state!=="ARMED")return false;if(rollbackUnknown)throw Error("SYNTHETIC_ROLLBACK_COMMIT_UNKNOWN");stats.state="CONSUMED";if(unknown)throw Error("SYNTHETIC_UNKNOWN_COMMIT");return true},
  async finish(c,out){stats.finish++;stats.outcome=out;if(c.nonce!==stats.nonce||stats.state!=="CONSUMED")return false;if(finishUnknown)throw Error("SYNTHETIC_FINISH_ACK_LOST");stats.state="TERMINAL";return true},
  async close(){stats.close++}
 }};
 const fetcher=async (url,o)=>{
  stats.fetch++;
  assert.equal(url,"https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent");assert.equal(o.redirect,"error");
  assert.equal(o.headers["x-goog-api-key"],env.GOVAI_GEMINI_SMOKE_KEY);
  const body=JSON.parse(o.body);assert.equal(body.contents[0].parts[0].text,"Return exactly GOVAI_SYNTHETIC_OK [SYNTHETIC-01]. This is fictional, not government evidence.");
  assert.equal(body.generationConfig.maxOutputTokens,128);assert.equal(body.tools,undefined);assert(!o.body.includes("SYNTHETIC_USER"));assert(!o.body.includes("synthetic-password"));
  return new Response(JSON.stringify({candidates:[{finishReason:"STOP",content:{parts:[{text:"GOVAI_SYNTHETIC_OK [SYNTHETIC-01]"}]}}]}));
 };
 const handler=(t={})=>handlerFactory({env,authenticate:auth,openDb,fetcher,externalAttemptGate,...t});
 return{stats,openDb,fetcher,handler,externalAttemptGate};
}
test("default off / wrong runtime identity / wrong branch / wrong DB or key denied before auth, DB, provider",async()=>{
 const mutations=[{},...Object.entries({GOVAI_SMOKE_ENABLED:"0",VERCEL:"0",VERCEL_ENV:"production",VERCEL_TARGET_ENV:"development",VERCEL_PROJECT_ID:"prj_WRONG",VERCEL_PROJECT_NAME:"different",VERCEL_GIT_PROVIDER:"gitlab",VERCEL_GIT_REPO_OWNER:"wrong",VERCEL_GIT_REPO_SLUG:"wrong",VERCEL_GIT_COMMIT_REF:"main",VERCEL_GIT_COMMIT_SHA:"b".repeat(40),VERCEL_DEPLOYMENT_ID:"invalid",GOVAI_SMOKE_EXPECTED_DEPLOYMENT_ID:"dpl_WRONG",GOVAI_SMOKE_OIDC_ISSUER_MODE:"url",GOVAI_SMOKE_DSN:"postgresql://govai_app:synthetic@ep-synthetic.neon.tech/mp_govai?sslmode=require",GOVAI_SMOKE_DB_HOST:"untrusted.example",GOVAI_GEMINI_SMOKE_KEY:"",GOVAI_SMOKE_OWNER_USER_ID:""}).map(([k,v])=>({...env,[k]:v}))];
 for(const e of mutations){const d=fakeDb();let authCalls=0;const r=await invoke(d.handler({env:e,authenticate:async()=>{authCalls++;return true}}));assert.equal(r.status,404);assert.equal(authCalls,0);assert.equal(d.stats.open+d.stats.fetch,0);}
});
test("cryptographic owner development JWT; false identity, issuer, team, environment, expiry, kid, signature all deny",async()=>{
 assert.equal(await auth(token()),true);
 for(const mut of [{iss:"https://malicious.example"},{aud:"other"},{aud:[cfg.audience]},{sub:"other"},{owner:"other"},{owner_id:"team_OTHER"},{project:"other"},{project_id:"prj_OTHER"},{environment:"preview"},{user_id:"OTHER_USER"},{iat:n-301},{iat:n+10},{nbf:n+10},{exp:n},{exp:n+86400},{deployment_id:"dpl_ANY"}])assert.equal(await auth(token(mut)),false,JSON.stringify(mut));
 for(const t of ["SYNTHETIC_USER",token({}, {alg:"none"}),token({}, {jku:"https://bad.invalid"}),token({}, {kid:"wrong"}),token({}, {},other.privateKey),token()+".extra"])assert.equal(await auth(t),false);
 assert.equal(await auth(token(),cfg,[jwk,jwk]),false);assert.equal(await auth(token(),cfg,[{...jwk,kty:"EC"}]),false);assert.equal(await auth(token(),cfg,[{...jwk,use:"enc"}]),false);assert.equal(await auth(token(),cfg,[{...jwk,d:"private"}]),false);
});
test("JWKS URL is pinned to Vercel issuer, no redirect nor secrets, rejects oversized/error",async()=>{
 const good=await loadJwks(cfg,async(url,o)=>{assert.equal(url,"https://oidc.vercel.com/synthetic-team/.well-known/jwks");assert.equal(o.redirect,"error");assert.deepEqual(o.headers,{Accept:"application/json"});return new Response(JSON.stringify({keys:[jwk]}))});assert.equal(good.keys[0].kid,kid);
 await assert.rejects(()=>loadJwks(cfg,async()=>new Response("x".repeat(65537))),/JWKS_INVALID/);
 await assert.rejects(()=>loadJwks(cfg,async()=>new Response("",{status:503})),/JWKS_UNAVAILABLE/);
});
test("nonliteral body, extra keys, raw spoof identity, query, CORS, wrong method deny with no DB/provider",async()=>{
 const d=fakeDb(),handler=d.handler();
 for(const r of [req({body:{action:CLAIM,question:"SYNTHETIC_PRIVATE_MARKER"}}),req({body:{action:"other"}}),req({url:ROUTE+"?run=1"}),req({headers:{origin:"https://example.invalid"}}),req({headers:{origin:["https://example.invalid"]}}),req({headers:{"content-length":"999"}}),req({headers:{"content-type":"text/plain"}})])assert.equal((await invoke(handler,r)).status,400);
 assert.equal((await invoke(handler,req({method:"GET"}))).status,405);
 for(const r of [req({proof:"SYNTHETIC_USER"}),req({proof:token({user_id:"OTHER_USER"})}),req({proof:token({}, {},other.privateKey)}),req({proof:"",headers:{"x-vercel-user-id":"SYNTHETIC_USER"}})])assert.equal((await invoke(handler,r)).status,403);
 assert.equal(d.stats.open+d.stats.fetch,0);
});
test("concurrent requests and cold handler instances share exactly one consumed attempt; post-success replay denied",async()=>{
 const d=fakeDb();const hs=Array.from({length:12},()=>d.handler());const res=await Promise.all(hs.map(h=>invoke(h)));
 assert.equal(res.filter(x=>x.status===200).length,1);assert.equal(res.filter(x=>x.status===409).length,11);assert.equal(d.stats.fetch,1);assert.equal(d.stats.finish,1);assert.equal(d.stats.state,"TERMINAL");
 assert.deepEqual(res.find(x=>x.status===200).data,{ok:true,mode:"SYNTHETIC_PROVIDER_SMOKE_ONLY",model:MODEL,citation:"SYNTHETIC-01"});
 assert.equal((await invoke(d.handler())).status,409);assert.equal(d.stats.fetch,1);
});
test("dedicated DB binding mismatch, open failure or unknown reservation ACK never invokes Gemini",async()=>{
 for(const [opts,status,error] of [[{wrongBinding:true},409,"TEST_QUOTA_OR_ADMISSION_DENIED"],[{unknown:true},503,"TEST_ADMISSION_UNKNOWN_NO_RETRY"],[{failOpen:true},503,"TEST_ADMISSION_UNKNOWN_NO_RETRY"]]){
  const d=fakeDb(opts),r=await invoke(d.handler());assert.equal(r.status,status);assert.equal(r.data.error,error);assert.equal(d.stats.fetch+d.stats.finish,0);assert(!JSON.stringify(r).includes("SECRET"));
  if(opts.unknown){assert.equal((await invoke(d.handler())).status,409);assert.equal(d.stats.fetch,0);}
 }
});
test("provider 429, malformed, timeout and finalization ACK failure consume claim; no retry, paid fallback or raw output",async()=>{
 for(const [provider,expected] of [[()=>new Response("",{status:429}),"TEST_PROVIDER_QUOTA"],[()=>new Response(JSON.stringify({candidates:[{finishReason:"STOP",content:{parts:[{text:"SYNTHETIC_PRIVATE_MARKER"}]}}]})),"TEST_PROVIDER_RESPONSE_INVALID"],[()=>{throw Error("SYNTHETIC_SECRET")}, "TEST_PROVIDER_UNAVAILABLE"]]){
  const d=fakeDb(),h=d.handler({fetcher:async(...args)=>{d.stats.fetch++;return provider(...args)}});const r=await invoke(h);assert.equal(r.status,503);assert.equal(r.data.error,expected);assert.equal(d.stats.fetch,1);assert.equal(d.stats.outcome,expected);assert.equal((await invoke(h)).status,409);assert.equal(d.stats.fetch,1);assert(!JSON.stringify(r).includes("SECRET"));assert(!JSON.stringify(r).includes("PRIVATE_MARKER"));
 }
 const d=fakeDb({finishUnknown:true});const r=await invoke(d.handler());assert.deepEqual(r.data,{ok:false,error:"TEST_RESULT_REVIEW_REQUIRED_NO_RETRY"});assert.equal(d.stats.state,"CONSUMED");assert.equal((await invoke(d.handler())).status,409);assert.equal(d.stats.fetch,1);
});

test("multiple provider candidates, oversized wire and malformed JSON are rejected despite first marker and never retried",async()=>{
 const c={finishReason:"STOP",content:{parts:[{text:"GOVAI_SYNTHETIC_OK [SYNTHETIC-01]"}]}};
 for(const body of [JSON.stringify({candidates:[c,c]}),JSON.stringify({candidates:[c],padding:"x".repeat(17000)}),"not-json"]){
  const d=fakeDb(),h=d.handler({fetcher:async()=>{d.stats.fetch++;return new Response(body)}});
  assert.equal((await invoke(h)).data.error,"TEST_PROVIDER_RESPONSE_INVALID");
  assert.equal(d.stats.fetch,1);assert.equal(d.stats.outcome,"TEST_PROVIDER_RESPONSE_INVALID");assert.equal((await invoke(h)).status,409);assert.equal(d.stats.fetch,1);
 }
});

test("database adapter waits for explicit synchronous COMMIT ACK; simulated uncertain COMMIT never reaches provider",async()=>{
 for(const commitOK of [true,false]){
  let release,selected,stats={transactions:0,commits:0,provider:0};const selectedPromise=new Promise(r=>{selected=r});const commitGate=new Promise(r=>{release=r});
  const make=opts=>{assert.equal(opts.host,"ep-synthetic.neon.tech");assert.equal(opts.username,"govai_smoke_login");assert.equal(opts.database,"mp_govai_smoke");assert.equal(opts.password,"synthetic-password");assert.equal(opts.prepare,false);assert.equal(opts.ssl.rejectUnauthorized,true);assert.equal(opts.ssl.servername,"ep-synthetic.neon.tech");return {
   async begin(fn){stats.transactions++;const sequence=[];const tx=async(parts,...bindings)=>{const q=parts.join("?");sequence.push(q);if(q.startsWith("SET LOCAL"))return[];if(q.includes("reserve_once")){assert.equal(bindings[0],CLAIM);assert.match(bindings[4],/^[a-f0-9]{64}$/);selected();return[{admitted:true}]}if(q.includes("record_outcome")){assert.match(bindings[4],/^[a-f0-9]{64}$/);return[{recorded:true}]};throw Error("unexpected query")};const v=await fn(tx);
    assert.match(sequence[0],/SET LOCAL synchronous_commit=on/);if(stats.transactions===1){await commitGate;if(!commitOK)throw Error("synthetic lost COMMIT ACK");}stats.commits++;return v;
   },async end(){}
  }};
  const d=fakeDb(),h=d.handler({openDb:c=>createDb(c,make),fetcher:async(...args)=>{stats.provider++;return d.fetcher(...args)}});
  const pending=invoke(h);await selectedPromise;assert.equal(stats.provider,0);assert.equal(stats.commits,0);release();
  const r=await pending;if(commitOK){assert.equal(r.status,200);assert.equal(stats.provider,1);assert.equal(stats.commits,2)}else{assert.equal(r.data.error,"TEST_ADMISSION_UNKNOWN_NO_RETRY");assert.equal(stats.provider,0);assert.equal(stats.commits,0)}
 }
});

test("exact verify-full URI only, driver fixed TLS options and certificate hostname negative",()=>{
 const dsn=env.GOVAI_SMOKE_DSN;
 for(const bad of [dsn.replace("verify-full","require"),dsn.replace("verify-full","prefer"),dsn.replace("verify-full","disable"),dsn+"&sslmode=verify-full",dsn+"&host=foreign.invalid",dsn.replace("synthetic-password","%00bad"),dsn.replace("govai_smoke_login","govai_app")])assert.equal(configuration({...env,GOVAI_SMOKE_DSN:bad}),null);
 assert.equal(configuration({...env,NODE_TLS_REJECT_UNAUTHORIZED:"0"}),null);
 const opts=fixedDbOptions(cfg);assert.equal(opts.ssl.rejectUnauthorized,true);assert.equal(opts.ssl.servername,cfg.dbHost);assert.equal(opts.ssl.minVersion,"TLSv1.2");assert.equal(opts.host,cfg.dbHost);assert.equal(opts.port,5432);
 assert.equal(opts.ssl.checkServerIdentity(cfg.dbHost,{subjectaltname:"DNS:"+cfg.dbHost,subject:{CN:cfg.dbHost}}),undefined);
 assert(opts.ssl.checkServerIdentity(cfg.dbHost,{subjectaltname:"DNS:other.example",subject:{CN:"other.example"}}) instanceof Error);
 assert.match(opts.ssl.checkServerIdentity("other.example",{subjectaltname:"DNS:"+cfg.dbHost}).message,/TLS_PEER_HOST_MISMATCH/);
});
test("real exported factory remains disabled without independently wired attempt gate even with full config",async()=>{
 let authCalls=0,dbCalls=0,providerCalls=0;
 const r=await invoke(handlerFactory({env,authenticate:async()=>{authCalls++;return true},openDb(){dbCalls++},fetcher:async()=>{providerCalls++}}));
 assert.deepEqual(r.data,{ok:false,error:"TEST_EXTERNAL_ADMISSION_UNWIRED"});assert.equal(authCalls+dbCalls+providerCalls,0);
});
test("independently consumed synthetic attempt prevents repeat even when reservation genuinely remains ARMED after rollback",async()=>{
 for(const opts of [{rollbackUnknown:true},{externalUnknown:true}]){
  const d=fakeDb(opts);let first=await invoke(d.handler());assert.equal(first.status,503);assert.equal(d.stats.gateState,"CONSUMED");assert.equal(d.stats.state,"ARMED");assert.equal(d.stats.fetch,0);
  for(let i=0;i<4;i++){let next=await invoke(d.handler());assert.equal(next.data.error,"TEST_EXTERNAL_ADMISSION_DENIED_NO_RETRY");}
  assert.equal(d.stats.reserve,opts.rollbackUnknown?1:0);assert.equal(d.stats.fetch,0);
 }
});
test("reservation nonce is newly generated, immutable in context, and same exact binding used by outcome",async()=>{
 const a=fakeDb(),b=fakeDb();let nonces=[];
 for(const d of [a,b]){let original=d.externalAttemptGate;let r=await invoke(d.handler({externalAttemptGate:async c=>{assert(Object.isFrozen(c));nonces.push(c.nonce);return original(c)}}));assert.equal(r.status,200);assert.equal(d.stats.nonce,nonces[nonces.length-1]);}
 assert.notEqual(nonces[0],nonces[1]);assert(nonces.every(n=>/^[a-f0-9]{64}$/.test(n)));
});
// No reachable remote test target. Both native modes use only a fixed local synthetic
// PostgreSQL container with generated disposable certs/role and an injected provider mock.
if(process.env.CI==="true"&&process.env.GOVAI_LOCAL_TLS_NEGATIVE_ONLY==="1"){
 test("NATIVE postgres.js refuses locally minted untrusted CA before reservation",async()=>{
  const local={...cfg,dbHost:"localhost",dbPassword:"SYNTHETIC_UNUSED"};const d=createDb(local);
  try{await assert.rejects(d.reserve({claim:CLAIM,deployment:"dpl_SYNTHETIC",sha:"a".repeat(40),actorHash:cfg.actorHash,nonce:"0".repeat(64)}),err=>/CERT|SELF_SIGNED|UNABLE_TO_VERIFY/i.test(String(err.code||err.message)));}finally{await d.close()}
 });
}
if(process.env.CI==="true"&&process.env.GOVAI_LOCAL_DRIVER_TEST==="1"){
 test("NATIVE postgres.js TLS peer validation, DB privilege denial and actual committed claim before synthetic provider",async()=>{
  const postgres=require("postgres"),local={...cfg,dbHost:"localhost",dbPassword:"SYNTHETIC_UNUSED"},opts=fixedDbOptions(local);
  const observer=postgres({...opts,username:"postgres",user:"postgres"}),executor=postgres(opts);
  const d=fakeDb();let provider=0,nonce=null;
  try{
   const version=await observer`SHOW server_version_num`;assert.equal(String(version[0].server_version_num),"170012");
   const role=await executor`SELECT current_user AS actor,(SELECT ssl FROM pg_stat_ssl WHERE pid=pg_backend_pid()) AS tls`;assert.equal(role[0].actor,"govai_smoke_login");assert.equal(role[0].tls,true);
   for(const q of ["SELECT * FROM govai_smoke.one_shot","UPDATE govai_smoke.one_shot SET state='ARMED'","TRUNCATE govai_smoke.one_shot","CREATE TEMP TABLE wrong(n int)","CREATE TABLE public.wrong(n int)","SET ROLE govai_smoke_owner"])await assert.rejects(()=>executor.unsafe(q),err=>err.code==="42501");
   const wrong=createDb({...local,dbHost:"127.0.0.1"});
   try{await assert.rejects(wrong.reserve({claim:CLAIM,deployment:"dpl_SYNTHETIC",sha:"a".repeat(40),actorHash:cfg.actorHash,nonce:"1".repeat(64)}),err=>/CERT_ALTNAME_INVALID|TLS_PEER_HOST_MISMATCH|hostname/i.test(String(err.code||err.message)))}finally{await wrong.close()}
   const r=await invoke(d.handler({externalAttemptGate:async c=>{nonce=c.nonce;return d.externalAttemptGate(c)},openDb:()=>createDb(local),
    fetcher:async(...args)=>{provider++;const row=await observer`SELECT state,reservation_nonce FROM govai_smoke.one_shot`;assert.equal(row[0].state,"CONSUMED");assert.equal(row[0].reservation_nonce,nonce);return d.fetcher(...args)}}));
   assert.equal(r.status,200);assert.equal(provider,1);assert.equal((await invoke(d.handler())).status,409);
   const final=await observer`SELECT state,result_code,reservation_nonce FROM govai_smoke.one_shot`;assert.deepEqual({...final[0]},{state:"TERMINAL",result_code:"SYNTHETIC_PROVIDER_SMOKE_ONLY",reservation_nonce:nonce});
   const again=createDb(local);try{assert.equal(await again.reserve({claim:CLAIM,deployment:"dpl_SYNTHETIC",sha:"a".repeat(40),actorHash:cfg.actorHash,nonce:"2".repeat(64)}),false)}finally{await again.close()}
  }finally{await executor.end({timeout:2});await observer.end({timeout:2})}
 });
}
