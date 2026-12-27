"use strict";
// Public snapshot lookup only. No database, provider, credentials, analytics or writes.
const sources = [
  [require("../data/evidence_claims.json"), "claim_id", ["claim_text"], ["evidence_grade","verification_status","retrieved_at","scope_limit"]],
  [require("../data/entities.json"), "entity_id", ["name","name_hi"], ["entity_type","verification_status","record_status"]],
  [require("../data/tenders.json"), "tender_id", ["title","reference_number"], ["current_status","verification_status","classification_status","status_checked_at","last_verified_at"]],
  [require("../data/digital_system_observations.json"), "system_observation_id", ["system_name"], ["operational_status","evidence_grade","last_reviewed_at"]],
  [require("../data/statewide_process_observations.json"), "process_observation_id", ["process_name"], ["scope_level","sequence_completeness"]],
  [require("../data/opportunity_hypotheses.json"), "hypothesis_id", ["title"], ["status","verification_status"]],
  [require("../data/sources.json"), "source_id", ["title","publisher"], ["last_verified_at","evidence_grade","monitoring_mode"]]
];
const ID=/^[A-Za-z0-9][A-Za-z0-9_.-]*(?:\/[A-Za-z0-9][A-Za-z0-9_.-]*)*$/;
const safeId=s=>typeof s==="string"&&s.length<=160&&ID.test(s)&&!s.includes("..");
const STOP=new Set(["what","which","where","when","how","about","the","and","for","with","from","available","evidence","research","please","बताओ","क्या","कौन","लिए","बारे","में","और","का","की","के","है","हैं"]);
const norm=x=>typeof x==="string"?x.normalize("NFC").toLocaleLowerCase("en-US"):"";
const words=s=>(norm(s).match(/[\p{L}\p{M}\p{N}]+/gu)||[]).filter(x=>x.length>=2&&!STOP.has(x));
const selected=(r,fields,max)=>fields.map(f=>typeof r[f]==="string"?r[f].trim().slice(0,max):"").filter(Boolean).join(" · ");
function lookup(question,hi){
  const q=norm(question),terms=[...new Set(words(question))].slice(0,16), rows=[],seen=new Set();
  if(terms.length)for(const [arr,id,labels,metadata] of sources){
    if(!Array.isArray(arr)||arr.length>5000)continue;
    for(const r of arr){if(!r||typeof r!=="object"||!safeId(r[id])||seen.has(r[id]))continue;
      const label=selected(r,labels,1000),meta=metadata.map(k=>typeof r[k]==="string"&&r[k].trim()?k+": "+r[k].trim().slice(0,250):"").filter(Boolean).join(" · ");if(!label)continue;
      const hay=norm(label),tokens=new Set(words(label));
      const count=terms.filter(w=>tokens.has(w)).length,score=norm(r[id])===q?1000:typeof r.reference_number==="string"&&norm(r.reference_number)===q?900:hay.includes(q)?100:count;
      if(!score)continue;
      seen.add(r[id]);rows.push({id:r[id],label,meta,score});
    }
  }
  rows.sort((a,b)=>b.score-a.score||(a.id<b.id?-1:a.id>b.id?1:0));
  const top=rows.slice(0,8), lead=hi?"सार्वजनिक प्रकाशित शोध स्नैपशॉट में शब्द-आधारित खोज (AI उत्तर नहीं)।":"Word-based lookup in the published public research snapshot (not an AI answer).";
  const end=hi?"ये केवल मिलते हुए रिकॉर्ड हैं, प्रश्न का स्वतंत्र सत्यापन या वर्तमान कानूनी/टेंडर स्थिति नहीं। मूल प्रमाण और तारीख देखें।":"These are matching records, not verified answers or current legal/tender status. Review original evidence and dates.";
  const answer=top.length?[lead,...top.map(r=>r.label+" ["+r.id+"]"+(r.meta?"\n"+r.meta:"")),end].join("\n\n"):lead+"\n"+(hi?"इस सीमित खोज में कोई रिकॉर्ड नहीं मिला। प्रमाण उपलब्ध नहीं होने का दावा नहीं; विषय के छोटे शब्द आज़माएँ।":"No record matched this bounded lookup. This does not establish absence of evidence; try shorter topic terms.");
  return {ok:true,mode:"PUBLIC_SNAPSHOT_LOOKUP_NOT_AI",answer,evidence_count:top.length,evidence_ids:top.map(r=>r.id),cited_ids:top.map(r=>r.id),complete:false};
}
module.exports=function handler(req,res){
  res.setHeader("Cache-Control","no-store");
  res.setHeader("Content-Type","application/json; charset=utf-8");
  if(req.method!=="POST")return res.status(405).json({ok:false,error:"METHOD_NOT_ALLOWED"});
  const b=req.body;
  if(!b||typeof b!=="object"||Array.isArray(b)||Object.keys(b).some(k=>k!=="question"&&k!=="language")||typeof b.question!=="string"||(b.language!==undefined&&!["hi","en"].includes(b.language))||Buffer.byteLength(b.question,"utf8")>1024||/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(b.question)||b.question.trim().length<3||[...b.question].length>256)return res.status(400).json({ok:false,error:"INVALID_PUBLIC_TOPIC",message:"Use a short public research topic only / केवल छोटा सार्वजनिक शोध विषय लिखें।"});
  return res.status(200).json(lookup(b.question.trim(),b.language==="hi"||(!b.language&&/[\u0900-\u097F]/.test(b.question))));
};
