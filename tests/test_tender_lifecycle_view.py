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
        self.assertIn('state.tenderStatus = "active"',app)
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
