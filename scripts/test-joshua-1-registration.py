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
# how much better a further turn or slide would have to be before it counts as a fault
TOLERANCE = 0.02
FLOOR = 0.50
# the painted disc, pulled in past its own rim so only the interior can decide
ERODE = 151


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


def disc(path, erode=ERODE):
    """The painted disc, pulled in from its own rim so the edge cannot decide the answer."""
    alpha = np.asarray(Image.open(path).getchannel("A")) > 127
    return cv2.erode(alpha.astype(np.float32), np.ones((erode, erode), np.uint8))


def move(img, dx, dy):
    """Slide the picture: positive dx = right, positive dy = down."""
    M = np.array([[1.0, 0.0, dx], [0.0, 1.0, dy]], dtype=np.float64)
    return cv2.warpAffine(img, M, (img.shape[1], img.shape[0]),
                          flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REPLICATE)


def turn(img, deg):
    th = np.radians(deg)
    c, s = np.cos(th), np.sin(th)
    h, w = img.shape
    cx, cy = w / 2.0, h / 2.0
    M = np.array([[c, -s, cx - (cx * c - cy * s)],
                  [s, c, cy - (cx * s + cy * c)]], dtype=np.float64)
    return cv2.warpAffine(img, M, (w, h), flags=cv2.INTER_LANCZOS4,
                          borderMode=cv2.BORDER_REPLICATE)


class Joshua1RegistrationTest(unittest.TestCase):
    def setUp(self):
        self.keep = disc(FINISHED) > 0
        self.target = [structure(grey(FINISHED), s) for s in SIGMAS]
        self.source = [structure(grey(PROGRESS), s) for s in SIGMAS]

    def score(self, dx, dy, deg=0.0):
        """How well the progress slide's structure sits on the finished one."""
        maps = [turn(s, deg) for s in self.source] if deg else self.source
        vals = []
        for t, s in zip(self.target, maps):
            m = move(s, dx, dy)[self.keep]
            a = t[self.keep]
            vals.append(float(a @ m) / (np.linalg.norm(a) * np.linalg.norm(m) + 1e-9))
        return float(np.mean(vals))

    def test_progress_slide_needs_no_further_turn(self):
        scores = {float(d): self.score(0, 0, d) for d in np.arange(-6.0, 6.01, 1.0)}
        best = max(scores.values())
        self.assertGreaterEqual(scores[0.0], best - TOLERANCE,
                                "a further turn would line the two slides up better")
        self.assertGreater(scores[0.0], FLOOR,
                           "the two slides are not registered closely enough")

    def test_progress_slide_needs_no_further_slide(self):
        best = max(self.score(dx, dy)
                   for dx in range(-12, 13, 4) for dy in range(-12, 13, 4))
        self.assertGreaterEqual(self.score(0, 0), best - TOLERANCE,
                                "a further slide would line the two slides up better")
        self.assertGreater(self.score(0, 0), FLOOR,
                           "the two slides are not registered closely enough")


if __name__ == "__main__":
    unittest.main()
