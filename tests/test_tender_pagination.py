import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
APP=(ROOT/"assets/js/app.js").read_text(encoding="utf-8")
HTML=(ROOT/"index.html").read_text(encoding="utf-8")
API=(ROOT/"api/tenders.js").read_text(encoding="utf-8")
class TenderPaginationTests(unittest.TestCase):
 def test_page_size_and_offset_sent_to_api(self):
  self.assertIn('&limit="+state.tenderLimit+"&offset="+state.tenderOffset',APP)
  self.assertIn('tenderLimit: 25',APP)
 def test_previous_and_next_controls_exist(self):
  self.assertIn('id="live-tender-prev"',HTML)
  self.assertIn('id="live-tender-next"',HTML)
 def test_pagination_controls_are_wired(self):
  self.assertIn('$("#live-tender-prev")?.addEventListener("click"',APP)
  self.assertIn('$("#live-tender-next")?.addEventListener("click"',APP)
 def test_filters_and_sort_reset_to_first_page(self):
  self.assertIn('state.tenderOffset=0; loadLiveTenders()',APP)
 def test_api_enforces_bounded_limit_and_offset(self):
  self.assertIn('number(req.query.limit, 50, 100)',API)
  self.assertIn('number(req.query.offset, 0, 100000)',API)
if __name__=="__main__": unittest.main()
