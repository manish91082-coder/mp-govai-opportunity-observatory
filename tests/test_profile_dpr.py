"""CI executes these pure offline tests through the existing Python regression job."""
import subprocess
import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class ProfileDraftRegression(unittest.TestCase):
    def test_offline_node_profile_dpr(self):
        result=subprocess.run(['node','--test','tests/profile-dpr.test.cjs'],cwd=ROOT,text=True,capture_output=True,timeout=60)
        self.assertEqual(result.returncode,0,result.stdout+'\n'+result.stderr)
    def test_ui_connects_exact_selected_record_and_invalidates_stale_exports(self):
        app=(ROOT/'assets/js/app.js').read_text(encoding='utf-8')
        html=(ROOT/'index.html').read_text(encoding='utf-8')
        self.assertLess(html.index('assets/js/profile-dpr.js'),html.index('assets/js/app.js'))
        for value in ('data-profile-dpr','openProfileDpr(profileDraft.dataset.profileDpr)','r.id===id&&r.profileDraft?.eligible','$("#dpr-hypothesis").value=id','record.profileDraft.sources.forEach','window.GovAIProfileDpr.buildProfileDprMarkdown','$("#dpr-format").addEventListener("change", e => { state.dprFormat = e.target.value; resetDprDraft(); })','state.currentDprFingerprint!==currentDprFingerprint()','resetDprDraft(); setActiveTab("studio")','$("#dpr-profile-sources").replaceChildren()','link.rel="noopener noreferrer"'):
            self.assertIn(value,app)
        self.assertIn('id="dpr-profile-sources"',html)
        self.assertIn('id="dpr-profile-coverage"',html)
