'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');
const api=require('../assets/js/tender-lifecycle-view.js');const rows=require('../data/tenders.json');const sources=new Map(require('../data/sources.json').map(x=>[x.source_id,x]));const now=Date.parse('2026-12-27T13:54:00Z');
const row={tender_id:'SYNTHETIC-TECH',classification_status:'human_reviewed_technology',review:{review_status:'accepted'},category:['ERP'],technology_relevance_candidate:'direct_technology',verification_status:'verified',current_status:'published',original_deadline:'2026-12-27T21:30:00+05:30'};
const receipt={tender_id:row.tender_id,authority:'OFFICIAL_LIFECYCLE_REVIEW',verified:true,status:'OPEN',corrigendum_state:'CHECKED',checked_at:'2026-12-27T09:00:00+05:30',effective_deadline:row.original_deadline};
const project=(r=row,v=receipt,n=now)=>api.projectTender(r,v,n,null);
test('actual 20 current static records: no active, official retender history only, 19 review',()=>{const p=rows.map(r=>api.projectTender(r,null,now,sources.get(r.source_id)));assert.equal(p.filter(x=>x.group==='active').length,0);assert.equal(p.filter(x=>x.group==='archive').length,1);assert.equal(p.filter(x=>x.group==='review').length,19);assert.equal(p[rows.findIndex(r=>r.tender_id==='2026_MPPTC_496243_1')].reason,'historical_official_retender_original');assert.equal(p[rows.findIndex(r=>r.tender_id==='2025_MPPTC_398968_1')].group,'review');});
test('only explicit exact fresh official open receipt with checked corrigenda and reviewed technology can be active',()=>{assert.equal(project().group,'active');assert.equal(project({...row,current_status:'bid_open'},null).group,'review');for(const v of [{tender_id:'other'},{authority:'NONE'},{verified:false},{status:'bid_open'},{status:'PUBLISHED'},{corrigendum_state:'UNKNOWN'},{checked_at:'2026-12-26T21:00:00+05:30'},{checked_at:'2026-12-27T21:00:00+05:30'},{checked_at:'2026-12-27'},{effective_deadline:'2026-12-27'},{effective_deadline:'2026-12-27T20:00:00+05:30'},{effective_deadline:'2026-12-27T16:00:00+05:30'}])assert.equal(project(row,{...receipt,...v}).group,'review',JSON.stringify(v));});
test('reviewed classification, verified record, matching effective deadline, no exclusion slips',()=>{for(const r of [{classification_status:'candidate_rule_based_unreviewed'},{review:{review_status:'pending'}},{verification_status:'officially_reported'},{technology_relevance_candidate:'needs_manual_review'},{category:[]},{revised_deadline:'2026-12-27T20:30:00+05:30'}])assert.equal(project({...row,...r}).group,'review',JSON.stringify(r));assert.equal(project(row,receipt,Date.parse(row.original_deadline)).group,'review');});
test('India date boundaries exact; invalid date and timezone rejected, stale receipt review',()=>{assert.equal(api.istDate(Date.parse('2026-12-26T18:29:59Z')),'2026-12-26');assert.equal(api.istDate(Date.parse('2026-12-26T18:30:00Z')),'2026-12-27');for(const v of ['2026-02-30T12:00:00Z','2026-12-27T24:00:00+05:30','2026-12-27T12:00:00','2026-12-27','2026-12-27T12:00:00+15:00'])assert.equal(api.awareMillis(v),null,v);assert.equal(project(row,{...receipt,checked_at:'2026-12-26T18:29:59Z'}).group,'review');});
test('verified terminal receipt archives; unknown or secondary is never active nor archived by guessed status',()=>{for(const status of ['CANCELLED','AWARDED','CLOSED','EXPIRED'])assert.equal(project(row,{...receipt,status}).group,'archive');assert.equal(project(row,{...receipt,status:'AWARDED',verified:false}).group,'review');assert.equal(project({...row,current_status:'awarded'},null).group,'review');assert.equal(project({...row,current_status:'expired'},null).group,'review');});
test('legacy retender history requires exact official source, explicit event and recorded timestamp; no status promotion',()=>{const original=rows.find(r=>r.tender_id==='2026_MPPTC_496243_1');const source=sources.get(original.source_id);assert.equal(api.projectTender(original,null,now,null).group,'review');assert.equal(api.projectTender({...original,lifecycle_observations:[]},null,now,source).group,'review');assert.equal(api.projectTender(original,null,now,{...source,source_type:'secondary'}).group,'review');assert.equal(api.projectTender(original,null,now,source).group,'archive');});
test('live record index exact type and id, duplicate/mismatched fail closed',()=>{const match={tender_id:'T',record:{tender_id:'T',title:'Live'}};assert.equal(api.indexExactLiveRecords([match],'tender').get('T'),match);assert.equal(api.indexExactLiveRecords([match,match],'tender').has('T'),false);assert.equal(api.indexExactLiveRecords([{tender_id:'T',record:{tender_id:'Other'}},match],'tender').has('T'),false);assert.equal(api.indexExactLiveRecords([match],'entity').size,0);});
const app=fs.readFileSync(require.resolve('../assets/js/app.js'),'utf8');
function makeModalFixture(){const nodes={};for(const k of ['#record-detail-title','#record-detail-subtitle','#record-detail-content'])nodes[k]={textContent:'',innerHTML:''};nodes['#record-detail-modal']={hidden:true,setAttribute(){},querySelector(){return{focus(){}};}};nodes['#tender-document-manifest']={isConnected:true,innerHTML:''}; return nodes;}
function eventFor(type,id,live){return {target:{closest(selector){if(selector==='[data-detail-close]')return null;if(selector==='[data-detail-type][data-detail-id]')return {dataset:{detailType:type,detailId:id,detailLive:live?'true':undefined}};return null;}},preventDefault(){},stopPropagation(){}};}
test('actual delegated click listener regression: no TDZ; exact static, live and stale behavior',()=>{const start=app.indexOf('  document.addEventListener("click",event=>{\n    const close=');const end=app.indexOf('  document.addEventListener("keydown",event=>{',start);assert.ok(start>0&&end>start);const nodes=makeModalFixture(),found=[];let handler;const liveRow={tender_id:'X',record:{tender_id:'X',title:'Live only'}};const sandbox={document:{addEventListener(type,fn){if(type==='click')handler=fn;},body:{classList:{add(){}}}},state:{lang:'en'},$:k=>nodes[k],liveDetailRecords:{tender:new Map([['X',liveRow]]),entity:new Map()},openRecordDetail:(...args)=>found.push(args),closeRecordDetail(){}};vm.runInNewContext(app.slice(start,end),sandbox);assert.equal(typeof handler,'function');handler(eventFor('tender','2026_DTE_486681_1',false));assert.equal(found[0][0],'tender');assert.equal(found[0][1],'2026_DTE_486681_1');assert.equal(found[0][2],null);handler(eventFor('tender','X',true));assert.equal(found[1][2],liveRow);handler(eventFor('tender','missing',true));assert.equal(found.length,2);assert.equal(nodes['#record-detail-modal'].hidden,false);assert.match(nodes['#record-detail-title'].textContent,/Live record unavailable/);});
test('actual openRecordDetail renders exact DTE detail and archive container before request; no network',async()=>{const a=app.indexOf('  function detailText(value)'),b=app.indexOf('  function closeRecordDetail()',a);assert.ok(a>0&&b>a);const nodes=makeModalFixture(),calls=[];const datasets={tenders:rows,sources:[...sources.values()],evidence_claims:require('../data/evidence_claims.json'),departments:[],entities:[]};const sandbox={arr:k=>datasets[k]||[],esc:v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),validRecordedHttps:u=>typeof u==='string'&&u.startsWith('https://'),$:k=>nodes[k],document:{body:{classList:{add(){}}}},fetch:(...args)=>{calls.push(args);return Promise.resolve({ok:true,json:()=>Promise.resolve({ok:true,records:[]})});}};vm.runInNewContext(app.slice(a,b)+'\nopenRecordDetail("tender","2026_DTE_486681_1",null);',sandbox);assert.equal(nodes['#record-detail-modal'].hidden,false);assert.match(nodes['#record-detail-title'].textContent,/Supply and Installation/);assert.match(nodes['#record-detail-content'].innerHTML,/unknown/);assert.match(nodes['#record-detail-content'].innerHTML,/SRC-DTE-TENDER-UJJAIN-NETWORK-2026/);assert.match(nodes['#record-detail-content'].innerHTML,/tender-document-manifest/);assert.match(nodes['#record-detail-content'].innerHTML,/Source URL retained for provenance/);assert.equal(calls.length,1);assert.match(calls[0][0],/\/api\/tender-documents\?tender_id=2026_DTE_486681_1/);await new Promise(setImmediate);assert.match(nodes['#tender-document-manifest'].innerHTML,/No archived document metadata/);});
test('actual global tender search handler and list render route DTE review and retender history by exact ID; reset conflicts; no live drawer request',()=>{
  const start=app.indexOf('  function openGlobalSearchResult(index)'),end=app.indexOf('  function speakDemo()',start);
  const renderStart=app.indexOf('  function renderTenders()'),renderEnd=app.indexOf('  function renderOpportunities()',renderStart);
  assert.ok(start>0&&end>start&&renderStart>0&&renderEnd>renderStart);
  const table={innerHTML:''},nodes=new Map();
  const drawer={open:false,hidden:true,querySelector(){return {textContent:''};}};
  nodes.set('#tender-table',table);nodes.set('#live-tender-candidate-panel',drawer);
  const $=key=>{if(!nodes.has(key))nodes.set(key,{value:'',innerHTML:'',hidden:false,textContent:'',options:[],setAttribute(){},blur(){},querySelectorAll(){return []}});return nodes.get(key);};
  const datasets={tenders:rows,sources:[...sources.values()],departments:[],entities:[],tender_taxonomy:require('../data/tender_taxonomy.json')};
  const state={lang:'en',tenderStatus:'active',tenderQuery:'',tenderIssuer:'all',tenderCategory:'all',globalResults:[]};
  const nav=[],fetches=[];
  const sandbox={state,$,arr:k=>datasets[k]||[],projectCurrentTenders:rr=>new Map(rr.map(r=>[r.tender_id,api.projectTender(r,null,now,sources.get(r.source_id))])),window:{GovAITenderView:api,GOVAI:{completedAt:'x',loadedCount:80,totalCount:80}},liveRequestGeneration:{tender:0},liveDetailRecords:{tender:new Map()},esc:v=>String(v??''),lifecycleReason:p=>p?.reason,badge:v=>v,t:v=>v,metric:()=>'',validRecordedHttps:v=>typeof v==='string'&&v.startsWith('https://'),initEnhancedTables(){},fetch:(...a)=>fetches.push(a)};
  sandbox.setActiveTab=tab=>{nav.push(tab);vm.runInContext('renderTenders()',ctx);};
  const ctx=vm.createContext(sandbox);vm.runInContext(app.slice(renderStart,renderEnd)+app.slice(start,end),ctx);
  function open(id){state.globalResults=[{tab:'tenders',subtitle:id,title:'Wrong or same title deliberately ignored'}];vm.runInContext('openGlobalSearchResult(0)',ctx);}
  open('2026_DTE_486681_1');
  assert.equal(state.tenderStatus,'review');assert.equal($('#tender-search').value,'2026_DTE_486681_1');assert.equal(table.innerHTML.match(/data-detail-id=/g).length,1);assert.match(table.innerHTML,/data-detail-id="2026_DTE_486681_1"/);assert.equal(drawer.open,false);assert.equal(drawer.hidden,false);
  state.tenderStatus='active';state.tenderIssuer='unrelated';state.tenderCategory='unrelated';state.tenderQuery='unrelated';drawer.open=true;
  open('2026_MPPTC_496243_1');
  assert.equal(state.tenderStatus,'archive');assert.equal(state.tenderIssuer,'all');assert.equal(state.tenderCategory,'all');assert.equal($('#tender-search').value,'2026_MPPTC_496243_1');assert.equal(table.innerHTML.match(/data-detail-id=/g).length,1);assert.match(table.innerHTML,/data-detail-id="2026_MPPTC_496243_1"/);assert.equal(drawer.open,false);assert.equal(drawer.hidden,true);
  const before=table.innerHTML;open('missing');assert.equal(nav.length,2);assert.equal(table.innerHTML,before);assert.match($('#global-search-results').innerHTML,/unavailable or ambiguous/);assert.equal($('#global-search-results').hidden,false);
  datasets.tenders=[...rows,rows.find(r=>r.tender_id==='2026_DTE_486681_1')];state.lang='hi';open('2026_DTE_486681_1');assert.equal(nav.length,2);assert.match($('#global-search-results').innerHTML,/पहचान अस्पष्ट/);assert.equal(table.innerHTML,before);assert.equal(fetches.length,0);
});

