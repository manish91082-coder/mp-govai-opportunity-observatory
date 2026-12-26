import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
APP=(ROOT/"assets/js/app.js").read_text(encoding="utf-8")
HTML=(ROOT/"index.html").read_text(encoding="utf-8")
DATA=__import__("json").loads((ROOT/"data/p1_institution_verification_queue.json").read_text(encoding="utf-8"))
class P1RegistryControlsTests(unittest.TestCase):
 def test_category_filter_options_match_priority_categories(self):
  categories={x["directory_category"] for x in DATA["records"]}
  for category in categories:
   self.assertIn(f'<option value="{category}">{category}</option>',HTML)
 def test_category_and_sort_controls_are_accessible(self):
  self.assertIn('aria-label="Filter priority institutions by IGOD category"',HTML)
  self.assertIn('aria-label="Sort priority institutions"',HTML)
 def test_category_filter_is_applied_before_render(self):
  self.assertIn('state.p1Category === "all" || x.directory_category === state.p1Category',APP)
 def test_sort_modes_are_deterministic(self):
  self.assertIn('state.p1Sort==="category_asc"',APP)
  self.assertIn('state.p1Sort==="status_asc"',APP)
 def test_controls_are_wired_to_registry_render(self):
  self.assertIn('$("#p1-institution-category")?.addEventListener("change"',APP)
  self.assertIn('$("#p1-institution-sort")?.addEventListener("change"',APP)
if __name__=="__main__": unittest.main()
