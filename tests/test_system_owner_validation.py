import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"


def read_doc(name):
    return (DOCS / name).read_text(encoding="utf-8")


def read_json(name):
    import json
    return json.loads((ROOT / "data" / name).read_text(encoding="utf-8"))


class SystemOwnerValidationPacketTests(unittest.TestCase):
    def test_packet_covers_all_four_statewide_systems(self):
        packet = read_doc("SYSTEM_OWNER_VALIDATION_REQUEST_TEMPLATE.md")
        systems = read_json("digital_system_observations.json")
        expected = {
            "SYSOBS-MP-EUTTAR-2026-09": "eUttar",
            "SYSOBS-MP-CS-OFFICE-MIS-2026-09": "Chief Secretary Office MIS",
            "SYSOBS-MP-ECABINET-2026-09": "eCabinet",
            "SYSOBS-MP-CM-DASHBOARD-2026-09": "CM Dashboard",
        }
        by_id = {row["system_observation_id"]: row for row in systems}
        for system_id, label in expected.items():
            self.assertIn(system_id, by_id)
            self.assertIn(label.lower(), packet.lower())

    def test_checklist_covers_all_six_process_records(self):
        checklist = read_doc("PROCESS_OWNER_EVIDENCE_CHECKLIST.md")
        records = read_json("statewide_process_observations.json")
        self.assertEqual(len(records), 6)
        for row in records:
            self.assertIn(row["process_observation_id"], checklist)

    def test_all_ten_anti_duplication_relationships_are_explicit(self):
        packet = read_doc("SYSTEM_OWNER_VALIDATION_REQUEST_TEMPLATE.md")
        checklist = read_doc("PROCESS_OWNER_EVIDENCE_CHECKLIST.md")
        hr_packet = read_doc("MP_GOVT_HR_SYSTEMS_OWNER_VALIDATION_TEMPLATE.md")
        relationships = read_json("system_relationship_observations.json")
        self.assertEqual(len(relationships), 10)
        combined = packet + checklist + hr_packet
        for row in relationships:
            self.assertIn(row["relationship_id"], combined)
        self.assertIn("will not propose a parallel MLA question/notice", packet)
        self.assertIn("will not propose a duplicate Cabinet", packet)
        self.assertIn("will not propose a new monitoring", packet)
        self.assertIn("No duplicate service-book, leave or appraisal application", hr_packet)
        self.assertIn("SYSREL-EHRMS-SARTHAK-ATTENDANCE-OVERLAP-2026-12", hr_packet)
        self.assertIn("SYSREL-EMANDI-MANDIBOARD-UPASTHITI-IDENTITY-2026-12", hr_packet)
        self.assertIn("SYSREL-SARTHAK-MANDIBOARD-UPASTHITI-ATTENDANCE-2026-12", hr_packet)
        self.assertIn("SYSREL-EHRMS-DEPARTMENT-ENQUIRY-IDENTITY-2026-12", hr_packet)

    def test_request_is_explicitly_not_sent(self):
        packet = read_doc("SYSTEM_OWNER_VALIDATION_REQUEST_TEMPLATE.md")
        self.assertIn("not sent", packet.lower())
        self.assertIn("No external request is sent automatically", packet)

    def test_restricted_data_and_credentials_are_excluded(self):
        packet = read_doc("SYSTEM_OWNER_VALIDATION_REQUEST_TEMPLATE.md")
        checklist = read_doc("PROCESS_OWNER_EVIDENCE_CHECKLIST.md")
        combined = (packet + checklist).lower()
        for phrase in (
            "employee names", "employee ids", "passwords", "api keys",
            "access tokens", "otp", "cabinet agenda papers", "beneficiary",
            "confidential",
        ):
            self.assertIn(phrase, combined)
        self.assertIn("designations only", packet.lower())

    def test_checklist_keeps_all_processes_as_unverified_until_owner_evidence(self):
        checklist = read_doc("PROCESS_OWNER_EVIDENCE_CHECKLIST.md")
        self.assertIn("verified_gap=false", checklist)
        self.assertIn("current workflow not verified", checklist)
        self.assertIn("owner-confirmed", checklist.lower())

    def test_docs_index_links_both_validation_artifacts(self):
        index = read_doc("README.md")
        self.assertIn("SYSTEM_OWNER_VALIDATION_REQUEST_TEMPLATE.md", index)
        self.assertIn("PROCESS_OWNER_EVIDENCE_CHECKLIST.md", index)


if __name__ == "__main__":
    unittest.main()