test('separate MPHC indexed notice overlay has two inert candidates with six exact review-only source/evidence records',()=>{
 const overlay=require('../data/tender_issuer_notice_review_overlay.json'), ui=require('../assets/js/tender-issuer-notice-review.js'), baseRows=require('../data/tenders.json'), baseSources=require('../data/sources.json'), baseClaims=require('../data/evidence_claims.json');
 assert.equal(baseRows.length,20);assert.equal(baseSources.length,290);assert.equal(baseClaims.length,257);assert.equal(ui.validate(overlay).length,2);
 assert.equal(overlay.authority,'NONE');assert.equal(overlay.sync_eligible,false);assert.equal(overlay.active,false);
 const ids=new Set(baseRows.map(r=>r.tender_id));const sourceIds=new Set(baseSources.map(r=>r.source_id));const claimIds=new Set(baseClaims.map(r=>r.claim_id));
 const expectations=[
 ['PR(IT-CSA)/2026/200','2027-01-04T18:00:00+05:30','2027-01-05T17:00:00+05:30','2027-01-06T11:00:00+05:30',300000000,6000000,10000],
 ['Reg(IT)(SA)/2026/1865','2027-01-06T18:00:00+05:30','2027-01-07T17:00:00+05:30','2027-01-08T11:30:00+05:30',17000000,350000,5000]
 ];
 for(const [i,r] of overlay.candidates.entries()){
  assert(!ids.has(r.tender_id));assert.deepEqual([r.reference_number,r.original_deadline,r.original_hardcopy_deadline,r.bid_opening_date,r.estimated_value,r.emd_amount,r.tender_fee],expectations[i]);assert.equal(r.publish_date,null);assert.equal(r.revised_deadline,null);assert.equal(r.issuing_entity_id,null);assert.equal(r.last_verified_at,null);assert.equal(r.current_status,'unknown');
  assert.equal(api.projectTender(r,null,now,overlay.sources.find(s=>s.source_id===r.source_id)).group,'review');
  assert.equal(api.projectTender(r,{...receipt,tender_id:r.tender_id,effective_deadline:r.original_deadline},now,null).group,'review');
 }
 assert(overlay.sources.every(s=>!sourceIds.has(s.source_id)&&s.enabled===false));assert(overlay.evidence_claims.every(c=>!claimIds.has(c.claim_id)&&c.review_required));
 assert.match(overlay.evidence_claims.find(c=>c.claim_id.endsWith('20261224')).claim_text,/24 December.*Exact full reply/);
 for(const lang of ['hi','en']){const display=ui.render(overlay,lang);assert.equal(display.count,2);assert.match(display.html,/60,00,000 INR/);assert.match(display.html,/3,50,000 INR/);assert.match(display.html,/2027-01-05 17:00 IST/);assert.match(display.html,/2027-01-07 17:00 IST/);assert.match(display.html,/https:\/\/mptenders.gov.in\//);assert(!display.html.includes('data-detail-live'));assert(!display.html.includes('data-tender-group'));}
});
test('overlay fails closed on authority/active/sync, broken source/claim links and unsafe URL, invalid or conflated original dates',()=>{
 const ui=require('../assets/js/tender-issuer-notice-review.js'), o=require('../data/tender_issuer_notice_review_overlay.json');
 for(const mutate of [
 x=>x.active=true,x=>x.sync_eligible=true,x=>x.authority='APPROVED',x=>x.candidates[0].current_status='bid_open',x=>x.candidates[0].last_verified_at='2026-12-27',x=>x.candidates[0].publish_date='2026-11-30',
 x=>x.candidates[0].original_hardcopy_deadline=x.candidates[0].original_deadline,x=>x.candidates[0].pre_bid_date='2026-11-31T11:00:00+05:30',x=>x.candidates[0].revised_deadline=x.candidates[0].original_deadline,x=>x.candidates[0].official_portal_url='https://mptenders.gov.in/unknown',
 x=>x.sources[0].enabled=true,x=>x.sources[0].url='https://mphc.gov.in.evil.invalid/a.pdf#page=3',x=>x.sources[0].url+='?token=x',x=>x.evidence_claims[0].review_required=false,x=>x.source_relationships[0].related_tender_ids=['foreign'],x=>x.source_access_assessments[0].automation_permission_status='confirmed',x=>x.candidates[1].tender_id=x.candidates[0].tender_id
 ]){const y=structuredClone(o);mutate(y);assert.equal(ui.render(y,'en').count,0,mutate.toString());assert.equal(ui.render(y,'en').html,'');}
 const y=structuredClone(o);y.candidates[0].title='<script>alert(1)</script>';assert(!ui.render(y,'en').html.includes('<script>'));assert(ui.render(y,'en').html.includes('&lt;script&gt;'));
});

test('presentation scope partition retains exact current 13 tech-candidates and 6 exclusion/scope held; no lifecycle change',()=>{
 const cats=new Map(require('../data/tender_taxonomy.json').map(x=>[x.category_id,x]));
 const review=rows.filter(r=>api.projectTender(r,null,now,sources.get(r.source_id)).group==='review');
 assert.equal(review.filter(r=>api.reviewLane(r,cats)==='technology').length,13);
 assert.equal(review.filter(r=>api.reviewLane(r,cats)==='scope').length,6);
 assert.equal(api.reviewLane({...row,category:['foreign']},cats),'scope');
 assert.equal(api.reviewLane({...row,classification_status:'rejected_non_technology',category:[...cats.keys()].slice(0,1)},cats),'scope');
 assert.equal(api.reviewLane({...row,category:[]},cats),'scope');
 assert.equal(api.reviewLane(null,cats),'scope');
 assert.equal(api.projectTender({...row,current_status:'bid_open'},null,now,null).group,'review');
});

test('exact official MPPGCL all-category observed receipt; 50 all categories / 2 IT / 1 OT / never canonical active',()=>{
 const ui=require('../assets/js/tender-official-list-observation.js'),o=require('../data/tender_official_list_observation.json');
 const at=Date.parse('2026-12-27T19:00:00Z'),rows=ui.validate(o);
 assert.equal(rows.length,50);assert.equal(new Set(rows.map(x=>x.tender_id)).size,50);
 const it=ui.render(o,at,'hi','it'),ot=ui.render(o,at,'en','ot'),all=ui.render(o,at,'en','all');
 assert.deepEqual([it.shown,ot.shown,all.shown],[2,1,50]);assert.deepEqual(all.counts,{fresh:50,elapsed:0,stale:0,hold:0,it:2,ot:1,other:47});
 assert.match(it.html,/समय-विस्तार/);assert.match(it.html,/0 INR/);assert.match(it.html,/अज्ञात/);
 assert.match(all.html,/not verified|not reverified/i);assert.match(all.summary,/not verified open/);
 assert.equal(ui.render(o,at,'en','all','2026_MPPGC_859914_1').shown,1);
 assert.equal(ui.render(o,at,'en','all','unrelated nonexistent').shown,0);
 assert.equal(ui.render(o,at,'en','invalid').shown,2);
 assert(rows.every(r=>api.projectTender(r,null,at,null).group==='review'));
 assert.equal(require('../data/tenders.json').length,20);
});
test('official-list observation hard time boundaries and malformed/stale/foreign scope fail closed',()=>{
 const ui=require('../assets/js/tender-official-list-observation.js'),o=require('../data/tender_official_list_observation.json'),x=o.rows[9],obs=ui.time(x.observed_at_utc),close=ui.time(x.bid_submission_closes_at_ist);
 assert.equal(ui.project(x,obs-1),'HOLD');
 assert.equal(ui.project(x,obs),'FRESH_LIST_OBSERVATION');
 assert.equal(ui.project(x,obs+ui.FRESH_MS),'FRESH_LIST_OBSERVATION');
 assert.equal(ui.project(x,obs+ui.FRESH_MS+1),'STALE_OBSERVATION');
 assert.equal(ui.project(x,close),'LISTED_DEADLINE_ELAPSED');
 assert.equal(ui.project(x,close+100),'LISTED_DEADLINE_ELAPSED');
 assert.equal(ui.project({...x,bid_submission_closes_at_ist:'2027-02-30T15:00:00+05:30'},obs),'HOLD');
 const near=o.rows.find(r=>ui.time(r.bid_submission_closes_at_ist)-ui.time(r.observed_at_utc)<ui.FRESH_MS);
 if(near)assert.equal(ui.project(near,ui.time(near.bid_submission_closes_at_ist)),'LISTED_DEADLINE_ELAPSED');
 const at=Date.parse('2026-12-27T19:00:00Z');
 for(const mutate of [r=>r.rows[0].canonical_lifecycle='ACTIVE',r=>r.rows[0].eligibility_verified=true,r=>r.source.organization_list_url='https://evil.invalid',r=>r.rows[0].source_url='https://evil.invalid',r=>r.rows[0].cancellation_award_reconciled=true,r=>r.rows[0].tender_id=r.rows[1].tender_id,r=>r.rows[0].emd_inr=0,r=>r.rows[0].bid_submission_closes_at_ist='2027-01-01',r=>r.rows[0].observed_at_ist='2026-12-28T00:24:00+05:30',r=>r.rows[0].source_page=2,r=>r.counts.canonical_lifecycle_admitted=50,r=>r.rows[9].detail.full_eligibility_known=true,r=>r.rows.pop()]){
   const bad=structuredClone(o);mutate(bad);const display=ui.render(bad,at,'en','all');assert.equal(display.available,false,mutate.toString());assert.equal(display.html,'');
 }
});
test('real static data loader verifies original observed-list receipt raw bytes and rejects mismatch/unavailable crypto',async()=>{
 const fs=require('node:fs'), vm=require('node:vm'), crypto=require('node:crypto'),ui=require('../assets/js/tender-official-list-observation.js');
 const loader=fs.readFileSync(require.resolve('../assets/js/data.js'),'utf8'),bytes=fs.readFileSync(require.resolve('../data/tender_official_list_observation.json'));
 assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),ui.SHA);
 async function load(payload,secure=true){
   const window={dispatchEvent(){},crypto:secure?crypto.webcrypto:null};
   const sandbox={window,document:{baseURI:'https://review.invalid/'},CustomEvent:class{},TextDecoder,URL,fetch:async url=>({ok:true,json:async()=>[],arrayBuffer:async()=>payload.buffer.slice(payload.byteOffset,payload.byteOffset+payload.byteLength)})};
   vm.runInNewContext(loader,sandbox);await window.GOVAI.ready;return window.GOVAI;
 }
 const clean=await load(bytes);assert.equal(clean.datasetStatus.tender_official_list_observation.status,'loaded');assert.equal(clean.datasets.tender_official_list_observation.rows.length,50);
 const bad=await load(Buffer.concat([bytes,Buffer.from(' ')]));assert.equal(bad.datasetStatus.tender_official_list_observation.status,'failed');assert.equal(bad.datasets.tender_official_list_observation.length,0);
 const absent=await load(bytes,false);assert.equal(absent.datasetStatus.tender_official_list_observation.status,'failed');
});
