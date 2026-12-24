import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text(encoding="utf-8"))


class IGODEntityCrosswalkTests(unittest.TestCase):
    def test_crosswalk_covers_every_raw_membership_once(self):
        memberships = load("igod_directory_memberships")
        crosswalk = load("igod_entity_crosswalk")
        self.assertEqual(len(crosswalk), len(memberships))
        self.assertEqual({x["membership_id"] for x in crosswalk}, {x["membership_id"] for x in memberships})
        self.assertEqual(len({x["membership_id"] for x in crosswalk}), len(crosswalk))

    def test_only_exact_registered_alias_match_is_proposed_and_never_auto_merged(self):
        crosswalk = load("igod_entity_crosswalk")
        matched = [x for x in crosswalk if x["candidate_entity_ids"]]
        self.assertEqual(len(matched), 1)
        row = matched[0]
        self.assertEqual(row["membership_id"], "IGOD-MP-DIRECTORATES-014")
        self.assertEqual(row["candidate_entity_ids"], ["MP-HISTORICAL-OFFICE-PRINCIPAL-REVENUE-COMMISSIONER"])
        self.assertEqual(row["match_basis"], "normalized_registered_alias_exact")
        self.assertEqual(row["resolution_status"], "candidate_historical_alias_requires_manual_review")
        self.assertFalse(row["automatic_merge"])
        self.assertFalse(row["legal_form_inferred"])
        self.assertFalse(row["parent_relationship_inferred"])

    def test_unmatched_rows_are_not_interpreted_as_unrelated(self):
        crosswalk = load("igod_entity_crosswalk")
        unmatched = [x for x in crosswalk if not x["candidate_entity_ids"]]
        self.assertEqual(len(unmatched), 135)
        self.assertTrue(all(x["resolution_status"] == "no_safe_candidate_name_match" for x in unmatched))
        self.assertTrue(all("does not establish" in x["notes"] for x in unmatched))


if __name__ == "__main__":
    unittest.main()
