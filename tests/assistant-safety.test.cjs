const {test}=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const root=path.resolve(__dirname,".."),code=fs.readFileSync(path.join(root,"api/assistant.js"),"utf8");
const ds={"evidence_claims":[{claim_id:"SYNTHETIC-01",claim_text:"Fictional ERP record",evidence_grade:"U",verification_status:"candidate"},{claim_id:"SYNTHETIC-RELATED",claim_text:"Reference GEM/2025/B/5957216 related public source"}],"tenders":[{"tender_id":"GEM/2025/B/5957216","title":"Procurement of 150 High End Desktop Computers for DoPPFI","reference_number":"GEM/2025/B/5957216","current_status":"unknown","verification_status":"pending","classification_status":"manual_official_bid_document_reviewed_award_unverified","status_checked_at":"2026-12-26","last_verified_at":null},{tender_id:"GEM/../SYNTHETIC",title:"INVALID-TENDER"},{tender_id:"S".repeat(161),title:"INVALID-TENDER"}]};

function load(){const ctx={module:{exports:{}},require:n=>{assert.match(n,/^\.\.\/data\/[a-z_]+\.json$/);return ds[n.split("/").pop().replace(".json","")]||[]},Buffer,fetch:()=>{throw Error("unexpected provider")},process:{env:{AI_API_KEY:"SYNTHETIC_NEVER_USED"}}};vm.runInNewContext(code,ctx);return ctx.module.exports}
function req(body,method="POST"){let result;load()({method,body},{setHeader(){},status(status){return{json(data){result={status,...data}}}}});return result}
test("public deterministic lookup is bounded, no DB/provider access, cited actual fixture, no input echo",()=>{const x=req({question:"ERP confidential-marker",language:"en"});assert.equal(x.status,200);assert.equal(x.mode,"PUBLIC_SNAPSHOT_LOOKUP_NOT_AI");assert.equal(x.evidence_ids[0],"SYNTHETIC-01");assert(!x.answer.includes("confidential-marker"));assert.equal(x.complete,false);});
test("no match explicitly not absence of evidence; invalid method/shape/oversize denied",()=>{const x=req({question:"nothingmatched"});assert.equal(x.evidence_count,0);assert.match(x.answer,/does not establish absence/);for(const b of [{question:"abc",provider:"gemini"},{question:"abc",language:"xx"},{question:"x".repeat(257)},{question:"\0secret"},{question:["text"]}])assert.equal(req(b).status,400);assert.equal(req({question:"ERP"},"GET").status,405);});
const {runSyntheticReview}=require("../lib/gemini-synthetic-review.js");
const valid=()=>new Response(JSON.stringify({candidates:[{finishReason:"STOP",content:{parts:[{text:"GOVAI_SYNTHETIC_OK [SYNTHETIC-01]"}]}}]}));
test("disconnected one-shot mock only, exact endpoint, no redirect, no arbitrary content",async()=>{let count=0;const args={key:"SYNTHETIC_KEY",reserve:async()=>++count===1,fetcher:async(url,o)=>{assert.equal(url,"https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent");assert.equal(o.redirect,"error");assert.equal(o.headers["x-goog-api-key"],"SYNTHETIC_KEY");assert(!o.body.includes("PRIVATE_MARKER"));return valid()},question:"PRIVATE_MARKER",endpoint:"https://foreign.invalid"};assert.equal((await runSyntheticReview(args)).ok,true);assert.equal((await runSyntheticReview(args)).error,"TEST_QUOTA_OR_ADMISSION_DENIED");});
test("no admission/no key/no provider fallback; quota, empty, bogus citation, redirect/failure generic",async()=>{const base={key:"SYNTHETIC",reserve:async()=>true};assert.equal((await runSyntheticReview({key:"SYNTHETIC"})).error,"TEST_ADMISSION_DISABLED");assert.equal((await runSyntheticReview({...base,reserve:async()=>{throw Error("secret")},fetcher:()=>{throw Error("must not invoke")}})).error,"TEST_QUOTA_OR_ADMISSION_DENIED");for(const [response,error] of [[{ok:false,status:429},"TEST_PROVIDER_QUOTA"],[{ok:false,status:403},"TEST_PROVIDER_ACCESS_DENIED"],[new Response(JSON.stringify({candidates:[{finishReason:"STOP",content:{parts:[{text:"GOVAI_SYNTHETIC_OK [WRONG]"}]}}]})),"TEST_PROVIDER_RESPONSE_INVALID"],[new Response(JSON.stringify({})),"TEST_PROVIDER_RESPONSE_INVALID"]])assert.equal((await runSyntheticReview({...base,fetcher:async()=>response})).error,error);assert.equal((await runSyntheticReview({...base,fetcher:async()=>{throw Error("SYNTHETIC_SECRET")}})).error,"TEST_PROVIDER_UNAVAILABLE");});

