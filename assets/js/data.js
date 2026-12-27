(function () {
  const DATASETS = [
    "dashboard_config", "departments", "entities", "relationships", "offices",
    "workforce_aggregates", "systems", "vendors_public", "processes",
    "opportunities", "solution_options", "evidence_claims", "tenders", "tender_taxonomy", "sources", "scan_runs", "changelog", "directory_observations", "registry_reconciliation", "entity_crosswalk", "organizational_observations", "rules_version_register", "navigation_crosswalk", "navigation_crosswalk_summary", "igod_directory_memberships", "district_directory_candidates", "division_directory_candidates", "geography_directory_observations", "district_division_relationships", "igod_category_observations", "procurement_policy_changes", "igod_duplicate_audit", "administrative_unit_candidates", "administrative_unit_data_quality_flags", "digital_system_observations", "statewide_process_observations", "system_relationship_observations", "indore_admin_pilot_summary", "administrative_unit_name_crosswalk", "role_family_observations", "process_surface_observations", "process_role_responsibility_map", "implementation_readiness_requirements", "eoffice_product_suite_reference", "opportunity_hypotheses", "system_coverage_observations", "statewide_policy_control_observations", "administrative_structure_observations", "historical_role_structure_observations", "indore_current_revenue_tehsil_roster", "indore_tehsil_gazette_jurisdiction_schedule", "ministerial_portfolio_assignments", "rules_schedule_amendments", "office_schedule_history", "office_identity_timeline", "office_reorganisation_orders", "legal_function_allocation_matrix", "statewide_legal_workflow_hypotheses", "department_workflow_hypotheses", "msme_workflow_hypotheses", "department_system_crosswalk", "department_auditable_unit_candidates", "system_responsibility_observations", "department_enquiry_compliance_controls", "energy_ecosystem_architecture_baseline", "energy_sector_process_baseline", "mpptcl_sap_migration_scope_baseline", "mppmcl_application_owner_inventory", "system_owner_validation_queue", "tender_documents", "source_relationships", "evidence_quality_audit", "entity_coverage", "igod_membership_entity_crosswalk", "p1_institution_verification_queue", "p1_institution_coverage", "igod_relationship_membership_reconciliation", "igod_identity_research_queue", "p1_primary_evidence_profiles", "tender_issuer_notice_review_overlay", "tender_official_list_observation"
  ];
  window.GOVAI = { datasets: {}, datasetStatus: {}, loadErrors: [], startedAt: new Date().toISOString(), completedAt: null, loadedCount: 0, totalCount: DATASETS.length };
  window.GOVAI.ready = Promise.all(DATASETS.map(async (name) => {
    const url = new URL(`data/${name}.json`, document.baseURI).toString();
    try {
      const response = await fetch(url, { cache: "no-cache", headers: { "Accept": "application/json" } });
      if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`);
      let value;
      if(name==="tender_official_list_observation"){
        // Fixed, independently reviewed public transcription; fail closed if bytes
        // or integrity-verification capability differ. No external source fetch.
        const bytes=await response.arrayBuffer();
        const expected="a9143053c3a05c3322d90d638b37cf1c8f9fd599dc23972504d73961dbcbaa8d";
        if(!window.crypto?.subtle)throw new Error("Observation integrity unavailable");
        const digest=Array.from(new Uint8Array(await window.crypto.subtle.digest("SHA-256",bytes)),x=>x.toString(16).padStart(2,"0")).join("");
        if(digest!==expected)throw new Error("Observation integrity mismatch");
        value=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
      }else value=await response.json();
      if (value === null || typeof value !== "object") throw new Error("Invalid JSON dataset shape");
      window.GOVAI.datasets[name] = value;
      window.GOVAI.datasetStatus[name] = { status: "loaded", url, count: Array.isArray(value) ? value.length : Object.keys(value).length };
      window.GOVAI.loadedCount += 1;
    } catch (error) {
      window.GOVAI.datasets[name] = name === "dashboard_config" ? {} : [];
      const detail = { dataset: name, url, error: String(error && error.message ? error.message : error) };
      window.GOVAI.datasetStatus[name] = { status: "failed", ...detail };
      window.GOVAI.loadErrors.push(detail);
    }
  })).then(() => {
    window.GOVAI.completedAt = new Date().toISOString();
    window.GOVAI.loadError = window.GOVAI.loadErrors.length ? window.GOVAI.loadErrors[0].error : null;
    window.dispatchEvent(new CustomEvent("govai:data-ready", { detail: { loadedCount: window.GOVAI.loadedCount, totalCount: window.GOVAI.totalCount, failedCount: window.GOVAI.loadErrors.length } }));
    return window.GOVAI;
  });
})();
