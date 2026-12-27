/* Profile-local, source-linked research drafts; no network/model inference. */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GovAIProfileDpr = api;
})(typeof globalThis === 'object' ? globalThis : this, function() {
  'use strict';
  const list = value => Array.isArray(value) ? value : [];
  const str = value => typeof value === 'string' ? value.trim() : '';
  const validHttps = value => { try { const u = new URL(value); return u.protocol === 'https:' && !u.username && !u.password && !!u.hostname; } catch (_) { return false; } };
  const line = value => str(value).replace(/[\r\n]+/g, ' ');
  function collectProfileDraftChoices(dataset) {
    const profiles = list(dataset?.profiles);
    const multiplicity = new Map();
    for (const p of profiles) multiplicity.set(str(p?.profile_id), (multiplicity.get(str(p?.profile_id)) || 0) + 1);
    const out = [];
    for (const p of profiles) {
      const id = str(p?.profile_id), institution = p?.institution || {};
      const scope = str(institution.display_name), members = str(institution.membership_id);
      if (!/^P1-[A-Z0-9-]+$/.test(id) || multiplicity.get(id) !== 1 || !scope) continue; // never guess ambiguous profile identity
      const evidence = new Map(), duplicate = new Set();
      for (const source of list(p.evidence)) {
        const key = str(source?.evidence_id);
        if (!key) continue;
        if (evidence.has(key)) duplicate.add(key);
        evidence.set(key, source);
      }
      list(p.automation_hypotheses).forEach((h, i) => {
        const refs = [...new Set(list(h?.source_evidence_ids).map(str).filter(Boolean))];
        const missing = refs.filter(ref => !evidence.has(ref) || duplicate.has(ref) || !validHttps(evidence.get(ref)?.url) || !str(evidence.get(ref)?.title) || !str(evidence.get(ref)?.locator));
        const title = str(h?.hypothesis), basis = str(h?.evidence_basis), guardrails = list(h?.guardrails).map(str).filter(Boolean);
        const allowed = !!title && !!basis && guardrails.length > 0 && refs.length > 0 && !missing.length && h?.status === 'research_hypothesis_not_owner_validated';
        out.push({id:`PROFILE-DRAFT:${id}:${i+1}`,profileId:id,ordinal:i+1,scope,membershipId:members,title,basis,guardrails,status:str(h?.status),eligible:allowed,missingRefs:missing,refs,
          sources:refs.filter(ref=>!missing.includes(ref)).map(ref=>evidence.get(ref)),
          // only source-linked systems that share the selected hypothesis's explicit profile-local references; not a claim of overlap.
          systems:list(p.existing_systems).filter(s=>list(s?.source_evidence_ids).some(ref=>refs.includes(ref)&&!missing.includes(ref))).map(s=>({name:str(s.system_name),runtime:str(s.runtime_status),refs:list(s.source_evidence_ids).filter(ref=>refs.includes(ref)&&!missing.includes(ref))})),
          nextActions:list(p.next_verification_actions).map(str).filter(Boolean),identityScope:str(institution.identity_scope),profileStatus:str(institution.verification_status),snapshot:str(p.generated_at || dataset.generated_at),scopeCaveat:'internal_workflow_research_only'});
      });
    }
    return out;
  }
  function draftFingerprint(id, format, lang) { return JSON.stringify([str(id),str(format),lang==='hi'?'hi':'en']); }
  function buildProfileDprMarkdown(record, format, lang) {
    if (!record?.eligible || record.status!=='research_hypothesis_not_owner_validated' || !['concept_note','mini_dpr'].includes(format)) return '';
    const hi=lang==='hi', mini=format==='mini_dpr';
    const t=(h,e)=>hi?h:e;
    const bullets = values => list(values).length ? values.map(x=>'- '+line(x)).join('\n') : t('अभी दर्ज नहीं; सत्यापन आवश्यक।','Not recorded; validation required.');
    const parts=[];
    const section=(h,e,body)=>parts.push('## '+t(h,e),body||t('जानकारी अनुपलब्ध।','Information not obtained.'),'');
    parts.push('# '+t(mini?'प्रारंभिक Mini-DPR — शोध मसौदा':'अवधारणा नोट — शोध मसौदा',mini?'Preliminary Mini-DPR — research draft':'Concept note — research draft'),'');
    parts.push(t('**स्थिति:** समीक्षा हेतु मसौदा · आधिकारिक DPR नहीं · सरकारी अनुमोदन नहीं।','**Status:** DRAFT FOR REVIEW · NOT AN OFFICIAL DPR · NOT GOVERNMENT APPROVED.'),
      t('**चयन:** ','**Selection:** ')+record.id+' · '+record.title,
      t('**संस्था:** ','**Institution:** ')+record.scope+' · '+record.membershipId,
      t('**स्रोत स्नैपशॉट:** ','**Source snapshot:** ')+(record.snapshot||'Not recorded'),
      t('**शोध अवस्था:** ','**Research state:** ')+record.status,'');
    parts.push(t('यह केवल आंतरिक प्रशासनिक/कर्मचारी कार्यप्रवाह के लिए शोध प्रस्ताव है। नागरिक सेवा या अधिकार निर्णय, वास्तविक डेटा संग्रह, खरीद या कार्यान्वयन अधिकृत नहीं है। स्रोत के मूल वाक्य अनुवादित तथ्य नहीं हैं; मूल भाषा यथावत।','This is an internal administrative/staff-workflow research draft only. It does not authorise citizen-facing service or entitlement decisions, real data collection, procurement or implementation. Source wording is retained in its original language; it is not a translated new fact.'),'');
    section('1. संस्था और सीमा','1. Institution and scope',record.scope+'\n\n'+(record.identityScope||t('कानूनी/वर्तमान स्थिति सत्यापन लंबित।','Legal/current identity validation pending.'))+'\n'+record.profileStatus);
    section('2. समस्या संबंधी स्रोत और शोध सीमा','2. Problem evidence and research boundary',line(record.basis)+'\n\n'+t('यह चयनित परिकल्पना का प्रकाशित शोध आधार है; इसे पुष्ट वर्तमान विफलता नहीं मानें।','This is the recorded research basis of the selected hypothesis, not proof of a confirmed current operational failure.'));
    section('3. मौजूदा प्रणालियाँ — संबंधित संदर्भ','3. Existing systems — related references',bullets(record.systems.map(s=>s.name+' — '+(s.runtime||'Unknown')+' ['+s.refs.join(', ')+']'))+'\n\n'+t('साझा संदर्भ केवल अनुसंधान कड़ी है; तकनीकी एकीकरण या overlap साबित नहीं।','Shared references are research links only; integration or actual overlap is not proven.'));
    section('4. संभावित समाधान — परिकल्पना मात्र','4. Candidate solution — hypothesis only',line(record.title));
    section('5. मानव नियंत्रण, सुरक्षा और अनुमति','5. Human control, safety and permissions',bullets(record.guardrails)+'\n\n'+t('सक्षम अधिकारी की समीक्षा और वर्तमान SOP आवश्यक हैं; AI को स्वतंत्र सरकारी निर्णय का अधिकार नहीं।','Competent officer review and current SOP are required; AI must not independently make government decisions.'));
    section('6. अगला सत्यापन','6. Next verification',bullets(record.nextActions)+'\n\n'+t('ये संस्था-स्तरीय शोध कार्य हैं; चयनित कार्यप्रवाह पर लागूता अधिकारी से सत्यापित करें।','These are profile-level research actions; confirm relevance to the selected workflow with its owner.'));
    section('7. लाभ, KPI और लागत','7. Benefits, KPIs and cost',t('अभी मापे नहीं गए। संभावित लाभ को दावा न मानें। स्वीकृत SOP, baseline, मात्रा, समय, लागत, rework और नियंत्रण पहले मापें। ROI, बचत, लक्ष्य या बजट नहीं गढ़े गए।','Not measured. Potential benefit is not a claim. First measure authorised SOP, baseline volume, time, cost, rework and controls. No ROI, savings, targets or budget are asserted.'));
    if(mini){section('8. कार्यान्वयन की सशर्त अवस्थाएँ','8. Conditional implementation stages',t('मालिक सत्यापन → मौजूदा प्रणाली/duplication जाँच → baseline → कानूनी/सुरक्षा/खरीद समीक्षा → अनुमोदित sandbox → स्वतंत्र pilot acceptance. कोई चरण इस मसौदे से अधिकृत नहीं है।','Owner validation → existing capability/duplication check → baseline → legal/security/procurement review → approved sandbox → independent pilot acceptance. No stage is authorised by this draft.'));section('9. स्वीकृति और निर्णय','9. Acceptance and decision',t('पहला अनुरोध केवल प्रक्रिया-मालिक से वैधता जाँच है। वास्तविक स्वीकृति मानदंड व बजट बिना माप के तय न करें।','Immediate request is process-owner validation only. Do not set acceptance criteria or costs without measurements.'));}
    section('साक्ष्य संदर्भ — चयनित परिकल्पना के ही स्रोत','Evidence references — selected hypothesis only',record.sources.map(s=>'- '+line(s.evidence_id)+' | '+line(s.title)+' | '+line(s.publisher)+' | '+line(s.locator)+' | '+(line(s.published)||'Published date not recorded')+' | '+line(s.url)).join('\n'));
    parts.push('---',t('स्थिर सार्वजनिक शोध स्रोतों से स्थानीय रूप से तैयार; लाइव AI inference नहीं, सरकारी अनुमोदन नहीं, अज्ञात तथ्य अज्ञात।','Locally composed from static public research sources; no live AI inference, no government endorsement, unknowns remain unknown.'));
    return parts.join('\n');
  }
  return {collectProfileDraftChoices,buildProfileDprMarkdown,draftFingerprint};
});
