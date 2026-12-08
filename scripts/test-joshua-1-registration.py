"""Check that the two shipped joshua 1 slides are registered with each other."""
import unittest
from pathlib import Path
import cv2
import numpy as np
from PIL import Image

FOLDER = Path(__file__).resolve().parents[1] / "public/portraits/joshua-1"
FINISHED = FOLDER / "round.webp"
PROGRESS = FOLDER / "round-progress.webp"
SIGMAS = (1.0, 1.6, 2.4)
# how much better a further turn would have to be before it counts as a fault
TOLERANCE = 0.02
FLOOR = 0.50


def grey(path):
    """The painting flattened to grey on a neutral ground, as the page shows it."""
    im = Image.open(path).convert("RGBA")
    a = np.asarray(im)[:, :, 3:4].astype(np.float32) / 255.0
    rgb = np.asarray(im)[:, :, :3].astype(np.float32)
    composited = (rgb * a + 128.0 * (1.0 - a)).astype(np.uint8)
    return cv2.cvtColor(composited, cv2.COLOR_RGB2GRAY)


def structure(greyed, sigma):
    blurred = cv2.GaussianBlur(greyed, (0, 0), sigma)
    mag = cv2.magnitude(cv2.Sobel(blurred, cv2.CV_32F, 1, 0, ksize=3),
                        cv2.Sobel(blurred, cv2.CV_32F, 0, 1, ksize=3))
    return cv2.GaussianBlur(mag, (0, 0), sigma * 1.25)


def disc(path):
    """The painted disc, pulled in from its own rim so the edge cannot decide the answer."""
    alpha = np.asarray(Image.open(path).getchannel("A")) > 127
    return cv2.erode(alpha.astype(np.float32), np.ones((31, 31), np.uint8))


class Joshua1RegistrationTest(unittest.TestCase):
    def test_progress_slide_needs_no_further_turn(self):
        keep = disc(FINISHED)
        target = grey(FINISHED)
        source = grey(PROGRESS)
        h, w = target.shape
        cx, cy = w / 2.0, h / 2.0

        def corr(a, b):
            a, b = (a * keep)[keep > 0], (b * keep)[keep > 0]
            return float(a @ b) / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-9)

        def score(deg):
            th = np.radians(deg)
            c, s = np.cos(th), np.sin(th)
            M = np.array([[c, -s, cx - (cx * c - cy * s)],
                          [s, c, cy - (cx * s + cy * c)]])
            turned = cv2.warpAffine(source, M, (w, h), flags=cv2.INTER_LANCZOS4,
                                    borderMode=cv2.BORDER_REPLICATE)
            return float(np.mean([corr(structure(target, s), structure(turned, s))
                                  for s in SIGMAS]))

        scores = {float(d): score(d) for d in np.arange(-6.0, 6.01, 1.0)}
        best = max(scores.values())
        self.assertGreaterEqual(scores[0.0], best - TOLERANCE,
                                "a further turn would line the two slides up better")
        self.assertGreater(scores[0.0], FLOOR,
                           "the two slides are not registered closely enough")


if __name__ == "__main__":
    unittest.main()
