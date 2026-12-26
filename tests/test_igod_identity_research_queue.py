import json,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
APP=(ROOT/"assets/js/app.js").read_text(encoding="utf-8")
DATAJS=(ROOT/"assets/js/data.js").read_text(encoding="utf-8")
HTML=(ROOT/"index.html").read_text(encoding="utf-8")
Q=json.loads((ROOT/"data/igod_identity_research_queue.json").read_text(encoding="utf-8"))
MEM=json.loads((ROOT/"data/igod_directory_memberships.json").read_text(encoding="utf-8"))
class IGODIdentityResearchQueueTests(unittest.TestCase):
 def test_queue_covers_every_raw_membership_exactly_once(self):
  ids=[x["membership_id"] for x in Q["records"]]
  self.assertEqual(len(ids),136)
  self.assertEqual(len(ids),len(set(ids)))
  self.assertEqual(set(ids),{x["membership_id"] for x in MEM})
 def test_priority_partition_is_complete(self):
  self.assertEqual(Q["summary"]["priority_counts"],{"P1":67,"P2":54,"P3":15})
  self.assertEqual(sum(Q["summary"]["priority_counts"].values()),136)
 def test_two_exact_candidates_are_preserved_for_human_review(self):
  matches=[x for x in Q["records"] if x["exact_entity_match_status"]=="unique_exact_name_match"]
  self.assertEqual(len(matches),2)
  self.assertTrue(all(x["canonical_entity_id"] for x in matches))
 def test_no_legal_parentage_or_instrument_is_inferred(self):
  self.assertEqual(Q["summary"]["legal_parentage_verified"],0)
  self.assertTrue(all(x["legal_parentage_verified"] is False for x in Q["records"]))
  self.assertTrue(all(x["official_instrument_verified"] is False for x in Q["records"]))
 def test_relationship_observation_links_reconcile_to_75_memberships(self):
  self.assertEqual(Q["summary"]["memberships_with_relationship_observations"],75)
  self.assertEqual(Q["summary"]["relationship_observations"],75)
 def test_dashboard_loads_and_renders_the_queue(self):
  self.assertIn('"igod_identity_research_queue"',DATAJS)
  self.assertIn('$("#igod-identity-queue-table")',APP)
  self.assertIn('id="igod-identity-queue-table"',HTML)
 def test_priority_filter_is_wired(self):
  self.assertIn('state.igodQueuePriority === "all"',APP)
  self.assertIn('$("#igod-identity-priority")?.addEventListener("change"',APP)
 def test_all_priority_controls_are_present(self):
  for priority in ("P1","P2","P3"):
   self.assertIn(f'<option value="{priority}">',HTML)
if __name__=="__main__":unittest.main()
