import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APP = (ROOT / "assets" / "js" / "app.js").read_text(encoding="utf-8")

class RecordDetailCoverageTests(unittest.TestCase):
    def test_detail_handler_supports_all_new_research_record_types(self):
        for record_type in (
            "system", "process", "role", "role_responsibility", "policy",
            "compliance", "system_relationship", "responsibility", "coverage"
        ):
            with self.subTest(record_type=record_type):
                self.assertIn(f'type==="{record_type}"', APP)

    def test_research_tables_expose_keyboard_activatable_detail_buttons(self):
        for record_type in (
            "system", "process", "role", "role_responsibility", "policy",
            "compliance", "system_relationship", "responsibility", "coverage"
        ):
            with self.subTest(record_type=record_type):
                self.assertIn(f'data-detail-type=\\"{record_type}\\"', APP)

    def test_process_detail_lookup_supports_both_process_datasets(self):
        self.assertIn('arr("statewide_process_observations")', APP)
        self.assertIn('arr("process_surface_observations")', APP)
        self.assertIn('x.process_observation_id||x.observation_id', APP)

    def test_system_relationship_detail_preserves_unresolved_status(self):
        self.assertIn('detailField("Relationship status",record.relationship_status)', APP)
        self.assertIn('detailField("No-duplicate-build rule",record.no_duplicate_build_rule)', APP)

    def test_policy_and_department_enquiry_detail_keep_human_authority_boundaries(self):
        self.assertIn('detailField("AI approval allowed",record.ai_approval_allowed)', APP)
        self.assertIn('detailField("Human authority boundary",record.human_authority_boundary)', APP)
        self.assertIn('detailField("Privacy/security boundary",record.privacy_security_boundary)', APP)

    def test_existing_source_and_claim_detail_types_remain_supported(self):
        self.assertIn('type==="source"', APP)
        self.assertIn('type==="claim"', APP)

if __name__ == "__main__":
    unittest.main()
