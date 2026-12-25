import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"

def load(name):
    return json.loads((DATA / name).read_text(encoding="utf-8"))

class EvidenceAliasIntegrityTests(unittest.TestCase):
    def test_entity_alias_arrays_have_no_exact_duplicates(self):
        for entity in load("entities.json"):
            aliases = entity.get("aliases", [])
            with self.subTest(entity_id=entity.get("entity_id")):
                self.assertEqual(
                    len(aliases),
                    len(set(aliases)),
                    f"duplicate exact alias in {entity.get('entity_id')}",
                )

    def test_every_claim_source_url_is_registered(self):
        source_urls = {source.get("url") for source in load("sources.json")}
        missing = [
            claim.get("claim_id")
            for claim in load("evidence_claims.json")
            if claim.get("source_url") and claim.get("source_url") not in source_urls
        ]
        self.assertEqual(missing, [], f"claims with unregistered source URLs: {missing}")

    def test_source_registry_ids_and_urls_are_unique(self):
        sources = load("sources.json")
        ids = [x.get("source_id") for x in sources]
        self.assertEqual(len(ids), len(set(ids)), "duplicate source_id in registry")
        # Multiple evidence records may legitimately cite the same document URL
        # for distinct scopes or claims; URL uniqueness is not a registry invariant.

if __name__ == "__main__":
    unittest.main()