test("bounded stream rejects oversized response, no raw provider output or retry",async()=>{let pulls=0;const stream=new ReadableStream({pull(controller){pulls++;controller.enqueue(new Uint8Array(9000));}});const x=await runSyntheticReview({key:"SYNTHETIC",reserve:async()=>true,fetcher:async()=>new Response(stream)});assert.equal(x.error,"TEST_PROVIDER_RESPONSE_INVALID");assert(pulls<=3);assert(!("answer" in x));});

const neonSource=fs.readFileSync(path.join(root,"functions/govaiapi/index.js"),"utf8");
function neonFixture(env={}){
 let calls={pool:0,attach:0,query:0,fetch:0,body:0};
 class Pool { constructor(){calls.pool++} async query(q){calls.query++;assert.match(q,/SELECT/);assert(!/INSERT|UPDATE|DELETE/i.test(q));return{rows:[{institutions:3}]}} }
 const ctx={Pool,attachDatabasePool(){calls.attach++},module:{exports:{}},process:{env},Response,URL,Set,Date,JSON,fetch(){calls.fetch++;throw Error("unexpected provider")}};
 const js=neonSource.replace('import { Pool } from "pg";','').replace('import { attachDatabasePool } from "@neon/functions";','').replace('export default handler;','module.exports=handler;');
 vm.runInNewContext(js,ctx);return{calls,handler:ctx.module.exports};
}
test("alternate Neon assistant denies before body, pool, provider or logging regardless of configured key",async()=>{
 for(const env of [{},{AI_API_KEY:"SYNTHETIC_KEY",AI_PROVIDER:"gemini",AI_BASE_URL:"https://foreign.invalid"}]){
  const {calls,handler}=neonFixture(env);const req={url:"https://example.invalid/assistant",method:"POST",headers:new Headers(),json(){calls.body++;throw Error("private body must not read")}};
  const res=await handler.fetch(req);assert.equal(res.status,503);assert.equal((await res.json()).error,"AI_PROVIDER_DISABLED_PENDING_REVIEW");assert.deepEqual(calls,{pool:0,attach:0,query:0,fetch:0,body:0});
  req.method="GET";assert.equal((await handler.fetch(req)).status,405);req.method="OPTIONS";assert.equal((await handler.fetch(req)).status,204);assert.deepEqual(calls,{pool:0,attach:0,query:0,fetch:0,body:0});
 }
});
test("Neon authorized health retains read-only count, no configured-key inference and reusable pool",async()=>{
 const {calls,handler}=neonFixture({AI_API_KEY:"SYNTHETIC_KEY",DATABASE_URL:"synthetic.invalid"});
 const req={url:"https://example.invalid/health",method:"GET",headers:new Headers()};
 for(let i=0;i<2;i++){const res=await handler.fetch(req);assert.equal(res.status,200);const d=await res.json();assert.equal(d.ai,"provider_disabled_pending_review");assert.equal(d.counts.institutions,3);}
 assert.deepEqual(calls,{pool:1,attach:1,query:2,fetch:0,body:0});
});

test("exact stable slash-containing public tender ID outranks related source, proper lifecycle metadata, malformed/overlong fixture IDs excluded",()=>{const x=req({question:"GEM/2025/B/5957216"});assert.equal(x.evidence_ids[0],"GEM/2025/B/5957216");assert.match(x.answer,/current_status: unknown/);assert.match(x.answer,/verification_status: pending/);assert.match(x.answer,/classification_status: manual_official_bid_document_reviewed_award_unverified/);assert.match(x.answer,/status_checked_at: 2026-12-26/);const y=req({question:"INVALID-TENDER"});assert.equal(y.evidence_count,0);assert(!y.answer.includes("INVALID-TENDER"));});
