import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APP = (ROOT / "assets" / "js" / "app.js").read_text(encoding="utf-8")
INDEX = (ROOT / "index.html").read_text(encoding="utf-8")

class TenderOneStopPresentationTests(unittest.TestCase):
    def test_live_tender_rows_do_not_navigate_to_external_portal(self):
        start = APP.index("async function loadLiveTenders")
        end = APP.index("async function loadLiveDatabaseStatus", start)
        live_loader = APP[start:end]
        self.assertNotIn("target=\"_blank\"", live_loader)
        self.assertNotIn("<a href=", live_loader)
        self.assertIn("Source reference stored", live_loader)

    def test_tender_detail_keeps_provenance_as_non_navigation_metadata(self):
        start = APP.index('if(type==="tender")')
        end = APP.index('} else if(type==="source")', start)
        detail = APP[start:end]
        self.assertIn("Official source URL (reference only)", detail)
        self.assertIn("record.official_portal_url", detail)
        self.assertNotIn("Open official tender record", detail)
        self.assertNotIn("target=\"_blank\"", detail)

    def test_missing_archived_document_is_explicit_not_assumed_available(self):
        self.assertIn("Archived tender document", APP)
        self.assertIn("Not archived / availability not established", APP)

    def test_tender_detail_still_exposes_evidence_and_source_records(self):
        start = APP.index('if(type==="tender")')
        end = APP.index('} else if(type==="source")', start)
        detail = APP[start:end]
        self.assertIn('detailLinks("Evidence claims"', detail)
        self.assertIn('detailLinks("Source records"', detail)
        self.assertIn('detailLinks("Lifecycle observations"', detail)

    def test_live_tender_table_remains_database_backed(self):
        self.assertIn('fetch(API_BASE+"/api/tenders?', APP)
        self.assertIn('id="live-tender-table"', INDEX)

if __name__ == "__main__":
    unittest.main()
