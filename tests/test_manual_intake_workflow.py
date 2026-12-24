from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]


class ManualTenderWorkflowContractTests(unittest.TestCase):
    def test_workflow_inputs_are_real_github_expressions(self):
        workflow = (ROOT / ".github" / "workflows" / "manual-tender-intake.yml").read_text(encoding="utf-8")
        dollar = "$"
        self.assertNotIn("\\" + dollar + "{{", workflow)
        self.assertIn(dollar + "{{ inputs.input_path }}", workflow)
        self.assertIn(dollar + "{{ inputs.default_source_id }}", workflow)
        self.assertIn(dollar + "{{ github.run_number }}", workflow)

    def test_workflow_is_read_only_and_path_confined(self):
        workflow = (ROOT / ".github" / "workflows" / "manual-tender-intake.yml").read_text(encoding="utf-8")
        self.assertIn("contents: read", workflow)
        self.assertNotIn("contents: write", workflow)
        self.assertIn("target.is_relative_to(inbox)", workflow)
        self.assertIn("intake/inbox/", workflow)
        self.assertIn("retention-days: 7", workflow)

    def test_upload_action_is_pinned_to_a_full_commit_sha(self):
        workflow = (ROOT / ".github" / "workflows" / "manual-tender-intake.yml").read_text(encoding="utf-8")
        self.assertIn("actions/upload-artifact@ea165f8d65b6e75b540449e92b4886f43607fa02", workflow)


if __name__ == "__main__":
    unittest.main()
