(function () {
  const DATASETS = [
    "dashboard_config", "departments", "entities", "relationships", "offices",
    "workforce_aggregates", "systems", "vendors_public", "processes",
    "opportunities", "solution_options", "evidence_claims", "tenders", "tender_taxonomy", "sources", "scan_runs", "changelog", "directory_observations", "registry_reconciliation", "entity_crosswalk", "organizational_observations", "rules_version_register", "navigation_crosswalk", "navigation_crosswalk_summary", "igod_directory_memberships", "district_directory_candidates", "division_directory_candidates", "geography_directory_observations", "district_division_relationships", "igod_category_observations", "procurement_policy_changes", "igod_duplicate_audit", "administrative_unit_candidates", "administrative_unit_data_quality_flags", "digital_system_observations", "statewide_process_observations", "system_relationship_observations", "indore_admin_pilot_summary", "administrative_unit_name_crosswalk", "role_family_observations", "process_surface_observations", "process_role_responsibility_map", "implementation_readiness_requirements", "eoffice_product_suite_reference", "opportunity_hypotheses", "system_coverage_observations", "statewide_policy_control_observations", "administrative_structure_observations", "historical_role_structure_observations", "indore_current_revenue_tehsil_roster", "indore_tehsil_gazette_jurisdiction_schedule", "ministerial_portfolio_assignments", "rules_schedule_amendments", "office_schedule_history", "office_identity_timeline", "office_reorganisation_orders", "legal_function_allocation_matrix", "statewide_legal_workflow_hypotheses", "department_workflow_hypotheses", "msme_workflow_hypotheses", "department_system_crosswalk", "department_auditable_unit_candidates", "system_responsibility_observations", "department_enquiry_compliance_controls", "energy_ecosystem_architecture_baseline", "energy_sector_process_baseline", "mpptcl_sap_migration_scope_baseline", "mppmcl_application_owner_inventory", "system_owner_validation_queue", "tender_documents", "source_relationships", "entity_coverage", "igod_membership_entity_crosswalk", "p1_institution_verification_queue", "p1_institution_coverage"
  ];
  window.GOVAI = { datasets: {}, loadError: null };
  window.GOVAI.ready = Promise.all(DATASETS.map(async (name) => {
    try {
      const response = await fetch(`data/${name}.json`, { cache: "no-store" });
      if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
      window.GOVAI.datasets[name] = await response.json();
    } catch (error) {
      window.GOVAI.datasets[name] = name === "dashboard_config" ? {} : [];
      window.GOVAI.loadError = window.GOVAI.loadError || error.message;
    }
  }));
})();
