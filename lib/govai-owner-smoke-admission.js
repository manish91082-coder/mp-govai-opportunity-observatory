"use strict";
// REVIEW-ONLY commissioning adapter. Public snapshot code does not import this file.
// No secrets, owner IDs, real deployment IDs, database hosts or project IDs are embedded.
const {createPublicKey,verify,createHash,randomBytes}=require("node:crypto");
const {checkServerIdentity}=require("node:tls");
const {runSyntheticReview}=require("./gemini-synthetic-review.js");
const CLAIM="GOVAI_SYNTHETIC_TEST_V1";
const ROUTE="/api/govai-owner-smoke";
const MODEL="gemini-3.5-flash-lite";
const EXPECTED_MARKER="SYNTHETIC-01";
const outcomes=new Set(["SYNTHETIC_PROVIDER_SMOKE_ONLY","TEST_PROVIDER_QUOTA","TEST_PROVIDER_ACCESS_DENIED","TEST_PROVIDER_UNAVAILABLE","TEST_PROVIDER_RESPONSE_INVALID"]);
const text=(x,max=256)=>typeof x==="string"&&x.length>0&&x.length<=max&&x.trim()===x&&!/[\u0000-\u001f\u007f]/.test(x);
const simple=(x,re)=>text(x)&&re.test(x);
const hex64=/^[a-f0-9]{64}$/;
function configuration(env){
  // This runs before any authentication fetch, database construction or model request.
  if(env.NODE_TLS_REJECT_UNAUTHORIZED==="0"||env.GOVAI_SMOKE_ENABLED!=="1"||env.VERCEL!=="1"||env.VERCEL_ENV!=="preview"||env.VERCEL_TARGET_ENV!=="preview")return null;
  const cfg={team:env.GOVAI_SMOKE_TEAM_SLUG,ownerId:env.GOVAI_SMOKE_TEAM_ID,project:env.GOVAI_SMOKE_PROJECT_NAME,projectId:env.GOVAI_SMOKE_PROJECT_ID,actor:env.GOVAI_SMOKE_OWNER_USER_ID,repoOwner:env.GOVAI_SMOKE_REPO_OWNER,repo:env.GOVAI_SMOKE_REPO,branch:env.GOVAI_SMOKE_BRANCH,sha:env.GOVAI_SMOKE_COMMIT_SHA,dbHost:env.GOVAI_SMOKE_DB_HOST,deployment:env.VERCEL_DEPLOYMENT_ID,key:env.GOVAI_GEMINI_SMOKE_KEY};
  if(!simple(cfg.team,/^[a-z0-9][a-z0-9_-]{0,79}$/)||!simple(cfg.ownerId,/^team_[A-Za-z0-9]+$/)||!simple(cfg.project,/^[a-z0-9][a-z0-9_-]{0,99}$/)||!simple(cfg.projectId,/^prj_[A-Za-z0-9]+$/)||!simple(cfg.actor,/^[A-Za-z0-9_-]{6,128}$/)||!simple(cfg.repoOwner,/^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/)||!simple(cfg.repo,/^[A-Za-z0-9][A-Za-z0-9_.-]{0,99}$/)||!simple(cfg.branch,/^govai-owner-smoke-[A-Za-z0-9_-]{1,60}$/)||!simple(cfg.sha,/^[a-f0-9]{40}$/)||!simple(cfg.deployment,/^dpl_[A-Za-z0-9]+$/)||!simple(cfg.dbHost,/^[a-z0-9][a-z0-9.-]*\.neon\.tech$/)||!text(cfg.key,256)||!text(env.GOVAI_SMOKE_DSN,2048))return null;
  if(env.VERCEL_PROJECT_ID!==cfg.projectId||env.VERCEL_PROJECT_NAME!==cfg.project||env.VERCEL_GIT_PROVIDER!=="github"||env.VERCEL_GIT_REPO_OWNER!==cfg.repoOwner||env.VERCEL_GIT_REPO_SLUG!==cfg.repo||env.VERCEL_GIT_COMMIT_REF!==cfg.branch||env.VERCEL_GIT_COMMIT_SHA!==cfg.sha)return null;
  // Optional exact ID pin when externally supplied. The authoritative per-deployment
  // pin lives in the owner-armed SQL row AFTER Vercel assigns this immutable ID.
  if(env.GOVAI_SMOKE_EXPECTED_DEPLOYMENT_ID!==undefined&&env.GOVAI_SMOKE_EXPECTED_DEPLOYMENT_ID!==cfg.deployment)return null;
  const mode=env.GOVAI_SMOKE_OIDC_ISSUER_MODE;
  if(mode!=="team"&&mode!=="global")return null;
  cfg.issuer=mode==="team"?"https://oidc.vercel.com/"+cfg.team:"https://oidc.vercel.com";
  cfg.audience="https://vercel.com/"+cfg.team;
  cfg.subject="owner:"+cfg.team+":project:"+cfg.project+":environment:development";
  cfg.actorHash=createHash("sha256").update(cfg.actor).digest("hex");
  try {
    const d=new URL(env.GOVAI_SMOKE_DSN);
    if(d.protocol!=="postgresql:"||d.hostname!==cfg.dbHost||(d.port&&d.port!=="5432")||d.pathname!=="/mp_govai_smoke"||decodeURIComponent(d.username)!=="govai_smoke_login"||!d.password||d.hash||d.searchParams.getAll("sslmode").length!==1||d.searchParams.get("sslmode")!=="verify-full"||[...d.searchParams.keys()].some(k=>k!=="sslmode"))return null;
    cfg.dbPassword=decodeURIComponent(d.password);if(!text(cfg.dbPassword,1024))return null;
  } catch {return null}
  return cfg;
}
function header(req,name){const v=req?.headers?.[name];return typeof v==="string"?v:null;}
function validRequest(req){
  const length=header(req,"content-length"),type=header(req,"content-type"),b=req.body;
  return req.method==="POST"&&req.url===ROUTE&&!Object.hasOwn(req.headers||{},"origin")&&type!==null&&/^application\/json(?:;\s*charset=utf-8)?$/i.test(type)&&length!==null&&/^[1-9][0-9]{0,2}$/.test(length)&&Number(length)<=128&&b!==null&&typeof b==="object"&&!Array.isArray(b)&&Object.keys(b).length===1&&Object.hasOwn(b,"action")&&b.action===CLAIM;
}
function segment(s,max){
  if(typeof s!=="string"||!s.length||s.length>max||!/^[A-Za-z0-9_-]+$/.test(s))throw Error("TOKEN_FORMAT");
  const b=Buffer.from(s,"base64url");if(b.toString("base64url")!==s)throw Error("TOKEN_FORMAT");
  return b;
}
function object(b){const o=JSON.parse(b.toString("utf8"));if(!o||typeof o!=="object"||Array.isArray(o))throw Error("TOKEN_FORMAT");return o;}
function parseToken(token){
  if(!text(token,8192))throw Error("TOKEN_FORMAT");
  const parts=token.split(".");if(parts.length!==3)throw Error("TOKEN_FORMAT");
  const h=object(segment(parts[0],1024)),p=object(segment(parts[1],6144)),sig=segment(parts[2],2048);
  if(h.alg!=="RS256"||h.typ!=="JWT"||!simple(h.kid,/^[A-Za-z0-9_.-]{1,128}$/)||Object.keys(h).some(k=>!["alg","typ","kid"].includes(k)))throw Error("TOKEN_HEADER");
  return {h,p,sig,signed:Buffer.from(parts[0]+"."+parts[1],"ascii")};
}
function claimMatches(p,cfg,now){
  return p.iss===cfg.issuer&&p.aud===cfg.audience&&p.sub===cfg.subject&&p.owner===cfg.team&&p.owner_id===cfg.ownerId&&p.project===cfg.project&&p.project_id===cfg.projectId&&p.environment==="development"&&p.user_id===cfg.actor&&p.deployment_id===undefined&&Number.isSafeInteger(p.iat)&&Number.isSafeInteger(p.nbf)&&Number.isSafeInteger(p.exp)&&p.iat<=now+5&&p.iat>=now-300&&p.nbf<=now+5&&p.exp>now&&p.exp>p.iat&&p.exp-p.iat<=43260;
}
async function boundedJson(response,max){
  if(!response?.ok)throw Error("JWKS_UNAVAILABLE");
  const reader=response.body?.getReader?.();if(!reader)throw Error("JWKS_INVALID");
  let n=0;const chunks=[];
  for(;;){const {done,value}=await reader.read();if(done)break;if(!(value instanceof Uint8Array)||n+value.byteLength>max){try{await reader.cancel()}catch{}throw Error("JWKS_INVALID")}n+=value.byteLength;chunks.push(Buffer.from(value));}
  return object(Buffer.concat(chunks));
}
async function loadJwks(cfg,webFetch=globalThis.fetch){
  // cfg.issuer is derived only from a validated pinned nonpublic configuration, not token fields.
  const response=await webFetch(cfg.issuer+"/.well-known/jwks",{method:"GET",redirect:"error",headers:{Accept:"application/json"},signal:AbortSignal.timeout(5000),cache:"no-store"});
  return boundedJson(response,65536);
}
async function verifyOwner(token,cfg,{now=()=>Math.floor(Date.now()/1000),jwks=loadJwks}={}){
  try{
    const p=parseToken(token);
    if(!claimMatches(p.p,cfg,now()))return false;
    const set=await jwks(cfg);
    if(!Array.isArray(set?.keys)||set.keys.length>40)return false;
    const matching=set.keys.filter(k=>k&&k.kid===p.h.kid&&k.kty==="RSA"&&(k.alg===undefined||k.alg==="RS256")&&(k.use===undefined||k.use==="sig")&&(k.key_ops===undefined||Array.isArray(k.key_ops)&&k.key_ops.includes("verify")));
    if(matching.length!==1)return false;
    const j=matching[0];if(typeof j.n!=="string"||typeof j.e!=="string"||Object.hasOwn(j,"d"))return false;
    const key=createPublicKey({key:{kty:"RSA",n:j.n,e:j.e},format:"jwk"});
    if(key.asymmetricKeyType!=="rsa"||(key.asymmetricKeyDetails?.modulusLength??0)<2048)return false;
    return verify("RSA-SHA256",p.signed,key,p.sig)&&claimMatches(p.p,cfg,now());
  }catch{return false}
}
// R4 helper remains unchanged. Enforce a single returned candidate here rather than
// broadening the helper's public contract. Its response is bounded before re-wrapping.
async function strictProviderResponse(url,options,fetcher){
  const response=await fetcher(url,options);
  if(!response?.ok)return response;
  try{
    const body=await boundedJson(response,16384);
    if(!Array.isArray(body.candidates)||body.candidates.length!==1)return new Response("{}",{status:200,headers:{"Content-Type":"application/json"}});
    return new Response(JSON.stringify(body),{status:200,headers:{"Content-Type":"application/json"}});
  }catch{return new Response("{}",{status:200,headers:{"Content-Type":"application/json"}})}
}
function context(cfg){return Object.freeze({claim:CLAIM,deployment:cfg.deployment,sha:cfg.sha,actorHash:cfg.actorHash,nonce:randomBytes(32).toString("hex")});}
function fixedDbOptions(cfg){
  // No DSN string reaches postgres.js, so URI sslmode cannot override peer validation.
  // Do not source host, user, database, TLS options, search path or password from request.
  return {host:cfg.dbHost,port:5432,database:"mp_govai_smoke",username:"govai_smoke_login",user:"govai_smoke_login",password:cfg.dbPassword,max:1,prepare:false,connect_timeout:5,idle_timeout:5,
    ssl:{rejectUnauthorized:true,servername:cfg.dbHost,minVersion:"TLSv1.2",checkServerIdentity(host,cert){if(host!==cfg.dbHost)return Error("TLS_PEER_HOST_MISMATCH");return checkServerIdentity(cfg.dbHost,cert)}},
    connection:{statement_timeout:5000,lock_timeout:3000}};
}
function createDb(cfg,postgresFactory){
  // Lazy import: never connect on disabled, malformed, or unauthorized routes.
  const postgres=postgresFactory??require("postgres");
  const client=postgres(fixedDbOptions(cfg));
  return {
    async reserve(c){return await client.begin(async tx=>{await tx`SET LOCAL synchronous_commit=on`;const r=await tx`select govai_smoke.reserve_once(${c.claim},${c.deployment},${c.sha},${c.actorHash},${c.nonce}) as admitted`;return r.length===1&&r[0].admitted===true})},
    async finish(c,outcome){return await client.begin(async tx=>{await tx`SET LOCAL synchronous_commit=on`;const r=await tx`select govai_smoke.record_outcome(${c.claim},${c.deployment},${c.sha},${c.actorHash},${c.nonce},${outcome}) as recorded`;return r.length===1&&r[0].recorded===true})},
    async close(){await client.end({timeout:2})}
  };
}
function handlerFactory({env=process.env,authenticate=verifyOwner,openDb=createDb,fetcher=globalThis.fetch,externalAttemptGate=null}={}){
  return async function handler(req,res){
    res.setHeader("Cache-Control","no-store");res.setHeader("Content-Type","application/json; charset=utf-8");
    const reply=(status,error)=>res.status(status).json({ok:false,error});
    const cfg=configuration(env);
    if(!cfg)return reply(404,"TEST_DISABLED");
    // Intentionally unwired in the real API. No environment setting can supply this gate.
    // It must be independently durable, consumed before contacting the reservation DB,
    // and deny replay even if that DB actually rolls back. Unknown gate result cannot retry.
    if(typeof externalAttemptGate!=="function")return reply(404,"TEST_EXTERNAL_ADMISSION_UNWIRED");
    if(req.method!=="POST")return reply(405,"METHOD_NOT_ALLOWED");
    if(!validRequest(req))return reply(400,"INVALID_SYNTHETIC_TEST_REQUEST");
    const proof=header(req,"x-govai-owner-proof");let owner=false;
    try{owner=await authenticate(proof,cfg)}catch{}
    if(owner!==true)return reply(403,"OWNER_PROOF_DENIED");
    let db,reserved=false,unknown=false,result;
    const ctx=context(cfg);
    let externalAllowed=false;try{externalAllowed=(await externalAttemptGate(ctx))===true}catch{return reply(503,"TEST_EXTERNAL_ADMISSION_UNKNOWN_NO_RETRY")}
    if(!externalAllowed)return reply(409,"TEST_EXTERNAL_ADMISSION_DENIED_NO_RETRY");
    try{
      result=await runSyntheticReview({key:cfg.key,fetcher:(url,o)=>strictProviderResponse(url,o,fetcher),reserve:async claim=>{
        if(claim!==CLAIM)return false;
        try{db=openDb(cfg);reserved=(await db.reserve(ctx))===true;return reserved;}
        catch{unknown=true;return false}
      }});
      if(unknown)return reply(503,"TEST_ADMISSION_UNKNOWN_NO_RETRY");
      if(!reserved)return reply(409,"TEST_QUOTA_OR_ADMISSION_DENIED");
      const outcome=result?.ok===true&&result.mode==="SYNTHETIC_PROVIDER_SMOKE_ONLY"&&result.model===MODEL&&result.citation===EXPECTED_MARKER?"SYNTHETIC_PROVIDER_SMOKE_ONLY":outcomes.has(result?.error)?result.error:"TEST_PROVIDER_RESPONSE_INVALID";
      let recorded=false;try{recorded=(await db.finish(ctx,outcome))===true}catch{}
      if(!recorded)return reply(503,"TEST_RESULT_REVIEW_REQUIRED_NO_RETRY");
      if(outcome!=="SYNTHETIC_PROVIDER_SMOKE_ONLY")return reply(503,outcome);
      return res.status(200).json({ok:true,mode:"SYNTHETIC_PROVIDER_SMOKE_ONLY",model:MODEL,citation:EXPECTED_MARKER});
    }catch{return reply(503,reserved?"TEST_RESULT_REVIEW_REQUIRED_NO_RETRY":"TEST_ADMISSION_UNKNOWN_NO_RETRY")}
    finally{if(db)try{await db.close()}catch{}}
  };
}
module.exports={CLAIM,ROUTE,MODEL,configuration,validRequest,verifyOwner,loadJwks,fixedDbOptions,createDb,handlerFactory};
