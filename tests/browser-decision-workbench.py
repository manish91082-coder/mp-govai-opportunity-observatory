"""Offline Chromium integration: all requests intercepted; no live API or provider."""
from pathlib import Path
import json
import mimetypes
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
# Geometry only: no tender text, credentials, record contents or page dump.
MEASURE = """() => {
    const w=window.innerWidth,doc=document.documentElement;
    const isRendered=e=>{
      if(!e.getClientRects().length)return false;
      for(let a=e.parentElement;a;a=a.parentElement){
        if(a.tagName==='DETAILS'&&!a.open&&!a.querySelector(':scope > summary')?.contains(e))return false;
      }
      return true;
    };
    const offenders=Array.from(document.querySelectorAll('body *')).filter(isRendered).map(e=>{
        const r=e.getBoundingClientRect(), c=getComputedStyle(e);
        let clipped=false;
        for(let parent=e.parentElement;parent;parent=parent.parentElement){
            const p=getComputedStyle(parent),b=parent.getBoundingClientRect();
            if(['auto','scroll','hidden','clip'].includes(p.overflowX)&&b.left>=-1&&b.right<=w+1){clipped=true;break;}
        }
        const path=[];for(let a=e;a&&path.length<7;a=a.parentElement)path.push(a.tagName+(a.id?'#'+a.id:'')+(typeof a.className==='string'&&a.className?'.'+a.className.trim().replace(/ +/g,'.'):''));
        return {ancestors:path,nearestView:e.closest('.view')?.id||null,tag:e.tagName,id:e.id,cls:typeof e.className==='string'?e.className:'',left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width),scroll:e.scrollWidth,client:e.clientWidth,minWidth:c.minWidth,grid:c.gridTemplateColumns,overflowX:c.overflowX,clipped};
    }).filter(e=>!e.clipped&&e.right>w+1).sort((a,b)=>b.right-a.right).slice(0,12);
    return {viewport:w,document:doc.scrollWidth,body:document.body.scrollWidth,active:document.querySelector('.view.active')?.id,offenders};
}"""
def assert_layout(page, stage):
    page.evaluate("window.scrollTo({left:0,top:window.scrollY,behavior:'instant'})")
    d=page.evaluate(MEASURE)
    for panel in ["#p1-primary-evidence-profiles","#live-entity-table"]:
        locator=page.locator(panel)
        assert locator.count()==1
        assert locator.evaluate("e=>e.closest('.view')?.id")=="view-entities"
        assert locator.is_visible()==(d["active"]=="view-entities"),(stage,panel,d["active"])
    print(json.dumps({"layout":stage,**d}),flush=True)
    assert d["document"]<=d["viewport"]+1,(stage,d)
def baseline_geometry(page):
    # Preserve the V3 diagnostic, with V4 structural DOM now in place.
    # This measures the studio with only the V3 CSS rule removed, not a full V2 replay.
    baseline=page.evaluate("""measure => {
      const get=eval('('+measure+')');
      for(const sheet of document.styleSheets){let rules;try{rules=sheet.cssRules;}catch(_){continue;}
        for(let i=0;i<rules.length;i++){const rule=rules[i];if(!rule.cssText.includes('--decision-mobile-layout-v3'))continue;
          const exact=rule.cssText;sheet.deleteRule(i);
          try {window.scrollTo({left:0,top:window.scrollY,behavior:'instant'});return get();} finally {sheet.insertRule(exact,i);window.scrollTo({left:0,top:window.scrollY,behavior:'instant'});}
        }
      }
      throw new Error('V3 CSS marker missing');
    }""",MEASURE)
    print(json.dumps({"layout":"V4_DOM_STUDIO_WITHOUT_V3_CSS",**baseline}),flush=True)
    return baseline
def baseline_orphans(page):
    # Recreate exact V3 panel placement and V3 CSS at the initial overview,
    # take dimensions/ancestor paths, then restore before all acceptance tests.
    baseline=page.evaluate("""measure=>{
      const get=eval('('+measure+')'),entity=document.querySelector('#view-entities'),tender=document.querySelector('#view-tenders');
      const panels=['#p1-primary-evidence-profiles','#live-entity-table'].map(s=>document.querySelector(s).closest('article'));
      const parent=tender.parentElement;
      for(const sh of document.styleSheets){let rules;try{rules=sh.cssRules;}catch(_){continue;}
        for(let i=0;i<rules.length;i++){const rule=rules[i];if(!rule.cssText.includes('--decision-mobile-layout-v4'))continue;
          const exact=rule.cssText;sh.deleteRule(i);
          try{for(const panel of panels)parent.insertBefore(panel,tender);window.scrollTo({left:0,top:0,behavior:'instant'});return get();}
          finally{for(const panel of panels)entity.append(panel);sh.insertRule(exact,i);window.scrollTo({left:0,top:0,behavior:'instant'});}
        }
      }
      throw new Error('V4 CSS marker missing');
    }""",MEASURE)
    print(json.dumps({"layout":"V3_ORPHAN_BASELINE_OVERVIEW",**baseline}),flush=True)
    assert baseline["active"]=="view-overview"
    return baseline
