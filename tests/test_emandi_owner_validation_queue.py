import json
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))
class EMandiOwnerValidationQueueTests(unittest.TestCase):
    def test_emandi_is_p1_but_not_approved_to_send(self):
        rows=load("system_owner_validation_queue")
        self.assertEqual(len(rows),3)
        row=next(x for x in rows if x["validation_id"]=="SYS-OWNER-VALIDATION-EMANDI-2026-12")
        self.assertEqual(row["system_candidate_id"],"IGOD-DIGITAL-LEAD-003")
        self.assertEqual(row["priority"],"P1")
        self.assertEqual(row["validation_status"],"draft_not_sent")
        self.assertEqual(row["external_contact_status"],"not_contacted")
        self.assertFalse(row["approved_to_send"])
        self.assertFalse(row["nominated_owner_verified"])
        hr=next(x for x in rows if x["validation_id"]=="SYS-OWNER-VALIDATION-HR-STACK-2026-12")
        self.assertEqual(hr["validation_status"],"draft_not_sent")
        self.assertEqual(hr["external_contact_status"],"not_contacted")
        self.assertFalse(hr["approved_to_send"])
        self.assertIn("SARTHAK",hr["system_name"])
        self.assertIn("CLM-NEGD-MP-SARTHAK-ATTENDANCE-2026-12-24",hr["linked_evidence_claim_ids"])
        self.assertIn("CLM-EMANDI-MANDIBOARD-UPASTHITI-MANUAL-2024-09-06",hr["linked_evidence_claim_ids"])
        self.assertIn("CLM-MP-SOCIAL-JUSTICE-EHRMS-ADOPTION-2026-02-03",hr["linked_evidence_claim_ids"])
        self.assertIn("CLM-MP-DEPARTMENT-ENQUIRY-SYSTEM-WORKFLOW-2026-12-24",hr["linked_evidence_claim_ids"])
        hr=next(x for x in rows if x["validation_id"]=="SYS-OWNER-VALIDATION-HR-STACK-2026-12")
        self.assertEqual(hr["validation_status"],"draft_not_sent")
        self.assertEqual(hr["external_contact_status"],"not_contacted")
        self.assertFalse(hr["approved_to_send"])
    def test_department_enquiry_rule30a_owner_request_is_draft_only(self):
        rows=load("system_owner_validation_queue")
        item=next(x for x in rows if x["validation_id"]=="SYS-OWNER-VALIDATION-DE-CCA-RULE30A-2026-12")
        self.assertEqual(item["validation_status"],"draft_not_sent")
        self.assertEqual(item["external_contact_status"],"not_contacted")
        self.assertFalse(item["approved_to_send"])
        self.assertIn("CLM-MP-CCA-RULE30A-DEPARTMENT-PORTAL-MANDATE-2026-03-09",item["linked_evidence_claim_ids"])

    def test_validation_boundaries_exclude_personal_and_confidential_data(self):
        row=load("system_owner_validation_queue")[0]
        text=" ".join(row["privacy_and_security_boundaries"]).lower()
        self.assertIn("aadhaar",text)
        self.assertIn("credentials",text)
        self.assertIn("aggregate",text)
if __name__ == "__main__":
    unittest.main()
