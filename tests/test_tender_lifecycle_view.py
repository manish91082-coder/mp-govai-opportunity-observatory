import subprocess
import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class TenderLifecycleUiRegression(unittest.TestCase):
    def test_offline_lifecycle_view_and_reproduced_detail_handlers(self):
        result=subprocess.run(['node','--test','tests/tender-lifecycle-view.test.cjs'],cwd=ROOT,text=True,capture_output=True,timeout=60)
        self.assertEqual(result.returncode,0,result.stdout+'\n'+result.stderr)
    def test_active_default_and_separate_read_only_review_drawer(self):
        app=(ROOT/'assets/js/app.js').read_text(encoding='utf-8');html=(ROOT/'index.html').read_text(encoding='utf-8')
        self.assertIn('tenderStatus: "active"',app)
        self.assertIn('state.tenderStatus="active"',app)
        reset=app.split('$("#tender-reset").addEventListener',1)[1].split('$("#opportunity-search")',1)[0]
        self.assertNotIn('state.tenderStatus = "active"',reset)
        self.assertIn('$("#tender-status").value = state.tenderStatus',reset)
        self.assertIn('const admittedTenderLifecycleReviews = new Map()',app)
        self.assertIn('group === state.tenderStatus',app)
        self.assertIn('0 verified active records available',app)
        self.assertIn('state.tenderStatus!=="review"||!$("#live-tender-candidate-panel")?.open',app)
        self.assertIn('data-tender-active',html)
        self.assertIn('id="live-tender-candidate-panel"',html)
        self.assertLess(html.index('assets/js/tender-lifecycle-view.js'),html.index('assets/js/app.js'))
        self.assertNotIn('trigger.dataset.detail-live',app)
        self.assertIn('trigger.dataset.detailLive',app)
        self.assertIn('database candidate registry',html.lower())
        # No tender paging state is mutated during live institution search.
        entity=app.split('async function loadLiveEntities()',1)[1].split('async function loadLiveTenders()',1)[0]
        self.assertNotIn('state.tenderTotal',entity)
        self.assertIn('state.tenderTotal=d.total',app.split('async function loadLiveTenders()',1)[1].split('async function loadLiveDatabaseStatus()',1)[0])

    def test_official_list_transcription_exact_bytes_and_row_hashes_separate_from_canonical_inputs(self):
        import json,hashlib
        file=ROOT/'data/tender_official_list_observation.json'
        raw=file.read_bytes()
        self.assertEqual(hashlib.sha256(raw).hexdigest(),'a9143053c3a05c3322d90d638b37cf1c8f9fd599dc23972504d73961dbcbaa8d')
        receipt=json.loads(raw)
        self.assertEqual(len(receipt['rows']),50)
        for source_row in receipt['rows']:
            row=dict(source_row);digest=row.pop('normalized_row_sha256')
            body=json.dumps(row,ensure_ascii=False,sort_keys=True,separators=(',',':')).encode('utf-8')
            self.assertEqual(hashlib.sha256(body).hexdigest(),digest)
        self.assertEqual(hashlib.sha256((ROOT/'data/tenders.json').read_bytes()).hexdigest(),'be09c747a044c1dc43649247c88efeaafe061493b69d59959a903ebfa3361e3e')
        self.assertEqual(hashlib.sha256((ROOT/'data/sources.json').read_bytes()).hexdigest(),'b9b368984643b4c4f0a6ad4c42f13d3a48aa65dc2ef218b44efa1c18079cd90c')
        self.assertEqual(hashlib.sha256((ROOT/'data/tender_issuer_notice_review_overlay.json').read_bytes()).hexdigest(),'6c5a50e9196a64344773c4aa1b6342fe8da4b35a7fe9c132ee0292c9ca3ca992')
