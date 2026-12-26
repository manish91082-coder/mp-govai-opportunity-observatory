import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APP = (ROOT / "assets/js/app.js").read_text(encoding="utf-8")
API = (ROOT / "api/tender-documents.js").read_text(encoding="utf-8")

class TenderDocumentManifestTests(unittest.TestCase):
    def test_document_metadata_endpoint_is_read_only_and_requires_tender_id(self):
        self.assertIn('req.method !== "GET"', API)
        self.assertIn("TENDER_ID_REQUIRED", API)
        self.assertIn("FROM govai.tender_versions", API)

    def test_endpoint_does_not_expose_external_document_links_as_viewer(self):
        self.assertNotIn("document_url", API)
        self.assertIn("document_available_in_platform", API)
        self.assertIn("Metadata only", API)

    def test_tender_detail_loads_manifest_inside_observatory(self):
        self.assertIn("/api/tender-documents?tender_id=", APP)
        self.assertIn('id="tender-document-manifest"', APP)
        self.assertIn("In-platform document archive", APP)

    def test_empty_archive_is_disclosed_without_claiming_documents_exist(self):
        self.assertIn("No archived document metadata is registered", APP)
        self.assertIn("have not been confirmed as archived", APP)

    def test_manifest_text_is_escaped_before_insertion(self):
        self.assertIn("esc(doc.version_label||doc.version_id)", APP)

if __name__ == "__main__":
    unittest.main()
