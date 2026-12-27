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
// Direct references only. Never infer links from shared words, similar IDs, URL equality or titles.
const DIRECT = Object.freeze({
  claim_id: {source_id:["source_id","source_ids"]},
  entity_id:{claim_id:["evidence_ids"],source_id:["source_ids"]},
  tender_id:{claim_id:["evidence_ids"],source_id:["source_id"]},
  system_observation_id:{claim_id:["source_claim_id"]},
  process_observation_id:{claim_id:["claim_ids","manual_claim_ids","source_claim_id"],source_id:["source_ids","manual_source_ids","source_id"]},
  hypothesis_id:{claim_id:["evidence_ids"],source_id:["source_ids"]},
  source_id:{}
});
const byId=new Map(), all=[];
for(const [arr,id,labels,metadata] of sources){
  if(!Array.isArray(arr)||arr.length>5000)continue;
  for(const r of arr){
    if(!r||typeof r!=="object"||!safeId(r[id]))continue;
    const label=selected(r,labels,1000),meta=metadata.map(k=>typeof r[k]==="string"&&r[k].trim()?k+": "+r[k].trim().slice(0,250):"").filter(Boolean).join(" · ");
    if(!label)continue;
    const entry={id:r[id],kind:id,label,meta,record:r};
    const key=id+"\0"+r[id],existing=byId.get(key);
    byId.set(key,existing===undefined?entry:null); // Ambiguous duplicated IDs never provide a direct link.
    all.push(entry);
  }
}
const validEntries=all.filter(x=>byId.get(x.kind+"\0"+x.id)===x);
function directLinks(entry){
  const result=[], seen=new Set([entry.id]);
  for(const kind of ["source_id","claim_id"]){
    for(const field of DIRECT[entry.kind]?.[kind]||[]){
      const v=entry.record[field], ids=Array.isArray(v)?v.slice(0,64):[v];
      for(const id of ids){if(!safeId(id)||seen.has(id))continue;
        const linked=byId.get(kind+"\0"+id);
        if(linked){seen.add(id);result.push(linked);}
      }
    }
  }
  return result;
}
// Stable ID-like queries are not ordinary lexical searches. Unknown IDs abstain.
const looksLikeId=q=>!(/\s/u.test(q))&&(/^(?:mp-|clm-|src-|sysobs-|proc-|hyp-|gem\/)/i.test(q)||/^[a-z0-9]+(?:[_/-][a-z0-9_.-]+)+$/i.test(q)&&/\d/.test(q)||/^[A-Z][A-Z0-9]+(?:[_/-][A-Z0-9_.-]+)+$/.test(q));
function lookup(question,hi){
  const q=norm(question), terms=[...new Set(words(question))].slice(0,16);
  let top=[],category="WORD_MATCHES";
  const canonical=validEntries.filter(e=>norm(e.id)===q);
  const refs=validEntries.filter(e=>e.kind==="tender_id"&&typeof e.record.reference_number==="string"&&norm(e.record.reference_number)===q);
  if(canonical.length||refs.length){
    const exact=canonical.length?canonical:refs;category=exact.length===1?(canonical.length?"EXACT_CANONICAL_ID":"EXACT_TENDER_REFERENCE"):"AMBIGUOUS_EXACT_CANDIDATES";
    top=exact.length===1?[exact[0],...directLinks(exact[0])].slice(0,8):exact.slice(0,8);
  }else if(looksLikeId(question)){
    category=safeId(question)?"UNKNOWN_EXACT_ID":"INVALID_EXACT_ID";
  }else{
    const rows=[],seen=new Set();
    if(terms.length)for(const entry of validEntries){
      if(seen.has(entry.id))continue;
      const hay=norm(entry.label),tokens=new Set(words(entry.label)),count=terms.filter(w=>tokens.has(w)).length,score=hay.includes(q)?100:count;
      if(score){seen.add(entry.id);rows.push({...entry,score});}
    }
    rows.sort((a,b)=>b.score-a.score||(a.id<b.id?-1:a.id>b.id?1:0));top=rows.slice(0,8);
  }
  const lead=category==="EXACT_CANONICAL_ID"||category==="EXACT_TENDER_REFERENCE"?(hi?"प्रकाशित शोध स्नैपशॉट में यही रिकॉर्ड और केवल उससे सीधे जुड़े दर्ज स्रोत/दावे (AI उत्तर नहीं)।":"Exact published-snapshot record and only its directly recorded source/claim links (not an AI answer)."):category==="AMBIGUOUS_EXACT_CANDIDATES"?(hi?"एक से अधिक सटीक मिलान; किसी एक को सही नहीं माना गया।":"Multiple exact candidates; no one candidate selected or inferred."):["UNKNOWN_EXACT_ID","INVALID_EXACT_ID"].includes(category)?(hi?"सटीक पहचान खोज (AI उत्तर नहीं)।":"Exact identifier lookup (not an AI answer)."):(hi?"सार्वजनिक प्रकाशित शोध स्नैपशॉट में शब्द-आधारित खोज (AI उत्तर नहीं)।":"Word-based lookup in the published public research snapshot (not an AI answer).");
  const end=hi?"ये केवल मिलते हुए रिकॉर्ड हैं, प्रश्न का स्वतंत्र सत्यापन या वर्तमान कानूनी/टेंडर स्थिति नहीं। मूल प्रमाण और तारीख देखें।":"These are matching records, not verified answers or current legal/tender status. Review original evidence and dates.";
  const empty=category==="INVALID_EXACT_ID"?(hi?"पहचान का प्रारूप अमान्य है। किसी अन्य रिकॉर्ड का अनुमान नहीं लगाया गया।":"Malformed identifier. No other record was inferred."):category==="UNKNOWN_EXACT_ID"?(hi?"यह पहचान प्रकाशित स्नैपशॉट में नहीं मिली। किसी अन्य रिकॉर्ड का अनुमान नहीं लगाया गया; यह प्रमाण के अभाव का दावा नहीं।":"This identifier was not found in the published snapshot. No other record was inferred; this does not establish absence of evidence."):(hi?"इस सीमित खोज में कोई रिकॉर्ड नहीं मिला। प्रमाण उपलब्ध नहीं होने का दावा नहीं; विषय के छोटे शब्द आज़माएँ।":"No record matched this bounded lookup. This does not establish absence of evidence; try shorter topic terms.");
  const answer=top.length?[lead,...top.map(r=>r.label+" ["+r.id+"]"+(r.meta?"\n"+r.meta:"")),end].join("\n\n"):lead+"\n"+empty;
  return {ok:true,mode:"PUBLIC_SNAPSHOT_LOOKUP_NOT_AI",lookup_kind:category,answer,evidence_count:top.length,evidence_ids:top.map(r=>r.id),cited_ids:top.map(r=>r.id),complete:false};
}
module.exports=function handler(req,res){
  res.setHeader("Cache-Control","no-store");
  res.setHeader("Content-Type","application/json; charset=utf-8");
  if(req.method!=="POST")return res.status(405).json({ok:false,error:"METHOD_NOT_ALLOWED"});
  const b=req.body;
  if(!b||typeof b!=="object"||Array.isArray(b)||Object.keys(b).some(k=>k!=="question"&&k!=="language")||typeof b.question!=="string"||(b.language!==undefined&&!["hi","en"].includes(b.language))||Buffer.byteLength(b.question,"utf8")>1024||/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(b.question)||b.question.trim().length<3||[...b.question].length>256)return res.status(400).json({ok:false,error:"INVALID_PUBLIC_TOPIC",message:"Use a short public research topic only / केवल छोटा सार्वजनिक शोध विषय लिखें।"});
  return res.status(200).json(lookup(b.question.trim(),b.language==="hi"||(!b.language&&/[\u0900-\u097F]/.test(b.question))));
};
