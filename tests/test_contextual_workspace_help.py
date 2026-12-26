import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APP = (ROOT / "assets" / "js" / "app.js").read_text(encoding="utf-8")
CSS = (ROOT / "assets" / "css" / "style.css").read_text(encoding="utf-8")

class ContextualWorkspaceHelpTests(unittest.TestCase):
    def test_all_seven_workspaces_have_bilingual_context_help(self):
        for view in ("overview", "entities", "tenders", "opportunities", "evidence", "assistant", "studio"):
            with self.subTest(view=view):
                self.assertIn(f"    {view}: {{", APP)
        self.assertIn("copy[state.lang] || copy.hi", APP)
        self.assertIn("renderWorkspaceHelp();", APP)

    def test_help_is_inserted_as_native_keyboard_accessible_details(self):
        self.assertIn('document.createElement("details")', APP)
        self.assertIn('panel.dataset.contextHelp = "true"', APP)
        self.assertIn('<summary>', APP)

    def test_help_content_preserves_research_maturity_and_non_promotion_rules(self):
        for phrase in (
            "confirmed workflow gap", "not a guaranteed complete feed",
            "not a false-claim verdict", "not an approved DPR",
            "no live AI inference occurred"
        ):
            with self.subTest(phrase=phrase):
                self.assertIn(phrase, APP)

    def test_help_copy_is_escaped_before_rendering(self):
        self.assertIn('lines.map(line => "<li>" + esc(line) + "</li>")', APP)

    def test_help_panel_has_visible_keyboard_focus_and_readable_layout(self):
        self.assertIn(".context-help", CSS)
        self.assertIn(".context-help summary:focus-visible", CSS)

if __name__ == "__main__":
    unittest.main()
