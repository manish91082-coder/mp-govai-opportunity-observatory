'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');
const ui=require('../assets/js/tender-lifecycle-view.js');const rows=require('../data/tenders.json');const data={entities:require('../data/entities.json'),departments:require('../data/departments.json'),sources:require('../data/sources.json'),claims:require('../data/evidence_claims.json'),districts:require('../data/district_directory_candidates.json')};
test('actual all tender decisions keep source/dates/amount unknowns and never infer geographic, ministry or eligibility from title',()=>{
 const cs=rows.map(r=>ui.context(r,data));assert.equal(cs.length,20);assert.equal(cs.filter(c=>c.amount!==null).length,3);assert.equal(cs.filter(c=>c.currency==='INR').length,1);assert.equal(cs.filter(c=>c.district).length,0);assert.equal(cs.filter(c=>c.ministry||c.eligibility).length,0);
 const dte=ui.context(rows.find(r=>r.tender_id==='2026_DTE_486681_1'),data);assert.equal(dte.amount,600000);assert.equal(dte.currency,'INR');assert.equal(dte.currencyClaim,'CLM-DTE-TENDER-UJJAIN-NETWORK-2026');assert.equal(dte.documents.length,0);assert.ok(dte.officialUrl);assert.equal(dte.issuer,null);
 const gem=ui.context(rows.find(r=>r.tender_id==='GEM/2025/B/5957216'),data);assert.equal(gem.amount,650000);assert.equal(gem.currency,null);assert.equal(gem.documents.length,1);
});
test('date-only clock is never filled as midnight; aware dates convert to IST without implying current status',()=>{
 assert.equal(ui.displayClock('2026-12-18'),'2026-12-18 (time unknown)');assert.equal(ui.displayClock('2026-12-18','hi'),'2026-12-18 (समय अज्ञात)');assert.equal(ui.displayClock('2026-12-18T10:00:00Z'),'2026-12-18 15:30 IST');for(const x of [null,'2026-02-30','2026-12-18T10:00:00','2026-12-18T25:00:00Z'])assert.equal(ui.displayClock(x),null);
});
test('strict source reference and exact amount/currency evidence; duplicate ID and mismatch fail closed',()=>{
 let r={issuing_entity_id:'E',source_id:'S',evidence_ids:['C'],emd_amount:42,title:'District X board',document_urls:['javascript:alert(1)','https://u:p@host.invalid/','https://host.invalid/?access_token=x','https://host.invalid/doc.pdf']};
 const ds={entities:[{entity_id:'E',entity_type:'board'}],sources:[{source_id:'S',source_type:'official_state',url:'https://example.invalid/'}],claims:[{claim_id:'C',source_url:'https://example.invalid/',claim_text:'EMD ₹42.'}]};
 let c=ui.context(r,ds);assert.equal(c.type,'board');assert.equal(c.currency,'INR');assert.equal(c.documents.length,1);assert.equal(c.district,null);assert.equal(c.ministry,null);assert.equal(c.eligibility,null);
 for(const claim_text of ['EMD ₹420','Fee ₹42','EMD ₹42.5','EMD ₹42,000'])assert.equal(ui.context(r,{...ds,claims:[{...ds.claims[0],claim_text}]}).currency,null);
 assert.equal(ui.context(r,{...ds,claims:[{...ds.claims[0],source_url:'https://other.invalid/'}]}).currency,null);
 assert.equal(ui.context(r,{...ds,sources:[...ds.sources,...ds.sources]}).officialUrl,null);
 assert.equal(ui.context(r,{...ds,entities:[...ds.entities,...ds.entities]}).type,ui.unknown);
 assert.equal(ui.context({...r,emd_amount:null},ds).amount,null);assert.equal(ui.context({...r,emd_amount:0},ds).amount,0);
 assert.equal(ui.matchesFilter(ui.unknown,ui.unknown),true);assert.equal(ui.matchesFilter(ui.unknown,'board'),false);
});
test('actual renderOpportunities shows 18 workflow records plus separate 43 profile cards, exact evidence and 39 eligible drafts; filters are bounded and local',()=>{
 const fs=require('node:fs'),vm=require('node:vm');const app=fs.readFileSync(require.resolve('../assets/js/app.js'),'utf8');const start=app.indexOf('  function renderOpportunities()'),end=app.indexOf('  function renderSourceDirectory()',start);assert.ok(start>0&&end>start);
 const datasets={};for(const f of fs.readdirSync(require('node:path').join(__dirname,'../data')).filter(f=>f.endsWith('.json')))datasets[f.slice(0,-5)]=require('../data/'+f);
 const nodes=new Map();const $=k=>{if(!nodes.has(k))nodes.set(k,{value:'',innerHTML:'',textContent:'',setAttribute(){}});return nodes.get(k);};
 const state={lang:'en',opportunityEntity:'all',opportunityStatus:'all',opportunityQuery:'',opportunityType:'all',opportunityDistrict:'all',opportunitySource:'all'};
 const context=vm.createContext({$,state,arr:k=>Array.isArray(datasets[k])?datasets[k]:[],data:()=>datasets,window:{GovAITenderView:ui,GovAIProfileDpr:require('../assets/js/profile-dpr.js')},esc:v=>String(v??''),badge:v=>v,metric:(...v)=>v.join(' '),t:v=>v,initEnhancedTables(){}});
 vm.runInContext(app.slice(start,end)+'\nrenderOpportunities()',context);
 assert.equal(($('#opportunity-list').innerHTML.match(/data-opportunity-dpr=/g)||[]).length,18);assert.equal(($('#opportunity-profiles').innerHTML.match(/data-profile-dpr=/g)||[]).length,39);assert.equal(($('#opportunity-profiles').innerHTML.match(/<article/g)||[]).length,43);assert.match($('#opportunity-list').innerHTML,/data-detail-type="source"/);
 state.opportunityDistrict='MP-DISTRICT-021';vm.runInContext('renderOpportunities()',context);assert.equal(($('#opportunity-list').innerHTML.match(/data-opportunity-dpr=/g)||[]).length,5);assert.equal(($('#opportunity-profiles').innerHTML.match(/<article/g)||[]).length,43);
 state.opportunityDistrict='MP-DISTRICT-001';vm.runInContext('renderOpportunities()',context);assert.equal(($('#opportunity-list').innerHTML.match(/data-opportunity-dpr=/g)||[]).length,0);
 state.opportunityDistrict='all';state.opportunityQuery='HYP-INDORE-EOFFICE-RECEIPT-METADATA';vm.runInContext('renderOpportunities()',context);assert.equal(($('#opportunity-list').innerHTML.match(/data-opportunity-dpr=/g)||[]).length,1);
});
test('actual shared MPPTCL lifecycle evidence is distinct from each tender-specific recorded portal; secondary generic portal is not exact notice',()=>{
 const find=id=>rows.find(x=>x.tender_id===id);const original=find('2026_MPPTC_496243_1'),retender=find('2026_MPPTC_533652_1');const a=ui.context(original,data),b=ui.context(retender,data);
 assert.equal(a.portalUrl,original.official_portal_url);assert.equal(b.portalUrl,retender.official_portal_url);assert.notEqual(a.portalUrl,b.portalUrl);assert.equal(a.sourceUrl,b.sourceUrl);assert.notEqual(b.portalUrl,b.sourceUrl);assert.equal(a.portalGeneric,false);assert.equal(b.portalGeneric,false);
 const secondary=ui.context(find('2025_MPPTC_398968_1'),data);assert.equal(secondary.portalUrl,'https://mptenders.gov.in/nicgep/app');assert.equal(secondary.portalGeneric,true);assert.equal(secondary.officialUrl,null);assert.match(secondary.sourceUrl,/^https:\/\/tenderkart\.in\//);
 const dmli=ui.context(find('2026_DMLI_8412048'),data);assert.equal(dmli.portalUrl,'https://bidplus.gem.gov.in/');assert.equal(dmli.portalGeneric,true);assert.equal(dmli.officialUrl,null);assert.match(dmli.sourceUrl,/^https:\/\/tenderkart\.in\//);
});
test('actual tender table hrefs preserve both record-specific reference and linked evidence; no substituted status link',()=>{
 const fs=require('node:fs'),vm=require('node:vm'),app=fs.readFileSync(require.resolve('../assets/js/app.js'),'utf8');const start=app.indexOf('  function renderTenders()'),end=app.indexOf('  function renderOpportunities()',start);assert.ok(start>0&&end>start);
 const nodes=new Map();const $=key=>{if(!nodes.has(key))nodes.set(key,{value:'',innerHTML:'',hidden:false,textContent:'',options:[],setAttribute(){},querySelectorAll(){return [];},querySelector(){return{textContent:''};}});return nodes.get(key);};
 const datasets={tenders:rows,sources:data.sources,departments:data.departments,entities:data.entities,evidence_claims:data.claims,district_directory_candidates:data.districts,tender_taxonomy:require('../data/tender_taxonomy.json')};
 const state={lang:'en',tenderStatus:'review',tenderReviewScope:'all',tenderQuery:'',tenderIssuer:'all',tenderCategory:'all'};const at=Date.parse('2026-12-27T14:00:00Z');const sources=new Map(data.sources.map(x=>[x.source_id,x]));const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const sandbox={state,$,arr:k=>datasets[k]||[],projectCurrentTenders:rr=>new Map(rr.map(r=>[r.tender_id,ui.projectTender(r,null,at,sources.get(r.source_id))])),window:{GovAITenderView:ui,GOVAI:{completedAt:'x',loadedCount:80,totalCount:80}},liveRequestGeneration:{tender:0},liveDetailRecords:{tender:new Map()},esc:escape,lifecycleReason:p=>p?.reason,badge:v=>v,t:v=>v,metric:()=>'',validRecordedHttps:v=>!!ui.safeLink(v),initEnhancedTables(){}};
 const ctx=vm.createContext(sandbox);vm.runInContext(app.slice(start,end),ctx);
 for(const [id,group] of [['2026_MPPTC_496243_1','archive'],['2026_MPPTC_533652_1','review'],['2025_MPPTC_398968_1','review'],['2026_DMLI_8412048','review']]){
   const r=rows.find(x=>x.tender_id===id);state.tenderStatus=group;state.tenderQuery=id;vm.runInContext('renderTenders()',ctx);const h=$('#tender-table').innerHTML;
   assert.ok(h.includes('href="'+escape(r.official_portal_url)+'"'),id);assert.ok(h.includes('href="'+escape(sources.get(r.source_id).url)+'"'),id);
   assert.match(h,/Recorded tender \/ portal reference|General portal \(not exact tender link\)/);
 }
});
test('source modal actual branch opens exact safe URL, never a credentialed or unsupported link',()=>{
 const fs=require('node:fs'),vm=require('node:vm'),app=fs.readFileSync(require.resolve('../assets/js/app.js'),'utf8');const a=app.indexOf('  function detailText(value)'),b=app.indexOf('  function closeRecordDetail()',a);assert.ok(a>0&&b>a);
 const nodes={'#record-detail-title':{},'#record-detail-subtitle':{},'#record-detail-content':{},'#record-detail-modal':{hidden:true,setAttribute(){},querySelector(){return{focus(){}};}}};
 const safe={source_id:'S',title:'Synthetic source',url:'https://example.invalid/record'};const bad={source_id:'B',title:'Unsafe candidate',url:'https://example.invalid/?token=synthetic'};
 const sandbox={arr:k=>k==='sources'?[safe,bad]:[],esc:v=>String(v??''),state:{lang:'en'},window:{GovAITenderView:ui},$:k=>nodes[k],document:{body:{classList:{add(){}}}}};
 const ctx=vm.createContext(sandbox);vm.runInContext(app.slice(a,b)+'\nopenRecordDetail("source","S",null);',ctx);assert.match(nodes['#record-detail-content'].innerHTML,/href="https:\/\/example\.invalid\/record"/);
 vm.runInContext('openRecordDetail("source","B",null);',ctx);assert.doesNotMatch(nodes['#record-detail-content'].innerHTML,/href=/);
});
test('actual 18 workflow hypotheses generate both Hindi and English formats with exact original evidence, never model claims or fabricated costs',()=>{
 const fs=require('node:fs'),vm=require('node:vm'),app=fs.readFileSync(require.resolve('../assets/js/app.js'),'utf8');const datasets={};for(const f of fs.readdirSync(require('node:path').join(__dirname,'../data')).filter(f=>f.endsWith('.json')))datasets[f.slice(0,-5)]=require('../data/'+f);
 const a=app.indexOf('  function collectDprRecords()'),b=app.indexOf('  function resetDprDraft()',a),c=app.indexOf('  const workflowHindiSummaries'),d=app.indexOf('  function generateDprDraft()',c);
 assert.ok(a>0&&b>a&&c>b&&d>c);const ctx=vm.createContext({arr:k=>Array.isArray(datasets[k])?datasets[k]:[],data:()=>datasets,state:{lang:'hi'},window:{GovAIProfileDpr:require('../assets/js/profile-dpr.js')}});vm.runInContext(app.slice(a,b)+app.slice(c,d),ctx);
 const recs=vm.runInContext('collectDprRecords()',ctx),workflow=recs.filter(x=>!x.profileDraft);assert.equal(workflow.length,18);assert.equal(recs.filter(x=>x.profileDraft).length,39);assert.equal(new Set(workflow.map(x=>x.id)).size,18);
 const claims=new Map(datasets.evidence_claims.map(x=>[x.claim_id,x])),sources=new Map(datasets.sources.map(x=>[x.source_id,x]));
 for(const r of workflow)for(const format of ['concept_note','mini_dpr'])for(const lang of ['hi','en']){
  ctx.r=r;ctx.format=format;ctx.lang=lang;const md=vm.runInContext('buildDprMarkdown(r,format,lang)',ctx);
  assert.ok(md.includes(r.id));assert.ok(md.includes(r.title));assert.ok(md.includes(r.status));
  assert.ok(md.includes(r.functionText));assert.ok(md.includes(r.evidenceBasis));if(r.functionTextHi)assert.ok(md.includes(r.functionTextHi));assert.ok(md.includes(r.currentSystem));for(const x of [...r.options,...r.dataNeeds,...r.metrics,...r.prohibited,...r.rejection])assert.ok(md.includes(x));
  assert.match(md,lang==='hi'?/^# (?:अवधारणा नोट|प्रारंभिक Mini-DPR)/:/^# (?:Concept Note|Preliminary Mini-DPR)/);
  assert.match(md,lang==='hi'?/कार्यकारी सारांश और अपेक्षित निर्णय/:/Executive summary and decision requested/);
  assert.match(md,lang==='hi'?/मूल भाषा यथावत/:/original language retained/);
  assert.match(md,lang==='hi'?/गणना नहीं की गई/:/Not calculated/);
  assert.match(md,lang==='hi'?/लाइव AI निष्कर्ष नहीं/:/not live AI inference/);
  assert.equal(md.includes(lang==='hi'?'## 17. स्वीकृति और परिणाम मापन':'## 17. Acceptance and outcome measurement'),format==='mini_dpr');
  for(const id of r.claimIds){const cl=claims.get(id);assert.ok(md.includes(id));if(cl)assert.ok(md.includes(cl.claim_text));}
  for(const id of r.sourceIds){const s=sources.get(id);assert.ok(md.includes(id));if(s)assert.ok(md.includes(s.url));}
 }
 ctx.r=workflow[0];assert.equal(vm.runInContext('buildDprMarkdown(r,"unknown","hi")',ctx),'');assert.equal(vm.runInContext('buildDprMarkdown({...r,id:"FOREIGN"},"concept_note","hi")',ctx),'');
 assert.match(vm.runInContext('buildDprMarkdown(r,"concept_note","hi")',ctx),/अधूरे विवरण, गलत प्रेषण या दोहराव/);
});