def baseline_entity_v4(page):
    # The V4 DOM is unchanged. Remove only the added V5 wrapping rules for one
    # computed diagnostic, then restore before acceptance (no hidden-content guess).
    d=page.evaluate("""measure=>{
      const get=eval('('+measure+')');
      for(const sheet of document.styleSheets){let rules;try{rules=sheet.cssRules;}catch(_){continue;}
        for(let i=0;i<rules.length;i++){const rule=rules[i];if(!rule.cssText.includes('--decision-entities-layout-v5'))continue;
          const exact=rule.cssText;sheet.deleteRule(i);
          try{window.scrollTo({left:0,top:window.scrollY,behavior:'instant'});return get();}
          finally{sheet.insertRule(exact,i);window.scrollTo({left:0,top:window.scrollY,behavior:'instant'});}
        }
      }
      throw new Error('V5 CSS marker missing');
    }""",MEASURE)
    print(json.dumps({"layout":"V4_ENTITIES_CLOSED_VISIBLE_BASELINE",**d}),flush=True)
    return d
def baseline_evidence_v5(page):
    # Exact V5 Evidence DOM, temporarily remove only the V6 CSS correction.
    d=page.evaluate("""measure=>{
      const get=eval('('+measure+')');
      for(const sheet of document.styleSheets){let rules;try{rules=sheet.cssRules;}catch(_){continue;}
        for(let i=0;i<rules.length;i++){const rule=rules[i];if(!rule.cssText.includes('--decision-evidence-layout-v6'))continue;
          const exact=rule.cssText;sheet.deleteRule(i);
          try{window.scrollTo({left:0,top:window.scrollY,behavior:'instant'});return get();}
          finally{sheet.insertRule(exact,i);window.scrollTo({left:0,top:window.scrollY,behavior:'instant'});}
        }
      }
      throw new Error('V6 CSS marker missing');
    }""",MEASURE)
    print(json.dumps({"layout":"V5_EVIDENCE_VISIBLE_BASELINE",**d}),flush=True)
    return d
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("GOVAI_CHROMIUM") or None)
    for width,height in [(1440,900),(390,844)]:
        ctx=browser.new_context(viewport={"width":width,"height":height})
        page=ctx.new_page()
        errors=[];external=[];requests=[]
        page.on("pageerror",lambda error:errors.append(str(error)))
        def route(r):
            url=urlsplit(r.request.url);requests.append(url.path)
            if url.netloc!="review.invalid":
                external.append(r.request.url);r.abort();return
            if url.path.startswith("/api/"):
                r.fulfill(status=503,content_type="application/json",body='{"ok":false,"error":"OFFLINE_TEST"}');return
            f=(ROOT/(url.path.lstrip("/") or "index.html")).resolve()
            if not f.is_relative_to(ROOT) or not f.is_file():r.abort();return
            r.fulfill(status=200,content_type=mimetypes.guess_type(str(f))[0] or "application/octet-stream",body=f.read_bytes())
        page.route("**/*",route)
        page.goto("https://review.invalid/")
        page.wait_for_function("window.GOVAI?.completedAt && document.querySelector('#overview-tender-partition').children.length===3")
        assert page.evaluate("window.GOVAI.loadedCount===window.GOVAI.totalCount") 
        if width==390:baseline_orphans(page)
        assert_layout(page,"overview")
        page.locator('nav [data-tab="tenders"]').click() if page.locator('nav [data-tab="tenders"]').count()==1 else page.locator('button[data-tab="tenders"]').first.click()
        assert page.locator("#tender-status").input_value()=="active"
        assert "0" in page.locator("#tender-availability").inner_text()
        assert page.locator("#tender-review-shortcut").is_visible()
        observation=page.locator("#tender-official-list-panel")
        assert observation.is_visible() and "50" in observation.locator("#tender-official-list-summary").inner_text()
        assert not observation.evaluate("e=>e.open")
        observation.locator("#tender-official-list-summary").click()
        assert observation.locator("article").count()==2
        assert page.locator("#tender-official-list-scope").input_value()=="it"
        page.locator("#tender-official-list-scope").select_option("ot")
        assert observation.locator("article").count()==1
        page.locator("#tender-official-list-scope").select_option("all")
        assert observation.locator("article").count()==50
        page.locator("#tender-official-list-query").fill("2026_MPPGC_859914_1")
        assert observation.locator("article").count()==1
        assert "0 INR" in observation.locator("article").inner_text()
        observation.locator("article summary").click()
        assert "समय-विस्तार" in observation.locator("article").inner_text()
        assert observation.get_by_role("link").first.get_attribute("href").startswith("https://eprocure.gov.in/epublish/")
        assert_layout(page,"official_observed_list")
        observation.locator("#tender-official-list-summary").click()
        assert page.locator("#tender-status").input_value()=="active"
        assert page.locator("#issuer-notice-review-panel").is_hidden()
        assert page.locator("#tender-compact-list article").count()==0
        assert "/api/tenders" not in requests
        page.locator('#tender-counts [data-tender-local-group="review"]').click()
        assert page.locator('#tender-counts [data-tender-local-group="review"]').get_attribute("aria-pressed")=="true"
        assert page.locator("#tender-table tr").count()==13
        assert page.locator("#tender-compact-list article").count()==13
        assert page.locator("#tender-review-scope").input_value()=="technology"
        assert page.locator("#issuer-notice-review-panel").evaluate("e=>e.open")
        assert page.locator("#issuer-notice-review-panel").evaluate("e=>e.compareDocumentPosition(document.querySelector('#tender-full-table')) & 4")
        visible_tender_list=page.locator("#tender-compact-list" if width==390 else "#tender-table")
        assert visible_tender_list.is_visible()
        assert "General Purpose Hand Gloves" not in visible_tender_list.inner_text()
        assert "General Purpose Hand Gloves" not in page.locator("#tender-table").text_content()
        page.locator("#tender-review-scope").select_option("scope")
        assert page.locator("#tender-table tr").count()==6
        assert page.locator("#tender-compact-list article").count()==6
        assert "General Purpose Hand Gloves" in visible_tender_list.inner_text()
        assert "General Purpose Hand Gloves" in page.locator("#tender-table").text_content()
        if width==390:
            page.locator("#tender-full-table>summary").click()
            assert page.locator("#tender-table").is_visible()
            assert page.locator("#tender-table tr").count()==6
            assert "General Purpose Hand Gloves" in page.locator("#tender-table").inner_text()
            page.locator("#tender-full-table>summary").click()
            assert not page.locator("#tender-full-table").evaluate("e=>e.open")
        page.locator("#tender-review-scope").select_option("all")
        assert page.locator("#tender-table tr").count()==19
        assert "General Purpose Hand Gloves" in visible_tender_list.inner_text()
        assert_layout(page,"tender_review")
        if width==390:
            assert page.locator("#tender-compact-list").is_visible()
            assert not page.locator("#tender-full-table").evaluate("e=>e.open")
            first=page.locator("#tender-compact-list article").first
            first.locator("summary").click()
            assert first.locator("details").evaluate("e=>e.open")
            assert "पात्रता" in first.inner_text()
            assert_layout(page,"tender_mobile_compact")
            page.locator("#tender-full-table>summary").click()
            scroll=page.locator("#tender-decision-scroll")
            assert scroll.get_attribute("tabindex")=="0" and scroll.get_attribute("role")=="region"
            assert scroll.evaluate("e=>e.scrollWidth>e.clientWidth")
            scroll.focus(); assert scroll.evaluate("e=>document.activeElement===e")
            scroll.press("ArrowRight"); page.wait_for_function("document.querySelector('#tender-decision-scroll').scrollLeft>0")
            scroll.evaluate("e=>e.scrollLeft=0")
        assert page.locator("#tender-table tr").count()==19
        notice_panel=page.locator("#issuer-notice-review-panel")
        assert notice_panel.is_visible() and notice_panel.evaluate("e=>e.open")
        assert notice_panel.locator("article").count()==2
        assert "60,00,000 INR" in notice_panel.inner_text() and "3,50,000 INR" in notice_panel.inner_text()
        assert "2027-01-05 17:00 IST" in notice_panel.inner_text() and "2027-01-07 17:00 IST" in notice_panel.inner_text()
        assert notice_panel.get_by_role("link",name="सामान्य eProc पोर्टल — सीधी निविदा कड़ी नहीं").count()==2
        assert notice_panel.get_by_role("link",name="सामान्य eProc पोर्टल — सीधी निविदा कड़ी नहीं").first.get_attribute("href")=="https://mptenders.gov.in/"
        assert_layout(page,"issuer_notice_review")
        notice_panel.locator("summary").click()
        assert not notice_panel.evaluate("e=>e.open")
        page.locator("#tender-status").select_option("active")
        assert notice_panel.is_hidden()
        page.locator("#tender-status").select_option("review")
        assert notice_panel.is_visible()
        assert notice_panel.evaluate("e=>e.open")
        assert page.locator("#tender-table tr").count()==13
        page.locator("#tender-reset").click()
        assert page.locator("#tender-status").input_value()=="review"
        assert page.locator("#tender-table tr").count()==13
        page.locator("#tender-search").fill("2026_DTE_486681_1")
        row=page.locator("#tender-table tr")
        assert row.count()==1 and "6,00,000 INR" in row.inner_text()
        assert row.get_by_role("link",name="दर्ज निविदा / पोर्टल संदर्भ",exact=True).get_attribute("href").startswith("https://mptenders.gov.in/")
        assert "पात्रता मानदंड" in row.inner_text() and "दस्तावेज़ अप्राप्त" in row.inner_text()
        page.locator("#tender-type").select_option("psu")
        assert "2026_DTE_486681_1" not in row.inner_text()
        page.locator("#tender-type").select_option("__unknown__")
        assert "2026_DTE_486681_1" in row.inner_text()
        page.locator("#language-toggle").click()
        assert "Eligibility criteria" in row.inner_text() and "Unknown / not obtained" in row.inner_text()
        page.locator("#tender-district").select_option("MP-DISTRICT-021")
        assert "2026_DTE_486681_1" not in row.inner_text()
        page.locator("#global-search").fill("2026_DTE_486681_1")
        page.locator("#global-search").press("Enter")
        assert page.locator("#tender-district").input_value()=="all"
        assert "2026_DTE_486681_1" in row.inner_text()
        page.locator("#global-search").fill("2026_DMLI_8412048")
        page.locator("#global-search").press("Enter")
        assert page.locator("#tender-review-scope").input_value()=="all"
        assert "2026_DMLI_8412048" in row.inner_text()
        page.locator("#global-search").fill("2026_DTE_486681_1")
        page.locator("#global-search").press("Enter")
        assert "2026_DTE_486681_1" in row.inner_text()
        row.locator('[data-detail-type="tender"]').click()
        assert page.locator("#record-detail-modal").is_visible()
        page.keyboard.press("Escape")
        assert page.locator("#record-detail-modal").is_hidden()
        page.locator('nav [data-tab="opportunities"]').click() if page.locator('nav [data-tab="opportunities"]').count()==1 else page.locator('button[data-tab="opportunities"]').first.click()
        assert_layout(page,"opportunities")
        assert page.locator("#opportunity-list article").count()==18
        assert page.locator("#opportunity-profiles article").count()==43
        assert page.locator("#opportunity-profiles [data-profile-dpr]").count()==39
        page.locator("#opportunity-district").select_option("MP-DISTRICT-021")
        assert page.locator("#opportunity-list article").count()==5
        first=page.locator("#opportunity-list article").first
        first.locator('[data-detail-type="source"]').first.click()
        assert page.locator("#record-detail-modal").is_visible()
        assert page.locator("#record-detail-content").get_by_role("link",name="Open recorded source (not rechecked)").get_attribute("href").startswith("https://")
        page.keyboard.press("Escape")
        first.locator("[data-opportunity-dpr]").click()
        assert page.locator("#dpr-hypothesis").input_value().startswith("HYP-INDORE-")
        assert page.locator("#dpr-output-panel").is_hidden()
        assert not external and not errors,(external,errors)
        if width==390:
            baseline_geometry(page)
        assert_layout(page,"studio")
        assert page.evaluate("document.documentElement.scrollWidth<=window.innerWidth+1"),width
        # Exact workflow draft in English, then Hindi and both formats, with stale
        # output/export clearing on every switch. All source content remains original.
        selected=page.locator("#dpr-hypothesis").input_value()
        assert selected=="HYP-INDORE-EOFFICE-RECEIPT-METADATA"
        page.locator("#dpr-format").select_option("concept_note")
        page.locator("#dpr-generate").click()
        output=page.locator("#dpr-output")
        assert output.inner_text().startswith("# Concept Note (Research Draft)")
        assert "original language retained" in output.inner_text()
        assert page.locator("#dpr-download").is_enabled() and page.locator("#dpr-print").is_enabled()
        assert_layout(page,"workflow_english_draft")
        page.locator("#language-toggle").click()
        assert page.locator("#dpr-hypothesis").input_value()==selected
        assert page.locator("#dpr-output-panel").is_hidden() and output.text_content()==""
        assert page.locator("#dpr-download").is_disabled() and page.locator("#dpr-print").is_disabled()
        page.locator("#dpr-generate").click()
        assert output.inner_text().startswith("# अवधारणा नोट (शोध मसौदा)")
        assert "अधूरे विवरण, गलत प्रेषण या दोहराव" in output.inner_text()
        assert "मूल भाषा यथावत" in output.inner_text() and "Historical eOffice manual describes" in output.inner_text()
        assert "गणना नहीं की गई" in output.inner_text()
        assert_layout(page,"workflow_hindi_draft")
        page.locator("#dpr-format").select_option("mini_dpr")
        assert page.locator("#dpr-output-panel").is_hidden() and output.text_content()==""
        assert page.locator("#dpr-download").is_disabled() and page.locator("#dpr-print").is_disabled()
        page.locator("#dpr-generate").click()
        assert output.inner_text().startswith("# प्रारंभिक Mini-DPR (शोध मसौदा)")
        assert "## 17. स्वीकृति और परिणाम मापन" in output.inner_text()
        assert_layout(page,"workflow_hindi_mini_dpr")
        page.locator("#language-toggle").click()
        assert page.locator("#dpr-format").input_value()=="mini_dpr"
        assert page.locator("#dpr-output-panel").is_hidden() and output.text_content()==""
        assert page.locator("#dpr-download").is_disabled() and page.locator("#dpr-print").is_disabled()
        page.locator("#dpr-generate").click()
        assert output.inner_text().startswith("# Preliminary Mini-DPR (Research Draft)")
        assert "## 17. Acceptance and outcome measurement" in output.inner_text()
        assert_layout(page,"workflow_english_mini_dpr")
        page.locator("#dpr-format").select_option("concept_note")
        assert page.locator("#dpr-output-panel").is_hidden() and output.text_content()==""
        for tab in ["entities","assistant","evidence","overview"]:
            page.locator('.nav button[data-tab="'+tab+'"]').click()
            if tab=="entities" and width==390:baseline_entity_v4(page)
            if tab=="evidence" and width==390:baseline_evidence_v5(page)
            assert_layout(page,tab+"_navigation")
            if tab=="evidence":
                grade_lines=page.locator("#evidence-quality-grades .health-line")
                assert grade_lines.count()>0
                assert grade_lines.evaluate_all(r"""lines=>lines.every(row=>{
                  const label=row.querySelector('span'),count=row.querySelector('strong');if(!label||!count||!label.textContent.trim()||!/^\d+$/.test(count.textContent.trim()))return false;
                  const r=row.getBoundingClientRect(),l=label.getBoundingClientRect(),c=count.getBoundingClientRect();
                  return l.width>0&&c.width>0&&l.left>=r.left-1&&c.right<=r.right+1&&l.right<=r.right+1;
                })"""),"Evidence grade labels/counts must remain readable inside their rows"
            if tab=="entities":
                assert page.locator("#p1-primary-evidence-profiles > article").count()==9
                assert page.locator("#p1-primary-evidence-profiles [data-profile-dpr]").count()==39
                assert page.locator("#live-entity-table").is_visible()
                advanced=page.locator('#view-entities > details.panel').first
                assert not advanced.evaluate("e=>e.open")
                advanced.locator(":scope > summary").click()
                assert advanced.evaluate("e=>e.open")
                assert page.locator("#digital-system-observation-list").is_visible()
                assert page.locator("#digital-system-observation-list .badge").count()>0
                assert_layout(page,"entities_advanced_open")
                advanced.locator(":scope > summary").click()
                assert not advanced.evaluate("e=>e.open")
                assert_layout(page,"entities_advanced_closed")

        assert not external and not errors,(external,errors)
        print(json.dumps({"viewport":width,"datasets":page.evaluate("window.GOVAI.loadedCount"),"requests":len(requests),"external":len(external),"page_errors":len(errors),"result":"PASS"}))
        ctx.close()
    browser.close()
