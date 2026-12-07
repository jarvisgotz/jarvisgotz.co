"""Check that the shipped slideshow copies share a canvas and eye anchors."""
import json
import unittest
from pathlib import Path
from PIL import Image


class JoshuaAlignmentTest(unittest.TestCase):
    def test_six_photos_have_matching_eye_positions_and_dimensions(self):
        folder = Path(__file__).resolve().parents[1] / "public/portraits/joshua-3/aligned"
        report = json.loads((folder / "alignment.json").read_text())
        self.assertEqual(len(report["photos"]), 6)
        reference = report["photos"]["blueboy-01.jpg"]["aligned_eyes"]
        for name, photo in report["photos"].items():
            with self.subTest(photo=name):
                with Image.open(folder / name) as image:
                    self.assertEqual(image.size, (1280, 1920))
                for actual, expected in zip(photo["aligned_eyes"], reference):
                    self.assertAlmostEqual(actual[0], expected[0], places=6)
                    self.assertAlmostEqual(actual[1], expected[1], places=6)


if __name__ == "__main__":
    unittest.main()