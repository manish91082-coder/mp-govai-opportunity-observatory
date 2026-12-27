(() => {
  const $ = (selector) => document.querySelector(selector);
  const API_BASE = "";
  const state = { p1Category: "all", p1Sort: "name_asc", igodCategory: "all", igodSort: "name_asc", igodQueuePriority: "all", tenderOffset: 0, tenderLimit: 25, tenderTotal: 0, tab: "overview", lang: "hi", query: "", globalResults: [], evidenceQuery: "", tenderQuery: "", opportunityQuery: "", dprFormat: "concept_note", currentDprMarkdown: "", currentDprFingerprint: "", entityType: "all", tenderStatus: "active", tenderReviewScope: "technology", tenderIssuer: "all", tenderCategory: "all", tenderType: "all", tenderDistrict: "all", tenderSource: "all", opportunityType: "all", opportunityDistrict: "all", opportunitySource: "all", opportunityEntity: "all", opportunityStatus: "all" };
  const hi = {
    overview: "कार्यकारी अवलोकन", assistant: "AI Research Assistant", entities: "सरकारी संस्थाएँ", tenders: "टेंडर इंटेलिजेंस",
    opportunities: "ऑटोमेशन अवसर", evidence: "साक्ष्य केंद्र", studio: "कॉन्सेप्ट नोट / Mini-DPR",
    verified: "सत्यापित रिकॉर्ड", entitiesCount: "डायरेक्टरी प्रविष्टियाँ", tendersCount: "टेंडर रिकॉर्ड",
    opportunitiesCount: "अवसर रिकॉर्ड", profileCoverage: "प्रोफाइल कवरेज", recent: "हाल की गतिविधि",
    noRecords: "अभी कोई सत्यापित रिकॉर्ड उपलब्ध नहीं है।", prototype: "स्वतंत्र शोध प्रोटोटाइप",
    dataPending: "डेटा सत्यापन जारी होना बाकी है", entitySearch: "संस्था खोजें", tenderSearch: "टेंडर खोजें",
    voice: "डेमो सुनें", voiceStop: "रोकें", transcript: "डेमो ट्रांसक्रिप्ट", lastRun: "अंतिम स्रोत जाँच",
    evidenceGrade: "साक्ष्य स्तर", source: "स्रोत", status: "स्थिति", name: "नाम", type: "प्रकार",
    title: "शीर्षक", department: "विभाग", date: "तिथि", details: "विवरण", all: "सभी",
    proposalNote: "यह structured, source-linked draft builder है। इसमें चुनी गई research hypothesis साफ तौर पर unverified रहेगी; प्रकाशित शोध रिकॉर्ड की शब्द-आधारित खोज उपलब्ध है; सुरक्षित अलग परीक्षण होने तक AI मॉडल बंद है।",
    scope: "वर्तमान दायरा: विभागों के आंतरिक प्रशासनिक और कर्मचारी कार्यप्रवाह। नागरिक सेवाएँ शामिल नहीं हैं।"
  };
  const en = {
    overview: "Executive overview", assistant: "AI Research Assistant", entities: "Government entities", tenders: "Tender intelligence",
    opportunities: "Automation opportunities", evidence: "Evidence centre", studio: "Concept Note / Mini-DPR",
    verified: "Verified records", entitiesCount: "Directory entries", tendersCount: "Tender records",
    opportunitiesCount: "Opportunity records", profileCoverage: "Profile coverage", recent: "Recent activity",
    noRecords: "No verified records are available yet.", prototype: "Independent research prototype",
    dataPending: "Awaiting verified data", entitySearch: "Search entities", tenderSearch: "Search tenders",
    voice: "Play demo narration", voiceStop: "Stop", transcript: "Demo transcript", lastRun: "Last source check",
    evidenceGrade: "Evidence grade", source: "Source", status: "Status", name: "Name", type: "Type",
    title: "Title", department: "Department", date: "Date", details: "Details", all: "All",
    proposalNote: "This is a structured, source-linked draft builder. Selected research hypotheses remain explicitly unverified; public-snapshot evidence lookup is available; model inference is disabled pending protected testing.",
    scope: "Current scope: internal administrative and employee workflows. Citizen services are excluded."
  };
  const t = (key) => (state.lang === "hi" ? hi : en)[key] || key;
  const data = () => window.GOVAI.datasets || {};
  const arr = (key) => Array.isArray(data()[key]) ? data()[key] : [];
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;", "'":"&#39;"}[c]));
  const count = (key) => arr(key).length;
  // No independently reviewed lifecycle receipt dataset is admitted to the present public snapshot.
  // Do not read a candidate's self-reported status as an authority receipt.
  const admittedTenderLifecycleReviews = new Map();
  const liveDetailRecords = {entity:new Map(), tender:new Map()};
  const liveRequestGeneration = {entity:0,tender:0};
  const tenderViewReasons = {hi:{duplicate_tender_identity:"डुप्लिकेट टेंडर पहचान, पुष्टि आवश्यक",missing_record_or_clock:"रिकॉर्ड/समय अनुपलब्ध",invalid_receipt_time:"जाँच समय अमान्य",official_terminal_receipt:"सत्यापित ऐतिहासिक अंतिम स्थिति",submission_open_not_verified:"बोली जमा होना सत्यापित नहीं",corrigenda_not_checked:"संशोधन जाँच लंबित",stale_receipt:"आज की जाँच नहीं",effective_deadline_not_current_or_mismatch:"प्रभावी समय-सीमा की पुष्टि लंबित",technology_or_record_review_pending:"तकनीकी/रिकॉर्ड समीक्षा लंबित",official_open_fresh_current_technology:"आज सत्यापित, बोली जमा खुली",historical_official_retender_original:"मूल टेंडर का प्रकाशित पुनः-टेंडर संदर्भ; award नहीं",non_technology_or_exclusion_candidate:"गैर-तकनीकी/बहिष्करण समीक्षा",recorded_deadline_passed_latest_status_unknown:"दर्ज समय-सीमा बीती; नवीनतम स्थिति अज्ञात",authoritative_open_receipt_missing:"वर्तमान खुली बोली की आधिकारिक पुष्टि नहीं"},en:{duplicate_tender_identity:"Duplicate tender identity; review required",missing_record_or_clock:"Record/clock unavailable",invalid_receipt_time:"Invalid review timestamp",official_terminal_receipt:"Verified historical terminal status",submission_open_not_verified:"Submission not verified open",corrigenda_not_checked:"Corrigenda not checked",stale_receipt:"Not checked today",effective_deadline_not_current_or_mismatch:"Current effective deadline unresolved",technology_or_record_review_pending:"Technology/record review pending",official_open_fresh_current_technology:"Verified today; submission open",historical_official_retender_original:"Official original-retender history; not an award",non_technology_or_exclusion_candidate:"Non-technology/exclusion review",recorded_deadline_passed_latest_status_unknown:"Recorded deadline passed; latest status unknown",authoritative_open_receipt_missing:"No authoritative current open receipt"}};
  function projectCurrentTenders(rows,now=Date.now()) { const src=new Map(arr("sources").map(x=>[x.source_id,x])); const out=new Map(); rows.forEach(x=>{if(out.has(x.tender_id)){out.set(x.tender_id,{group:"review",reason:"duplicate_tender_identity",checked:null,deadline:null});return;}out.set(x.tender_id,window.GovAITenderView.projectTender(x,admittedTenderLifecycleReviews.get(x.tender_id),now,src.get(x.source_id)));});return out; }
  function lifecycleReason(projection){return tenderViewReasons[state.lang]?.[projection?.reason]||tenderViewReasons.en[projection?.reason]||"Review required";}
  function validRecordedHttps(url){try{const u=new URL(url);return u.protocol==="https:"&&!u.username&&!u.password;}catch(_){return false;}}


  function setActiveTab(tab) {
    state.tab = tab;
    document.querySelectorAll("[data-tab]").forEach(el => el.classList.toggle("active", el.dataset.tab === tab));
    document.querySelectorAll(".view").forEach(el => el.classList.toggle("active", el.id === `view-${tab}`));
    render();
  }

  function metric(label, value, note) {
    return `<article class="metric-card"><div class="metric-label">${esc(label)}</div><div class="metric-value">${value}</div><div class="metric-note">${esc(note)}</div></article>`;
  }

  function renderOverview() {
    const departments = arr("departments");
    const entities = arr("entities");
    const offices = arr("offices");
    const tenders = arr("tenders");
    const sources = arr("sources");
    const digital = arr("digital_system_observations");
    const confirmedOpportunities = arr("opportunities");
    const hypotheses = [
      ...arr("opportunity_hypotheses"),
      ...arr("department_workflow_hypotheses"),
      ...arr("msme_workflow_hypotheses"),
      ...arr("statewide_legal_workflow_hypotheses")
    ];
    const enabledSources = sources.filter(x => x.enabled === true && x.terms_review_status === "approved").length;
    const energy = data().energy_ecosystem_architecture_baseline || {};
    const energyProcesses = data().energy_sector_process_baseline;
    const mppmcl = data().mppmcl_application_owner_inventory || {};
    const sap = data().mpptcl_sap_migration_scope_baseline || {};
    const energySystems = Array.isArray(energy.system_inventory) ? energy.system_inventory.length : 0;
    const energyProcessCount = Array.isArray(energyProcesses) ? energyProcesses.length : 0;
    const mppmclApps = Array.isArray(mppmcl.applications) ? mppmcl.applications.length : 0;
    const sapScope = Array.isArray(sap.scope_items) ? sap.scope_items.length : 0;
    const officialTenderReported = tenders.filter(x => x.verification_status === "officially_reported").length;
    const pendingTenderReview = tenders.filter(x => x.verification_status === "pending" || x.review?.review_status === "needs_more_evidence" || x.review?.review_status === "needs_official_primary_source").length;
    const lastRun = arr("scan_runs").slice(-1)[0];

    $("#overview-metrics").innerHTML = [
      metric(state.lang === "hi" ? "विभागीय directory labels" : "Department directory labels", departments.length, state.lang === "hi" ? "e-Service labels; कानूनी master count नहीं" : "e-Service labels; not a legal master count"),
      metric(state.lang === "hi" ? "संस्था candidates" : "Institution candidates", entities.length, state.lang === "hi" ? "मिश्रित legal / directory status" : "Mixed legal / directory status"),
      metric(state.lang === "hi" ? "दर्ज निविदा रिकॉर्ड" : "Recorded tender candidates", tenders.length, state.lang === "hi" ? "तकनीकी और बहिष्करण समीक्षा" : "Technology and exclusion review"),
      metric(state.lang === "hi" ? "पुष्ट automation opportunities" : "Confirmed automation opportunities", confirmedOpportunities.length, state.lang === "hi" ? "Owner-validated registry; अभी कोई नहीं" : "Owner-validated registry; none yet")
    ].join("");

    $("#source-health").innerHTML = `
      <div class="health-line"><span>${state.lang === "hi" ? "पंजीकृत सार्वजनिक स्रोत" : "Registered public sources"}</span><strong>${sources.length}</strong></div>
      <div class="health-line"><span>${state.lang === "hi" ? "स्वीकृत एवं सक्षम monitoring sources" : "Approved and enabled monitoring sources"}</span><strong>${enabledSources}</strong></div>
      <div class="health-line"><span>${state.lang === "hi" ? "Tender records · official status reported" : "Tender records · official status reported"}</span><strong>${officialTenderReported}</strong></div>
      <div class="health-line"><span>${state.lang === "hi" ? "Tender records · review pending" : "Tender records · review pending"}</span><strong>${pendingTenderReview}</strong></div>
      <div class="health-line"><span>${t("lastRun")}</span><strong>${esc(lastRun?.finished_at || (state.lang === "hi" ? "कोई automated scan नहीं" : "No automated scan"))}</strong></div>
      <div class="health-line"><span>${state.lang === "hi" ? "Research hypotheses" : "Research hypotheses"}</span><strong>${hypotheses.length}</strong></div>`;

    $("#statewide-coverage-grid").innerHTML = [
      metric(state.lang === "hi" ? "HOD / Office records" : "HOD / Office records", offices.length, state.lang === "hi" ? "अभी अत्यंत अपूर्ण registry" : "Registry remains highly incomplete"),
      metric(state.lang === "hi" ? "Digital system observations" : "Digital system observations", digital.length, state.lang === "hi" ? "Public evidence; production status अलग" : "Public evidence; production status separate"),
      metric(state.lang === "hi" ? "Statewide process observations" : "Statewide process observations", arr("statewide_process_observations").length, state.lang === "hi" ? "प्रकाशित workflow evidence" : "Published workflow evidence"),
      metric(state.lang === "hi" ? "Workflow hypotheses" : "Workflow hypotheses", hypotheses.length, state.lang === "hi" ? "Gap प्रमाणित नहीं" : "Not confirmed gaps")
    ].join("");

    $("#energy-dashboard-summary").innerHTML = [
      metric(state.lang === "hi" ? "Energy system inventory" : "Energy system inventory", energySystems, state.lang === "hi" ? "Cross-entity baseline records" : "Cross-entity baseline records"),
      metric(state.lang === "hi" ? "Energy process baselines" : "Energy process baselines", energyProcessCount, state.lang === "hi" ? "Documented process candidates" : "Documented process candidates"),
      metric(state.lang === "hi" ? "MPPMCL application links" : "MPPMCL application links", mppmclApps, state.lang === "hi" ? "Owner verification pending" : "Owner verification pending"),
      metric(state.lang === "hi" ? "MPPTCL SAP scope areas" : "MPPTCL SAP scope areas", sapScope, state.lang === "hi" ? "Procurement scope, implementation unverified" : "Procurement scope; implementation unverified")
    ].join("");

    const overviewTenderProjection=projectCurrentTenders(tenders);
    const tenderGroups={active:0,archive:0,review:0};overviewTenderProjection.forEach(x=>tenderGroups[x.group]++);
    $("#overview-tender-partition").innerHTML=[["active","आज सत्यापित सक्रिय","Verified active today"],["archive","ऐतिहासिक स्थिति","Historical status"],["review","अज्ञात / समीक्षा","Unknown / review"]].map(([key,h,e])=>'<button type="button" class="metric-card decision-nav" data-tender-group="'+key+'"><div class="metric-label">'+esc(state.lang==="hi"?h:e)+'</div><div class="metric-value">'+tenderGroups[key]+'</div></button>').join("");

    const recentTenders = tenders.filter(x=>overviewTenderProjection.get(x.tender_id)?.group==="active").slice(-6).reverse();
    $("#overview-tender-heading").textContent=state.lang==="hi"?"सत्यापित सक्रिय तकनीकी टेंडर":"Verified active technology tenders";
    $("[data-tender-active]").textContent=state.lang==="hi"?"सत्यापित सक्रिय टेंडर देखें":"Open verified active tenders";
    $("#overview-tender-note").textContent=state.lang==="hi"?"केवल आज भारत समय में सत्यापित खुली बोली। शून्य उपलब्ध प्रमाण का अर्थ राज्य में शून्य टेंडर नहीं। इतिहास और समीक्षा अलग।":"Only bids independently verified open today, India time. Zero available verified records does not mean zero statewide tenders. History and review are separate.";
    $("#overview-tender-table").innerHTML = recentTenders.length ? recentTenders.map(x => {
      const issuer = x.issuer_name_as_published || x.issuing_entity_id || "Issuer unresolved";
      const status = x.current_status || "unknown";
      return `<tr><td><strong>${esc(x.title || x.tender_id)}</strong><div class="muted">${esc(x.tender_id)} · ${esc(x.reference_number || "Reference not published")}</div></td><td>${esc(issuer)}</td><td>${badge(status)}</td><td>${esc(x.last_verified_at || "Verification pending")}</td><td><a href="${esc(x.official_portal_url || "#")}" target="_blank" rel="noopener">${state.lang === "hi" ? "स्रोत" : "Source"}</a></td></tr>`;
    }).join("") : `<tr><td colspan="5" class="empty">${state.lang==="hi"?"0 सत्यापित सक्रिय रिकॉर्ड उपलब्ध":"0 verified active records available"}</td></tr>`;

    $("#overview-status-note").innerHTML = `
      <div class="health-line"><span>${state.lang === "hi" ? "पुष्ट अवसर" : "Validated opportunities"}</span><strong>${confirmedOpportunities.length}</strong></div>
      <div class="health-line"><span>${state.lang === "hi" ? "Research-only hypotheses" : "Research-only hypotheses"}</span><strong>${hypotheses.length}</strong></div>
      <div class="health-line"><span>${state.lang === "hi" ? "Automated source monitoring" : "Automated source monitoring"}</span><strong>${enabledSources > 0 ? "Partially enabled" : (state.lang === "hi" ? "बंद / manual review" : "Off / manual review")}</strong></div>
      <p class="muted">${state.lang === "hi" ? "यह dashboard उपलब्ध public research को दिखाता है। खाली verified registry का अर्थ समस्या या tender का न होना नहीं है। कोई AI backend, live government integration या automated tender scraping सक्रिय नहीं है।" : "This dashboard presents currently available public research. An empty verified registry does not mean no problem or tender exists. No AI backend, live government integration or automated tender scraping is active."}</p>`;

    $("#recent-list").innerHTML = arr("changelog").length ? arr("changelog").slice(-5).reverse().map(x => `<li>${esc(x.summary || x.event || "Update")}</li>`).join("") : `<li>${t("noRecords")}</li>`;
    $("#scope-note").textContent = t("scope");
    renderDirectoryReconciliation();
  }

  function renderDirectoryReconciliation() {
    const rows = arr("directory_observations");
    $("#taxonomy-table").innerHTML = rows.length ? rows.map(x => `<tr><td>${esc(x.source_id)}</td><td><strong>${esc(x.observed_value)}</strong></td><td>${esc(x.unit)}</td><td>${esc(x.as_of_date)}</td><td><span class="badge badge-pending">No</span></td></tr>`).join("") : `<tr><td colspan="5" class="empty">${t("noRecords")}</td></tr>`;
  }

  function renderEntities() {
    const navSummary = data().navigation_crosswalk_summary || {};
    const departments = arr("departments");
    const unmatchedLabels = (navSummary.unmatched_e_service_candidate_ids || [])
      .map(id => departments.find(x => x.entity_id === id))
      .filter(Boolean)
      .map(x => x.name_hi || x.name);
    $("#navigation-crosswalk-summary").innerHTML = `
      <div class="opportunity-top"><div><strong>${state.lang === "hi" ? "MP पोर्टल ↔ e-Service directory crosswalk" : "MP portal ↔ e-Service directory crosswalk"}</strong><div class="muted">${state.lang === "hi" ? "दिखाई गई navigation entries का label-level मिलान; कानूनी GAD निर्धारण नहीं।" : "Label-level comparison of visible navigation entries; not a GAD legal determination."}</div></div><span class="badge badge-pending">${state.lang === "hi" ? "प्रारंभिक मिलान" : "Provisional mapping"}</span></div>
      <div class="grid-two" style="margin-top:14px">
        <div><div class="metric-value">${esc(navSummary.crosswalk_record_count || 0)} / ${esc(navSummary.observed_link_count || 0)}</div><div class="muted">${state.lang === "hi" ? "MP portal navigation links का मिलान" : "MP portal navigation links crosswalked"}</div></div>
        <div><div class="metric-value">${esc(navSummary.unmatched_count || 0)}</div><div class="muted">${state.lang === "hi" ? "e-Service labels जो इस navigation snapshot में नहीं दिखे" : "e-Service labels not visible in this navigation snapshot"}</div></div>
      </div>
      <div class="muted" style="margin-top:10px">${state.lang === "hi" ? "ये नौ नाम किसी दूसरी सरकारी सूची में हो सकते हैं; यहाँ न दिखना उनके अस्तित्व न होने का प्रमाण नहीं है।" : "These nine labels may appear in other government records; not appearing here is not proof that they do not exist."}</div>
      <div class="muted" style="margin-top:8px">${unmatchedLabels.map(esc).join(" · ")}</div>`;
    const policyChanges = arr("procurement_policy_changes");
    $("#procurement-policy-change-panel").innerHTML = policyChanges.length ? policyChanges.map(x => `
      <div class="opportunity-top"><div><strong>${esc(x.policy_name)}</strong><div class="muted">${state.lang === "hi" ? "17 मार्च 2026 Cabinet approval का रिपोर्टेड बदलाव; मूल Gazette/order लंबित" : "Reported 17 Mar 2026 Cabinet approval; original Gazette/order pending"}</div></div><span class="badge badge-pending">${esc(x.status)}</span></div>
      <div class="grid-two" style="margin-top:12px">
        <div><strong>${esc(x.previous_allocated_department)}</strong><div class="muted">${state.lang === "hi" ? "पहले आवंटित" : "Previously allocated"}</div></div>
        <div><strong>${esc(x.cabinet_approved_allocated_department)}</strong><div class="muted">${state.lang === "hi" ? "Cabinet-approved नया आवंटन" : "Cabinet-approved new allocation"}</div></div>
      </div>
      <p class="muted" style="margin-top:10px">${esc(x.scope_limit)}</p>
      <p class="muted">${state.lang === "hi" ? "प्रभावी तिथि: अधिसूचना मिलने तक अपुष्ट" : "Effective date: unverified until notification is obtained"}</p>`).join("") : `<p class="muted">${t("noRecords")}</p>`;
    const districtRelations = arr("district_division_relationships");
    const confirmedParents = districtRelations.filter(x => x.parent_division_id);
    const pendingParents = districtRelations.filter(x => !x.parent_division_id);
    $("#district-division-summary").innerHTML = [
      metric(state.lang === "hi" ? "Source-linked division parents" : "Source-linked division parents", `${confirmedParents.length} / 55`, state.lang === "hi" ? "मूल division pages पर आधारित" : "Based on official division pages"),
      metric(state.lang === "hi" ? "Conflict review" : "Conflict review", pendingParents.length, state.lang === "hi" ? "Pandhurna और Maihar; parent अभी null" : "Pandhurna and Maihar; parent remains null")
    ].join("");
    $("#district-division-table").innerHTML = districtRelations.map(x => `<tr><td>${esc(x.district_name)}</td><td>${esc(x.division_name)}</td><td>${esc(x.relationship_status)}</td><td><a href="${esc(x.source_url)}" target="_blank" rel="noopener">${esc(x.source_id)}</a></td></tr>`).join("");
    const indoreSummary = data().indore_admin_pilot_summary || {};
    const indoreUnits = arr("administrative_unit_candidates");
    const historicalStructure = arr("administrative_structure_observations");
    const historicalRoleStructure = arr("historical_role_structure_observations");
    $("#indore-historical-structure-table").innerHTML = historicalStructure.map(x => "<tr><td>"+esc(x.snapshot_date)+"</td><td>"+esc(x.hierarchy_description.district_head)+"</td><td>"+esc(x.hierarchy_description.sdm_positioning)+"</td><td>"+esc(x.hierarchy_description.tehsildar_positioning)+"</td><td>"+esc(x.hierarchy_description.janpad_panchayat_positioning)+"</td><td>Historical only; current status unverified</td></tr>").join("");
    $("#indore-historical-roles-table").innerHTML = historicalRoleStructure.map(x => "<tr><td><button type=\"button\" class=\"record-detail-trigger\" data-detail-type=\"role\" data-detail-id=\""+esc(x.observation_id)+"\">"+esc(x.department_or_function)+"</button></td><td>"+esc(x.role_family)+"</td><td>"+esc(x.responsibility)+"</td><td>"+esc(x.current_assignment)+"</td></tr>").join("");
    const indoreFlags = arr("administrative_unit_data_quality_flags");
    const unitGroups = [["Revenue tehsil names", indoreSummary.candidate_counts?.revenue_tehsil_names || 0], ["Revenue subdivisions", indoreSummary.candidate_counts?.revenue_subdivision_names || 0], ["Development blocks", indoreSummary.candidate_counts?.development_blocks || 0]];
    $("#indore-admin-pilot-summary").innerHTML = unitGroups.map(([label,value]) => metric(label,value,"Indore district source-listed candidates")).join("") + metric(state.lang === "hi" ? "Best-supported current Tehsil roster" : "Best-supported current Tehsil roster", indoreSummary.best_supported_operational_revenue_tehsil_count ?? indoreSummary.latest_published_revenue_tehsil_count ?? "—", "District directory 16 Oct 2026; Gazette effective 01 Jan 2019") + metric(state.lang === "hi" ? "New Gazette Tehsils" : "New Gazette Tehsils", indoreSummary.gazette_notified_new_tehsil_count ?? 0, "Effective 01 Jan 2019; original GovtPress PDF pending") + metric(state.lang === "hi" ? "LGD नाम cross-check" : "LGD name cross-check", (indoreSummary.data_quality?.lgd_names_crosschecked ?? 0) + "/10", state.lang === "hi" ? "IGOD पेज पर सभी दस नाम; codes नहीं दिखते" : "IGOD page lists ten names; codes not displayed") + metric(state.lang === "hi" ? "LGD codes captured" : "LGD codes captured", indoreSummary.data_quality?.lgd_codes_captured ?? 0, state.lang === "hi" ? "Individual code values अभी प्राप्त नहीं" : "Individual code values not yet retrieved") + metric(state.lang === "hi" ? "LGD CSV resource" : "LGD CSV resource", `<a href="${esc(indoreSummary.lgd_bulk_dataset_access_route?.official_csv_url || "https://www.data.gov.in/")}" target="_blank" rel="noopener">Link identified · not imported</a>`, state.lang === "hi" ? "डाउनलोड/ checksum/ schema validation शेष" : "Download, checksum and schema validation pending");
    const gazetteSchedule = arr("indore_tehsil_gazette_jurisdiction_schedule");
    $("#indore-gazette-schedule-summary").innerHTML = [metric(state.lang === "hi" ? "नई तहसीलें" : "New tehsils", indoreSummary.gazette_new_tehsil_schedule_rows ?? 5, "Gazette effective 01 Jan 2019"), metric(state.lang === "hi" ? "अधिसूचित PH" : "Gazette Patwari Halkas", indoreSummary.gazette_transferred_patwari_halkas ?? 83, "Historical transfer schedule total"), metric(state.lang === "hi" ? "अधिसूचित गाँव" : "Gazette villages", indoreSummary.gazette_transferred_villages ?? 161, "Historical transfer schedule total"), metric(state.lang === "hi" ? "Revenue snapshot (2022)" : "Revenue snapshot (2022)", (indoreSummary.revenue_department_page_ri_circle_count ?? 46)+ " RI · "+(indoreSummary.revenue_department_page_patwari_halka_count ?? 335)+" PH", "Page last updated 25 Feb 2022; not a live count")].join("");
    $("#indore-tehsil-dhaaranadhikar-note").textContent = "Official Dhaaranadhikaar link index (04 Oct 2021) lists "+(indoreSummary.tehsil_wise_dhaaranadhikar_pdf_listing_count ?? 8)+" of "+(indoreSummary.tehsil_wise_dhaaranadhikar_pdf_listing_expected ?? 10)+" tehsil PDFs. Bicholi Hapsi and Khudel are not linked on that page; this does not mean their revenue records do not exist.";
    const renderComponents = rows => (rows || []).map(c => esc(c.source_tehsil || c.destination_tehsil || "")+" · "+esc(c.revenue_inspector_circle)+" · PH "+esc((c.patwari_halka_numbers || []).join(", "))+(c.specific_villages?.length ? " · "+esc(c.specific_villages.join(", ")) : "")).join("<br>");
    $("#indore-gazette-jurisdiction-table").innerHTML = gazetteSchedule.map(x => "<tr><td><strong>"+esc(x.tehsil_name)+"</strong></td><td>"+esc(x.schedule_action)+"<br>"+esc(x.effective_from)+"</td><td>"+esc(x.headquarters || "Not stated for existing unit")+"</td><td>"+renderComponents(x.incoming_components)+"</td><td>"+renderComponents(x.outgoing_components)+"</td><td>"+esc(x.schedule_totals ? (x.schedule_totals.patwari_halkas+" PH · "+x.schedule_totals.villages+" villages") : "Not separately stated")+"</td></tr>").join("") || "<tr><td colspan=\"6\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const currentTehsilRoster = arr("indore_current_revenue_tehsil_roster");
    $("#indore-current-tehsil-roster-table").innerHTML = currentTehsilRoster.map(x => "<tr><td><strong>"+esc(x.tehsil_name)+"</strong></td><td>"+esc(x.formation_status)+"<br>"+esc(x.gazette_notification_no)+" · "+esc(x.effective_from)+"</td><td>"+esc(x.headquarters || "Not stated in reviewed Gazette entry")+"</td><td>"+(x.sd_m_office_directory_present && x.tehsildar_office_directory_present ? "Both designations listed" : "Directory check pending")+"</td><td>"+"Code: "+esc(x.lgd_subdistrict_code ?? "Not captured")+"<br>Name cross-check: "+esc(x.lgd_name_crosscheck_status ?? "pending")+"<br>"+esc(x.jurisdiction_mapping_status)+"<br><a href=\""+esc(x.lgd_name_crosscheck_url || "https://igod.gov.in/district/8522/sub_districts")+"\" target=\"_blank\" rel=\"noopener\">IGOD · Source: LGD</a>"+"</td></tr>").join("") || "<tr><td colspan=\"5\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    $("#indore-admin-unit-table").innerHTML = indoreUnits.map(x => "<tr><td>"+esc(x.unit_type)+"</td><td>"+esc(x.display_name)+"</td><td>"+esc(x.source_page_last_updated || "Not stated")+"</td><td>"+esc(x.current_status)+"</td></tr>").join("") || "<tr><td colspan=\"4\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    $("#indore-admin-quality-table").innerHTML = indoreFlags.map(x => "<tr><td>"+esc(x.flag_id)+"</td><td>"+esc(x.issue)+"</td><td>"+esc(x.resolution_status)+"</td></tr>").join("") || "<tr><td colspan=\"3\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const nameCrosswalk = arr("administrative_unit_name_crosswalk");
    $("#indore-name-crosswalk-table").innerHTML = nameCrosswalk.map(x => "<tr><td>"+esc(x.tehsil_label)+"</td><td>"+esc(x.subdivision_label)+"</td><td>"+esc(x.label_match_status)+"</td><td>"+esc(x.administrative_equivalence_status)+"</td></tr>").join("");
    const digitalSystems = arr("digital_system_observations");
    const digitalSystemLink = x => x.public_portal_url
      ? "<a href='"+esc(x.public_portal_url)+"' target='_blank' rel='noopener'>Open public portal</a>"
      : "<span class='muted'>Public portal link not listed in the reviewed source</span>";
    $("#digital-system-observation-list").innerHTML = digitalSystems.map(x =>
      "<div class='opportunity-top'><div><button type=\"button\" class=\"record-detail-trigger\" data-detail-type=\"system\" data-detail-id=\""+esc(x.system_observation_id)+"\">"+esc(x.system_name)+"</button><div class='muted'>"+esc(x.system_category)+" · "+esc(x.observed_scope || x.scope || "")+"</div><div class='muted'>Owner: "+esc(x.owner_named_as_published || "Not identified in source")+" · "+esc(x.owner_entity_mapping_status || "entity mapping pending")+"</div></div><span class='badge badge-pending'>"+esc(x.operational_status)+"</span></div><p class='muted'>"+esc((x.publicly_described_capabilities || []).join(" · "))+"</p><p>"+digitalSystemLink(x)+" · <a href='"+esc(x.official_description_url)+"' target='_blank' rel='noopener'>Official description</a></p><p class='muted'>Employee workflow use: "+esc(x.employee_workflow_usage)+" · Integrations: "+esc(x.department_integrations)+"</p><p class='muted'>December 2026 status: not independently reverified.</p>"
    ).join("") || "<p class='muted'>"+t("noRecords")+"</p>";
    const systemRelationships = arr("system_relationship_observations");
    const systemNameById = new Map(digitalSystems.map(x => [x.system_observation_id, x.system_name]));
    $("#system-relationship-observation-table").innerHTML = systemRelationships.map(x =>
      "<tr><td><button type=\"button\" class=\"record-detail-trigger\" data-detail-type=\"system_relationship\" data-detail-id=\""+esc(x.relationship_id)+"\">"+esc(systemNameById.get(x.system_a_id) || x.system_a_id)+"</button><div class='muted'>↔ "+esc(systemNameById.get(x.system_b_id) || x.system_b_id)+"</div></td><td>"+esc(x.relationship_type)+"<div class='muted'>"+esc(x.relationship_status)+"</div></td><td>"+esc(x.evidence_basis)+"</td><td>"+esc(x.no_duplicate_build_rule)+"</td><td>"+esc((x.unresolved_items || []).join(" · "))+"</td></tr>"
    ).join("") || "<tr><td colspan='5' class='empty'>"+t("noRecords")+"</td></tr>";
    const systemResponsibilities = arr("system_responsibility_observations");
    const responsibilityRole = x => {
      const names = (x?.named_as_published || []).join(" · ") || "Not published in reviewed sources";
      const basis = (x?.resolution_status || "unresolved") + ": " + (x?.note || "");
      return "<strong>"+esc(names)+"</strong><div class='muted'>"+esc(x?.resolution_status || "unresolved")+"</div><details><summary>Evidence boundary</summary><p>"+esc(basis)+"</p></details>";
    };
    $("#system-responsibility-observation-table").innerHTML = systemResponsibilities.map(x => {
      const r = x.roles || {};
      return "<tr><td><button type=\"button\" class=\"record-detail-trigger\" data-detail-type=\"responsibility\" data-detail-id=\""+esc(x.responsibility_observation_id)+"\">"+esc(x.system_name)+"</button><div class='muted'>"+esc(x.responsibility_observation_id)+"</div><div class='muted'>Current owner verified: no</div></td>"+
        "<td><strong>Policy</strong><br>"+responsibilityRole(r.policy_owner)+"<p><strong>Administrative</strong><br>"+responsibilityRole(r.administrative_owner)+"</p></td>"+
        "<td>"+responsibilityRole(r.process_owner)+"</td>"+
        "<td><strong>Developer</strong><br>"+responsibilityRole(r.application_developer)+"<p><strong>Implementer</strong><br>"+responsibilityRole(r.implementation_agency)+"</p></td>"+
        "<td><strong>Host / operator</strong><br>"+responsibilityRole(r.hosting_and_operations)+"<p><strong>Data controller</strong><br>"+responsibilityRole(r.data_controller)+"</p></td>"+
        "<td>"+responsibilityRole(r.record_authority)+"</td></tr>";
    }).join("") || "<tr><td colspan='6' class='empty'>"+t("noRecords")+"</td></tr>";
    const roleFamilies = arr("role_family_observations");
    $("#role-family-observation-table").innerHTML = roleFamilies.map(x => "<tr><td><button type=\"button\" class=\"record-detail-trigger\" data-detail-type=\"role\" data-detail-id=\""+esc(x.observation_id)+"\">"+esc(x.department_or_function)+"</button></td><td>"+esc(x.role_family)+"</td><td>"+esc(x.directory_entry_count)+"</td><td>Directory entries only; not workforce strength</td></tr>").join("") || "<tr><td colspan=\"4\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const processSurfaces = arr("process_surface_observations");
    $("#process-surface-observation-table").innerHTML = processSurfaces.map(x => "<tr><td><button type=\"button\" class=\"record-detail-trigger\" data-detail-type=\"process\" data-detail-id=\""+esc(x.process_observation_id)+"\">"+esc(x.observed_process_topic)+"</button></td><td>"+esc(x.evidence_status)+"</td><td><details><summary>View manual-described steps</summary><p>"+esc(x.workflow_steps)+"</p><p><strong>Roles:</strong> "+esc(x.roles)+"</p><p><strong>Control points:</strong> "+esc((x.control_points || []).join(" · "))+"</p><p><strong>Exception paths:</strong> "+esc((x.exception_paths || []).join(" · "))+"</p><p><strong>Manual sources:</strong> "+esc((x.manual_source_ids || []).join(" · "))+"</p><p>Volume: unknown · Local deployment: not verified · Status: research candidate only</p></details></td><td>"+esc((x.automation_class_candidates || []).join(" · "))+"</td></tr>").join("") || "<tr><td colspan=\"4\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const readiness = arr("implementation_readiness_requirements");
    $("#implementation-readiness-table").innerHTML = readiness.map(x => "<tr><td>"+esc(x.domain)+"</td><td>"+esc(x.requirement)+"</td><td>"+esc(x.verification_status)+"</td><td>"+esc(x.implementation_guardrail)+"</td></tr>").join("") || "<tr><td colspan=\"4\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const roleMap = arr("process_role_responsibility_map");
    $("#process-role-map-table").innerHTML = roleMap.map(x => "<tr><td><button type=\"button\" class=\"record-detail-trigger\" data-detail-type=\"role_responsibility\" data-detail-id=\""+esc(x.role_observation_id)+"\">"+esc(x.role_family)+"</button></td><td>"+esc(x.responsibility)+"</td><td>"+esc(x.basis)+"</td><td>"+esc(x.current_local_assignment)+"</td></tr>").join("") || "<tr><td colspan=\"4\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const suiteModules = arr("eoffice_product_suite_reference");
    $("#eoffice-product-suite-table").innerHTML = suiteModules.map(x => "<tr><td>"+esc(x.module)+"</td><td>"+esc(x.description)+"</td><td>"+esc(x.deployment_status_indore)+"</td><td>"+esc(x.deployment_status_statewide)+"</td></tr>").join("") || "<tr><td colspan=\"4\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    $("#eoffice-pendency-kpi-warning").textContent = "Historical eFile manual states parked files do not appear in File Pendency. Until current report semantics are verified, keep active, parked, closed, reopened and RMS/Record Room states separate. Do not publish a single total pendency number from the active inbox alone.";
    const policyControls = arr("statewide_policy_control_observations");
    const esignPolicy = policyControls.find(x => x.observation_id === "POL-MP-EOFFICE-ESIGN-2025-02-14") || {};
    $("#statewide-policy-control-summary").innerHTML = [
      metric("Primary signed GAD mandate", "14 Feb 2025", "DSC/eSign and own note at every level"),
      metric("AI official-action boundary", "Prohibited", "No signing, approval, dispatch or Blank Note")
    ].join("");
    $("#statewide-policy-control-table").innerHTML = policyControls.map(x => "<tr><td><button type=\"button\" class=\"record-detail-trigger\" data-detail-type=\"policy\" data-detail-id=\""+esc(x.observation_id)+"\">"+esc(x.document_number || x.observation_id)+"</button><br>"+esc(x.issued_on)+"</td><td>"+esc(x.directive_summary)+"</td><td>"+esc(x.evidence_grade)+" · "+esc(x.observation_type)+"</td><td>"+esc(x.current_compliance_status || x.implementation_status)+"</td></tr>").join("") || "<tr><td colspan=\"4\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const deCompliance = arr("department_enquiry_compliance_controls");
    const deVerified = deCompliance.filter(x => x.verification_status === "verified").length;
    const deUnknown = deCompliance.length - deVerified;
    $("#department-enquiry-compliance-summary").innerHTML = [
      metric("Rule 30A / CCA controls", deCompliance.length, "Explicit statutory and workflow gates"),
      metric("Owner-verified controls", deVerified, "No control is currently certified"),
      metric("Awaiting owner / legal validation", deUnknown, "Do not infer compliance from portal presence")
    ].join("");
    $("#department-enquiry-compliance-table").innerHTML = deCompliance.map(x => {
      const criteria = (x.acceptance_criteria || []).map(v => "<li>"+esc(v)+"</li>").join("");
      return "<tr><td><button type=\"button\" class=\"record-detail-trigger\" data-detail-type=\"compliance\" data-detail-id=\""+esc(x.control_id)+"\">"+esc(x.control_name)+"</button><div class=\"muted\">"+esc(x.control_id)+"</div></td>" +
        "<td><strong>"+esc(x.legal_basis)+"</strong><p>"+esc(x.statutory_requirement)+"</p></td>" +
        "<td>"+esc(x.existing_portal_evidence)+"</td>" +
        "<td>"+esc(x.evidence_status)+"<div class=\"muted\">"+esc(x.verification_status)+"</div></td>" +
        "<td><details><summary>Acceptance criteria</summary><ul>"+criteria+"</ul><p>"+esc(x.accountable_role_hypothesis)+"</p></details></td></tr>";
    }).join("") || "<tr><td colspan=\"5\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const ministerialAssignments = arr("ministerial_portfolio_assignments");
    $("#ministerial-portfolio-summary").innerHTML = [
      metric("Gazette reference", "No.372 · 04 Dec 2026", "Rule 4 · ministerial charge allocation"),
      metric("Observed assignment rows", ministerialAssignments.length, "Two entries transcribed from archive rendering; original GovtPress PDF pending")
    ].join("");
    $("#ministerial-portfolio-table").innerHTML = ministerialAssignments.map(x => "<tr><td><strong>"+esc(x.public_official_name)+"</strong></td><td>"+esc(x.portfolio_role)+"</td><td>"+esc((x.assigned_departments_and_business_items || []).join(" · "))+"</td><td>"+esc(x.scope_classification)+"</td><td>"+esc(x.current_status_after_publication)+"</td></tr>").join("") || "<tr><td colspan=\"5\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const scheduleAmendments = arr("rules_schedule_amendments");
    $("#rules-schedule-amendment-summary").innerHTML = [
      metric("No.239 · Revenue Department", "2 removals + 1 new office", "Schedule page 477 reviewed; original PDF/hash pending"),
      metric("No.154 · Finance Department", "8 policy subjects observed", "First page only; full amendment extent pending")
    ].join("");
    $("#rules-schedule-amendment-table").innerHTML = scheduleAmendments.map(x => {
      const changes = (x.section_changes || []).map(s => {
        const removed = (s.deletions || []).map(d => "- "+(d.entry_hi || d.entry_en || d.serial)).join(" · ");
        const added = (s.insertions || []).map(d => "+ "+(d.entry_hi || d.entry_en || d.serial)).join(" · ");
        const policies = (s.policy_subjects_observed || []).map(p => p.serial+". "+(p.subject_hi || p.subject_en)).join(" · ");
        return [removed, added, policies].filter(Boolean).join(" | ");
      }).join(" || ");
      return "<tr><td><strong>Gazette No."+esc(x.gazette_number)+"</strong><br>"+esc(x.gazette_date)+"<br>"+esc(x.notification_number)+"</td><td>"+esc(x.department_entity_id)+"<br>"+esc(x.schedule_heading_hi)+"</td><td>"+esc(changes)+"</td><td>"+esc(x.verification_status)+"<br>"+esc(x.commencement_clause_status || "")+"</td></tr>";
    }).join("") || "<tr><td colspan=\"4\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const officeScheduleHistory = arr("office_schedule_history");
    $("#office-schedule-history-summary").innerHTML = [
      metric("Removed from Revenue Schedule", officeScheduleHistory.filter(x => x.event_type === "removed_from_schedule").length, "Operational abolition / transfer not established"),
      metric("Added to Revenue Schedule", officeScheduleHistory.filter(x => x.event_type === "added_to_schedule").length, "Full office structure remains pending")
    ].join("");
    $("#office-schedule-history-table").innerHTML = officeScheduleHistory.map(x => "<tr><td><strong>"+esc(x.office_name)+"</strong><br>"+esc(x.office_name_hi)+"</td><td>"+esc(x.schedule_serial)+" · "+esc(x.event_type)+"</td><td>"+esc(x.current_operational_status)+"</td><td>"+esc(x.abolition_status)+" / "+esc(x.successor_relationship_status)+"</td></tr>").join("") || "<tr><td colspan=\"4\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const officeIdentityTimeline = arr("office_identity_timeline");
    const officeReorganisation = arr("office_reorganisation_orders")[0] || {};
    const annexure1 = officeReorganisation.annexure_1 || {};
    const cadre = officeReorganisation.assistant_grade_iii_reconciliation || {};
    $("#office-identity-timeline-summary").innerHTML = [
      metric("Formal integration order", "27 Oct 2025", "Revenue Department · immediate effect"),
      metric("Annexure 1 office structure", annexure1.integrated_office_sanctioned_posts || "Pending", (annexure1.visible_post_category_count || "—")+" categories · "+(annexure1.commissioner_land_records_office_sanctioned_posts || "—")+" + "+(annexure1.principal_revenue_commissioner_office_sanctioned_posts || "—")),
      metric("Assistant Grade III · separate scopes", (cadre.assembly_reported_sanctioned_total || "—")+" vs "+(annexure1.assistant_grade_iii_category?.integrated_office_posts || "—"), "Assembly cadre vs Annexure 1 office structure; not reconciled")
    ].join("");
    $("#office-identity-timeline-table").innerHTML = officeIdentityTimeline.map(x => "<tr><td><strong>"+esc(x.event_date)+"</strong></td><td>"+esc(x.document_reference || x.event_type)+"</td><td>"+esc(x.legal_effect_summary)+"</td><td>"+esc(x.caveat)+"</td></tr>").join("") || "<tr><td colspan=\"4\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const legalFunctionMatrix = arr("legal_function_allocation_matrix");
    const statewideLegalHypotheses = arr("statewide_legal_workflow_hypotheses");
    $("#no369-legal-function-summary").innerHTML = [
      metric("Gazette No.369", "48 clauses · 48 Schedule headings", "30 Dec 2025 · BNSS Section 218 allocation"),
      metric("Special legal pathways", "Home s.217 + Law BNS/BNSS/BSA", "Competent signatory and internal workflow remain unverified")
    ].join("");
    $("#no369-legal-function-table").innerHTML = legalFunctionMatrix.map(x => "<tr><td>"+esc(x.clause_number)+"</td><td><strong>"+esc(x.department_schedule_heading)+"</strong><br>"+esc(x.department_candidate_id)+"</td><td>"+esc(x.schedule_entry_reference)+"</td><td>"+esc(x.replacement_subject_en)+"</td><td>"+esc((x.special_functions || []).map(y => y.subject_en || y.operation).join(" · ") || x.language_scope)+"</td></tr>").join("") || "<tr><td colspan=\"5\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    $("#statewide-legal-workflow-summary").innerHTML = statewideLegalHypotheses.map(x => metric(x.title, "Discovery hypothesis only", "Workflow and competent authority not yet verified; AI cannot grant sanction, sign or approve.")).join("") || metric("No statewide legal workflow hypotheses", "No records", "Research pending");
    $("#statewide-legal-workflow-table").innerHTML = statewideLegalHypotheses.map(x => "<tr><td>"+esc(x.legal_trigger)+"</td><td>"+esc(x.current_process_workflow_state)+"</td><td>"+esc(x.human_decision_requirements)+"</td><td>"+esc((x.candidate_ai_support || []).join(" · "))+"</td></tr>").join("") || "<tr><td colspan=\"4\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const parliamentaryWorkflowHypotheses = arr("department_workflow_hypotheses");
    $("#parliamentary-workflow-summary").innerHTML = [
      metric("Gazette No.157", parliamentaryWorkflowHypotheses.length+" schedule functions", "11 visible policy subjects · 19 Jun 2025 · page 313 only"),
      metric("Verification state", "0 workflows verified", "Owners, SOPs, eOffice routes and gaps remain unknown")
    ].join("");
    $("#parliamentary-workflow-table").innerHTML = parliamentaryWorkflowHypotheses.map(x => "<tr><td><strong>"+esc(x.schedule_serial)+". "+esc(x.official_function_hi)+"</strong><br>"+esc(x.official_function_en)+"</td><td>"+esc(x.candidate_workflow_title)+"<br><span class=\"muted\">"+esc(x.existing_process_workflow_state)+"</span></td><td>"+esc((x.candidate_ai_support || []).join(" · "))+"</td><td>"+esc(x.sensitivity_tier)+"<br>"+esc(x.human_decision_requirements)+"</td></tr>").join("") || "<tr><td colspan=\"4\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const paSystemCrosswalk = arr("department_system_crosswalk");
    $("#parliamentary-system-crosswalk-summary").innerHTML = [
      metric("e-VidhanSabha", "Implemented · July 2025 profile", "54 departments onboarded reported; current 2026 status unverified"),
      metric("No.157 crosswalk", paSystemCrosswalk.length+" / 11 functions", "Existing-system overlap classified; 0 confirmed gaps")
    ].join("");
    $("#parliamentary-system-crosswalk-table").innerHTML = paSystemCrosswalk.map(x => "<tr><td><strong>"+esc(x.schedule_serial+". "+x.hypothesis_id)+"</strong><br>"+esc(x.existing_system_overlap)+"</td><td>"+esc(x.existing_system_evidence)+"</td><td>"+esc(x.uncovered_or_unverified)+"</td><td>"+esc(x.duplicate_automation_gate)+"</td></tr>").join("") || "<tr><td>No records</td></tr>";
    const paAuditUnits = arr("department_auditable_unit_candidates");
    $("#pa-audit-unit-summary").innerHTML = [
      metric("CAG audit-unit snapshot", paAuditUnits.length+" listed units", "CAG AMG-V page last updated 05 Jul 2023"),
      metric("Legal hierarchy", "Not verified", "Audit grouping is not a sanctioned reporting chart")
    ].join("");
    $("#pa-audit-unit-table").innerHTML = paAuditUnits.map(x => "<tr><td><strong>"+esc(x.unit_name)+"</strong><br>"+esc(x.unit_type_candidate)+"</td><td>"+esc(x.ddo_code)+"</td><td>"+esc(x.audit_classification)+" / "+esc(x.ps_directorate_label || "—")+"</td><td>"+esc(x.current_dec_2026_status)+"<br>"+esc(x.interpretation_note)+"</td></tr>").join("") || "<tr><td>No records</td></tr>";
    const msmeWorkflowHypotheses = arr("msme_workflow_hypotheses");
    $("#msme-workflow-summary").innerHTML = [
      metric("Gazette No.110 · Schedule serial 14", "1 policy function", "Startup/incubation state assistance and infrastructure support"),
      metric("Verification state", "0 workflows verified", "Scheme, branch, systems, eligibility and baseline not obtained")
    ].join("");
    $("#msme-workflow-table").innerHTML = msmeWorkflowHypotheses.map(x => "<tr><td><strong>"+esc(x.official_function_hi)+"</strong><br>"+esc(x.official_function_en)+"</td><td>"+esc(x.candidate_workflow_title)+"<br><span class=\"muted\">"+esc(x.existing_process_workflow_state)+"</span></td><td>"+esc((x.candidate_ai_support || []).join(" · "))+"</td><td>"+esc(x.human_decision_requirements)+"<br><strong>"+esc(x.sensitivity_tier)+"</strong></td></tr>").join("") || "<tr><td colspan=\"4\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const statewideCoverage = arr("system_coverage_observations");
    const coverageHeadline = x => (x.metric_values || []).slice(0,2).map(y => y.metric+": "+y.value+" "+y.unit).join(" · ") || "No published metric values";
    $("#statewide-system-coverage-summary").innerHTML = statewideCoverage.map(x => metric(x.system_name, coverageHeadline(x), (x.snapshot_date_precision || x.snapshot_date)+" · "+x.statement_status)).join("");
    const coverageSourceById = new Map(arr("sources").map(x => [x.source_id, x]));
    $("#statewide-system-coverage-table").innerHTML = statewideCoverage.map(x => {
      const source = coverageSourceById.get(x.source_id);
      const metrics = (x.metric_values || []).map(y => "<li>"+esc(y.metric+": "+y.value+" "+y.unit)+"</li>").join("");
      return "<tr><td><button type=\"button\" class=\"record-detail-trigger\" data-detail-type=\"coverage\" data-detail-id=\""+esc(x.observation_id)+"\">"+esc(x.system_name)+"</button><div class='muted'>"+esc(x.snapshot_date)+" · "+esc(x.snapshot_date_precision || "date precision not stated")+"</div><div class='muted'>"+(source ? "<a href='"+esc(source.url)+"' target='_blank' rel='noopener'>"+esc(x.source_id)+"</a>" : esc(x.source_id))+"</div></td><td>"+esc(x.scope)+"</td><td><ul>"+metrics+"</ul></td><td><strong>"+esc(x.statement_status)+"</strong><div class='muted'>"+esc(x.verification_grade)+" · Dec 2026: "+esc(x.current_dec_2026_status)+"</div></td><td>"+esc(x.notes || "No additional caveat recorded.")+"</td></tr>";
    }).join("") || "<tr><td colspan='5' class='empty'>"+t("noRecords")+"</td></tr>";
    const hypotheses = arr("opportunity_hypotheses");
    const hypothesisSummary = data().indore_admin_pilot_summary || {};
    $("#opportunity-hypothesis-summary").innerHTML = [
      metric("Discovery hypotheses", hypotheses.length, "Evidence-linked; not confirmed gaps"),
      metric("Approved opportunities", hypothesisSummary.approved_opportunity_count ?? 0, "No approvals or savings claimed")
    ].join("");
    $("#opportunity-hypothesis-table").innerHTML = hypotheses.map(x => "<tr><td><strong>"+esc(x.title)+"</strong><details><summary>View problem hypothesis, controls and rejection gates</summary><p>"+esc(x.problem_hypothesis)+"</p><p><strong>Existing capability:</strong> "+esc(x.current_system_capability)+"</p><p><strong>Human control:</strong> "+esc(x.human_control)+"</p><p><strong>Metrics to baseline:</strong> "+esc((x.candidate_metrics || []).join(" · "))+"</p><p><strong>Data needed:</strong> "+esc((x.data_requirements || []).join(" · "))+"</p><p><strong>Reject when:</strong> "+esc((x.rejection_conditions || []).join(" · "))+"</p><p><strong>Evidence claims:</strong> "+esc((x.evidence_ids || []).join(" · "))+"</p></details></td><td>"+esc(x.status)+"<br>"+esc(x.verification_status)+"<br>Gap confirmed: no</td><td>"+esc(x.preferred_first_test)+"</td><td>"+esc((x.solution_options || []).map(y=>y.class+": "+y.approach).join(" | "))+"</td></tr>").join("") || "<tr><td colspan=\"4\" class=\"empty\">"+t("noRecords")+"</td></tr>";
    const audit = arr("igod_duplicate_audit")[0] || {};
    $("#igod-duplicate-audit-summary").innerHTML = [
      metric(state.lang === "hi" ? "Normalized exact duplicates" : "Normalized exact duplicates", audit.exact_normalized_duplicate_group_count ?? "—", state.lang === "hi" ? "पहली exact-name जाँच; कानूनी de-duplication नहीं" : "First-pass exact-name check; not legal deduplication"),
      metric(state.lang === "hi" ? "Repeated website domains" : "Repeated website domains", audit.repeated_website_domain_group_count ?? "—", state.lang === "hi" ? "सूचीबद्ध URLs में" : "Across listed URLs"),
      metric(state.lang === "hi" ? "Website URL नहीं" : "No listed website", audit.records_without_listed_website ?? "—", state.lang === "hi" ? "22 records में URL सूचीबद्ध नहीं" : "No URL listed for these records"),
      metric(state.lang === "hi" ? "Relationship review" : "Relationship review", (audit.possible_relationship_reviews || []).length, state.lang === "hi" ? "manual parent/component review" : "Manual parent/component review")
    ].join("");
    $("#igod-relationship-review-table").innerHTML = (audit.possible_relationship_reviews || []).map(x => `<tr><td>${esc((x.labels || [])[0] || "")}</td><td>${esc((x.labels || [])[1] || "")}</td><td>${esc(x.relationship_hypothesis)}</td><td>${esc(x.recommendation)}</td></tr>`).join("") || `<tr><td colspan="4" class="empty">${t("noRecords")}</td></tr>`;
    const categories = arr("igod_category_observations");
    const memberships = arr("igod_directory_memberships");
    const districtCapture = arr("district_directory_candidates").length;
    const divisionCapture = arr("division_directory_candidates").length;
    const igodDistrictNames = categories.find(x => x.category_code === "districts")?.captured_named_entries || 0;
    const igodTotal = memberships.length;
    $("#igod-category-summary").innerHTML = [
      metric("IGOD raw memberships", igodTotal, state.lang === "hi" ? "कानूनी संस्थाओं की संख्या नहीं; directory memberships" : "Not unique legal entities; directory memberships"),
      metric(state.lang === "hi" ? "MP State Portal के जिले" : "MP State Portal districts", `${districtCapture} / 55`, state.lang === "hi" ? "55 नाम capture; वर्तमान कानूनी स्थिति की पुष्टि शेष" : "55 names captured; current legal status validation remains"),
      metric(state.lang === "hi" ? "MP State Portal divisions" : "MP State Portal divisions", `${divisionCapture} / 10`, state.lang === "hi" ? "जिला-to-division mapping अभी unresolved" : "District-to-division mapping unresolved"),
      metric(state.lang === "hi" ? "IGOD जिले (पहला visible group)" : "IGOD districts (first visible group)", `${igodDistrictNames} / 55`, state.lang === "hi" ? "IGOD में पहले 25 names cross-visible; state portal की अलग सूची से पूरक" : "First 25 IGOD names cross-visible; supplemented from state portal")
    ].join("");
    $("#igod-category-table").innerHTML = categories.length ? categories.map(x => `<tr><td>${esc(x.category_label)}</td><td>${esc(x.result_count)}</td><td>${esc(x.captured_named_entries)} / ${esc(x.result_count)}</td><td>${esc(x.page_last_updated)}</td><td>${esc(x.capture_status)}</td></tr>`).join("") : `<tr><td colspan="5" class="empty">${t("noRecords")}</td></tr>`;
    const q = state.query.toLowerCase();
    const p1Queue = data().p1_institution_verification_queue || {};
    const p1Coverage = data().p1_institution_coverage || {};
    const p1Records = p1Queue.records || [];
    const p1CoverageMap = new Map((p1Coverage.records || []).map(x => [x.membership_id,x]));
    const p1Summary = p1Queue.summary || {};
    const p1CoverageSummary = p1Coverage.summary || {};
    $("#p1-institution-queue-summary").innerHTML = [
      metric("P1 institution candidates", p1Summary.p1_candidate_count || p1Records.length, "IGOD directory memberships; not legal entity count"),
      metric("Official websites listed", p1Summary.igod_listed_official_websites || 0, "As listed by IGOD; current operation not verified"),
      metric("Exact entity candidates", p1CoverageSummary.with_exact_entity_candidate || 0, "Unique exact-name matches; review pending"),
      metric("Systems / tenders linked", (p1CoverageSummary.system_observations_linked_to_p1_memberships || 0) + " / " + (p1CoverageSummary.tender_records_linked_to_p1_memberships || 0), "MPERC-backed official-name crosswalk"),
      metric("Alternate official website candidates", p1Summary.alternate_official_website_candidates || 0, "Government directory/document linked; not directly verified"),
      metric("Stale directory lifecycle alerts", p1Summary.mpse_stale_directory_alerts || 0, "MP Stock Exchange 2015 SEBI exit order")
    ].join("");
    const p1Visible = p1Records.filter(x => (state.p1Category === "all" || x.directory_category === state.p1Category) && `${x.display_name} ${x.directory_category} ${x.membership_id} ${x.verification_status}`.toLowerCase().includes(q)).sort((a,b) => {
      const av=state.p1Sort==="category_asc"?a.directory_category:state.p1Sort==="status_asc"?a.verification_status:a.display_name;
      const bv=state.p1Sort==="category_asc"?b.directory_category:state.p1Sort==="status_asc"?b.verification_status:b.display_name;
      return String(av||"").localeCompare(String(bv||""),"en",{sensitivity:"base"}) || String(a.display_name||"").localeCompare(String(b.display_name||""));
    });
    $("#p1-institution-queue-count").textContent = `Showing ${p1Visible.length} of ${p1Records.length} priority candidates. Legal parentage, establishment instruments and organisation charts are not yet verified. System/tender counts appear only where an exact canonical entity-ID link exists.`;
    $("#p1-institution-queue-table").innerHTML = p1Visible.length ? p1Visible.map(x => {
      const c = p1CoverageMap.get(x.membership_id) || {};
      return `<tr><td><strong>${esc(x.display_name)}</strong><div class="muted">${esc(x.membership_id)}</div></td><td>${esc(x.directory_category)}</td><td>${x.official_website_url ? `<a href="${esc(x.official_website_url)}" target="_blank" rel="noopener">Official site ↗</a>` : "Not listed"}</td><td>${x.directory_category_source_url ? `<a href="${esc(x.directory_category_source_url)}" target="_blank" rel="noopener">IGOD listing ↗</a>` : "Not recorded"}</td><td>${esc(x.exact_entity_match_status)}</td><td>${esc(c.system_observation_ids?.length || 0)}</td><td>${esc(c.tender_ids?.length || 0)}</td><td>${[...(x.alternate_official_source_urls || []).map((u,i)=>`<a href="${esc(u)}" target="_blank" rel="noopener">Evidence ${i+1} ↗</a>`),...(x.alternate_official_website_url ? [`<a href="${esc(x.alternate_official_website_url)}" target="_blank" rel="noopener">Alt site candidate ↗</a>`] : []),...(x.lifecycle_review_alert ? ['<span class="badge badge-pending">Lifecycle review</span>'] : [])].join(" · ") || "—"}</td><td>${esc(x.verification_status)}</td></tr>`;
    }).join("") : `<tr><td colspan="8" class="empty">${t("noRecords")}</td></tr>`;
    const membershipCrosswalk = data().igod_membership_entity_crosswalk || {};
    const membershipLinks = new Map((membershipCrosswalk.records || []).map(x => [x.membership_id,x]));
    const membershipRows = memberships.filter(x => (state.igodCategory === "all" || x.directory_category === state.igodCategory) && `${x.display_name} ${x.directory_category} ${x.membership_id} ${x.parent_relationship_status}`.toLowerCase().includes(q)).sort((a,b) => {
      const av=state.igodSort==="category_asc"?a.directory_category:state.igodSort==="parent_asc"?a.parent_relationship_status:a.display_name;
      const bv=state.igodSort==="category_asc"?b.directory_category:state.igodSort==="parent_asc"?b.parent_relationship_status:b.display_name;
      return String(av||"").localeCompare(String(bv||""),"en",{sensitivity:"base"}) || String(a.display_name||"").localeCompare(String(b.display_name||""));
    });
    const mx = membershipCrosswalk.summary || {};
    const relationshipRows = arr("igod_relationship_membership_reconciliation");
    const relationshipStatusCounts = relationshipRows.reduce((out,row) => { out[row.resolution_status]=(out[row.resolution_status]||0)+1; return out; },{});
    const relationshipCountByMembership = new Map();
    for (const row of relationshipRows) { const id=row.linked_membership_id || row.candidate_membership_id; if(id) relationshipCountByMembership.set(id,(relationshipCountByMembership.get(id)||0)+1); }
    $("#igod-membership-crosswalk-summary").innerHTML = [
      metric("Raw IGOD memberships", mx.membership_count || memberships.length, "Directory categories are not legal entity types"),
      metric("Unique exact entity matches", mx.unique_exact_entity_matches || 0, "Name/alias match only; human confirmation pending"),
      metric("No exact entity match", mx.no_exact_entity_match || 0, "Requires evidence-led identity review"),
      metric("With child relationship reconciliation", mx.memberships_with_child_relationship_reconciliation || 0, "Directory parent placement only"),
      metric("Priority identity review queue", mx.reconciliation_priority_counts?.P1 || 0, "P1 offices, boards, statutory bodies and public entities first")
    ].join("");
    $("#igod-membership-table").innerHTML = membershipRows.length ? membershipRows.map(x => {
      const link = membershipLinks.get(x.membership_id);
      const entityText = link?.canonical_entity_id ? link.canonical_entity_id + " · review pending" : link?.entity_match_status === "ambiguous_exact_name_match" ? "Ambiguous exact match" : "No exact entity match";
      const entityStatus = link?.canonical_entity_id ? "Exact name candidate" : link?.entity_match_status === "ambiguous_exact_name_match" ? "Manual resolution" : "Unreconciled";
      return `<tr><td>${esc(x.directory_category)}</td><td>${esc(x.display_name)}</td><td>${x.official_website_url ? `<a href="${esc(x.official_website_url)}" target="_blank" rel="noopener">Website</a>` : "Not listed"}</td><td><div>${esc(entityText)}</div><div class="muted">${esc(entityStatus)}</div></td><td>${esc(x.parent_relationship_status)}<div class="muted">${relationshipCountByMembership.get(x.membership_id)||0} linked IGOD child observations · not legal parentage</div></td></tr>`;
    }).join("") : `<tr><td colspan="5" class="empty">${t("noRecords")}</td></tr>`;
    const identityQueue = data().igod_identity_research_queue || {};
    const identityRecords = identityQueue.records || [];
    const identitySummary = identityQueue.summary || {};
    const priorityRank = {P1:1,P2:2,P3:3};
    const identityRows = identityRecords.filter(x => (state.igodQueuePriority === "all" || x.priority === state.igodQueuePriority) && `${x.display_name} ${x.directory_category} ${x.membership_id} ${x.exact_entity_match_status}`.toLowerCase().includes(q)).sort((a,b) => priorityRank[a.priority]-priorityRank[b.priority] || String(a.display_name).localeCompare(String(b.display_name),"en",{sensitivity:"base"}));
    $("#igod-identity-queue-summary").innerHTML = [
      metric("All IGOD identity reviews", identitySummary.total_memberships || identityRecords.length, "Complete 136-membership review coverage"),
      metric("P1 · highest priority", identitySummary.priority_counts?.P1 || 0, "Administrative units and major institutions"),
      metric("P2 · second priority", identitySummary.priority_counts?.P2 || 0, "Academies, institutions and related records"),
      metric("P3 · third priority", identitySummary.priority_counts?.P3 || 0, "Remaining directory labels"),
      metric("Official websites listed", identitySummary.official_websites_listed || 0, "Listing is not a live-site or identity verification"),
      metric("Legal parentage verified", identitySummary.legal_parentage_verified || 0, "No parentage is inferred from directory placement")
    ].join("");
    $("#igod-identity-queue-table").innerHTML = identityRows.length ? identityRows.map(x => `<tr><td><strong>${esc(x.priority)}</strong><div class="muted">${esc(x.priority_rationale)}</div></td><td><strong>${esc(x.display_name)}</strong><div class="muted">${esc(x.membership_id)}</div></td><td>${esc(x.directory_category)}</td><td>${x.official_website_url ? `<a href="${esc(x.official_website_url)}" target="_blank" rel="noopener">Listed website ↗</a>` : "Not listed"}</td><td>${esc(x.exact_entity_match_status)}<div class="muted">${esc(x.canonical_entity_id || "No canonical link")}</div></td><td>${esc(x.relationship_reconciliation_count)} observations</td><td>${esc(x.verification_status)}</td></tr>`).join("") : `<tr><td colspan="7" class="empty">${t("noRecords")}</td></tr>`;
    const primaryProfiles = data().p1_primary_evidence_profiles?.profiles || [];
    const profileDraftChoices = window.GovAIProfileDpr.collectProfileDraftChoices(data().p1_primary_evidence_profiles);
    $("#p1-primary-evidence-profile-count").textContent = `${primaryProfiles.length} evidence-backed profiles`;
    $("#p1-primary-evidence-profiles").innerHTML = primaryProfiles.map(p => {
      const institution = p.institution || {}, evidence = p.evidence || [], findings = p.audit_findings || [], systems = p.existing_systems || [], hypotheses = p.automation_hypotheses || [], relationships = p.administrative_relationships || [], processes = p.processes || [], procurements = p.technology_procurement || [];
      return `<article class="panel" style="margin:12px 0">\n        <p class="muted">${evidence.length} source records · ${systems.length} system groups · ${processes.length} process surfaces · ${hypotheses.length} AI hypotheses</p>
        <div class="section-head"><div><h3>${esc(institution.display_name)}</h3><p class="panel-sub">${esc(institution.membership_id)} · ${esc(institution.verification_status)}</p></div><span class="badge badge-pending">Partially verified</span></div>
        <p><strong>Administrative relationship:</strong> ${relationships.map(r=>esc(r.parent_name)+" · "+esc(r.status)).join("; ")}</p><p class="muted">${esc(institution.identity_scope)}</p>
        <div class="grid-two"><div><h4>Documented systems</h4><ul>${systems.map(s=>`<li><strong>${esc(s.system_name)}</strong><div class="muted">${esc(s.runtime_status)}</div></li>`).join("")}</ul></div><div><h4>Historical audit findings</h4><ul>${findings.map(f=>`<li><strong>${esc(f.classification || "Finding")}</strong>: ${esc(f.finding)}<div class="muted">${esc(f.period)}</div></li>`).join("")}</ul></div></div>
        <h4>Field-office coverage evidence</h4><ul>${(p.field_office_observations||[]).map(x=>`<li>${esc(x.observation)}<div class="muted">${esc(x.date_observed)} · ${esc(x.classification)}</div></li>`).join("")}</ul>
        <h4>Documented operational processes</h4><ul>${processes.map(x=>`<li><strong>${esc(x.process)}</strong><div class="muted">${esc(x.status)} · ${esc((x.stages||[]).join(" → "))}</div></li>`).join("")}</ul>
        <h4>AI / automation hypotheses · not owner validated</h4><ul>${hypotheses.map((x,i)=>{ const item=profileDraftChoices.find(r=>r.profileId===p.profile_id&&r.ordinal===i+1); return `<li><strong>${esc(x.hypothesis)}</strong><div class="muted">${esc(x.status)}</div>${item?.eligible ? `<button type="button" class="btn" data-profile-dpr="${esc(item.id)}">${state.lang==="hi"?"स्रोत-आधारित DPR मसौदा खोलें":"Open source-linked DPR draft"}</button>` : `<div class="muted">${state.lang==="hi"?"मसौदा रोका: स्रोत सत्यापन/कड़ी आवश्यक":"Draft held: evidence validation/link required"}${item?.missingRefs?.length?": "+esc(item.missingRefs.join(", ")):""}</div>`}</li>`;}).join("")}</ul>
        <h4>Technology procurement history / references</h4><ul>${procurements.map(x=>`<li><strong>${esc(x.document)}</strong><div class="muted">${esc(x.tender_reference || "")} · ${esc(x.tender_id || "")} · ${esc(x.status)} · ${esc(x.notes)}</div><div class="muted">Published: ${esc(x.published || "Not recorded")} · Bid close: ${esc(x.bid_submission_end || "Not recorded")}</div></li>`).join("")}</ul>
        <h4>Evidence references</h4><ul>${evidence.map(e=>`<li><a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.title)}</a><div class="muted">${esc(e.publisher)} · ${esc(e.locator)}</div></li>`).join("")}</ul>
        <p class="muted">Legal parentage verified: ${p.legal_parentage_verified ? "Yes" : "No"} · Current system runtime verified: ${p.current_operational_status_verified ? "Yes" : "No"} · Owner validation: ${p.owner_validated ? "Yes" : "No"}. Research findings and hypotheses only.</p></article>`;
    }).join("") || '<p class="muted">No primary-evidence profiles available yet.</p>';
    const coverageData = data().entity_coverage || {};
    const coverageRows = coverageData.records || [];
    const coverageSummary = coverageData.summary || {};
    $("#entity-coverage-summary").innerHTML = [
      metric("Canonical entity records", coverageSummary.entity_count || coverageRows.length, "Not a certified complete institution universe"),
      metric("Entities with linked sources", coverageSummary.entities_with_sources || 0, "Exact source / evidence relationships"),
      metric("Entities with system observations", coverageSummary.entities_with_systems || 0, "Public system evidence only"),
      metric("Entities with tender records", coverageSummary.entities_with_tenders || 0, "Issuer-linked procurement candidates"),
      metric("Schedule crosswalk", (coverageSummary.entities_with_department_schedule_crosswalk || 0) + " / " + (coverageSummary.by_entity_type?.department || 0), "Department candidates; legal master still unresolved"),
      metric("IGOD profiles directly reviewed", (coverageSummary.department_profiles_directly_reviewed || 0) + " / " + (coverageSummary.department_profile_queue_count || 0), "Profile ID resolution is not direct profile verification")
    ].join("");
    const visibleCoverage = coverageRows.filter(x => {
      const text = [x.name,x.name_hi,x.entity_id,x.entity_type,x.record_status,x.verification_status,x.igod_profile_status].join(" ").toLowerCase();
      return text.includes(state.query) && (state.entityType === "all" || x.entity_type === state.entityType);
    });
    $("#entity-coverage-table").innerHTML = visibleCoverage.length ? visibleCoverage.map(x => `<tr><td><strong>${esc(x.name_hi || x.name)}</strong><div class="muted">${esc(x.entity_id)}</div></td><td>${esc(x.entity_type)}</td><td>${esc(x.source_link_count)}</td><td>${esc(x.system_count)}</td><td>${esc(x.tender_count)}</td><td>${esc(x.schedule_reconciliation_status)}</td><td>${esc(x.igod_profile_status)}</td></tr>`).join("") : `<tr><td colspan="7" class="empty">${t("noRecords")}</td></tr>`;
    $("#entity-coverage-result-count").textContent = `Showing ${visibleCoverage.length} of ${coverageRows.length} canonical entity coverage records. Missing links mean not yet reconciled, not non-existence.`;

        const rows = [...arr("departments"), ...arr("entities")].filter(x => {
      const text = `${x.name || ""} ${x.name_hi || ""} ${(x.aliases || []).join(" ")}`.toLowerCase();
      return text.includes(q) && (state.entityType === "all" || x.entity_type === state.entityType);
    });
    $("#entity-table").innerHTML = rows.length ? rows.map(x => `<tr><td><button type="button" class="record-detail-trigger" data-detail-type="entity" data-detail-id="${esc(x.entity_id)}">${esc(x.name_hi || x.name)}</button></td><td>${esc(x.entity_type || "department")}</td><td>${badge(x.classification_status || x.record_status || x.verification_status)}</td><td>${esc(x.last_reviewed_at || "")}</td></tr>`).join("") : `<tr><td colspan="4" class="empty">${t("noRecords")}</td></tr>`;
    initEnhancedTables();
  }

  let observedRowsHTML=null;
  function renderOfficialListObservation(){
    const ui=window.GovAIOfficialListObservation, panel=$("#tender-official-list-panel");
    if(!ui||!panel)return;
    const hi=state.lang==="hi", L=(h,e)=>hi?h:e;
    const scope=$("#tender-official-list-scope"),q=$("#tender-official-list-query");
    const receipt=data().tender_official_list_observation, result=ui.render(receipt,Date.now(),state.lang,scope.value,q.value);
    panel.hidden=false;
    $("#tender-official-list-summary").textContent=result.summary;
    scope.hidden=q.hidden=!result.available;
    if(!result.available){$("#tender-official-list-note").textContent=L("दिनांकित सूची-साक्ष्य लोड या सत्यापित नहीं हुआ। नई खोज अथवा शून्य टेंडर का दावा नहीं।","Dated list evidence failed to load or validate. No new discovery or zero-tender claim.");$("#tender-official-list-metadata").textContent="";$("#tender-official-list-rows").replaceChildren();observedRowsHTML=null;return;}
    const labels={it:L("शीर्षक-आधारित IT उम्मीदवार","Title-based IT candidates"),ot:L("औद्योगिक OT दायरा समीक्षा","Industrial OT scope review"),all:L("देखी गई सभी खरीद श्रेणियाँ","All observed procurement categories")};
    [...scope.options].forEach(x=>x.textContent=labels[x.value]+" ("+(x.value==="all"?result.total:result.counts[x.value])+")");
    scope.setAttribute("aria-label",L("देखी हुई सूची की श्रेणी","Observed list category"));
    q.placeholder=L("देखी हुई सूची में शीर्षक, नंबर, संस्था खोजें","Search observed title, reference, issuer");q.setAttribute("aria-label",q.placeholder);
    $("#tender-official-list-note").textContent=L("28 दिसंबर 2026 IST की MPPGCL / NIC CPPP ePublishing सूची के 3 पृष्ठ (20+20+10) का मैन्युअल अवलोकन। यह MP की पूरी सूची नहीं; वर्तमान बोली, संशोधन, रद्दीकरण, आवंटन और पात्रता सत्यापित नहीं। कैननिकल 20 अथवा डेटाबेस सूची में न जोड़ें।","Manual observation of 3 MPPGCL / NIC CPPP ePublishing list pages (20+20+10), 28 Dec 2026 IST. Not all MP. Current submission, amendments, cancellations, awards and eligibility not verified. Do not add to canonical 20 or database list.");
    $("#tender-official-list-metadata").textContent=L("दिख रहे: ","Showing: ")+result.shown+" / "+result.total+" · "+L("हाल का सूची अवलोकन (≤12 घंटे, दर्ज समय-सीमा बाकी): ","Recent list observations (≤12 hours, listed deadline ahead): ")+result.counts.fresh+" · "+L("दर्ज समय-सीमा बीती: ","Listed deadline elapsed: ")+result.counts.elapsed+" · "+L("पुराने अवलोकन: ","Stale observations: ")+result.counts.stale+" · "+L("समय समीक्षा: ","Time hold: ")+result.counts.hold+" · "+L("EMD 0 दर्ज: 3; अज्ञात: 47। पूर्ण पात्रता सत्यापित: 0।","Recorded EMD 0: 3; unknown: 47. Fully verified eligibility: 0.");
    if(observedRowsHTML!==result.html){$("#tender-official-list-rows").innerHTML=result.html;observedRowsHTML=result.html;}
  }

  function renderTenders() {
    const allTenders = arr("tenders");
    const now=Date.now(), projections=projectCurrentTenders(allTenders,now);
    const hi=state.lang==="hi", L=(a,b)=>hi?a:b;
    const counts={active:0,archive:0,review:0}; projections.forEach(p=>counts[p.group]++);
    const viewCopy=state.lang==="hi"?["आज सत्यापित सक्रिय","इतिहास / अंतिम स्थितियाँ","अज्ञात / समीक्षा"]:["Verified active today","History / terminal evidence","Unknown / review"];
    if(!Object.hasOwn(counts,state.tenderStatus))state.tenderStatus="active";
    $("#tender-status").innerHTML=["active","archive","review"].map((v,i)=>`<option value="${v}">${esc(viewCopy[i])} (${counts[v]})</option>`).join("");
    $("#tender-status").value=state.tenderStatus;
    $("#tender-status").setAttribute("aria-label",state.lang==="hi"?"टेंडर स्थिति दृश्य":"Tender lifecycle view");
    $("#tender-projection-status").textContent=state.lang==="hi"?`भारत समय ${window.GovAITenderView.istDate(now)} · ज्ञात सत्यापित सक्रिय ${counts.active} · इतिहास ${counts.archive} · समीक्षा ${counts.review} · सार्वजनिक snapshot ${allTenders.length}; राज्यव्यापी पूर्णता या लाइव स्रोत जाँच का दावा नहीं।`:`India date ${window.GovAITenderView.istDate(now)} · known verified active ${counts.active} · history ${counts.archive} · review ${counts.review} · public snapshot ${allTenders.length}; not complete statewide coverage or a live source check.`;
    const livePanel=$("#live-tender-candidate-panel");
    livePanel.querySelector("summary").textContent=state.lang==="hi"?"डेटाबेस उम्मीदवार समीक्षा (सत्यापित सक्रिय नहीं)":"Database candidate registry (not verified active)";
    livePanel.hidden=state.tenderStatus!=="review";
    if(livePanel.hidden){livePanel.open=false;liveRequestGeneration.tender++;liveDetailRecords.tender.clear();}

    const entityRows = [...arr("departments"), ...arr("entities")];
    const entityById = new Map(entityRows.map(x => [x.entity_id, x]));
    const ui=window.GovAITenderView, unknown=ui.unknown;
    const unk=hi?"अज्ञात / अप्राप्त":"Unknown / not obtained";
    const contextData={entities:arr("entities"),departments:arr("departments"),sources:arr("sources"),claims:arr("evidence_claims"),districts:arr("district_directory_candidates")};
    const contexts=new Map(allTenders.map(x=>[x,ui.context(x,contextData)]));
    const label=x=>hi?(x?.name_hi||x?.name||x?.name_en||x?.display_name):(x?.name_en||x?.name||x?.display_name||x?.name_hi);
    const selectFilter=(id,key,entries,allLabel)=>{const node=$(id),options=new Map(entries);node.innerHTML='<option value="all">'+esc(allLabel)+'</option>'+[...options].map(([v,l])=>'<option value="'+esc(v)+'">'+esc(l)+'</option>').join('');if(!options.has(state[key]))state[key]="all";node.value=state[key];node.setAttribute("aria-label",allLabel);};
    selectFilter("#tender-type","tenderType",[[unknown,unk],...[...new Set(entityRows.map(x=>x.entity_type).filter(Boolean))].sort().map(v=>[v,v])],hi?"संस्था प्रकार (registry)":"Institution type (registry)");
    selectFilter("#tender-district","tenderDistrict",[[unknown,unk],...contextData.districts.map(x=>[x.district_candidate_id,label(x)])],hi?"जिला (स्रोत लिंक)":"District (linked evidence)");
    selectFilter("#tender-source","tenderSource",[[unknown,unk],...contextData.sources.filter(x=>allTenders.some(t=>t.source_id===x.source_id)).map(x=>[x.source_id,x.title])],hi?"दर्ज स्रोत":"Recorded source");
    const taxonomy = arr("tender_taxonomy");
    const categoryById = new Map(taxonomy.map(x => [x.category_id, x]));
    const lanes=new Map(allTenders.map(x=>[x,ui.reviewLane(x,categoryById)]));
    const reviewRows=allTenders.filter(x=>projections.get(x.tender_id)?.group==="review");
    const techCount=reviewRows.filter(x=>lanes.get(x)==="technology").length;
    const scopeCount=reviewRows.length-techCount;
    if(!["technology","scope","all"].includes(state.tenderReviewScope))state.tenderReviewScope="technology";
    const sourceRows = arr("sources").filter(x => x.source_type === "official_procurement_portal" || /tender|procurement/i.test(x.source_id || ""));
    const enabledSources = sourceRows.filter(x => x.enabled === true && x.terms_review_status === "approved").length;
    const totalEnabled=contextData.sources.filter(x=>x.enabled===true&&x.terms_review_status==="approved").length;
    const loaded=window.GOVAI.completedAt&&window.GOVAI.loadedCount===window.GOVAI.totalCount;
    const sourceLoaded=loaded||window.GOVAI.datasetStatus?.sources?.status==="loaded";
    $("#tender-title").textContent=L("मध्यप्रदेश तकनीकी टेंडर","MP Tender Intelligence");
    $("#tender-eyebrow").textContent=L("टेंडर की जानकारी","PROCUREMENT INTELLIGENCE");
    $("#tender-intro").textContent=L("IT, AI, ऑटोमेशन और तकनीकी खरीद के दर्ज रिकॉर्ड। खुली बोली की पुष्टि केवल वर्तमान आधिकारिक प्रमाण से।","Recorded IT, AI, automation and technology procurement. Current official evidence alone confirms an open bid.");
    $("#tender-availability").textContent=(loaded?L("शोध डेटा लोड है। ","Research data loaded. "):L("शोध डेटा लोड अधूरा है। ","Research data load is incomplete. ")) + (!sourceLoaded?L("स्रोत सूची लोड नहीं हुई; नई खोज की स्थिति अज्ञात है।","Source registry did not load; current discovery availability is unknown."):enabledSources===0?L("आज की नई आधिकारिक टेंडर खोज अभी चालू नहीं है (सक्षम टेंडर स्रोत 0)।","Current official tender discovery is not running (0 approved enabled tender sources)."):L("कुछ स्रोत सक्षम हैं; इस पृष्ठ से आज की खोज पूर्ण होने की पुष्टि नहीं है।","Some sources are enabled; this page does not prove today's discovery is complete.")) + " " + L("शून्य सत्यापित सक्रिय का मतलब प्रदेश में शून्य टेंडर नहीं है।","Zero verified active does not mean zero tenders statewide.");
    $("#tender-monitor-summary").textContent=L("टेंडर स्रोतों की स्थिति","Tender source monitoring");
    $("#tender-counts").innerHTML=[["active",viewCopy[0]],["archive",viewCopy[1]],["review",viewCopy[2]]].map(([k,l])=>'<button type="button" class="metric-card tender-lifecycle-button" data-tender-local-group="'+k+'" aria-pressed="'+String(state.tenderStatus===k)+'"><div class="metric-label">'+esc(l)+'</div><div class="metric-value">'+counts[k]+'</div><div class="metric-note">'+esc(L("दर्ज सार्वजनिक रिकॉर्ड","Public snapshot records"))+'</div></button>').join("")+metric(L("स्रोत सूची (सभी विषय)","Source registry (all topics)"),sourceLoaded?contextData.sources.length:"—",sourceLoaded?totalEnabled+" "+L("स्वीकृत सक्षम","approved enabled"):L("लोड अप्राप्त","Load unavailable"));
    const reviewSelect=$("#tender-review-scope");
    $("#tender-review-lanes").hidden=state.tenderStatus!=="review";
    $("#tender-review-scope-label").textContent=L("समीक्षा की श्रेणी","Review category");
    reviewSelect.innerHTML=[["technology",L("तकनीकी श्रेणी दर्ज, स्थिति अपुष्ट","Recorded technology category, status unverified")+" ("+techCount+")"],["scope",L("गैर-तकनीकी / दायरा पुष्टि लंबित","Non-technology / scope review")+" ("+scopeCount+")"],["all",L("सभी समीक्षा रिकॉर्ड","All review records")+" ("+reviewRows.length+")"]].map(([v,l])=>'<option value="'+v+'">'+esc(l)+'</option>').join("");
    reviewSelect.value=state.tenderReviewScope;
    $("#tender-review-note").textContent=L("तकनीकी श्रेणी दर्ज होने का अर्थ पात्रता या खुली बोली का सत्यापन नहीं है।","A recorded technology category does not verify eligibility or open submission.");
    $("#tender-native-note").textContent=L("यह डेटाबेस की अलग समीक्षा सूची है; सार्वजनिक रिकॉर्ड की गिनती में इसकी संख्या न जोड़ें।","Separate database review list; do not add its count to the public snapshot.");
    $("#tender-full-table-label").textContent=L("सभी विवरण सहित तुलना तालिका","Full comparison table (all detail fields)");
    $("#tender-bottom-note").textContent=L("अज्ञात का अर्थ शून्य नहीं। आधिकारिक स्थिति, संशोधन और पात्रता पुनः जाँचें; निविदा प्रकाशन खरीद या प्रस्ताव की अनुमति नहीं है।","Unknown is not zero. Recheck official status, corrigenda and eligibility; a notice is not procurement authority or an invitation for unsolicited proposals.");
    $("#live-tender-search").placeholder=L("डेटाबेस शीर्षक, नंबर, संस्था खोजें","Search database title, reference, issuer");
    $("#live-tender-search").setAttribute("aria-label",$("#live-tender-search").placeholder);
    const localizeOptions=(id,map,aria)=>{const select=$(id);[...select.options].forEach(o=>{if(map[o.value])o.textContent=map[o.value]});select.setAttribute("aria-label",aria);};
    localizeOptions("#live-tender-status",{all:L("सभी दर्ज स्थितियाँ","All recorded states"),unknown:L("अज्ञात","Unknown"),open:L("दर्ज खुली (सत्यापित नहीं)","Recorded open (not verified)"),closed:L("दर्ज बंद","Recorded closed"),cancelled:L("दर्ज रद्द","Recorded cancelled"),awarded:L("दर्ज आवंटन","Recorded awarded")},L("डेटाबेस में दर्ज स्थिति","Database recorded status"));
    localizeOptions("#live-tender-sort",{recent:L("हाल की जाँच","Recently verified"),title_asc:L("शीर्षक A से Z","Title A to Z"),title_desc:L("शीर्षक Z से A","Title Z to A"),deadline_asc:L("दर्ज समय-सीमा पहले","Recorded deadline earliest"),deadline_desc:L("दर्ज समय-सीमा बाद में","Recorded deadline latest"),issuer_asc:L("जारी संस्था A से Z","Issuer A to Z"),status_asc:L("दर्ज स्थिति","Recorded status")},L("डेटाबेस रिकॉर्ड क्रम","Sort database records"));
    $("#live-tender-refresh").textContent=L("डेटाबेस फिर पढ़ें","Refresh database records");
    $("#tender-search").placeholder=L("शीर्षक, नंबर, संस्था या तकनीक खोजें","Search title, reference, issuer or technology");
    $("#tender-search").setAttribute("aria-label",$("#tender-search").placeholder);
    $("#tender-reset").textContent=L("फ़िल्टर हटाएँ (वर्तमान दृश्य रखें)","Clear filters (keep current view)");
    const head=["टेंडर / संदर्भ","जारी संस्था","तकनीकी श्रेणी","दर्ज दिनांक / समय-सीमा","स्थिति","EMD / पात्रता","स्रोत / दस्तावेज़"];
    const headEn=["Tender / reference","Issuing organisation","Technology category","Recorded dates / deadlines","Lifecycle","EMD / eligibility","Source / documents"];
    $("#tender-decision-scroll").querySelectorAll("th").forEach((th,i)=>th.textContent=(hi?head:headEn)[i]);
    const sourceHealth = $("#tender-source-health");
    if (sourceHealth) {
      sourceHealth.innerHTML = sourceRows.length
        ? sourceRows.map(x => {
            const status = x.enabled === true && x.terms_review_status === "approved"
              ? (state.lang === "hi" ? "मॉनिटरिंग सक्षम" : "Monitoring enabled")
              : (state.lang === "hi" ? "अनुमति/शर्त समीक्षा लंबित" : "Access/terms review pending");
            return `<div class="health-line"><span>${esc(x.title)} · ${esc(x.publisher)}</span><strong>${esc(status)}</strong></div>`;
          }).join("") + `<div class="muted">${state.lang === "hi" ? "सक्रिय स्वीकृत स्रोत" : "Approved enabled sources"}: ${enabledSources} / ${sourceRows.length}. ${state.lang === "hi" ? "जब तक source-specific access/terms review पूरा नहीं होता, कोई automatic daily fetch नहीं चलेगा।" : "No automatic daily fetch runs until source-specific access/terms review is complete."}</div>`
        : `<div class="muted">${state.lang === "hi" ? "अभी कोई procurement source registry में दर्ज नहीं है।" : "No procurement sources are registered yet."}</div>`;
    }

    const issuerOptions = [...new Map(allTenders.map(x => {
      const rawName = x.issuer_name_as_published || x.issuing_entity_name || "Unresolved issuer";
      const key = x.issuing_entity_id || `raw:${rawName.toLowerCase()}`;
      const entity = x.issuing_entity_id ? entityById.get(x.issuing_entity_id) : null;
      return [key, { key, label: entity ? label(entity) : rawName }];
    })).values()];
    const issuerRegistry=new Map(issuerOptions.map(x=>[x.key,x]));
    issuerRegistry.set(unknown,{key:unknown,label:hi?"असंबद्ध / अपुष्ट जारीकर्ता":"Unmapped / unresolved issuer"});
    entityById.forEach((entity,key)=>{if(!issuerRegistry.has(key))issuerRegistry.set(key,{key,label:label(entity)||key});});
    const currentGroupRows=allTenders.filter(x=>projections.get(x.tender_id)?.group===state.tenderStatus&&(state.tenderStatus!=="review"||state.tenderReviewScope==="all"||lanes.get(x)===state.tenderReviewScope));
    const issuerCount=new Map();currentGroupRows.forEach(x=>{const k=x.issuing_entity_id||`raw:${(x.issuer_name_as_published||x.issuing_entity_name||"Unresolved issuer").toLowerCase()}`;issuerCount.set(k,(issuerCount.get(k)||0)+1);});
    issuerCount.set(unknown,currentGroupRows.filter(x=>!contexts.get(x).issuer).length);
    issuerOptions.splice(0,issuerOptions.length,...[...issuerRegistry.values()].sort((a,b)=>a.label.localeCompare(b.label)));
    $("#tender-issuer").innerHTML = `<option value="all">${state.lang === "hi" ? "सभी विभाग / संगठन" : "All departments / organisations"}</option>` +
      issuerOptions.map(x => `<option value="${esc(x.key)}">${esc(x.label)} (${issuerCount.get(x.key)||0})</option>`).join("");
    $("#tender-issuer").setAttribute("aria-label",L("जारी संस्था (चुने दृश्य की संख्या)","Issuer (counts in selected view)"));
    if (!issuerOptions.some(x => x.key === state.tenderIssuer)) state.tenderIssuer = "all";
    $("#tender-issuer").value = state.tenderIssuer;

    $("#tender-category").innerHTML = `<option value="all">${state.lang === "hi" ? "सभी तकनीकी श्रेणियाँ" : "All technology categories"}</option>` +
      taxonomy.map(x => `<option value="${esc(x.category_id)}">${esc(state.lang === "hi" ? x.label_hi : x.label_en)}</option>`).join("");
    if (state.tenderCategory !== "all" && !categoryById.has(state.tenderCategory)) state.tenderCategory = "all";
    $("#tender-category").value = state.tenderCategory;
    $("#tender-category").setAttribute("aria-label",L("तकनीकी श्रेणी","Technology category"));

    const q = state.tenderQuery.toLowerCase().trim();
    const exactIdQuery = q !== "" && allTenders.some(x => String(x.tender_id || "").toLowerCase() === q);
    const rows = allTenders.filter(x => {
      const entity = x.issuing_entity_id ? entityById.get(x.issuing_entity_id) : null;
      const issuerName = entity ? (entity.name_hi || entity.name) : (x.issuer_name_as_published || x.issuing_entity_name || "");
      const categoryNames = (x.category || []).map(id => {
        const category = categoryById.get(id);
        return category ? `${category.label_en} ${category.label_hi} ` : id;
      }).join(" ");
      const ctx=contexts.get(x);
      const searchable = [x.tender_id,x.title,x.description,x.reference_number,issuerName,x.issuer_name_as_published,categoryNames,ctx?.issuer?.name,ctx?.issuer?.name_hi,ctx?.source?.title,ctx?.district?.name_hi,ctx?.district?.name_en].filter(Boolean).join(" ").toLowerCase();
      const issuerKey = x.issuing_entity_id || `raw:${(x.issuer_name_as_published || x.issuing_entity_name || "Unresolved issuer").toLowerCase()}`;
      return (exactIdQuery ? String(x.tender_id || "").toLowerCase() === q : searchable.includes(q))
        && (projections.get(x.tender_id)?.group === state.tenderStatus)
        && (state.tenderStatus!=="review"||state.tenderReviewScope==="all"||lanes.get(x)===state.tenderReviewScope)
        && (state.tenderIssuer === "all" || issuerKey === state.tenderIssuer || (state.tenderIssuer===unknown&&!ctx.issuer))
        && (state.tenderCategory === "all" || (x.category || []).includes(state.tenderCategory))
        && ui.matchesFilter(ctx.type,state.tenderType) && ui.matchesFilter(ctx.district?.district_candidate_id||unknown,state.tenderDistrict) && ui.matchesFilter(ctx.source?.source_id||unknown,state.tenderSource);
    });

    $("#tender-filter-count").textContent=(hi?"दिख रहे रिकॉर्ड: ":"Showing records: ")+rows.length+" / "+currentGroupRows.length+" · "+(hi?"जारी संस्था/जिला की अस्पष्टता अलग है":"Unresolved issuer/district remains distinct");
    $("#tender-compact-list").innerHTML=rows.map(x=>{
      const ctx=contexts.get(x),projection=projections.get(x.tender_id);
      const field=(k,v)=>'<div class="decision-field"><span>'+esc(k)+'</span><strong>'+esc(v??unk)+'</strong></div>';
      const dl=x.revised_deadline||x.original_deadline;
      const emd=ctx.amount===null?unk:ctx.amount.toLocaleString("en-IN")+" "+(ctx.currency||L("(मुद्रा अपुष्ट)","(currency unverified)"));
      const doc=ctx.sourceUrl?'<a href="'+esc(ctx.sourceUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(ctx.officialUrl?L("दर्ज आधिकारिक स्रोत","Recorded official source"):L("द्वितीयक / अपुष्ट स्रोत","Secondary / unverified source"))+'</a>':'';
      return '<article class="tender-compact-card"><h4><button type="button" class="record-detail-trigger" data-detail-type="tender" data-detail-id="'+esc(x.tender_id)+'">'+esc(x.title)+'</button></h4><p class="muted">'+esc(x.reference_number||x.tender_id)+' · '+esc(label(ctx.issuer)||x.issuer_name_as_published||x.issuing_entity_name||unk)+'</p><p>'+esc(lifecycleReason(projection))+'</p><div class="tender-compact-fields">'+field(L("दर्ज समय-सीमा (वर्तमान नहीं)","Recorded deadline (not current proof)"),ui.displayClock(dl,state.lang))+field("EMD",emd)+'</div><details><summary>'+esc(L("दिनांक, पात्रता और स्रोत","Dates, eligibility and sources"))+'</summary>'+field(L("प्रकाशन","Released"),ui.displayClock(x.publish_date,state.lang))+field(L("मूल बोली जमा","Original submission"),ui.displayClock(x.original_deadline,state.lang))+field(L("संशोधित बोली जमा","Revised submission"),ui.displayClock(x.revised_deadline,state.lang))+field(L("अंतिम जाँच","Last check"),ui.displayClock(projection?.checked||x.status_checked_at||x.last_verified_at,state.lang))+field(L("पात्रता","Eligibility"),ctx.eligibility)+doc+'</details></article>';
    }).join("");
    $("#tender-table").innerHTML = rows.length ? rows.map(x => {
      const categories = (x.category || []).map(id => {
        const category = categoryById.get(id);
        return esc(category ? (state.lang === "hi" ? category.label_hi : category.label_en) : id);
      }).join(", ") || (state.lang === "hi" ? "श्रेणी समीक्षा लंबित" : "Classification pending");
      const projection=projections.get(x.tender_id);
      const ctx=contexts.get(x), L=(a,b)=>hi?a:b;
      const field=(name,val)=>'<div class="decision-field"><span>'+esc(name)+'</span><strong>'+esc(val||unk)+'</strong></div>';
      const date=(name,val)=>field(name,ui.displayClock(val,state.lang));
      const link=(url,name)=>url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+'</a>':esc(unk);
      const issuerLabel=label(ctx.issuer)||x.issuer_name_as_published||x.issuing_entity_name||unk;
      const emd=ctx.amount===null?unk:String(ctx.amount.toLocaleString("en-IN"))+" "+(ctx.currency||L("(मुद्रा अपुष्ट)","(currency unverified)"));
      const sourceNote=ctx.source?.title||unk;
      const docs=ctx.documents.length?ctx.documents.map((u,i)=>link(u,L("दर्ज दस्तावेज़","Recorded document")+" "+(i+1))).join("<br>"):L("दस्तावेज़ अप्राप्त","Document not obtained");
      const claim=ctx.currencyClaim?'<button type="button" class="record-detail-trigger" data-detail-type="claim" data-detail-id="'+esc(ctx.currencyClaim)+'">'+esc(L("EMD मुद्रा साक्ष्य","EMD currency evidence"))+'</button>':"";
      return `<tr><td><button type="button" class="record-detail-trigger" data-detail-type="tender" data-detail-id="${esc(x.tender_id)}">${esc(x.title)}</button><div class="muted">${esc(x.tender_id)} · ${esc(x.reference_number||unk)}</div><p class="decision-brief">${esc(x.description||unk)}</p></td><td>${esc(issuerLabel)}<div class="muted">${esc(x.issuer_resolution_status||unk)}</div>${field(L("दर्ज संस्था प्रकार","Registry institution type"),ctx.type===unknown?null:ctx.type)}${field(L("विभाग (स्रोत कड़ी)","Department (linked)"),label(ctx.department)||null)+field(L("मंत्रालय","Ministry"),ctx.ministry)}${field(L("जिला (स्रोत कड़ी)","District (linked evidence)"),label(ctx.district)||null)}</td><td>${categories}</td><td>${date(L("प्रकाशन","Released"),x.publish_date)}${date(L("मूल बोली जमा","Original submission"),x.original_deadline)}${date(L("संशोधित बोली जमा","Revised submission"),x.revised_deadline)}${date(L("पूर्व-बोली","Pre-bid"),x.pre_bid_date)}${date(L("स्पष्टीकरण","Clarification"),x.clarification_deadline)}${date(L("बोली खोलना","Bid opening"),x.bid_opening_date)}${field(L("हार्डकॉपी","Hardcopy"),null)}</td><td>${badge(projection?.group||"review")}<div>${esc(lifecycleReason(projection))}</div>${field(L("दर्ज स्थिति (वर्तमान पुष्टि नहीं)","Recorded status (not current proof)"),x.current_status)}${date(L("अंतिम जाँच","Last check"),projection?.checked||x.status_checked_at||x.last_verified_at)}</td><td>${field("EMD",emd)}${claim}${field(L("पात्रता मानदंड","Eligibility criteria"),ctx.eligibility)}<small>${esc(L("मूल दस्तावेज़ से पुनः जाँचें","Recheck original document"))}</small></td><td>${link(ctx.portalUrl,ctx.portalGeneric?L("सामान्य पोर्टल (निविदा की सीधी कड़ी नहीं)","General portal (not exact tender link)"):L("दर्ज निविदा / पोर्टल संदर्भ","Recorded tender / portal reference"))}<div>${link(ctx.sourceUrl,ctx.officialUrl?L("संबद्ध आधिकारिक साक्ष्य स्रोत","Linked official evidence source"):L("संबद्ध द्वितीयक / अपुष्ट साक्ष्य","Linked secondary / unverified evidence"))}</div><div class="muted">${esc(sourceNote)}</div><div>${docs}</div><small>${esc(L("दर्ज कड़ी; उपलब्धता की नई जाँच नहीं","Recorded link; availability not rechecked"))}</small></td></tr>`;

    }).join("") : `<tr><td colspan="7" class="empty">${state.tenderStatus==="active"?(state.lang==="hi"?"कोई मिला हुआ सत्यापित सक्रिय रिकॉर्ड नहीं":"No matching verified active record"):t("noRecords")}<div class="muted">${state.lang === "hi" ? "खाली सूची का अर्थ राज्य में कोई टेंडर नहीं होना नहीं है। नवीनतम आधिकारिक जाँच के बिना खुला नहीं माना जाता।" : "An empty list does not mean no statewide tenders exist. Without a current official check, a bid is not treated as open."}</div></td></tr>`;
    const overlayRenderer=window.GovAITenderIssuerNoticeReview;
    if(overlayRenderer&&typeof data==="function"){
      const panel=$("#issuer-notice-review-panel");
      if(panel){const result=overlayRenderer.render(data().tender_issuer_notice_review_overlay,state.lang);const wasHidden=panel.hidden;panel.hidden=state.tenderStatus!=="review"||result.count===0;if(panel.hidden)panel.open=false;else if(wasHidden)panel.open=true;$("#issuer-notice-review-summary").textContent=result.summary;$("#issuer-notice-review-body").innerHTML=result.html;const shortcut=$("#tender-review-shortcut");shortcut.hidden=!result.count||state.tenderStatus==="review";shortcut.innerHTML=shortcut.hidden?"":esc(L("अलग मूल जारीकर्ता सूचनाएँ: ","Separate original issuer notices: "))+result.count+" · "+esc(L("वर्तमान खुली स्थिति अपुष्ट। ","Current open status unverified. "))+'<button type="button" class="btn" data-tender-local-group="review">'+esc(L("समीक्षा और मूल दस्तावेज़ देखें","See review and original documents"))+'</button>'; }
    }
    if(window.GovAIOfficialListObservation)renderOfficialListObservation();
    initEnhancedTables();
  }

  function renderOpportunities() {
    const entityRows = [...arr("departments"), ...arr("entities")];
    const entityById = new Map(entityRows.map(x => [x.entity_id, x]));
    const districts = new Map(arr("district_directory_candidates").map(x => [x.district_candidate_id, x]));
    const hypotheses = [];

    arr("opportunity_hypotheses").forEach(x => {
      const district = districts.get(x.district_candidate_id);
      hypotheses.push({
        id: x.hypothesis_id, scopeKey: x.district_candidate_id || "indore",
        scopeLabel: x.entity_scope || (district && (district.name_en || district.display_name)) || "Indore district candidate",
        title: x.title, problem: x.problem_hypothesis, existing: x.current_system_capability,
        candidateSupport: (x.solution_options || []).map(v => `${v.class || "Option"}: ${v.approach || ""}`),
        firstTest: x.preferred_first_test, nextAction: x.notes || "",
        human: x.human_control, dataNeeds: x.data_requirements || [], metrics: x.candidate_metrics || [],
        evidenceIds: x.evidence_ids || [], sourceIds: x.source_ids || [], evidenceGrade: x.evidence_grade || "Not graded",
        status: x.status || "discovery_hypothesis_only", gapConfirmed: x.workflow_gap_confirmed === true,
        kind: "District process hypothesis"
      });
    });

    arr("department_workflow_hypotheses").forEach(x => {
      const entity = entityById.get(x.department_entity_id);
      hypotheses.push({
        id: x.hypothesis_id, scopeKey: x.department_entity_id || "unresolved",
        scopeLabel: entity ? (entity.name_hi || entity.name) : x.department_entity_id || "Department unresolved",
        title: x.candidate_workflow_title || x.official_function_en || x.hypothesis_id,
        problem: x.official_function_en || x.evidence_scope || "",
        existing: x.current_system_and_eoffice_capability || x.existing_process_workflow_state || "Not obtained",
        candidateSupport: x.candidate_ai_support || [], firstTest: x.next_research_action || "",
        nextAction: x.next_research_action || "", human: x.human_decision_requirements || "",
        dataNeeds: x.data_requirements_for_validation || [], metrics: x.candidate_metrics || [],
        evidenceIds: x.claim_ids || [], sourceIds: x.source_ids || [], evidenceGrade: x.evidence_grade || "Not graded",
        status: x.status || "discovery_hypothesis_only", gapConfirmed: x.workflow_gap_confirmed === true,
        kind: "Department function hypothesis"
      });
    });

    arr("msme_workflow_hypotheses").forEach(x => {
      const entity = entityById.get(x.department_entity_id);
      hypotheses.push({
        id: x.hypothesis_id, scopeKey: x.department_entity_id || "unresolved",
        scopeLabel: entity ? (entity.name_hi || entity.name) : x.department_entity_id || "MSME Department",
        title: x.candidate_workflow_title || x.official_function_en || x.hypothesis_id,
        problem: x.official_function_en || x.evidence_scope || "",
        existing: x.current_system_and_eoffice_capability || x.existing_process_workflow_state || "Not obtained",
        candidateSupport: x.candidate_ai_support || [], firstTest: x.next_research_action || "",
        nextAction: x.next_research_action || "", human: x.human_decision_requirements || "",
        dataNeeds: x.data_requirements_for_validation || [], metrics: x.candidate_metrics || [],
        evidenceIds: x.claim_ids || [], sourceIds: x.source_ids || [], evidenceGrade: x.evidence_grade || "Not graded",
        status: x.status || "discovery_hypothesis_only", gapConfirmed: x.workflow_gap_confirmed === true,
        kind: "Department function hypothesis"
      });
    });

    arr("statewide_legal_workflow_hypotheses").forEach(x => {
      const affected = (x.affected_department_ids || []).map(id => entityById.get(id)).filter(Boolean);
      hypotheses.push({
        id: x.hypothesis_id, scopeKey: "statewide",
        scopeLabel: state.lang === "hi" ? `राज्यव्यापी · ${(x.affected_department_ids || []).length} विभाग अनुसूची संदर्भ` : `Statewide · ${(x.affected_department_ids || []).length} Schedule department references`,
        title: x.title, problem: x.legal_trigger || "",
        existing: x.current_process_workflow_state || "Not obtained",
        candidateSupport: x.candidate_ai_support || [], firstTest: x.next_research_action || "",
        nextAction: x.next_research_action || "", human: x.human_decision_requirements || "",
        dataNeeds: x.data_requirements_for_validation || [], metrics: x.candidate_metrics || [],
        evidenceIds: x.legal_basis_claim_ids || [], sourceIds: x.legal_basis_source_ids || [],
        evidenceGrade: "Not graded", status: x.status || "discovery_hypothesis_only",
        gapConfirmed: x.workflow_gap_confirmed === true, kind: "Cross-department legal workflow hypothesis"
      });
    });

    const ui=window.GovAITenderView, unknown=ui.unknown, hi=state.lang==="hi", unk=hi?"अज्ञात / अप्राप्त":"Unknown / not obtained";
    const rawRecords=new Map([...arr("opportunity_hypotheses"),...arr("department_workflow_hypotheses"),...arr("msme_workflow_hypotheses"),...arr("statewide_legal_workflow_hypotheses")].map(x=>[x.hypothesis_id,x]));
    const sourceIndex=ui.recordIndex(arr("sources"),"source_id"),claimIndex=ui.recordIndex(arr("evidence_claims"),"claim_id");
    const label=x=>hi?(x?.name_hi||x?.name||x?.name_en||x?.display_name):(x?.name_en||x?.name||x?.display_name||x?.name_hi);
    const selectFilter=(id,key,entries,allLabel)=>{const node=$(id),opts=new Map(entries);node.innerHTML='<option value="all">'+esc(allLabel)+'</option>'+[...opts].map(([v,l])=>'<option value="'+esc(v)+'">'+esc(l)+'</option>').join('');if(!opts.has(state[key]))state[key]="all";node.value=state[key];node.setAttribute("aria-label",allLabel);};
    const opportunityMeta=x=>{const r=rawRecords.get(x.id)||{};const entity=entityById.get(r.department_entity_id),district=districts.get(r.district_candidate_id);return {entity,district,type:entity?.entity_type||unknown,sources:x.sourceIds.filter(id=>sourceIndex.has(id)),claims:x.evidenceIds.filter(id=>claimIndex.has(id)),benefit:r.benefit_and_cost_status||null};};
    const metaById=new Map(hypotheses.map(x=>[x.id,opportunityMeta(x)]));
    selectFilter("#opportunity-type","opportunityType",[[unknown,unk],...[...new Set(entityRows.map(x=>x.entity_type).filter(Boolean))].sort().map(v=>[v,v])],hi?"संस्था प्रकार (registry)":"Institution type (registry)");
    selectFilter("#opportunity-district","opportunityDistrict",[[unknown,unk],...Array.from(districts,([id,x])=>[id,label(x)])],hi?"जिला (स्रोत लिंक)":"District (linked evidence)");
    selectFilter("#opportunity-source","opportunitySource",[[unknown,unk],...Array.from(sourceIndex,([id,x])=>[id,x.title]).filter(([id])=>hypotheses.some(x=>x.sourceIds.includes(id)))],hi?"दर्ज स्रोत":"Recorded source");
    const scopeChoices=new Map(hypotheses.map(x=>[x.scopeKey,x.scopeLabel]));entityById.forEach((e,id)=>{if(!scopeChoices.has(id))scopeChoices.set(id,label(e)||id);});
    const uniqueScopes = [...scopeChoices.entries()]
      .sort((a,b) => a[1].localeCompare(b[1]));
    $("#opportunity-entity").innerHTML = `<option value="all">${state.lang === "hi" ? "सभी विभाग / क्षेत्र" : "All departments / scopes"}</option>` +
      uniqueScopes.map(([key,label]) => `<option value="${esc(key)}">${esc(label)}</option>`).join("");
    if (state.opportunityEntity !== "all" && !uniqueScopes.some(([key]) => key === state.opportunityEntity)) state.opportunityEntity = "all";
    $("#opportunity-entity").value = state.opportunityEntity;

    const statuses = [...new Set(hypotheses.map(x => x.status))].sort();
    $("#opportunity-status").innerHTML = `<option value="all">${state.lang === "hi" ? "सभी शोध अवस्थाएँ" : "All research states"}</option>` +
      statuses.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
    if (state.opportunityStatus !== "all" && !statuses.includes(state.opportunityStatus)) state.opportunityStatus = "all";
    $("#opportunity-status").value = state.opportunityStatus;

    const query = state.opportunityQuery.toLowerCase().trim();
    const visible = hypotheses.filter(x => {
      const raw=rawRecords.get(x.id)||{},m=metaById.get(x.id);const searchable = [x.id,x.title,x.problem,x.scopeLabel,x.candidateSupport.join(" "),x.sourceIds.join(" "),raw.official_function_hi,m.entity?.name,m.entity?.name_hi,m.district?.name_hi,m.district?.name_en,...m.sources.map(id=>sourceIndex.get(id)?.title)].filter(Boolean).join(" ").toLowerCase();
      return searchable.includes(query)
        && (state.opportunityEntity === "all" || state.opportunityEntity === x.scopeKey)
        && (state.opportunityStatus === "all" || state.opportunityStatus === x.status)
        && ui.matchesFilter(metaById.get(x.id).type,state.opportunityType)
        && ui.matchesFilter(metaById.get(x.id).district?.district_candidate_id||unknown,state.opportunityDistrict)
        && (!state.opportunitySource||state.opportunitySource==="all"||(state.opportunitySource===unknown?!metaById.get(x.id).sources.length:metaById.get(x.id).sources.includes(state.opportunitySource)));
    });

    $("#opportunity-summary").innerHTML = [
      metric(state.lang === "hi" ? "शोध परिकल्पनाएँ" : "Discovery hypotheses", hypotheses.length, state.lang === "hi" ? "सत्यापित gaps नहीं" : "Not verified gaps"),
      metric(state.lang === "hi" ? "प्रक्रिया अवलोकन" : "Process observations", arr("process_surface_observations").length + arr("statewide_process_observations").length, state.lang === "hi" ? "ऐतिहासिक और statewide system-backed candidates" : "Historical and statewide system-backed candidates"),
      metric(state.lang === "hi" ? "पुष्ट workflow gaps" : "Confirmed workflow gaps", hypotheses.filter(x => x.gapConfirmed).length, state.lang === "hi" ? "अधिकृत validation लंबित" : "Process-owner validation pending")
    ].join("");

    $("#opportunity-filter-count").textContent=(hi?"दिख रहे शोध रिकॉर्ड: ":"Showing research records: ")+visible.length+" / "+hypotheses.length;
    const evidenceButtons=(x)=>{const m=metaById.get(x.id);return '<div class="decision-evidence">'+m.sources.map(id=>'<button type="button" class="record-detail-trigger" data-detail-type="source" data-detail-id="'+esc(id)+'">'+esc(sourceIndex.get(id).title||id)+'</button>').join("")+m.claims.map(id=>'<button type="button" class="record-detail-trigger" data-detail-type="claim" data-detail-id="'+esc(id)+'">'+esc(id)+'</button>').join("")+'</div>';};
    $("#opportunity-list").innerHTML = visible.length ? visible.map(x => `
      <article class="opportunity-card">
        <div class="opportunity-top"><span class="eyebrow">${esc(x.kind)} · ${esc(x.id)}</span>${badge(x.status)}</div>
        <h3>${esc(x.title)}</h3>
        <div class="muted">${esc(x.scopeLabel)} · ${state.lang === "hi" ? "साक्ष्य" : "Evidence"}: ${esc(x.evidenceGrade)} · ${state.lang === "hi" ? "gap पुष्टि" : "Gap confirmed"}: ${x.gapConfirmed ? "Yes" : "No"}</div>
        <p>${esc(x.problem)}</p><div class="decision-field"><span>${hi?"जिला / संस्था प्रकार":"District / institution type"}</span><strong>${esc(label(metaById.get(x.id).district)||unk)} · ${esc(metaById.get(x.id).type===unknown?unk:metaById.get(x.id).type)}</strong></div><div class="decision-field"><span>${hi?"लाभ/लागत स्थिति":"Benefit/cost state"}</span><strong>${esc(metaById.get(x.id).benefit||unk)}</strong></div>
        ${evidenceButtons(x)}
        <button type="button" class="btn" data-opportunity-dpr="${esc(x.id)}">${hi?"स्रोत-आधारित मसौदा (समीक्षा हेतु)":"Open source-linked draft (for review)"}</button>
        <details><summary>${state.lang === "hi" ? "मौजूदा सिस्टम एवं overlap" : "Existing systems and overlap"}</summary><p>${esc(x.existing || "Not obtained")}</p></details>
        <details><summary>${state.lang === "hi" ? "संभावित automation सहायता (अभी hypothesis)" : "Candidate automation support (hypothesis only)"}</summary><ul>${x.candidateSupport.map(v => `<li>${esc(v)}</li>`).join("") || "<li>Not yet mapped</li>"}</ul></details>
        <details><summary>${state.lang === "hi" ? "पहला validation कदम एवं आवश्यक डेटा" : "First validation step and required data"}</summary><p>${esc(x.firstTest || x.nextAction || "Research action not recorded")}</p><ul>${x.dataNeeds.slice(0,5).map(v => `<li>${esc(v)}</li>`).join("")}</ul></details>
        <details><summary>${state.lang === "hi" ? "मानव नियंत्रण एवं मापदंड" : "Human controls and candidate metrics"}</summary><p>${esc(x.human || "Human authority details pending")}</p><ul>${x.metrics.slice(0,5).map(v => `<li>${esc(v)}</li>`).join("")}</ul></details>
        <div class="meta-row"><span>${state.lang === "hi" ? "स्रोत" : "Sources"}: ${x.sourceIds.length}</span><span>${state.lang === "hi" ? "साक्ष्य दावे" : "Evidence claims"}: ${x.evidenceIds.length}</span><span>${state.lang === "hi" ? "स्थिति" : "State"}: ${x.gapConfirmed ? "Gap candidate" : "Not verified"}</span></div>
      </article>`).join("") : `<div class="empty-panel">${t("noRecords")}</div>`;

    const profileChoices=window.GovAIProfileDpr.collectProfileDraftChoices(data().p1_primary_evidence_profiles);
    const profileFilter=$("#opportunity-profile-filter");
    if(profileFilter){const selected=profileFilter.value||"all", options=new Map(profileChoices.map(x=>[x.profileId,x.scope]));profileFilter.innerHTML='<option value="all">'+esc(hi?"सभी संस्था प्रोफाइल":"All institution profiles")+'</option>'+[...options].map(([id,name])=>'<option value="'+esc(id)+'">'+esc(name)+'</option>').join("");profileFilter.value=options.has(selected)?selected:"all";profileFilter.setAttribute("aria-label",hi?"संस्था प्रोफाइल":"Institution profile");const pv=profileChoices.filter(x=>(profileFilter.value==="all"||x.profileId===profileFilter.value)&&[x.scope,x.title,x.basis,x.id].join(" ").toLowerCase().includes(query));$("#opportunity-profiles-status").textContent=(hi?"प्रोफाइल-स्थानीय परिकल्पनाएँ (अलग समूह; प्रोफाइल फ़िल्टर और शब्द खोज; पुष्ट gap नहीं): ":"Profile-local hypotheses (separate cohort; profile selector and text search; not confirmed gaps): ")+pv.length+" / "+profileChoices.length+" · "+(hi?"मसौदा योग्य":"Draft eligible")+" "+pv.filter(x=>x.eligible).length;$("#opportunity-profiles").innerHTML=pv.map(x=>`<article class="opportunity-card"><div class="eyebrow">${esc(x.scope)} · ${esc(x.id)}</div><h3>${esc(x.title)}</h3><p>${esc(x.basis)}</p><p class="muted">${esc(hi?"लाभ और लागत अमापित":"Benefit and costs not measured")} · ${esc(hi?"प्रोफाइल कड़ी; स्थान/मंत्रालय अपुष्ट":"Profile link; location/ministry unverified")}</p><details><summary>${esc(hi?"साक्ष्य और स्रोत":"Evidence and sources")}</summary><ul>${x.sources.map(e=>{const url=ui.safeLink(e.url);return '<li>'+esc(e.title)+' · '+esc(e.locator)+' '+(url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(hi?"दर्ज स्रोत":"Recorded source")+'</a>':'')+'</li>';}).join("")}</ul></details>${x.eligible?'<button type="button" class="btn" data-profile-dpr="'+esc(x.id)+'">'+esc(hi?"स्रोत-आधारित मसौदा":"Source-linked draft")+'</button>':'<p class="muted">'+esc(hi?"मसौदा रोका गया; साक्ष्य समीक्षा":"Draft held; evidence review")+'</p>'}</article>`).join("")||'<div class="empty-panel">'+esc(hi?"कोई मेल खाती प्रोफाइल परिकल्पना नहीं":"No matching profile hypothesis")+'</div>';}
    const statewideProcessRows = arr("statewide_process_observations");
    const systemNameByIdForProcess = new Map(arr("digital_system_observations").map(x => [x.system_observation_id, x.system_name]));
    $("#statewide-process-evidence-table").innerHTML = statewideProcessRows.map(x =>
      "<tr><td><button type=\"button\" class=\"record-detail-trigger\" data-detail-type=\"process\" data-detail-id=\""+esc(x.process_observation_id)+"\">"+esc(x.process_name)+"</button><div class='muted'>"+esc(x.process_observation_id)+"</div><div class='muted'>"+esc(x.scope_description)+"</div></td><td>"+esc((x.system_observation_ids || []).map(id => systemNameByIdForProcess.get(id) || id).join(" · "))+"</td><td><details><summary>Published workflow scope</summary><p>"+esc(x.workflow_summary)+"</p><ol>"+(x.documented_steps || []).map(s => "<li>"+esc(s)+"</li>").join("")+"</ol><p><strong>Sequence completeness:</strong> "+esc(x.sequence_completeness)+"</p></details></td><td>"+esc(x.current_workflow_verification)+"<div class='muted'>Current volume: unknown · Verified gap: no</div></td><td>"+esc(x.automation_decision)+"</td><td>"+esc((x.source_ids || []).join(" · "))+"</td></tr>"
    ).join("") || "<tr><td colspan='6' class='empty'>"+t("noRecords")+"</td></tr>";
    const processRows = arr("process_surface_observations");
    const sourceById = new Map(arr("sources").map(x => [x.source_id, x]));
    $("#process-evidence-table").innerHTML = processRows.length ? processRows.map(x => {
      const sourceId = (x.manual_source_ids || [])[0] || x.source_id;
      const source = sourceById.get(sourceId);
      return `<tr><td><button type="button" class="record-detail-trigger" data-detail-type="process" data-detail-id="${esc(x.process_observation_id)}">${esc(x.observed_process_topic)}</button><div class="muted">${esc(x.process_observation_id)}</div></td>
        <td>${esc(x.process_domain)}</td>
        <td><details><summary>${state.lang === "hi" ? "कदम देखें" : "View documented steps"}</summary><p>${esc(x.workflow_steps)}</p></details></td>
        <td>${esc(x.roles)}<div class="muted">${state.lang === "hi" ? "मात्रा" : "Volume"}: ${esc(x.volume || "unknown")}</div></td>
        <td>${badge(x.candidate_status || "research_candidate_only")}</td>
        <td>${source ? `<a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(sourceId)}</a>` : esc(sourceId)}</td></tr>`;
    }).join("") : `<tr><td colspan="6" class="empty">${t("noRecords")}</td></tr>`;
  }

  function renderSourceDirectory() {
    const all = arr("sources");
    const relations = new Map(arr("source_relationships").map(x => [x.source_id,x]));
    const entities = new Map(arr("entities").map(x => [x.entity_id,x]));
    const systems = new Map(arr("digital_system_observations").map(x => [x.system_observation_id,x]));
    const tenders = new Map(arr("tenders").map(x => [x.tender_id,x]));
    const memberships = new Map(arr("igod_directory_memberships").map(x => [x.membership_id,x]));
    const q = ($("#source-search")?.value || "").trim().toLowerCase();
    const typeQ = ($("#source-type-search")?.value || "").trim().toLowerCase();
    const relatedQ = ($("#source-related-search")?.value || "").trim().toLowerCase();
    const relatedNames = r => !r ? [] : [
      ...r.related_entity_ids.map(id => entities.get(id)?.name || entities.get(id)?.name_en || id),
      ...r.related_system_observation_ids.map(id => systems.get(id)?.system_name || id),
      ...r.related_tender_ids.map(id => tenders.get(id)?.title || id),
      ...(r.related_igod_membership_ids || []).map(id => memberships.get(id)?.display_name || id)
    ];
    const filtered = all.filter(s => {
      const r = relations.get(s.source_id);
      const text = [s.source_id,s.title,s.publisher,s.url,s.host,s.scope,s.notes,s.source_type,...relatedNames(r),...(r?.related_claim_ids || [])].join(" ").toLowerCase();
      return (!q || text.includes(q)) && (!typeQ || String(s.source_type || "").toLowerCase().includes(typeQ)) && (!relatedQ || relatedNames(r).join(" ").toLowerCase().includes(relatedQ));
    }).sort((a,b) => String(b.last_verified_at || "").localeCompare(String(a.last_verified_at || "")));
    const shown = filtered;
    const approved = all.filter(s => s.enabled === true && s.terms_review_status === "approved").length;
    const categories = Object.entries(all.reduce((o,s) => { const k=s.source_type || "unclassified"; o[k]=(o[k]||0)+1; return o; },{})).sort((a,b)=>b[1]-a[1]).slice(0,10);
    const relRows = [...relations.values()];
    const linked = relRows.filter(r => r.relationship_status === "linked").length;
    const evidenceOnly = relRows.filter(r => r.relationship_status === "evidence_linked").length;
    const noLink = relRows.filter(r => r.relationship_status === "unlinked").length;
    const entityCount = new Set(relRows.flatMap(r => r.related_entity_ids)).size;
    const systemCount = new Set(relRows.flatMap(r => r.related_system_observation_ids)).size;
    const tenderCount = new Set(relRows.flatMap(r => r.related_tender_ids)).size;
    $("#source-registry-summary").innerHTML = [
      metric("Registered resources", all.length, "Canonical data/sources.json"),
      metric("Institution / system / tender linked", linked, entityCount + " institutions · " + systemCount + " systems · " + tenderCount + " tenders"),
      metric("Evidence-linked / not yet linked", evidenceOnly + " / " + noLink, "Claims retained; unresolved links not guessed")
    ].join("");
    $("#source-category-summary").innerHTML = categories.map(([name,count]) => `<div class="health-line"><span>${esc(name.replaceAll("_"," "))}</span><strong>${count}</strong></div>`).join("");
    $("#source-result-count").textContent = `Showing ${shown.length} of ${filtered.length} matching resources (${all.length} registered)`;
    $("#source-table").innerHTML = shown.length ? shown.map(s => {
      const r = relations.get(s.source_id);
      const state = s.enabled === true && s.terms_review_status === "approved" ? "Approved / enabled" : "Manual review only";
      const names = relatedNames(r);
      const relationText = names.length ? names.slice(0,2).join("; ") + (names.length > 2 ? " +" + (names.length-2) + " more" : "") : (r?.related_claim_ids.length ? "Evidence claim only" : "Relationship not established");
      const detail = r ? [r.related_entity_ids.length+" entities",r.related_system_observation_ids.length+" systems",r.related_tender_ids.length+" tenders",r.related_claim_ids.length+" claims"].join(" · ") : "No crosswalk record";
      return `<tr><td><button type="button" class="record-detail-trigger" data-detail-type="source" data-detail-id="${esc(s.source_id)}">${esc(s.title || s.source_id)}</button><div class="muted">${esc(s.source_id || "")}</div></td><td>${esc(s.publisher || s.host || "")}</td><td>${esc(String(s.source_type || "unclassified").replaceAll("_"," "))}</td><td><div>${esc(relationText)}</div><div class="muted">${esc(detail)}</div></td><td>${badge(state)}<div class="muted">${esc(s.last_verified_at || "Not recorded")}</div></td><td><a href="${esc(s.url || "#")}" target="_blank" rel="noopener">Open source ↗</a></td></tr>`;
    }).join("") : `<tr><td colspan="6" class="empty">No matching resources. Try a broader search.</td></tr>`;
    initEnhancedTables();
  }


  function renderEvidenceQuality() {
    const audit=data().evidence_quality_audit||{};
    const s=audit.summary||{};
    const metrics=[
      metric("Evidence claims",s.evidence_claims??"—","All claims remain reviewable records"),
      metric("Exact source URL matches",String(s.claims_exact_source_url_match??"—")+"/"+String(s.evidence_claims??"—"),"Exact URL equality only"),
      metric("Broken relationship references",s.broken_relationship_references??"—","Across source, claim, entity, system and tender IDs"),
      metric("Sources without relationship",s.sources_without_relationship??"—","Source records retained for reconciliation"),
      metric("Duplicate exact URL groups",s.duplicate_exact_source_url_groups??"—","Review before any merge"),
      metric("Claims marked review-required",s.claims_marked_review_required??"—","Queue flag, not a falsity verdict"),
      metric("Unverified tenders",String(s.tender_records_not_verified??"—")+"/"+String(s.tender_records??"—"),"No lifecycle promotion"),
      metric("Confirmed workflow gaps",s.confirmed_workflow_gaps??"—","Hypotheses remain hypotheses")
    ];
    $("#evidence-quality-metrics").innerHTML=metrics.join("");
    const grades=Object.entries(audit.evidence_grade_counts||{}).sort((a,b)=>b[1]-a[1]);
    $("#evidence-quality-grades").innerHTML=grades.map(([k,v])=>'<div class="health-line"><span>'+esc(k)+'</span><strong>'+esc(v)+'</strong></div>').join("")||'<p class="muted">No grade distribution available.</p>';
    const statuses=Object.entries(audit.relationship_status_counts||{}).sort((a,b)=>b[1]-a[1]);
    $("#evidence-quality-relationship-status").innerHTML=statuses.map(([k,v])=>'<div class="health-line"><span>'+esc(k.replaceAll("_"," "))+'</span><strong>'+esc(v)+'</strong></div>').join("")||'<p class="muted">No relationship status distribution available.</p>';
    const unlinked=audit.sources_without_relationship||[];
    $("#quality-unlinked-sources-table").innerHTML=unlinked.length?unlinked.map(x=>'<tr><td><button type="button" class="record-detail-trigger" data-detail-type="source" data-detail-id="'+esc(x.source_id)+'">'+esc(x.title||x.source_id)+'</button><div class="muted">'+esc(x.source_id)+'</div></td><td>'+esc(x.source_type||"Not recorded")+'</td><td>'+esc(x.terms_review_status||"Not recorded")+'</td></tr>').join(""):'<tr><td colspan="3" class="empty">No unlinked source records in this snapshot.</td></tr>';
    const duplicates=audit.duplicate_exact_source_url_groups||[];
    $("#quality-duplicate-url-table").innerHTML=duplicates.length?duplicates.map(x=>'<tr><td><a href="'+esc(x.url)+'" target="_blank" rel="noopener">Open shared URL ↗</a><div class="muted">'+esc(x.url)+'</div></td><td>'+x.source_ids.map((id,i)=>'<div><button type="button" class="record-detail-trigger" data-detail-type="source" data-detail-id="'+esc(id)+'">'+esc(x.titles?.[i]||id)+'</button><div class="muted">'+esc(id)+'</div></div>').join("")+'</td></tr>').join(""):'<tr><td colspan="2" class="empty">No duplicate exact URLs.</td></tr>';
    $("#evidence-quality-method").textContent=audit.method||"Deterministic audit method not recorded.";
    $("#evidence-quality-interpretation").innerHTML=(audit.interpretation||[]).map(x=>'<li>'+esc(x)+'</li>').join("");
  }

  function renderEvidence() {
    renderEvidenceQuality();
    const rows = arr("evidence_claims");
    $("#evidence-table").innerHTML = rows.length ? rows.map(x => `<tr><td><button type="button" class="record-detail-trigger" data-detail-type="claim" data-detail-id="${esc(x.claim_id)}">${esc(x.claim_id)}</button></td><td>${esc(x.claim_text)}</td><td>${esc(x.evidence_grade || "U")}</td><td>${esc(x.retrieved_at || "")}</td><td><a href="${esc(x.source_url)}" target="_blank" rel="noopener">${t("source")}</a></td></tr>`).join("") : `<tr><td colspan="5" class="empty">${t("noRecords")}</td></tr>`;
    initEnhancedTables();
  }

  function collectDprRecords() {
    const entities = new Map([...arr("departments"), ...arr("entities")].map(x => [x.entity_id, x]));
    const districts = new Map(arr("district_directory_candidates").map(x => [x.district_candidate_id, x]));
    const out = [];
    arr("opportunity_hypotheses").forEach(x => {
      const district = districts.get(x.district_candidate_id);
      out.push({
        id:x.hypothesis_id, title:x.title, scope:x.entity_scope || district?.name_en || "Indore district candidate",
        functionText:x.problem_hypothesis || "", evidenceBasis:x.evidence_basis || "",
        currentSystem:x.current_system_capability || "Not obtained",
        options:(x.solution_options || []).map(v => typeof v === "string" ? v : (v.class || "Option") + ": " + (v.approach || "")),
        firstTest:x.preferred_first_test || "", nextAction:x.notes || "",
        human:x.human_control || "", prohibited:[], dataNeeds:x.data_requirements || [],
        metrics:x.candidate_metrics || [], rejection:x.rejection_conditions || [],
        claimIds:x.evidence_ids || [], sourceIds:x.source_ids || [],
        status:x.status || "discovery_hypothesis_only", gapConfirmed:x.workflow_gap_confirmed === true,
        evidenceGrade:x.evidence_grade || "Not graded"
      });
    });
    arr("department_workflow_hypotheses").forEach(x => {
      const entity = entities.get(x.department_entity_id);
      out.push({
        id:x.hypothesis_id, title:x.candidate_workflow_title || x.official_function_en || x.hypothesis_id,
        scope:entity ? (entity.name_hi || entity.name) : (x.department_entity_id || "Department unresolved"),
        functionText:x.official_function_en || "", functionTextHi:x.official_function_hi || "", evidenceBasis:x.evidence_scope || "",
        currentSystem:x.current_system_and_eoffice_capability || x.existing_process_workflow_state || "Not obtained",
        options:x.candidate_ai_support || [], firstTest:x.next_research_action || "",
        nextAction:x.next_research_action || "", human:x.human_decision_requirements || "",
        prohibited:x.prohibited_ai_actions || [], dataNeeds:x.data_requirements_for_validation || [],
        metrics:x.candidate_metrics || [], rejection:x.rejection_conditions || [],
        claimIds:x.claim_ids || [], sourceIds:x.source_ids || [],
        status:x.status || "discovery_hypothesis_only", gapConfirmed:x.workflow_gap_confirmed === true,
        evidenceGrade:x.evidence_grade || "Not graded"
      });
    });
    arr("msme_workflow_hypotheses").forEach(x => {
      const entity = entities.get(x.department_entity_id);
      out.push({
        id:x.hypothesis_id, title:x.candidate_workflow_title || x.official_function_en || x.hypothesis_id,
        scope:entity ? (entity.name_hi || entity.name) : (x.department_entity_id || "MSME Department"),
        functionText:x.official_function_en || "", functionTextHi:x.official_function_hi || "", evidenceBasis:x.evidence_scope || "",
        currentSystem:x.current_system_and_eoffice_capability || x.existing_process_workflow_state || "Not obtained",
        options:x.candidate_ai_support || [], firstTest:x.next_research_action || "",
        nextAction:x.next_research_action || "", human:x.human_decision_requirements || "",
        prohibited:x.prohibited_ai_actions || [], dataNeeds:x.data_requirements_for_validation || [],
        metrics:x.candidate_metrics || [], rejection:x.rejection_conditions || [],
        claimIds:x.claim_ids || [], sourceIds:x.source_ids || [],
        status:x.status || "discovery_hypothesis_only", gapConfirmed:x.workflow_gap_confirmed === true,
        evidenceGrade:x.evidence_grade || "Not graded"
      });
    });
    arr("statewide_legal_workflow_hypotheses").forEach(x => {
      out.push({
        id:x.hypothesis_id, title:x.title, scope:"Statewide cross-department (" + (x.affected_department_ids || []).length + " Schedule department references)",
        functionText:x.legal_trigger || "", evidenceBasis:x.legal_trigger || "",
        currentSystem:x.current_process_workflow_state || "Not obtained",
        options:x.candidate_ai_support || [], firstTest:x.next_research_action || "",
        nextAction:x.next_research_action || "", human:x.human_decision_requirements || "",
        prohibited:x.forbidden_ai_actions || [], dataNeeds:x.data_requirements_for_validation || [],
        metrics:x.candidate_metrics || [], rejection:x.rejection_conditions || [],
        claimIds:x.legal_basis_claim_ids || [], sourceIds:x.legal_basis_source_ids || [],
        status:x.status || "discovery_hypothesis_only", gapConfirmed:x.workflow_gap_confirmed === true,
        evidenceGrade:"Not graded"
      });
    });
    return out.concat(window.GovAIProfileDpr.collectProfileDraftChoices(data().p1_primary_evidence_profiles).filter(r=>r.eligible).map(r=>({id:r.id,title:r.title,scope:r.scope,profileDraft:r})));
  }

  function resetDprDraft() {
    state.currentDprMarkdown=""; state.currentDprFingerprint="";
    $("#dpr-output").textContent=""; $("#dpr-profile-sources").replaceChildren(); $("#dpr-output-panel").classList.add("hidden");
    $("#dpr-print").disabled=true; $("#dpr-download").disabled=true;
    $("#dpr-status").textContent="";
  }

  function currentDprFingerprint() { return window.GovAIProfileDpr.draftFingerprint($("#dpr-hypothesis").value,$("#dpr-format").value,state.lang); }

  function openProfileDpr(id) {
    if(!collectDprRecords().some(r=>r.id===id&&r.profileDraft?.eligible))return;
    resetDprDraft(); setActiveTab("studio"); $("#dpr-hypothesis").value=id; $("#dpr-hypothesis").focus();
  }

  function renderDprStudio() {
    const records = collectDprRecords();
    const select = $("#dpr-hypothesis");
    const prior = select.value || "";
    select.innerHTML = records.map(x => "<option value=\"" + esc(x.id) + "\">" + esc(x.scope + " · " + x.title) + "</option>").join("");
    if (records.some(x => x.id === prior)) select.value = prior;
    $("#dpr-format").value = state.dprFormat;
    if(state.currentDprFingerprint && state.currentDprFingerprint!==currentDprFingerprint()) resetDprDraft();
    const choices=window.GovAIProfileDpr.collectProfileDraftChoices(data().p1_primary_evidence_profiles);
    $("#dpr-profile-coverage").textContent=state.lang==="hi"?`संस्था-प्रोफाइल परिकल्पनाएँ: ${choices.filter(r=>r.eligible).length} स्रोत-कड़ी वाले मसौदे हेतु उपलब्ध; ${choices.filter(r=>!r.eligible).length} स्रोत/सत्यापन पर रोके गए। मूल स्रोत भाषा यथावत; अनुमोदित DPR नहीं।`:`Institution profile hypotheses: ${choices.filter(r=>r.eligible).length} available for source-linked drafts; ${choices.filter(r=>!r.eligible).length} held for evidence validation. Original source language retained; not approved DPRs.`;
    const labels = state.lang==="hi" ? ["विभाग / कार्यप्रवाह परिकल्पना","मसौदा प्रकार","स्रोत-आधारित मसौदा बनाएं","प्रिंट / PDF सहेजें","Markdown डाउनलोड करें","अवधारणा नोट","प्रारंभिक Mini-DPR"] : ["Department / workflow hypothesis","Draft type","Generate structured draft","Print / Save PDF","Download Markdown","Concept Note","Mini-DPR (preliminary draft)"];
    document.querySelector('label[for="dpr-hypothesis"]').textContent=labels[0]; document.querySelector('label[for="dpr-format"]').textContent=labels[1];
    ["#dpr-generate","#dpr-print","#dpr-download"].forEach((key,i)=>$(key).textContent=labels[i+2]);
    $("#dpr-format").options[0].textContent=labels[5]; $("#dpr-format").options[1].textContent=labels[6];
    $("#studio-note").textContent = t("proposalNote");
  }

  // Reviewed Hindi summaries of the actual 18 workflow hypotheses; they describe
  // what to validate, not measured operational gaps or translations of official documents.
  const workflowHindiSummaries = Object.freeze({
    "HYP-INDORE-EOFFICE-RECEIPT-METADATA":"इंदौर के ऐतिहासिक eOffice निर्देशों में प्राप्ति स्कैन, डायरी के अनिवार्य विवरण और भेजने के विकल्प दर्ज हैं। अधूरे विवरण, गलत प्रेषण या दोहराव की सम्भावना की जाँच करनी है; वास्तविक त्रुटि या देरी का प्रमाण नहीं है।",
    "HYP-INDORE-EOFFICE-DIGITISATION-QA":"पुरानी फाइलों के डिजिटलीकरण में पृष्ठ क्रम, स्कैन, संलग्नक और विवरण के मिलान की जाँच का प्रस्ताव है। स्थानीय स्तर पर पृष्ठ या संलग्नक खोने की घटना अभी मापी नहीं गई।",
    "HYP-INDORE-EOFFICE-PENDENCY-ANALYTICS":"ऐतिहासिक निर्देशों में पार्क की गई, बंद और पुनः खोली फाइलों की अलग अवस्थाएँ दर्ज हैं। वर्तमान लंबित कार्य रिपोर्ट में सभी अवस्थाएँ शामिल हैं या नहीं, इसका सत्यापन आवश्यक है।",
    "HYP-INDORE-EOFFICE-DRAFT-ASSISTANCE":"ऐतिहासिक eFile निर्देश नोट और मसौदा तैयार करने की प्रक्रिया बताते हैं। स्वीकृत प्रारूप, संदर्भ और पूर्णता-जाँच से कर्मचारी सहायता की सम्भावना है; समय या पुनःकार्य का लाभ अभी मापा नहीं गया।",
    "HYP-INDORE-EOFFICE-PRIVILEGED-ACTION-AUDIT":"ऐतिहासिक निर्देश विशेषाधिकारयुक्त कार्रवाई, सामूहिक फाइल बंद करने और सक्षम अधिकारी की मंजूरी का उल्लेख करते हैं। भूमिकाओं, मंजूरी और अवस्था-परिवर्तन की जाँच आवश्यक है; वर्तमान नियंत्रण विफलता सिद्ध नहीं।",
    "HYP-PA-S1-SESSION-CALENDAR":"सत्र और राज्यपाल के अभिभाषण की तारीख संबंधी कार्य के लिए सचिवालयीन समन्वय की प्रक्रिया, स्वीकृत नियम और सक्षम अधिकारी से सत्यापन करना प्रस्तावित है; निर्णय स्वतः नहीं होगा।",
    "HYP-PA-S2-LEGISLATIVE-BUSINESS":"विधानसभा के विधायी एवं सामान्य सरकारी काम के आयोजन और समन्वय के मौजूदा कार्यप्रवाह, भूमिका और दस्तावेजों का सत्यापन प्रस्तावित है।",
    "HYP-PA-S3-GOVT-TIME-ALLOCATION":"सदस्यों की सूचनाओं और प्रस्तावों पर विचार के लिए शासकीय समय आवंटन के प्रशासनिक विवरण और सक्षम भूमिका की जाँच प्रस्तावित है; स्वचालित समय आवंटन नहीं।",
    "HYP-PA-S4-PARTY-WHIP-LIAISON":"दल नेताओं और सचेतकों से सम्पर्क के प्रशासनिक रिकॉर्ड एवं अनुमोदित समन्वय प्रक्रिया की जाँच प्रस्तावित है; राजनीतिक निर्णय या स्वतः संपर्क अधिकृत नहीं।",
    "HYP-PA-S5-SELECT-COMMITTEE-SELECTION":"विधेयकों पर प्रवर समितियों के गठन में स्वीकृत प्रक्रिया, प्रासंगिक अभिलेख और सक्षम अधिकारी की भूमिका का सत्यापन प्रस्तावित है; सदस्य चयन स्वतः नहीं होगा।",
    "HYP-PA-S6-COMMITTEE-APPOINTMENTS":"शासन की समितियों और निकायों में विधानसभा सदस्यों की नियुक्ति संबंधी रिकॉर्ड एवं अधिकृत प्रक्रिया की जाँच प्रस्तावित है; नियुक्ति निर्णय मानव प्राधिकारी का है।",
    "HYP-PA-S7-CONSULTATIVE-COMMITTEES":"विभागीय परामर्श समितियों के संचालन में बैठक, संदर्भ और अनुमोदित कार्यप्रवाह की वर्तमान स्थिति सत्यापित करना प्रस्तावित है।",
    "HYP-PA-S8-MINISTERIAL-ASSURANCES":"विधानसभा में मंत्रियों के आश्वासनों के क्रियान्वयन की समीक्षा हेतु वर्तमान रिकॉर्ड, जिम्मेदारी एवं प्रगति समीक्षा प्रक्रिया की जाँच प्रस्तावित है; पूरा होना स्वतः घोषित नहीं होगा।",
    "HYP-PA-S9-PRIVATE-MEMBER-BILLS":"गैर-सरकारी विधेयकों और संकल्पों पर शासन की स्थिति तैयार करने से संबंधित प्रशासनिक कार्यप्रवाह की जाँच प्रस्तावित है; नीति या विधायी निर्णय स्वतः नहीं।",
    "HYP-PA-S10-CABINET-PARLIAMENTARY-SUPPORT":"संसदीय मामलों में मंत्रिमंडल की सचिवालयीन सहायता हेतु मान्य प्रक्रिया, दस्तावेज और अधिकृत पहुंच का सत्यापन प्रस्तावित है; गोपनीय रिकॉर्ड या निर्णय अधिकृत नहीं।",
    "HYP-PA-S11-INTERDEPARTMENTAL-PROCEDURE":"संसदीय प्रक्रिया के विषयों में विभागों के परामर्श, वर्तमान भूमिका और दस्तावेजी समन्वय की जाँच प्रस्तावित है।",
    "HYP-MSME-S14-STARTUP-INCUBATION-SUPPORT":"स्टार्टअप एवं इन्क्यूबेशन केंद्रों की राज्य सहायता, संवर्धन और आधारभूत संरचना से संबंधित मौजूदा प्रक्रिया तथा सक्षम भूमिका का सत्यापन प्रस्तावित है; सहायता की पात्रता या मंजूरी का निर्णय स्वतः नहीं।",
    "HYP-MP-STATEWIDE-PUBLIC-SERVANT-PROSECUTION-SANCTION":"30 दिसंबर 2025 के राजपत्र संख्या 369 में विभागीय अनुसूची के संशोधन का शोध संदर्भ है। लोक सेवक अभियोजन स्वीकृति एवं संबंधित पूर्व-अनुमति के वर्तमान वैधानिक कार्यप्रवाह, सक्षम अधिकारी और अभिलेख नियंत्रण की जाँच करनी है; कानून की लागूता या कोई स्वीकृति इस मसौदे से प्रमाणित नहीं होती।"
  });
  function buildDprMarkdown(record, format, language=state.lang) {
    if(!record||!["concept_note","mini_dpr"].includes(format)||!Object.hasOwn(workflowHindiSummaries,record.id))return "";
    const claims = new Map(arr("evidence_claims").map(x => [x.claim_id, x]));
    const sources = new Map(arr("sources").map(x => [x.source_id, x]));
    const today = new Date().toISOString().slice(0,10);
    const hi=language==="hi", L=(h,e)=>hi?h:e, isMini=format==="mini_dpr";
    const lines = [];
    const section = (heading, value) => { lines.push("## " + heading, value || L("जानकारी अप्राप्त; सत्यापन आवश्यक।","Not obtained / Data required."), ""); };
    const bullets = values => (values && values.length) ? values.map(x => "- " + x).join("\n") : L("- दर्ज नहीं; सत्यापन आवश्यक।","- Not recorded; validation required.");
    // Preserve original recorded values, explicitly separate them from reviewed Hindi prose.
    const original=value=>value?L("**दर्ज शोध सामग्री — मूल भाषा यथावत:**","**Recorded research material — original language retained:**")+"\n\n"+value:L("जानकारी अप्राप्त; सत्यापन आवश्यक।","Not obtained / Data required.");
    lines.push("# " + L(isMini?"प्रारंभिक Mini-DPR (शोध मसौदा)":"अवधारणा नोट (शोध मसौदा)",isMini?"Preliminary Mini-DPR (Research Draft)":"Concept Note (Research Draft)"), "");
    lines.push(L("**दस्तावेज़ की स्थिति:** समीक्षा हेतु मसौदा · आधिकारिक DPR नहीं · सरकारी अनुमोदन नहीं।","**Document status:** DRAFT FOR REVIEW · NOT AN OFFICIAL DPR · NOT GOVERNMENT-APPROVED")+"  ");
    lines.push(L("**तैयार करने की तिथि:** ","**Generated on:** ")+today+"  ",L("**चयनित रिकॉर्ड:** ","**Selected record:** ")+record.id+"  ",L("**शोध अवस्था:** ","**Research state:** ")+record.status+"  ");
    lines.push(L("**कार्यप्रवाह में कमी पुष्ट:** ","**Workflow gap confirmed:** ")+(record.gapConfirmed?L("हाँ, संदर्भित साक्ष्य के अधीन।","Yes, subject to referenced evidence"):L("नहीं; यह शोध परिकल्पना है।","No. This remains a discovery hypothesis.")),"");
    section(L("1. कार्यकारी सारांश और अपेक्षित निर्णय","1. Executive summary and decision requested"),
      (hi?workflowHindiSummaries[record.id]:"This draft records a research hypothesis for "+record.scope+".")+"\n\n"+L("पहला अनुरोध केवल अधिकृत प्रक्रिया-मालिक से वैधता जाँच, वर्तमान स्वीकृत SOP/प्रणाली विन्यास और वास्तविक मापनीय समस्या की पुष्टि है। खरीद या उत्पादन में लागू करने की सिफारिश नहीं। हिंदी सारांश शोध-व्याख्या है, आधिकारिक दस्तावेज़ का अनुवाद नहीं।","The immediate decision requested is to nominate an authorised process owner for validation, provide the current approved SOP/system configuration and confirm whether a measurable operational problem exists. This document does not recommend procurement or production deployment."));
    section(L("2. विभाग / संस्था का दायरा","2. Department / institutional scope"),original(record.scope)+"\n\n"+L("मूल शोध शीर्षक: ","Original research title: ")+record.title);
    section(L("3. कार्य / समस्या का संदर्भ","3. Function / problem context"),(record.functionTextHi?L("**स्रोत में दर्ज हिंदी कार्य:**","**Source-recorded Hindi function:**")+"\n\n"+record.functionTextHi+"\n\n":"")+original((record.functionText||L("कार्य विवरण अलग से दर्ज नहीं।","Function details not separately recorded."))+"\n\n"+(record.evidenceBasis||L("साक्ष्य आधार दर्ज नहीं।","Evidence basis not recorded."))));
    section(L("4. साक्ष्य-आधारित अवस्था और सीमाएँ","4. Evidence-backed status and limitation"),L("शोध अवस्था: ","Status: ")+record.status+L("। साक्ष्य स्तर: ",". Evidence grade: ")+record.evidenceGrade+L("। अनुसूची का कार्य, सार्वजनिक निर्देशिका या ऐतिहासिक निर्देश वर्तमान प्रक्रिया, सक्रिय प्रणाली या वास्तविक कमी का प्रमाण नहीं। औपचारिक प्रस्ताव से पहले हर स्रोत की पुनः जाँच आवश्यक है।",". A Schedule function, public directory entry or historical manual is not proof of a current operational process, live system or workflow gap. Recheck each source and claim before formal submission."));
    section(L("5. वर्तमान प्रक्रिया और मौजूदा प्रणालियाँ","5. Current process and existing systems"),original(record.currentSystem));
    section(L("6. संभावित समाधान विकल्प (अनुमोदित नहीं)","6. Candidate solution options (not approved)"),original(bullets(record.options)));
    section(L("7. पहला सत्यापन कार्य","7. First validation action"),original(record.firstTest||record.nextAction));
    section(L("8. डिज़ाइन से पहले आवश्यक डेटा","8. Data required before design"),original(bullets(record.dataNeeds)));
    section(L("9. मानव नियंत्रण और निषिद्ध कार्रवाई","9. Human control and prohibited actions"),original(record.human||L("सक्षम मानव प्राधिकारी और भूमिका निर्धारण आवश्यक।","Competent human authority and role matrix must be established."))+"\n\n"+L("निषिद्ध कार्रवाई (दर्ज सूची):","Prohibited actions (recorded list):")+"\n"+original(bullets(record.prohibited)));
    section(L("10. संभावित मापदंड (आधाररेखा अप्राप्त)","10. Candidate KPIs (baseline not obtained)"),original(bullets(record.metrics))+"\n\n"+L("आधाररेखा या प्रदर्शन लक्ष्य का कोई दावा नहीं।","No baseline values or performance targets are asserted."));
    section(L("11. लागत, लाभ और वित्तीय मान्यताएँ","11. Costs, benefits and financial assumptions"),L("गणना नहीं की गई। काम की मात्रा, मानव संसाधन, वर्तमान लागत, एकीकरण, होस्टिंग, लाइसेंस, समर्थन एवं सुरक्षा लागत सत्यापित नहीं। बचत, निवेश प्रतिफल या वापसी अवधि का दावा नहीं।","Not calculated. Transaction volumes, staffing allocation, current costs, integration, hosting, licensing, support and security costs have not been established. No savings, ROI or payback period is claimed."));
    section(L("12. खरीद और वैधानिक स्थिति","12. Procurement and legal position"),L("मूल्यांकन नहीं किया गया। वर्तमान मध्य प्रदेश नियम, संस्था की वैधानिक स्थिति, प्रत्यायोजित शक्तियाँ, वित्त/क्रय/विधि समीक्षा और लागू पोर्टल शर्तें जाँचना आवश्यक। यह शोध मसौदा किसी निविदा छूट या नियम से बचने का दावा नहीं करता।","Not assessed. Any procurement route requires project-specific review of current MP rules, purchasing entity legal status and delegated powers, finance/procurement/legal advice and applicable portal conditions. No tender exemption or bypass is asserted."));
    section(L("13. जोखिम और अस्वीकृति की शर्तें","13. Risks and rejection conditions"),original(bullets(record.rejection)));
    if(isMini){
      section(L("14. प्रस्तावित संरचना और एकीकरण के प्रश्न","14. Proposed architecture and integration questions"),L("संरचना चुनी नहीं गई। पहले मूल अभिलेख प्रणाली, अनुमोदित API, पहचान/भूमिका, होस्टिंग वर्गीकरण, डेटा संवेदनशीलता, अभिलेख/ऑडिट की जरूरत और NIC/MPSeDC/विभाग/विक्रेता की मौजूदा क्षमता सत्यापित करें। पर्याप्त होने पर मौजूदा प्रणाली का विन्यास या प्रक्रिया सुधार प्राथमिकता है।","Architecture is not selected. First verify system of record, approved APIs, identity/role model, hosting classification, sensitivity, audit/retention and existing NIC/MPSeDC/department/vendor capability. Prefer process redesign or existing-system configuration where sufficient."));
      section(L("15. कार्यान्वयन की सशर्त अवस्थाएँ (योजना प्रारूप)","15. Implementation stages (planning template only)"),L("चरण A: प्रक्रिया-मालिक सत्यापन और वर्तमान SOP।\nचरण B: मौजूदा प्रणाली/दोहराव का मूल्यांकन।\nचरण C: आधाररेखा और समय मापन।\nचरण D: डेटा, सुरक्षा, विधि और खरीद समीक्षा।\nचरण E: उचित हो तो अनुमोदित परीक्षण का अनुरोध।\nचरण F: पायलट मूल्यांकन और स्वतंत्र स्वीकृति। कोई चरण इस मसौदे से अधिकृत नहीं।","Stage A: process-owner validation and current SOP.\nStage B: existing-system and duplication assessment.\nStage C: baseline/time-and-motion measurement.\nStage D: data/security/legal/procurement review.\nStage E: approved sandbox/POC request, if justified.\nStage F: pilot evaluation and independent acceptance. No stage is authorised."));
      section(L("16. स्वामित्व की कुल लागत के मद","16. Total cost of ownership headings"),L("दायरा और आधाररेखा सत्यापित होने के बाद ही अनुमान: शोध/डिज़ाइन, सॉफ्टवेयर, कंप्यूट/होस्टिंग, एकीकरण, डेटा तैयारी, साइबर सुरक्षा/ऑडिट, प्रशिक्षण, संचालन/सहायता, बैकअप/रिकवरी, कर और निकास/पोर्टेबिलिटी।","Estimate only after scope and baseline are validated: discovery/design, software, compute/hosting, integration, data preparation, cybersecurity/audit, training/change, O&M/support, backup/DR, tax and exit/portability."));
      section(L("17. स्वीकृति और परिणाम मापन","17. Acceptance and outcome measurement"),L("अधिकृत डेटा मिलने के बाद ही आधाररेखा और लक्ष्य तय करें। कार्य समय का मध्यक/P90, पहली बार में पूर्णता, पुनःकार्य, लंबित मामले की आयु, SLA पालन, स्वीकृत परिणाम की लागत, मानव हस्तक्षेप और सुरक्षा/गोपनीयता घटनाएँ मापें।","Define baseline and target only after authorised data collection. Measure median/P90 task time, first-pass completeness, rework, backlog age, SLA adherence, cost per accepted output, human override and security/privacy incidents."));
    }
    const claimLines=record.claimIds.map(id=>{const c=claims.get(id);return c?"- "+id+": "+c.claim_text+" ("+L("स्तर ","grade ")+(c.evidence_grade||L("दर्ज नहीं","not stated"))+")":"- "+id+": "+L("वर्तमान साक्ष्य रजिस्टर में दावा नहीं मिला।","Claim record not found in current evidence registry.");});
    section(L("साक्ष्य दावों के संदर्भ","Evidence claim references"),original(claimLines.join("\n")));
    const sourceLines=record.sourceIds.map(id=>{const x=sources.get(id);return x?"- "+id+": "+x.title+" — "+x.url+" ("+L("अंतिम सत्यापन ","last verified ")+(x.last_verified_at||L("दर्ज नहीं","not recorded"))+")":"- "+id+": "+L("वर्तमान रजिस्टर में स्रोत नहीं मिला।","Source record not found in current registry.");});
    section(L("स्रोत रजिस्टर","Source register"),original(sourceLines.join("\n")));
    lines.push("---",L("यह स्थिर सार्वजनिक शोध रिकॉर्ड से बनाया गया स्वतंत्र संरचित मसौदा है, लाइव AI निष्कर्ष नहीं। अज्ञात तथ्य अज्ञात हैं। मध्य प्रदेश शासन का आधिकारिक दस्तावेज़ या अनुमोदन नहीं।","This is an independent structured research draft from repository records, not live AI inference. Unknown values remain unknown. It is not an official Government of Madhya Pradesh document or endorsement."));
    return lines.join("\n");
  }

  function generateDprDraft() {
    const records=collectDprRecords().filter(x=>x.id===$("#dpr-hypothesis").value);
    const record=records.length===1?records[0]:null;
    if (!record) { resetDprDraft(); $("#dpr-status").textContent = state.lang==="hi"?"शोध रिकॉर्ड उपलब्ध नहीं या अस्पष्ट है।":"No unique research record selected."; return; }
    state.dprFormat = $("#dpr-format").value;
    resetDprDraft();
    state.currentDprMarkdown = record.profileDraft ? window.GovAIProfileDpr.buildProfileDprMarkdown(record.profileDraft,state.dprFormat,state.lang) : buildDprMarkdown(record, state.dprFormat,state.lang);
    if(!state.currentDprMarkdown)return;
    state.currentDprFingerprint=currentDprFingerprint();
    $("#dpr-output").textContent = state.currentDprMarkdown;
    if(record.profileDraft) {
      const list=document.createElement("ul");
      record.profileDraft.sources.forEach(source=>{ const li=document.createElement("li"), link=document.createElement("a"); link.href=source.url; link.target="_blank"; link.rel="noopener noreferrer"; link.textContent=source.evidence_id+" · "+source.title; li.appendChild(link); list.appendChild(li); });
      const heading=document.createElement("h4"); heading.textContent=state.lang==="hi"?"चयनित स्रोत खोलें":"Open selected source references";
      $("#dpr-profile-sources").append(heading,list);
    }
    $("#dpr-output-panel").classList.remove("hidden");
    $("#dpr-print").disabled = false;
    $("#dpr-download").disabled = false;
    $("#dpr-status").textContent = state.lang === "hi"
      ? "Draft तैयार है। यह source-linked research draft है, AI-generated या approved DPR नहीं।"
      : "Draft generated. This is a source-linked research draft, not an AI-generated or approved DPR.";
  }

  function printDprDraft() {
    if (!state.currentDprMarkdown || state.currentDprFingerprint!==currentDprFingerprint()) { resetDprDraft(); return; }
    const win = window.open("", "_blank");
    if (!win) { $("#dpr-status").textContent = "Print window blocked by browser."; return; }
    win.document.write("<!doctype html><html><head><meta charset=\"utf-8\"><title>MP GovAI Draft</title><style>body{font:14px/1.6 Arial,sans-serif;margin:36px;color:#222}pre{white-space:pre-wrap;word-wrap:break-word;font:13px/1.6 Arial,sans-serif}</style></head><body><pre>" + esc(state.currentDprMarkdown) + "</pre></body></html>");
    win.document.close();
    win.focus();
    win.print();
  }

  function downloadDprDraft() {
    if (!state.currentDprMarkdown || state.currentDprFingerprint!==currentDprFingerprint()) { resetDprDraft(); return; }
    const blob = new Blob([state.currentDprMarkdown], {type:"text/markdown;charset=utf-8"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "MP-GovAI-" + $("#dpr-hypothesis").value.replace(/[^A-Za-z0-9_-]/g,"-") + "-" + state.dprFormat + ".md";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function badge(status) {
    const s = String(status || "pending").toLowerCase();
    return `<span class="badge badge-${esc(s.replace(/[^a-z0-9_-]/g,"-"))}">${esc(status || "pending")}</span>`;
  }



  async function loadLiveEntities() {
    const body=$("#live-entity-table"),meta=$("#live-entity-meta"); if(!body||!meta)return;
    const request=++liveRequestGeneration.entity; liveDetailRecords.entity.clear();
    const q=encodeURIComponent($("#live-entity-search")?.value||""),type=encodeURIComponent($("#live-entity-type")?.value||"all");
    body.innerHTML='<tr><td colspan="5">Loading live records…</td></tr>';
    try { const r=await fetch(API_BASE+"/api/entities?q="+q+"&type="+type+"&limit=100",{headers:{"Accept":"application/json"},cache:"no-store"}); const d=await r.json(); if(!r.ok||!d.ok)throw new Error(d.error||"Entity query failed"); if(request!==liveRequestGeneration.entity)return; liveDetailRecords.entity=window.GovAITenderView.indexExactLiveRecords(d.records,"entity");
      body.innerHTML=d.records.length?d.records.map(x=>{const v=x.record||{};return '<tr><td><button type="button" class="record-detail-trigger" data-detail-type="entity" data-detail-id="'+esc(x.entity_id)+'" data-detail-live="true">'+esc(x.name_hi||x.name)+'</button><div class="muted">'+esc(x.entity_id)+'</div></td><td>'+esc(x.entity_type)+'</td><td>'+esc(v.legal_form||v.legal_status||"Not established")+'<div class="muted">Parent: '+esc(v.parent_entity_id||"Not resolved")+'</div></td><td>'+badge(x.verification_status)+'<div class="muted">'+esc(v.record_status||"status not supplied")+'</div></td><td>'+esc(v.last_reviewed_at||x.source_updated_at||"Not recorded")+'</td></tr>'}).join(""):'<tr><td colspan="5" class="empty">No matching database records.</td></tr>';
      initEnhancedTables();
      meta.textContent="Live Neon records · "+d.total+" matching · showing "+d.records.length+" · "+d.as_of;
    } catch(e){if(request!==liveRequestGeneration.entity)return;liveDetailRecords.entity.clear();body.innerHTML='<tr><td colspan="5" class="empty">Live entity query unavailable: '+esc(e.message||e)+'</td></tr>';meta.textContent="Database query failed. Static snapshot remains separate.";}
  }
  async function loadLiveTenders() {
    const body=$("#live-tender-table"),meta=$("#live-tender-meta");if(!body||!meta||state.tenderStatus!=="review"||!$("#live-tender-candidate-panel")?.open)return;
    const request=++liveRequestGeneration.tender;liveDetailRecords.tender.clear();const prev=$("#live-tender-prev"),next=$("#live-tender-next"),page=$("#live-tender-page");if(prev)prev.disabled=true;if(next)next.disabled=true;
    const q=encodeURIComponent($("#live-tender-search")?.value||""),status=encodeURIComponent($("#live-tender-status")?.value||"all"),sort=encodeURIComponent($("#live-tender-sort")?.value||"recent");
    body.innerHTML='<tr><td colspan="7">Loading live records…</td></tr>';
    try {const r=await fetch(API_BASE+"/api/tenders?q="+q+"&status="+status+"&sort="+sort+"&limit="+state.tenderLimit+"&offset="+state.tenderOffset,{headers:{"Accept":"application/json"},cache:"no-store"});const d=await r.json();if(!r.ok||!d.ok)throw new Error(d.error||"Tender query failed");if(request!==liveRequestGeneration.tender||state.tenderStatus!=="review")return;liveDetailRecords.tender=window.GovAITenderView.indexExactLiveRecords(d.records,"tender");
      body.innerHTML=d.records.length?d.records.map(x=>{const v=x.record||{},issuer=x.issuer_name_hi||x.issuer_name||v.issuer_name_as_published||v.issuing_entity_name||"Unresolved issuer",cats=Array.isArray(v.category)?v.category.map(c=>{const cat=arr("tender_taxonomy").find(t=>t.category_id===c);return cat?(state.lang==="hi"?cat.label_hi:cat.label_en):c;}).join(", "):"Classification pending",url=x.official_url||v.official_portal_url||"",source=url?"Source reference stored · open details for provenance":"Source reference not supplied";return '<tr><td><button type="button" class="record-detail-trigger" data-detail-type="tender" data-detail-id="'+esc(x.tender_id)+'" data-detail-live="true">'+esc(x.title)+'</button><div class="muted">'+esc(x.reference_no||"Reference not disclosed")+'</div><div class="muted">'+esc(x.tender_id)+'</div></td><td>'+esc(issuer)+'<div class="muted">'+esc(v.issuer_resolution_status||"issuer status not supplied")+'</div></td><td>'+esc(cats)+'</td><td>'+esc(window.GovAITenderView.displayClock(v.revised_deadline||v.original_deadline,state.lang)||(state.lang==="hi"?"अज्ञात / अप्राप्त":"Unknown / not obtained"))+'</td><td>'+badge(x.lifecycle_status)+'</td><td>'+esc(v.verification_status||"Not recorded")+'<div class="muted">'+esc(x.last_verified_at||"Not verified")+'</div></td><td>'+source+'</td></tr>'}).join(""):'<tr><td colspan="7" class="empty">No matching database records.</td></tr>';
      initEnhancedTables();
      state.tenderTotal=d.total;const start=d.total?state.tenderOffset+1:0,end=state.tenderOffset+d.records.length;
      meta.textContent="Database candidates (NOT verified active) · "+d.total+" matching · showing "+start+"–"+end+" · "+d.as_of;
      if(prev)prev.disabled=state.tenderOffset<=0;if(next)next.disabled=state.tenderOffset+d.records.length>=d.total||d.records.length===0;
      if(page)page.textContent=d.total?"Page "+(Math.floor(state.tenderOffset/state.tenderLimit)+1)+" of "+Math.max(1,Math.ceil(d.total/state.tenderLimit)):"Page 0 of 0";
    }catch(e){if(request!==liveRequestGeneration.tender)return;liveDetailRecords.tender.clear();state.tenderTotal=0;if(prev)prev.disabled=true;if(next)next.disabled=true;body.innerHTML='<tr><td colspan="7" class="empty">Live tender query unavailable: '+esc(e.message||e)+'</td></tr>';meta.textContent="Database query failed. Static snapshot remains separate.";}
  }

  async function loadLiveDatabaseStatus() {
    const stateNode = $("#live-db-state");
    const metricsNode = $("#live-db-metrics");
    const metaNode = $("#live-db-meta");
    const refresh = $("#live-db-refresh");
    if (!stateNode || !metricsNode || !metaNode) return;
    if (refresh) refresh.disabled = true;
    stateNode.innerHTML = '<span>Production database status</span><strong>Checking…</strong>';
    try {
      const response = await fetch(API_BASE + "/api/health", { headers: { "Accept": "application/json" }, cache: "no-store" });
      const result = await response.json();
      if (!response.ok || !result.ok || !result.counts) throw new Error(result.error || "Live database unavailable");
      const c = result.counts;
      stateNode.innerHTML = '<span>Production database</span><strong class="status-good">Connected · HTTP 200</strong>';
      const items = [
        ["Institutions", c.institutions],
        ["Relationships", c.relationships],
        ["Sources", c.sources],
        ["Evidence claims", c.evidence_claims],
        ["Digital systems", c.systems],
        ["Process observations", c.process_observations],
        ["Tender candidates", c.tenders],
        ["Opportunity hypotheses", c.opportunity_hypotheses]
      ];
      metricsNode.innerHTML = items.map(([label, value]) =>
        '<article class="metric-card"><div class="metric-label">' + esc(label) + '</div><div class="metric-value">' + Number(value || 0).toLocaleString() + '</div><div class="metric-note">Live PostgreSQL record count</div></article>'
      ).join("");
      const ai = result.ai === "provider_configured" ? "Configured · inference still requires a live request test" : "Disabled · protected test and durable admission required";
      metaNode.textContent = "AI: " + ai + " · Enabled source monitors: " + Number(c.enabled_sources || 0) + " · As of: " + (result.as_of || "not supplied");
    } catch (error) {
      stateNode.innerHTML = '<span>Production database</span><strong>Unavailable</strong>';
      metricsNode.replaceChildren();
      metaNode.textContent = "Live data could not be loaded: " + String(error.message || error);
    } finally {
      if (refresh) refresh.disabled = false;
    }
  }

  async function checkAssistantApi() {
    const status = $("#assistant-api-status");
    if (!status) return;
    try {
      const response = await fetch(API_BASE + "/api/health", { headers: { "Accept": "application/json" }, cache: "no-store" });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || "API unavailable");
      status.textContent = state.lang === "hi"
        ? `Database connected · ${result.counts.institutions} संस्थाएँ · ${result.counts.sources} sources · AI: ${result.ai === "provider_configured" ? "configured" : "सुरक्षित समीक्षा तक बंद; केवल प्रकाशित शोध खोज"}`
        : `Database connected · ${result.counts.institutions} institutions · ${result.counts.sources} sources · AI: ${result.ai}`;
      status.classList.toggle("is-ready", true);
    } catch (error) {
      status.textContent = state.lang === "hi"
        ? "Backend deployment अभी उपलब्ध नहीं है। कृपया deployment के बाद पुनः जाँचें।"
        : "Backend deployment is not yet available. Recheck after deployment.";
      status.classList.remove("is-ready");
    }
  }

  async function askAssistant(event) {
    event.preventDefault();
    const input = $("#assistant-question");
    const button = $("#assistant-submit");
    const messages = $("#assistant-messages");
    const question = String(input.value || "").trim();
    if (!question) return;
    const user = document.createElement("div");
    user.className = "assistant-message assistant-user";
    user.textContent = question;
    messages.appendChild(user);
    const pending = document.createElement("div");
    pending.className = "assistant-message assistant-response";
    pending.textContent = state.lang === "hi" ? "Evidence retrieve किया जा रहा है…" : "Retrieving evidence…";
    messages.appendChild(pending);
    button.disabled = true;
    try {
      const response = await fetch(API_BASE + "/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ question, language: state.lang })
      });
      const result = await response.json();
      pending.textContent = result.answer || result.message || result.detail || result.error || "No response";
      if (result.evidence_ids && result.evidence_ids.length) {
        const citations = document.createElement("div");
        citations.className = "assistant-citations";
        citations.textContent = (state.lang === "hi" ? "साक्ष्य रिकॉर्ड: " : "Evidence records: ") + result.evidence_ids.join(", ");
        pending.appendChild(citations);
      } else if (result.retrieved_evidence_count !== undefined) {
        const citations = document.createElement("div");
        citations.className = "assistant-citations";
        citations.textContent = (state.lang === "hi" ? "Retrieved evidence: " : "Retrieved evidence: ") + result.retrieved_evidence_count;
        pending.appendChild(citations);
      }
      if (!response.ok) pending.classList.add("assistant-warning");
    } catch (error) {
      pending.textContent = state.lang === "hi" ? "Assistant API से संपर्क नहीं हो पाया।" : "Could not reach the assistant API.";
      pending.classList.add("assistant-warning");
    } finally {
      button.disabled = false;
      input.value = "";
      messages.scrollTop = messages.scrollHeight;
    }
  }

  function renderDataHealth() {
    const panel = $("#data-health");
    if (!panel || !window.GOVAI) return;
    const loaded = Number(window.GOVAI.loadedCount || 0);
    const total = Number(window.GOVAI.totalCount || 0);
    const failed = Array.isArray(window.GOVAI.loadErrors) ? window.GOVAI.loadErrors : [];
    const title = panel.querySelector(".data-health-title");
    const detail = panel.querySelector(".data-health-detail");
    const diagnostics = panel.querySelector(".data-health-errors");
    const list = panel.querySelector(".data-health-error-list");
    panel.classList.toggle("has-errors", failed.length > 0);
    title.textContent = failed.length
      ? (state.lang === "hi" ? "डेटा लोडिंग में समस्या मिली" : "Dataset loading errors detected")
      : (state.lang === "hi" ? "शोध डेटा सफलतापूर्वक लोड हुआ" : "Research datasets loaded successfully");
    detail.textContent = state.lang === "hi"
      ? `${loaded}/${total} datasets सफलतापूर्वक लोड · ${failed.length} विफल · जाँच: ${window.GOVAI.completedAt || "जारी"}`
      : `${loaded}/${total} datasets loaded · ${failed.length} failed · checked: ${window.GOVAI.completedAt || "pending"}`;
    if (diagnostics && list) {
      diagnostics.classList.toggle("hidden", failed.length === 0);
      list.replaceChildren(...failed.map(item => {
        const li = document.createElement("li");
        li.textContent = `${item.dataset}: ${item.error} (${item.url})`;
        return li;
      }));
    }
  }

  function render() {
    if (!window.GOVAI) return;
    renderDataHealth();
    renderOverview(); renderEntities(); renderTenders(); renderOpportunities(); renderEvidence(); renderDprStudio();
    initEnhancedTables();
    renderWorkspaceHelp();
    $("#studio-note").textContent = t("proposalNote");
    $("#nav-label-overview").textContent = t("overview");
    $("#nav-label-assistant").textContent = t("assistant");
    $("#nav-label-entities").textContent = t("entities");
    $("#nav-label-tenders").textContent = t("tenders");
    $("#nav-label-opportunities").textContent = t("opportunities");
    $("#nav-label-evidence").textContent = t("evidence");
    $("#nav-label-studio").textContent = t("studio");
    $("#prototype-label").textContent = t("prototype");
    $("#language-toggle").textContent = state.lang === "hi" ? "EN" : "हिंदी";
    document.documentElement.lang=state.lang;
  }



  // Contextual bilingual help: explain evidence maturity and safe interpretation in each workspace.
  const workspaceHelp = {
    overview: {
      hi: ["यह डैशबोर्ड research snapshot, live database metrics और operational status को अलग-अलग दिखाता है।",
        "किसी registry का observed count statewide legal total या पूर्ण coverage नहीं है।",
        "Verified, candidate, hypothesis और pending validation को अलग पढ़ें; खाली सूची का अर्थ शून्य सरकारी गतिविधि नहीं है।"],
      en: ["This dashboard separates research snapshots, live database metrics and operational status.",
        "An observed registry count is not a statewide legal total or proof of complete coverage.",
        "Read verified, candidate, hypothesis and pending-validation states separately; an empty list does not mean zero government activity."]
    },
    entities: {
      hi: ["संस्था का नाम या directory entry अपने-आप कानूनी अस्तित्व, parentage या वर्तमान status प्रमाणित नहीं करता।",
        "GAD Schedule, IGOD और e-Service अलग taxonomies हैं; उनके counts को जोड़ें नहीं।",
        "Unresolved identity और parent links को owner/primary-source evidence मिलने तक unresolved ही रखें।"],
      en: ["A name or directory entry does not by itself prove legal existence, parentage or current status.",
        "GAD Schedule, IGOD and e-Service are different taxonomies; do not add their counts together.",
        "Keep unresolved identity and parent links unresolved until supported by primary-source or owner evidence."]
    },
    tenders: {
      hi: ["यह technology और technology-bearing procurement का research view है, सभी सरकारी tenders की guaranteed complete feed नहीं।",
        "Candidate, published, corrigendum, award और implementation अलग lifecycle states हैं; official portal पर current status पुनः जाँचें।",
        "कोई record bid invitation, eligibility, award या unsolicited proposal की अनुमति अपने-आप नहीं देता।"],
      en: ["This is a research view of technology and technology-bearing procurement, not a guaranteed complete feed of every government tender.",
        "Candidate, published, corrigendum, award and implementation are different lifecycle states; recheck current status on the official portal.",
        "A record does not itself establish bid invitation, eligibility, award or permission for an unsolicited proposal."]
    },
    opportunities: {
      hi: ["Hypothesis किसी संभावित समस्या का शोध-संकेत है, confirmed workflow gap या approved opportunity नहीं।",
        "पहले वर्तमान process, existing system, rules, exceptions, owner और baseline मापें; फिर सबसे सरल सुधार विकल्प चुनें।",
        "AI को approval, signature, dispatch, adjudication या किसी competent officer के निर्णय का विकल्प न मानें।"],
      en: ["A hypothesis is a research lead, not a confirmed workflow gap or approved opportunity.",
        "First establish the current process, existing systems, rules, exceptions, owner and baseline; then choose the simplest improvement.",
        "AI is not a substitute for approval, signature, dispatch, adjudication or a competent officer's decision."]
    },
    evidence: {
      hi: ["Evidence grade स्रोत/दावे की research maturity बताता है; यह अपने-आप सत्यता या कानूनी वैधता का प्रमाणपत्र नहीं।",
        "Exact URL या ID match केवल linkage check है, source authenticity या claim correctness का निर्णय नहीं।",
        "Review-required एक review queue flag है, false-claim verdict नहीं; duplicate URLs को merge करने से पहले human review चाहिए।"],
      en: ["Evidence grade describes research maturity; it is not a certificate of truth or legal validity.",
        "An exact URL or ID match is a linkage check, not a decision on source authenticity or claim correctness.",
        "Review-required is a review-queue flag, not a false-claim verdict; duplicate URLs require human review before any merge."]
    },
    assistant: {
      hi: ["Assistant की उपलब्धता production health और provider configuration पर निर्भर है; disabled या unconfigured होने पर कोई live AI inference नहीं हुआ।",
        "उत्तर का उपयोग करने से पहले citations, source date, scope और verification status जाँचें।",
        "Public prototype में employee PII, confidential files, credentials, case records या restricted government data न डालें।"],
      en: ["Assistant availability depends on production health and provider configuration; disabled or unconfigured means no live AI inference occurred.",
        "Before relying on an answer, check citations, source date, scope and verification status.",
        "Do not enter employee PII, confidential files, credentials, case records or restricted government data into this public prototype."]
    },
    studio: {
      hi: ["यह Concept Note / Mini-DPR प्रारंभिक research draft है, स्वीकृत DPR, वित्तीय sanction या सरकारी निर्णय नहीं।",
        "Draft में assumptions, unknowns, source references, existing-system overlap और human review gates बनाए रखें।",
        "Cost, savings, KPI baseline, procurement route और implementation ownership बिना प्रमाण के न भरें।"],
      en: ["The Concept Note / Mini-DPR is a preliminary research draft, not an approved DPR, financial sanction or government decision.",
        "Preserve assumptions, unknowns, source references, existing-system overlap and human-review gates in every draft.",
        "Do not invent costs, savings, KPI baselines, procurement routes or implementation ownership."]
    }
  };
  function renderWorkspaceHelp() {
    Object.entries(workspaceHelp).forEach(([viewId, copy]) => {
      const view = document.getElementById("view-" + viewId);
      if (!view) return;
      let panel = view.querySelector(":scope > [data-context-help]");
      if (!panel) {
        panel = document.createElement("details");
        panel.className = "context-help";
        panel.dataset.contextHelp = "true";
        panel.setAttribute("aria-label", "Workspace interpretation guide");
        view.insertBefore(panel, view.firstElementChild);
      }
      const lines = copy[state.lang] || copy.hi;
      const summary = state.lang === "hi" ? "इस कार्यक्षेत्र को कैसे पढ़ें" : "How to read this workspace";
      panel.innerHTML = "<summary>" + summary + "</summary><ul>" +
        lines.map(line => "<li>" + esc(line) + "</li>").join("") + "</ul>";
    });
  }

  // Reusable accessible sorting and pagination for the primary evidence/data tables.
  const enhancedTableState = new WeakMap();
  const enhancedTableIds = ["entity-table","entity-coverage-table","p1-institution-queue-table","tender-table","source-table","evidence-table","live-entity-table","live-tender-table","statewide-process-evidence-table","process-evidence-table","department-enquiry-compliance-table","statewide-system-coverage-table"];
  function applyEnhancedTable(table) {
    const state = enhancedTableState.get(table);
    if (!state) return;
    const body = table.tBodies[0];
    if (!body) return;
    const allRows = [...body.rows].filter(row => !row.querySelector("td.empty"));
    if (state.sortIndex !== null) {
      allRows.sort((a,b) => {
        const av = a.cells[state.sortIndex]?.innerText.trim() || "";
        const bv = b.cells[state.sortIndex]?.innerText.trim() || "";
        return av.localeCompare(bv, undefined, {numeric:true,sensitivity:"base"}) * state.sortDirection;
      });
      allRows.forEach(row => body.appendChild(row));
    }
    const total = allRows.length;
    const pages = Math.max(1, Math.ceil(total / state.pageSize));
    state.page = Math.min(state.page, pages - 1);
    const start = state.page * state.pageSize;
    allRows.forEach((row,index) => { row.hidden = index < start || index >= start + state.pageSize; });
    const toolbar = state.toolbar;
    const count = toolbar.querySelector("[data-table-count]");
    const prev = toolbar.querySelector("[data-table-prev]");
    const next = toolbar.querySelector("[data-table-next]");
    const size = toolbar.querySelector("[data-table-size]");
    if (count) count.textContent = total ? (start + 1) + "–" + Math.min(start + state.pageSize,total) + " / " + total : (state.lang === "hi" ? "कोई रिकॉर्ड नहीं" : "No records");
    if (prev) prev.disabled = state.page === 0;
    if (next) next.disabled = state.page >= pages - 1;
    if (size) size.value = String(state.pageSize);
    [...(table.tHead?.rows[0]?.cells || [])].forEach((th,index) => {
      if (th.dataset.tableSortFor !== table.id) return;
      th.setAttribute("aria-sort", state.sortIndex === index ? (state.sortDirection === 1 ? "ascending" : "descending") : "none");
      th.classList.toggle("is-sorted", state.sortIndex === index);
    });
  }
  function initEnhancedTables() {
    enhancedTableIds.forEach(id => {
      const table = $("#" + id);
      if (!table || !table.tHead?.rows[0] || !table.tBodies[0]) return;
      let state = enhancedTableState.get(table);
      if (!state) {
        const toolbar = document.createElement("div");
        toolbar.className = "table-tools";
        toolbar.innerHTML = '<span class="table-count" data-table-count></span><div class="table-tool-actions"><label class="table-size-label">Rows <select data-table-size aria-label="Rows per page"><option value="10">10</option><option value="25">25</option><option value="50">50</option></select></label><button type="button" class="btn table-page-btn" data-table-prev>Previous</button><button type="button" class="btn table-page-btn" data-table-next>Next</button></div>';
        table.parentElement.insertBefore(toolbar, table);
        state = {page:0,pageSize:10,sortIndex:null,sortDirection:1,toolbar};
        enhancedTableState.set(table,state);
        [...table.tHead.rows[0].cells].forEach((th,index) => {
          th.dataset.tableSortFor = id;
          th.dataset.tableSortIndex = String(index);
          th.tabIndex = 0;
          th.setAttribute("role","button");
          th.setAttribute("aria-label",(th.innerText.trim() || "Column") + " sort");
          th.title = "Sort by " + th.innerText.trim();
        });
      }
      applyEnhancedTable(table);
    });
  }
  document.addEventListener("click", event => {
    const sortHead = event.target.closest("th[data-table-sort-for]");
    if (sortHead) {
      const table = $("#" + sortHead.dataset.tableSortFor), state = table && enhancedTableState.get(table);
      if (!state) return;
      const index = Number(sortHead.dataset.tableSortIndex);
      state.sortDirection = state.sortIndex === index ? -state.sortDirection : 1;
      state.sortIndex = index; state.page = 0; applyEnhancedTable(table);
      return;
    }
    const control = event.target.closest("[data-table-prev],[data-table-next]");
    if (control) {
      const toolbar = control.closest(".table-tools");
      const table = toolbar?.nextElementSibling?.tagName === "TABLE" ? toolbar.nextElementSibling : toolbar?.parentElement?.querySelector("table");
      const state = table && enhancedTableState.get(table);
      if (!state) return;
      state.page += control.hasAttribute("data-table-next") ? 1 : -1;
      applyEnhancedTable(table);
    }
  });
  document.addEventListener("keydown", event => {
    const th = event.target.closest?.("th[data-table-sort-for]");
    if (th && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); th.click(); }
  });
  document.addEventListener("change", event => {
    if (!event.target.matches("[data-table-size]")) return;
    const toolbar = event.target.closest(".table-tools");
    const table = toolbar?.nextElementSibling?.tagName === "TABLE" ? toolbar.nextElementSibling : toolbar?.parentElement?.querySelector("table");
    const state = table && enhancedTableState.get(table);
    if (!state) return;
    state.pageSize = Number(event.target.value) || 10; state.page = 0; applyEnhancedTable(table);
  });


  function detailText(value) {
    if (value === null || value === undefined || value === "") return "Not recorded";
    if (Array.isArray(value)) return value.length ? value.map(v => typeof v === "object" ? JSON.stringify(v) : String(v)).join(" · ") : "None recorded";
    if (typeof value === "object") return JSON.stringify(value, null, 2);
    return String(value);
  }
  function detailField(label, value) {
    return '<div class="record-detail-field"><span>'+esc(label)+'</span><strong>'+esc(detailText(value))+'</strong></div>';
  }
  function detailSection(title, body) {
    return '<section class="record-detail-section"><h3>'+esc(title)+'</h3>'+body+'</section>';
  }
  function detailLinks(title, records, labelFn, idFn) {
    if (!records.length) return detailSection(title,'<p class="muted">No exact linked records found in the current research snapshot.</p>');
    return detailSection(title,'<ul class="record-detail-links">'+records.map(x=>'<li><span>'+esc(labelFn(x))+'</span><small>'+esc(idFn(x))+'</small></li>').join('')+'</ul>');
  }
  function openRecordDetail(type,id,liveRecord) {
    const entities=[...arr("departments"),...arr("entities")];
    const claims=arr("evidence_claims"),sources=arr("sources"),tenders=arr("tenders");
    const systems=arr("digital_system_observations"),relationships=arr("source_relationships");
    let record=liveRecord ? (liveRecord.record || liveRecord) : null, title="Record details", subtitle=id, body="";
    if(type==="entity") {
      record=record || entities.find(x=>x.entity_id===id);
      if(!record)return;
      title=record.name_hi||record.name||id; subtitle=record.entity_id+" · "+(record.entity_type||"institution");
      body=detailSection("Institution identity",[
        detailField("English name",record.name),detailField("Entity type",record.entity_type),
        detailField("Record status",record.record_status),detailField("Verification",record.verification_status),
        detailField("Legal form",record.legal_form),detailField("Ownership",record.ownership_status),
        detailField("Parent entity",record.parent_entity_id),detailField("Headquarters",record.headquarters),
        detailField("Effective from / to",[record.effective_from,record.effective_to]),
        detailField("Last reviewed",record.last_reviewed_at),detailField("Next review",record.next_review_at),
        detailField("Scope notes",record.notes)
      ].join(""));
      const ids=record.evidence_ids||[];
      const linkedClaims=claims.filter(x=>ids.includes(x.claim_id)||x.entity_id===id);
      const sourceIds=new Set([...(record.source_ids||[]),...linkedClaims.map(x=>x.source_id).filter(Boolean)]);
      const linkedSources=sources.filter(x=>sourceIds.has(x.source_id));
      const linkedTenders=tenders.filter(x=>x.issuing_entity_id===id);
      const linkedSystems=systems.filter(x=>x.entity_id===id||x.related_entity_id===id||x.department_entity_id===id);
      body+=detailLinks("Evidence claims",linkedClaims,x=>x.claim_text,x=>x.claim_id);
      body+=detailLinks("Source records",linkedSources,x=>x.title||x.publisher,x=>x.source_id);
      body+=detailLinks("Existing systems",linkedSystems,x=>x.system_name||x.name||x.system_id,x=>x.system_observation_id||x.system_id);
      body+=detailLinks("Technology tenders",linkedTenders,x=>x.title,x=>x.tender_id);
    } else if(type==="tender") {
      record=record||tenders.find(x=>x.tender_id===id);if(!record)return;
      title=record.title||id;subtitle=record.tender_id+" · "+(record.reference_number||"Reference not disclosed");
      const issuer=entities.find(x=>x.entity_id===record.issuing_entity_id);
      body=detailSection("Procurement record",[
        detailField("Issuer as published",record.issuer_name_as_published),detailField("Resolved issuer",issuer?.name||record.issuing_entity_id),
        detailField("Issuer resolution",record.issuer_resolution_status),detailField("Technology categories",record.category),
        detailField("Lifecycle status",record.current_status),detailField("Verification status",record.verification_status),
        detailField("Classification status",record.classification_status),detailField("Publication date",record.publish_date),
        detailField("Original / revised deadline",[record.original_deadline,record.revised_deadline]),
        detailField("Last verified",record.last_verified_at),detailField("Official source URL (reference only)",record.official_portal_url||record.official_url),detailField("Archived tender document",record.archived_document_status||"Not archived / availability not established"),detailField("Estimated value",record.estimated_value),
        detailField("Review notes",record.review?.notes)
      ].join(""));
      const linkedClaims=claims.filter(x=>(record.evidence_ids||[]).includes(x.claim_id));
      const linkedSources=sources.filter(x=>x.source_id===record.source_id||(record.source_document_ids||[]).includes(x.source_id));
      body+=detailLinks("Evidence claims",linkedClaims,x=>x.claim_text,x=>x.claim_id);
      body+=detailLinks("Source records",linkedSources,x=>x.title||x.publisher,x=>x.source_id);
      body+=detailLinks("Lifecycle observations",record.lifecycle_observations||[],x=>x.summary,x=>x.event_type||x.observed_at||"Observation");
      body+=detailSection("Official source reference",record.official_portal_url?'<p class="muted">Source URL retained for provenance: '+esc(record.official_portal_url)+'</p>':'<p class="muted">Official URL not supplied.</p>');
    } else if(type==="source") {
      record=record||sources.find(x=>x.source_id===id);if(!record)return;
      title=record.title||id;subtitle=record.source_id+" · "+(record.publisher||record.host||"Publisher not recorded");
      const rel=relationships.find(x=>x.source_id===id)||{};
      const linkedClaims=claims.filter(x=>(rel.related_claim_ids||[]).includes(x.claim_id)||x.source_id===id||x.source_url===record.url);
      const linkedEntities=entities.filter(x=>(rel.related_entity_ids||[]).includes(x.entity_id));
      const linkedSystems=systems.filter(x=>(rel.related_system_observation_ids||[]).includes(x.system_observation_id));
      const linkedTenders=tenders.filter(x=>(rel.related_tender_ids||[]).includes(x.tender_id));
      body=detailSection("Source profile",[
        detailField("Publisher",record.publisher),detailField("Category",record.source_type),
        detailField("URL",record.url),detailField("Scope",record.scope),
        detailField("Evidence grade",record.evidence_grade),detailField("Last verified",record.last_verified_at),
        detailField("Monitoring mode",record.monitoring_mode),detailField("Terms review",record.terms_review_status),
        detailField("Enabled",record.enabled),detailField("Notes",record.notes),
        detailField("Relationship status",rel.relationship_status)
      ].join(""));
      const safeSource=window.GovAITenderView.safeLink(record.url);
      if(safeSource)body+=detailSection("Recorded source link",'<p><a href="'+esc(safeSource)+'" target="_blank" rel="noopener noreferrer">'+esc(state.lang==="hi"?"दर्ज स्रोत खोलें (नई जाँच नहीं)":"Open recorded source (not rechecked)")+'</a></p>');
      body+=detailLinks("Evidence claims",linkedClaims,x=>x.claim_text,x=>x.claim_id);
      body+=detailLinks("Institutions",linkedEntities,x=>x.name_hi||x.name,x=>x.entity_id);
      body+=detailLinks("Existing systems",linkedSystems,x=>x.system_name||x.name,x=>x.system_observation_id);
      body+=detailLinks("Tender records",linkedTenders,x=>x.title,x=>x.tender_id);
    } else if(type==="system") {
      record=record||systems.find(x=>x.system_observation_id===id);if(!record)return;
      title=record.system_name||id;subtitle=record.system_observation_id+" · "+(record.system_category||"system");
      body=detailSection("Existing system observation",[
        detailField("Owner as published",record.owner_named_as_published),detailField("Owner entity candidate",record.owner_entity_candidate_id),
        detailField("Observed scope",record.observed_scope||record.scope),detailField("Public portal",record.public_portal_url),
        detailField("Official description",record.official_description_url),detailField("Capabilities",record.publicly_described_capabilities),
        detailField("Operational status",record.operational_status),detailField("Employee workflow use",record.employee_workflow_usage),
        detailField("Department integrations",record.department_integrations),detailField("Live data refresh",record.live_data_refresh),
        detailField("Vendor and contract",record.vendor_and_contract),detailField("Security and access controls",record.security_and_access_controls),
        detailField("Evidence grade",record.evidence_grade),detailField("Last reviewed",record.last_reviewed_at),
        detailField("Next verification",record.next_verification)
      ].join(""));
      body+=detailLinks("Evidence claims",claims.filter(x=>x.claim_id===record.source_claim_id),x=>x.claim_text,x=>x.claim_id);
      body+=detailLinks("Source records",sources.filter(x=>(record.source_ids||[]).includes(x.source_id)||x.source_id===record.source_id),x=>x.title||x.publisher,x=>x.source_id);
      body+=detailLinks("System relationships",arr("system_relationship_observations").filter(x=>x.system_a_id===id||x.system_b_id===id),x=>x.relationship_type,x=>x.relationship_id);
    } else if(type==="process") {
      const all=[...arr("statewide_process_observations"),...arr("process_surface_observations")];
      record=record||all.find(x=>(x.process_observation_id||x.observation_id)===id);if(!record)return;
      title=record.process_name||record.observed_process_topic||id;subtitle=id+" · "+(record.process_domain||record.scope_level||"process observation");
      body=detailSection("Process observation and evidence boundary",[
        detailField("Scope",record.scope_description||record.district_candidate_id||record.scope_level),
        detailField("Domain",record.process_domain),detailField("Observed topic",record.observed_process_topic),
        detailField("Workflow summary",record.workflow_summary||record.workflow_steps),
        detailField("Documented steps",record.documented_steps),detailField("Sequence completeness",record.sequence_completeness),
        detailField("Roles as published",record.roles_as_published||record.roles),
        detailField("Roles not published",record.roles_not_published),detailField("Inputs and outputs",record.inputs_and_outputs),
        detailField("Trigger and frequency",record.trigger_and_frequency),detailField("Current volume",record.current_volume||record.volume),
        detailField("Current workflow verification",record.current_workflow_verification||record.local_deployment_verification),
        detailField("Candidate status",record.candidate_status),detailField("Verified gap",record.verified_gap),
        detailField("Automation decision",record.automation_decision),detailField("Human control boundary",record.human_control_boundary),
        detailField("Data and security boundary",record.data_and_security_boundary),
        detailField("Unresolved questions",record.unresolved_questions),detailField("Next validation actions",record.next_validation_actions)
      ].join(""));
      const sysIds=record.system_observation_ids||[];
      body+=detailLinks("Existing systems",systems.filter(x=>sysIds.includes(x.system_observation_id)),x=>x.system_name,x=>x.system_observation_id);
      const claimIds=record.claim_ids||record.manual_claim_ids||[];
      body+=detailLinks("Evidence claims",claims.filter(x=>claimIds.includes(x.claim_id)),x=>x.claim_text,x=>x.claim_id);
      const sourceIds=record.source_ids||record.manual_source_ids||[];
      body+=detailLinks("Source records",sources.filter(x=>sourceIds.includes(x.source_id)),x=>x.title||x.publisher,x=>x.source_id);
    } else if(type==="role") {
      record=record||arr("role_family_observations").find(x=>x.observation_id===id);if(!record)return;
      title=record.role_family||id;subtitle=record.observation_id+" · role-family observation";
      body=detailSection("Published role-family observation",[
        detailField("Department / function",record.department_or_function),detailField("Role family",record.role_family),
        detailField("Directory entry count",record.directory_entry_count),detailField("Unit",record.unit),
        detailField("Status",record.status),detailField("Evidence grade",record.evidence_grade),
        detailField("Source page last updated",record.source_page_last_updated),detailField("Retrieved at",record.retrieved_at),
        detailField("Not workforce strength",record.not_workforce_strength),detailField("Notes",record.notes),
        detailField("Personal data stored",record.personal_data_stored)
      ].join(""));
      body+=detailLinks("Source record",sources.filter(x=>x.source_id===record.source_id),x=>x.title,x=>x.source_id);
      body+=detailLinks("Evidence claim",claims.filter(x=>x.claim_id===record.source_claim_id),x=>x.claim_text,x=>x.claim_id);
    } else if(type==="role_responsibility") {
      record=record||arr("process_role_responsibility_map").find(x=>x.role_observation_id===id);if(!record)return;
      title=record.role_family||id;subtitle=record.role_observation_id+" · responsibility observation";
      body=detailSection("Role and responsibility",[
        detailField("Responsibility",record.responsibility),detailField("Basis",record.basis),
        detailField("Role status",record.role_status),detailField("Current local assignment",record.current_local_assignment),
        detailField("District candidate",record.district_candidate_id),detailField("Notes",record.notes),
        detailField("Personal data stored",record.person_data_stored)
      ].join(""));
      body+=detailLinks("Source record",sources.filter(x=>x.source_id===record.source_id),x=>x.title,x=>x.source_id);
      body+=detailLinks("Evidence claim",claims.filter(x=>x.claim_id===record.claim_id),x=>x.claim_text,x=>x.claim_id);
    } else if(type==="policy") {
      record=record||arr("statewide_policy_control_observations").find(x=>x.observation_id===id);if(!record)return;
      title=record.document_number||record.observation_id;subtitle=record.observation_id+" · policy/control observation";
      body=detailSection("Policy and control requirements",[
        detailField("Issuer",record.issuer),detailField("Document number",record.document_number),
        detailField("Issued on",record.issued_on),detailField("Scope",record.scope),
        detailField("Directive summary",record.directive_summary),detailField("Control requirements",record.control_requirements),
        detailField("Signature routes",record.signature_routes),detailField("Human approval required",record.human_approval_required),
        detailField("AI signing allowed",record.ai_signing_allowed),detailField("AI approval allowed",record.ai_approval_allowed),
        detailField("AI dispatch allowed",record.ai_dispatch_allowed),detailField("Current compliance status",record.current_compliance_status),
        detailField("Data protection rule",record.data_protection_rule),detailField("Evidence grade",record.evidence_grade),
        detailField("Notes",record.notes)
      ].join(""));
      body+=detailLinks("Source records",sources.filter(x=>x.source_id===record.source_id),x=>x.title,x=>x.source_id);
      body+=detailLinks("Evidence claims",claims.filter(x=>(record.claim_ids||[]).includes(x.claim_id)),x=>x.claim_text,x=>x.claim_id);
    } else if(type==="compliance") {
      record=record||arr("department_enquiry_compliance_controls").find(x=>x.control_id===id);if(!record)return;
      title=record.control_name||id;subtitle=record.control_id+" · Department Enquiry / CCA control";
      body=detailSection("Compliance control and owner-validation boundary",[
        detailField("Legal basis",record.legal_basis),detailField("Statutory requirement",record.statutory_requirement),
        detailField("Existing portal evidence",record.existing_portal_evidence),detailField("Evidence status",record.evidence_status),
        detailField("Verification status",record.verification_status),detailField("Acceptance criteria",record.acceptance_criteria),
        detailField("Accountable role hypothesis",record.accountable_role_hypothesis),detailField("Owner confirmation required",record.owner_confirmation_required),
        detailField("Human authority boundary",record.human_authority_boundary),detailField("Privacy/security boundary",record.privacy_security_boundary),
        detailField("Duplicate-build decision",record.duplicate_build_decision),detailField("Next validation action",record.next_validation_action)
      ].join(""));
      body+=detailLinks("Existing systems",systems.filter(x=>(record.linked_system_ids||[]).includes(x.system_observation_id)),x=>x.system_name,x=>x.system_observation_id);
      body+=detailLinks("Source records",sources.filter(x=>(record.source_ids||[]).includes(x.source_id)),x=>x.title,x=>x.source_id);
      body+=detailLinks("Evidence claims",claims.filter(x=>(record.claim_ids||[]).includes(x.claim_id)),x=>x.claim_text,x=>x.claim_id);
    } else if(type==="system_relationship") {
      record=record||arr("system_relationship_observations").find(x=>x.relationship_id===id);if(!record)return;
      title=record.relationship_type||id;subtitle=record.relationship_id+" · system relationship";
      body=detailSection("System identity and anti-duplication assessment",[
        detailField("System A",record.system_a_id),detailField("System B",record.system_b_id),
        detailField("Relationship type",record.relationship_type),detailField("Relationship status",record.relationship_status),
        detailField("Evidence basis",record.evidence_basis),detailField("Overlap scope",record.overlap_scope),
        detailField("No-duplicate-build rule",record.no_duplicate_build_rule),detailField("Unresolved items",record.unresolved_items)
      ].join(""));
      body+=detailLinks("Source records",sources.filter(x=>(record.source_ids||[]).includes(x.source_id)),x=>x.title,x=>x.source_id);
      body+=detailLinks("Evidence claims",claims.filter(x=>(record.claim_ids||[]).includes(x.claim_id)),x=>x.claim_text,x=>x.claim_id);
    } else if(type==="responsibility") {
      record=record||arr("system_responsibility_observations").find(x=>x.responsibility_observation_id===id);if(!record)return;
      title=record.system_name||id;subtitle=record.responsibility_observation_id+" · responsibility mapping";
      body=detailSection("System responsibility layers",[
        detailField("System",record.system_name),detailField("System observation ID",record.system_observation_id),
        detailField("Roles and published attribution",record.roles),detailField("Owner identity verified",record.owner_identity_verified),
        detailField("Current December 2026 assignment verified",record.current_dec_2026_assignment_verified),
        detailField("Notes",record.notes),detailField("Next validation actions",record.next_validation_actions)
      ].join(""));
      body+=detailLinks("Source records",sources.filter(x=>(record.source_ids||[]).includes(x.source_id)),x=>x.title,x=>x.source_id);
      body+=detailLinks("Evidence claims",claims.filter(x=>(record.claim_ids||[]).includes(x.claim_id)),x=>x.claim_text,x=>x.claim_id);
    } else if(type==="coverage") {
      record=record||arr("system_coverage_observations").find(x=>x.observation_id===id);if(!record)return;
      title=record.system_name||id;subtitle=record.observation_id+" · system coverage observation";
      body=detailSection("Coverage statement and measurement caveats",[
        detailField("Snapshot date",record.snapshot_date),detailField("Scope",record.scope),
        detailField("Reported metrics",record.metric_values),detailField("Statement status",record.statement_status),
        detailField("Verification grade",record.verification_grade),detailField("Current December 2026 status",record.current_dec_2026_status),
        detailField("Notes and caveats",record.notes),detailField("Source ID",record.source_id),detailField("Claim ID",record.claim_id)
      ].join(""));
      body+=detailLinks("Source record",sources.filter(x=>x.source_id===record.source_id),x=>x.title,x=>x.source_id);
      body+=detailLinks("Evidence claim",claims.filter(x=>x.claim_id===record.claim_id),x=>x.claim_text,x=>x.claim_id);
    } else if(type==="claim") {
      record=record||claims.find(x=>x.claim_id===id);if(!record)return;
      title="Evidence claim";subtitle=record.claim_id;
      const linkedSource=sources.filter(x=>x.url===record.source_url||x.source_id===record.source_id);
      body=detailSection("Claim and verification",[
        detailField("Claim",record.claim_text),detailField("Publisher",record.publisher),
        detailField("Evidence grade",record.evidence_grade),detailField("Verification status",record.verification_status),
        detailField("Confidence",record.confidence),detailField("Published date",record.published_date),
        detailField("Retrieved date",record.retrieved_at),detailField("Review required",record.review_required),
        detailField("Scope limitation",record.scope_limit),detailField("Source URL",record.source_url)
      ].join(""));
      body+=detailLinks("Matched source records",linkedSource,x=>x.title||x.publisher,x=>x.source_id);
      if(record.source_url)body+=detailSection("Open primary source",'<p><a href="'+esc(record.source_url)+'" target="_blank" rel="noopener">Open cited source ↗</a></p>');
    }
    const modal=$("#record-detail-modal");
    $("#record-detail-title").textContent=title;
    $("#record-detail-subtitle").textContent=subtitle;
    if(type==="tender") body += '<section class="detail-section" id="tender-document-manifest"><h4>In-platform document archive</h4><p class="muted">Checking archived document metadata…</p></section>';
    $("#record-detail-content").innerHTML=body;
    modal.hidden=false;modal.setAttribute("aria-hidden","false");
    modal.querySelector(".record-detail-dialog").focus();
    document.body.classList.add("record-detail-open");
    if(type==="tender") {
      const manifest=$("#tender-document-manifest");
      fetch("/api/tender-documents?tender_id="+encodeURIComponent(id),{headers:{"Accept":"application/json"},cache:"no-store"})
        .then(response=>response.json().then(data=>({ok:response.ok,data})))
        .then(({ok,data})=>{
          if(!manifest||!manifest.isConnected)return;
          if(!ok||!data.ok) { manifest.innerHTML='<h4>In-platform document archive</h4><p class="muted">Archive metadata is currently unavailable. This does not mean a document exists or is archived.</p>';return; }
          const docs=data.records||[];
          manifest.innerHTML='<h4>In-platform document archive</h4>'+(docs.length
            ? '<ul>'+docs.map(doc=>'<li>'+esc(doc.version_label||doc.version_id)+' · '+esc(doc.published_at||"Date not recorded")+' · '+(doc.document_available_in_platform?'Content reference available; viewer validation pending':'Metadata only; document content not archived')+'</li>').join("")+'</ul>'
            : '<p class="muted">No archived document metadata is registered for this tender. NIT/RFP/BOQ/corrigenda have not been confirmed as archived.</p>');
        }).catch(()=>{
          if(manifest&&manifest.isConnected)manifest.innerHTML='<h4>In-platform document archive</h4><p class="muted">Archive metadata could not be loaded.</p>';
        });
    }
  }
  function closeRecordDetail() {
    const modal=$("#record-detail-modal");if(!modal)return;
    modal.hidden=true;modal.setAttribute("aria-hidden","true");document.body.classList.remove("record-detail-open");
  }
  document.addEventListener("click",event=>{
    const close=event.target.closest("[data-detail-close]");
    if(close){closeRecordDetail();return;}
    const trigger=event.target.closest("[data-detail-type][data-detail-id]");
    if(!trigger)return;
    event.preventDefault();event.stopPropagation();
    const live=trigger.dataset.detailLive==="true";
    let record=null;
    if(live) {
      record=liveDetailRecords[trigger.dataset.detailType]?.get(trigger.dataset.detailId)||null;
      if(!record) { const modal=$("#record-detail-modal"); $("#record-detail-title").textContent=state.lang==="hi"?"लाइव रिकॉर्ड उपलब्ध नहीं":"Live record unavailable"; $("#record-detail-subtitle").textContent=trigger.dataset.detailId; $("#record-detail-content").textContent=state.lang==="hi"?"सूची फिर से खोलें। पुराने static रिकॉर्ड को लाइव मानकर नहीं दिखाया गया।":"Refresh this list. A static record has not been substituted for a live result."; modal.hidden=false;modal.setAttribute("aria-hidden","false");modal.querySelector(".record-detail-dialog").focus();document.body.classList.add("record-detail-open");return; }
    }
    openRecordDetail(trigger.dataset.detailType,trigger.dataset.detailId,record);
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&!$("#record-detail-modal")?.hidden){closeRecordDetail();return;}
    const trigger=event.target.closest?.("[data-detail-type][data-detail-id]");
    if(trigger&&(event.key==="Enter"||event.key===" ")){event.preventDefault();trigger.click();}
  });

  // Global cross-workspace search: read-only navigation over the public research snapshot.
  function buildGlobalSearchIndex() {
    const rows = [];
    const add = (items, type, tab, fields, labelKey) => items.forEach(item => {
      const title = item[labelKey] || item.name_hi || item.name || item.title || item.claim_text || item.process_name || item.source_id || "Untitled record";
      const subtitle = item.entity_id || item.tender_id || item.source_id || item.system_id || item.claim_id || item.process_id || item.reference_number || item.publisher || "";
      const haystack = [title, subtitle, ...fields.map(key => item[key]), item.record?.notes, item.record?.title].filter(Boolean).join(" ").toLocaleLowerCase();
      rows.push({ title: String(title), subtitle: String(subtitle), type, tab, haystack });
    });
    add(arr("departments"), "Department / विभाग", "entities", ["name", "name_hi", "entity_id", "aliases"], "name_hi");
    add(arr("entities"), "Institution / संस्था", "entities", ["name", "name_hi", "entity_id", "aliases", "entity_type"], "name_hi");
    add(arr("tenders"), "Tender / निविदा", "tenders", ["title", "tender_id", "reference_number", "issuer_name_as_published", "issuing_entity_id", "category"], "title");
    add(arr("sources"), "Source / स्रोत", "evidence", ["title", "source_id", "publisher", "url", "source_type"], "title");
    add(arr("digital_system_observations"), "System / प्रणाली", "opportunities", ["system_id", "name", "system_name", "owner", "description"], "name");
    add(arr("statewide_process_observations"), "Process / प्रक्रिया", "opportunities", ["process_id", "process_name", "entity_scope", "description"], "process_name");
    add(arr("evidence_claims"), "Evidence / साक्ष्य", "evidence", ["claim_id", "claim_text", "source_id", "evidence_grade"], "claim_text");
    for(const key of ["opportunity_hypotheses","department_workflow_hypotheses","msme_workflow_hypotheses","statewide_legal_workflow_hypotheses"]){for(const x of arr(key)){const title=x.title||x.candidate_workflow_title||x.hypothesis_id;const subtitle=x.hypothesis_id;rows.push({title,subtitle,type:"Hypothesis / परिकल्पना",tab:"opportunities",haystack:[title,subtitle,x.official_function_en,x.official_function_hi,x.entity_scope,x.department_entity_id].filter(Boolean).join(" ").toLocaleLowerCase()});}}
    for(const x of window.GovAIProfileDpr.collectProfileDraftChoices(data().p1_primary_evidence_profiles)){rows.push({title:x.title,subtitle:x.id,type:"Profile hypothesis / प्रोफाइल परिकल्पना",tab:"opportunities",haystack:[x.title,x.scope,x.id,x.basis].join(" ").toLocaleLowerCase()});}
    return rows;
  }
  function renderGlobalSearch() {
    const input = $("#global-search"), panel = $("#global-search-results");
    if (!input || !panel) return;
    const query = input.value.trim().toLocaleLowerCase();
    if (query.length < 2) { panel.hidden = true; panel.replaceChildren(); state.globalResults = []; return; }
    const terms = query.split(/\s+/).filter(Boolean);
    const results = buildGlobalSearchIndex().filter(row => terms.every(term => row.haystack.includes(term))).slice(0, 12);
    state.globalResults = results;
    panel.innerHTML = results.length ? results.map((row, index) => `<button type="button" class="global-search-result" data-global-result="${index}"><span class="global-result-title">${esc(row.title)}</span><span class="global-result-meta">${esc(row.type)} · ${esc(row.subtitle)}</span></button>`).join("") : `<div class="global-search-empty">${state.lang === "hi" ? "कोई मेल खाता रिकॉर्ड नहीं मिला।" : "No matching records found."}</div>`;
    panel.hidden = false;
  }
  function openGlobalSearchResult(index) {
    const row = state.globalResults?.[index];
    if (!row) return;
    if (row.tab === "tenders") {
      const rows = arr("tenders"), matches = rows.filter(x => x.tender_id === row.subtitle);
      const group = matches.length === 1 && projectCurrentTenders(rows).get(matches[0].tender_id)?.group;
      if (!["active", "archive", "review"].includes(group)) {
        $("#global-search-results").innerHTML = `<div class="global-search-empty">${state.lang === "hi" ? "सटीक निविदा रिकॉर्ड उपलब्ध नहीं है या पहचान अस्पष्ट है।" : "Exact tender record unavailable or ambiguous."}</div>`;
        $("#global-search-results").hidden = false;
        state.globalResults = [];
        return;
      }
      state.tenderStatus = group;
      state.tenderReviewScope = "all";
      state.tenderQuery = matches[0].tender_id;
      state.tenderIssuer = "all";
      state.tenderCategory = "all";
      state.tenderType=state.tenderDistrict=state.tenderSource="all";
      $("#tender-search").value = state.tenderQuery;
      // Only static research navigation; never expand the live database candidate drawer.
      $("#live-tender-candidate-panel").open = false;
      setActiveTab("tenders");
      $("#global-search-results").hidden = true;
      $("#global-search").blur();
      return;
    }
    if(row.tab==="opportunities" && /[Hh][Yy][Pp]-|^PROFILE-DRAFT:/.test(row.subtitle)){
      state.opportunityQuery=row.subtitle;state.opportunityEntity=state.opportunityStatus=state.opportunityType=state.opportunityDistrict=state.opportunitySource="all";
      $("#opportunity-search").value=row.subtitle;$("#opportunity-profile-filter").value="all";setActiveTab("opportunities");
      $("#global-search-results").hidden=true;$("#global-search").blur();$("#opportunity-search").focus();return;
    }
    setActiveTab(row.tab);
    const target = $(({entities:"#entity-search",tenders:"#tender-search",evidence:"#source-search",opportunities:"#opportunity-search"})[row.tab] || "");
    if (target && row.tab !== "evidence") { target.value = row.title; target.dispatchEvent(new Event("input", {bubbles:true})); }
    else if (row.tab === "evidence") { state.evidenceQuery = row.title.toLocaleLowerCase(); renderEvidence(); }
    $("#global-search-results").hidden = true;
    $("#global-search").blur();
  }

  function speakDemo() {
    const transcript = state.lang === "hi"
      ? "यह एक उदाहरणात्मक, प्रस्तावित कार्यप्रवाह है। कर्मचारी अनुरोध और दस्तावेज़ दर्ज करता है। सिस्टम नियमों और उपलब्ध रिकॉर्ड के आधार पर प्रारंभिक जाँच तथा मसौदा तैयार करता है। कर्मचारी परिणाम की समीक्षा करता है। जहाँ आवश्यक हो, अधिकृत अधिकारी ही अंतिम निर्णय और स्वीकृति देता है। यह लाइव सरकारी एकीकरण नहीं है।"
      : "This is an illustrative proposed workflow. An employee submits a request and supporting documents. The system performs preliminary checks and prepares a draft using configured rules and available records. The employee reviews the result. Where required, only the authorised officer makes the final decision and approval. This is not a live government integration.";
    $("#demo-transcript").textContent = transcript;
    if (!("speechSynthesis" in window)) { $("#voice-status").textContent = "Narration unavailable on this browser; transcript is available."; return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(transcript);
    utterance.lang = state.lang === "hi" ? "hi-IN" : "en-IN";
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v => v.lang.toLowerCase() === utterance.lang.toLowerCase()) || voices.find(v => v.lang.toLowerCase().startsWith(state.lang));
    if (preferred) utterance.voice = preferred;
    else $("#voice-status").textContent = state.lang === "hi" ? "इस डिवाइस पर हिंदी आवाज़ उपलब्ध न हो सकती है; ट्रांसक्रिप्ट पढ़ें।" : "A matching voice may not be installed; use the transcript.";
    window.speechSynthesis.speak(utterance);
  }

  document.addEventListener("click", (event) => {
    const globalResult = event.target.closest("[data-global-result]");
    if (globalResult) { openGlobalSearchResult(Number(globalResult.dataset.globalResult)); return; }
    if (event.target.id === "global-search-clear") { $("#global-search").value = ""; renderGlobalSearch(); $("#global-search").focus(); }
    const oppDraft=event.target.closest("[data-opportunity-dpr]");
    if(oppDraft){const id=oppDraft.dataset.opportunityDpr;if(collectDprRecords().filter(x=>x.id===id&&!x.profileDraft).length===1){resetDprDraft();setActiveTab("studio");$("#dpr-hypothesis").value=id;$("#dpr-hypothesis").focus();}return;}
    const profileDraft = event.target.closest("[data-profile-dpr]");
    if(profileDraft) { openProfileDpr(profileDraft.dataset.profileDpr); return; }
    const localGroup=event.target.closest("[data-tender-local-group]");
    if(localGroup){const g=localGroup.dataset.tenderLocalGroup;if(["active","archive","review"].includes(g)){state.tenderStatus=g;state.tenderReviewScope="technology";renderTenders();$("#tender-counts").querySelector('[data-tender-local-group="'+g+'"]')?.focus();}return;}
    const tenderGroup=event.target.closest("[data-tender-group]");if(tenderGroup){const g=tenderGroup.dataset.tenderGroup;if(["active","archive","review"].includes(g)){state.tenderStatus=g;state.tenderReviewScope="technology";state.tenderQuery="";state.tenderIssuer=state.tenderCategory=state.tenderType=state.tenderDistrict=state.tenderSource="all";$("#tender-search").value="";setActiveTab("tenders");$("#tender-status").focus();}return;}
    const tab = event.target.closest("[data-tab]");
    if (tab) { if(tab.hasAttribute("data-tender-active")){state.tenderStatus="active";state.tenderQuery="";state.tenderIssuer="all";state.tenderCategory="all";state.tenderType=state.tenderDistrict=state.tenderSource="all";$("#tender-search").value="";} setActiveTab(tab.dataset.tab); }
    if (event.target.id === "language-toggle") { resetDprDraft(); state.lang = state.lang === "hi" ? "en" : "hi"; render(); }
    if (event.target.id === "voice-play") speakDemo();
    if (event.target.id === "voice-stop" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  });
  $("#global-search")?.addEventListener("input", renderGlobalSearch);
  $("#global-search")?.addEventListener("keydown", event => { if (event.key === "Escape") { $("#global-search-results").hidden = true; $("#global-search").blur(); } if (event.key === "Enter" && state.globalResults?.length) { event.preventDefault(); openGlobalSearchResult(0); } });
  document.addEventListener("keydown", event => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#global-search")?.focus(); $("#global-search")?.select(); } });
  $("#live-db-refresh")?.addEventListener("click", loadLiveDatabaseStatus);
  $("#live-entity-search")?.addEventListener("input", loadLiveEntities);
  $("#live-entity-type")?.addEventListener("change", loadLiveEntities);
  $("#live-entity-refresh")?.addEventListener("click", loadLiveEntities);
  $("#p1-institution-category")?.addEventListener("change", e => { state.p1Category=e.target.value; renderEntities(); });
  $("#p1-institution-sort")?.addEventListener("change", e => { state.p1Sort=e.target.value; renderEntities(); });
  $("#igod-membership-category")?.addEventListener("change", e => { state.igodCategory=e.target.value; renderEntities(); });
  $("#igod-membership-sort")?.addEventListener("change", e => { state.igodSort=e.target.value; renderEntities(); });
  $("#igod-identity-priority")?.addEventListener("change", e => { state.igodQueuePriority=e.target.value; renderEntities(); });
  $("#live-tender-candidate-panel")?.addEventListener("toggle",e=>{if(e.target.open&&state.tenderStatus==="review"){state.tenderOffset=0;loadLiveTenders();}else{liveRequestGeneration.tender++;liveDetailRecords.tender.clear();}});
  $("#live-tender-search")?.addEventListener("input", () => { state.tenderOffset=0; loadLiveTenders(); });
  $("#live-tender-status")?.addEventListener("change", () => { state.tenderOffset=0; loadLiveTenders(); });
  $("#live-tender-sort")?.addEventListener("change", () => { state.tenderOffset=0; loadLiveTenders(); });
  $("#live-tender-refresh")?.addEventListener("click", loadLiveTenders);
  $("#live-tender-prev")?.addEventListener("click", () => { state.tenderOffset=Math.max(0,state.tenderOffset-state.tenderLimit); loadLiveTenders(); });
  $("#live-tender-next")?.addEventListener("click", () => { if(state.tenderOffset+state.tenderLimit<state.tenderTotal){state.tenderOffset+=state.tenderLimit;loadLiveTenders();} });
  $("#assistant-form")?.addEventListener("submit", askAssistant);
  $("#assistant-clear")?.addEventListener("click", () => { $("#assistant-messages").replaceChildren(); });
  $("#entity-search").addEventListener("input", e => { state.query = e.target.value; renderEntities(); });
  $("#source-search").addEventListener("input", renderSourceDirectory);
  $("#source-type-search").addEventListener("input", renderSourceDirectory);
  $("#tender-search").addEventListener("input", e => { state.tenderQuery = e.target.value; renderTenders(); });
  $("#entity-type").addEventListener("change", e => { state.entityType = e.target.value; renderEntities(); });
  $("#tender-status").addEventListener("change", e => { state.tenderStatus = e.target.value; state.tenderReviewScope="technology"; renderTenders(); });
  $("#tender-issuer").addEventListener("change", e => { state.tenderIssuer = e.target.value; renderTenders(); });
  [["#tender-type","tenderType"],["#tender-district","tenderDistrict"],["#tender-source","tenderSource"]].forEach(([id,key])=>$(id).addEventListener("change",e=>{state[key]=e.target.value;renderTenders();}));
  [["#opportunity-type","opportunityType"],["#opportunity-district","opportunityDistrict"],["#opportunity-source","opportunitySource"]].forEach(([id,key])=>$(id).addEventListener("change",e=>{state[key]=e.target.value;renderOpportunities();}));
  $("#tender-category").addEventListener("change", e => { state.tenderCategory = e.target.value; renderTenders(); });
  if(window.matchMedia("(max-width:760px)").matches)$("#tender-full-table").open=false;
  $("#tender-official-list-scope").addEventListener("change",renderOfficialListObservation);
  $("#tender-official-list-query").addEventListener("input",renderOfficialListObservation);
  $("#tender-review-scope").addEventListener("change",e=>{state.tenderReviewScope=e.target.value;renderTenders();});
  $("#tender-reset").addEventListener("click", () => { state.tenderQuery = ""; state.tenderIssuer = "all"; state.tenderCategory = "all"; state.tenderType=state.tenderDistrict=state.tenderSource="all"; $("#tender-search").value = ""; $("#tender-status").value = state.tenderStatus; renderTenders(); });
  $("#opportunity-search").addEventListener("input", e => { state.opportunityQuery = e.target.value; renderOpportunities(); });
  $("#opportunity-entity").addEventListener("change", e => { state.opportunityEntity = e.target.value; renderOpportunities(); });
  $("#opportunity-profile-filter").addEventListener("change",renderOpportunities);
  $("#opportunity-status").addEventListener("change", e => { state.opportunityStatus = e.target.value; renderOpportunities(); });
  $("#dpr-hypothesis").addEventListener("change", resetDprDraft);
  $("#dpr-format").addEventListener("change", e => { state.dprFormat = e.target.value; resetDprDraft(); });
  $("#dpr-generate").addEventListener("click", generateDprDraft);
  $("#dpr-print").addEventListener("click", printDprDraft);
  $("#dpr-download").addEventListener("click", downloadDprDraft);
  window.GOVAI.ready.then(render);
  checkAssistantApi();
  loadLiveDatabaseStatus();
  loadLiveEntities();
  // Recompute admitted open-window freshness locally, never fetch sources or call a provider here.
  const recheckTenderClock=()=>{if(!admittedTenderLifecycleReviews.size||!window.GOVAI?.completedAt)return;if(state.tab==="tenders"&&state.tenderStatus==="active")renderTenders();else if(state.tab==="overview")renderOverview();};
  window.addEventListener("focus",recheckTenderClock);
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")recheckTenderClock();});
  setInterval(recheckTenderClock,60000);
  const recheckObservedList=()=>{if(state.tab==="tenders"&&window.GOVAI?.completedAt)renderOfficialListObservation();};
  window.addEventListener("focus",recheckObservedList);
  setInterval(recheckObservedList,60000);
  // Database tender candidates load only when an explicit review drawer is opened.
})();
