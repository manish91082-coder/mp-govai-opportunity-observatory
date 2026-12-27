"use strict";
// Deliberately not imported by any public route. Future owner-only Preview runner needs
// independent authentication, exact secure environment and an atomic durable one-shot claim.
// No actual provider invocation is approved by committing this helper.
const ENDPOINT="https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";
const CLAIM="GOVAI_SYNTHETIC_TEST_V1"; // Fixed, globally unique within the future reviewed quota store.
async function runSyntheticReview({key,fetcher,reserve}={}){
  if(typeof key!=="string"||!key.trim()||typeof fetcher!=="function"||typeof reserve!=="function")return {ok:false,error:"TEST_ADMISSION_DISABLED"};
  // The caller must implement atomic, persistent, exact one-shot admission; unknown is never retried.
  let allowed=false;try{allowed=(await reserve(CLAIM))===true}catch{}
  if(!allowed)return {ok:false,error:"TEST_QUOTA_OR_ADMISSION_DENIED"};
  try{
    const response=await fetcher(ENDPOINT,{method:"POST",redirect:"error",headers:{"x-goog-api-key":key,"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:"Only repeat the fixed fictional public test marker. Do not add anything."}]},contents:[{role:"user",parts:[{text:"Return exactly GOVAI_SYNTHETIC_OK [SYNTHETIC-01]. This is fictional, not government evidence."}]}],generationConfig:{temperature:0,maxOutputTokens:128}}),signal:AbortSignal.timeout(15000)});
    if(!response.ok)return {ok:false,error:response.status===429?"TEST_PROVIDER_QUOTA":response.status===401||response.status===403?"TEST_PROVIDER_ACCESS_DENIED":"TEST_PROVIDER_UNAVAILABLE"};
    const reader=response.body?.getReader?.();if(!reader)return {ok:false,error:"TEST_PROVIDER_RESPONSE_INVALID"};let bytes=0;const chunks=[];for(;;){const {done,value}=await reader.read();if(done)break;if(!(value instanceof Uint8Array)||bytes+value.byteLength>16384){await reader.cancel();return {ok:false,error:"TEST_PROVIDER_RESPONSE_INVALID"}}bytes+=value.byteLength;chunks.push(Buffer.from(value));}const raw=Buffer.concat(chunks).toString("utf8");
    const body=JSON.parse(raw),candidate=body?.candidates?.[0];
    if(candidate?.finishReason!=="STOP"||!Array.isArray(candidate.content?.parts))return {ok:false,error:"TEST_PROVIDER_RESPONSE_INVALID"};
    const answer=candidate.content.parts.filter(p=>p.thought!==true).map(p=>typeof p.text==="string"?p.text:"").join("").trim();
    if(answer!=="GOVAI_SYNTHETIC_OK [SYNTHETIC-01]")return {ok:false,error:"TEST_PROVIDER_RESPONSE_INVALID"};
    return {ok:true,mode:"SYNTHETIC_PROVIDER_SMOKE_ONLY",model:"gemini-3.5-flash-lite",citation:"SYNTHETIC-01"};
  }catch{return {ok:false,error:"TEST_PROVIDER_UNAVAILABLE"}}
}
module.exports={runSyntheticReview};
