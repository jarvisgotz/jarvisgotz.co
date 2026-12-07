"""The pink hero photo must show the painting right at its top edge.

The photo was originally uploaded with a flat, unpainted wall margin above the
canvas, which the fullscreen slideshow revealed as a grey bar on tall screens.
"""

from pathlib import Path

import numpy as np
from PIL import Image

REPO = Path(__file__).resolve().parents[1]
PINK = REPO / "public" / "hero-pink.jpg"


def top_edge_spread(path: Path, rows: int = 12) -> float:
    """Largest colour difference across the first rows: a wall margin is neutral."""
    pixels = np.asarray(Image.open(path).convert("RGB"), dtype=np.float32)[:rows]
    flat = pixels.reshape(-1, 3)
    return float(flat.max(0).max() - flat.min(0).min())


def test_pink_hero_photo_starts_at_the_painting():
    spread = top_edge_spread(PINK)
    assert spread > 20, f"top edge looks like a flat wall margin (spread {spread:.1f})"


def test_pink_hero_photo_keeps_the_painting_untouched():
    width, height = Image.open(PINK).size
    assert width == 1624, "the crop should not change the photo's width"
    assert 1600 < height < 1700, f"unexpected height {height}: the crop moved again"


if __name__ == "__main__":
    test_pink_hero_photo_starts_at_the_painting()
    test_pink_hero_photo_keeps_the_painting_untouched()
    print("hero pink photo checks passed")
