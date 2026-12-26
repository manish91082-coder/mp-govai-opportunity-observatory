import json,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
APP=(ROOT/"assets/js/app.js").read_text(encoding="utf-8")
DATAJS=(ROOT/"assets/js/data.js").read_text(encoding="utf-8")
HTML=(ROOT/"index.html").read_text(encoding="utf-8")
MEM=json.loads((ROOT/"data/igod_directory_memberships.json").read_text(encoding="utf-8"))
REL=json.loads((ROOT/"data/igod_relationship_membership_reconciliation.json").read_text(encoding="utf-8"))
class IGODMembershipExplorerTests(unittest.TestCase):
 def test_all_nine_observed_categories_have_filter_options(self):
  categories={x["directory_category"] for x in MEM}
  for category in categories:self.assertIn(f'<option value="{category}">{category}</option>',HTML)
  self.assertEqual(len(categories),9)
 def test_filter_and_sort_controls_are_accessible(self):
  self.assertIn('aria-label="Filter all IGOD memberships by category"',HTML)
  self.assertIn('aria-label="Sort all IGOD memberships"',HTML)
 def test_category_filter_is_applied_to_full_membership_list(self):
  self.assertIn('state.igodCategory === "all" || x.directory_category === state.igodCategory',APP)
 def test_sort_modes_cover_category_and_parent_status(self):
  self.assertIn('state.igodSort==="category_asc"',APP)
  self.assertIn('state.igodSort==="parent_asc"',APP)
 def test_event_handlers_are_wired(self):
  self.assertIn('$("#igod-membership-category")?.addEventListener("change"',APP)
  self.assertIn('$("#igod-membership-sort")?.addEventListener("change"',APP)
 def test_relationship_reconciliation_dataset_is_loaded(self):
  self.assertIn('"igod_relationship_membership_reconciliation"',DATAJS)
  self.assertEqual(len(REL),82)
 def test_relationship_statuses_are_not_promoted_to_legal_parentage(self):
  self.assertIn('not legal parentage',APP)
  self.assertTrue(all(x["legal_entity_identity_inferred"] is False for x in REL))
 def test_unmatched_relationships_remain_detail_only(self):
  unmatched=[x for x in REL if x["resolution_status"]=="no_safe_name_match_detail_only"]
  self.assertEqual(len(unmatched),7)
  self.assertTrue(all(x["linked_membership_id"] is None and x["candidate_membership_id"] is None for x in unmatched))
if __name__=="__main__": unittest.main()
