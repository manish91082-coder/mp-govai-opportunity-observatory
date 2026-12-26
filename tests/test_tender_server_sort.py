import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
API=(ROOT/"api/tenders.js").read_text(encoding="utf-8")
APP=(ROOT/"assets/js/app.js").read_text(encoding="utf-8")
HTML=(ROOT/"index.html").read_text(encoding="utf-8")

class TenderServerSortTests(unittest.TestCase):
    def test_sort_uses_allowlisted_server_ordering(self):
        self.assertIn('deadline_asc:',API)
        self.assertIn('deadline_desc:',API)
        self.assertIn('title_asc:',API)
        self.assertIn('issuer_asc:',API)
        self.assertIn('status_asc:',API)
        self.assertIn('|| "t.last_verified_at DESC',API)

    def test_user_sort_is_passed_to_api(self):
        self.assertIn('$("#live-tender-sort")?.value||"recent"',APP)
        self.assertIn('&sort="+sort',APP)
        self.assertIn('addEventListener("change", () => { state.tenderOffset=0; loadLiveTenders(); })',APP[APP.index('$("#live-tender-sort")'):])

    def test_sort_control_is_visible_and_labelled(self):
        self.assertIn('id="live-tender-sort"',HTML)
        self.assertIn('aria-label="Sort tender records"',HTML)

    def test_sort_expression_is_not_directly_interpolated_from_user_input(self):
        self.assertIn('({recent:',API)
        self.assertIn('})[sort] ||',API)

if __name__=="__main__": unittest.main()
