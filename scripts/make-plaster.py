#!/usr/bin/env python3
"""
Builds the wall texture behind the whole page: public/plaster.webp.

The owner's download (Concrete034_2K-JPG_Color.jpg, a 1920x960 crop of a
seamless ambientCG tile) is the only file that is needed; the normal, roughness,
displacement and scene files are 3D lighting maps and are not used.

Two things happen to it:

1. The crop's own edges do not line up, so repeated tiles would show a straight
   line across the wall. Rolling the photo half a tile moves that mismatch into
   the middle, where a wide cross-dissolve spreads the hard jump over BAND
   pixels and it stops reading as a line. The outer border becomes the original
   centre, so the tile still repeats.
2. The plaster is then blended most of the way to the site's off-white so it
   reads as a faint wall rather than a grey slab. ALPHA is how much of the raw
   plaster survives.

Usage:  python3 scripts/make-plaster.py [path/to/Concrete034_2K-JPG_Color.jpg]
"""

import math
import sys

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

DEFAULT_SRC = "/mnt/user-uploads/project/Concrete034_2K-JPG_Color.jpg"
OUT = "public/plaster.webp"
ALPHA = 0.20  # how much of the raw plaster survives
BAND = 96  # half-width of the cross-dissolve that hides the tile seam


def background_rgb():
    """oklch(0.96 0.005 80) -> sRGB, the site's off-white background."""
    L, C, H = 0.96, 0.005, math.radians(80)
    a_, b_ = C * math.cos(H), C * math.sin(H)
    l_ = L + 0.3963377774 * a_ + 0.2158037573 * b_
    m_ = L - 0.1055613458 * a_ - 0.0638541728 * b_
    s_ = L - 0.0894841775 * a_ - 1.2914855480 * b_
    r, g, b = (
        4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
        -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
        -0.0041960863 * l_ - 0.7034186147 * m_ + 1.7076147010 * s_,
    )

    def enc(v):
        v = max(0.0, min(1.0, v))
        v = 4.0 * v if v <= 0.0031308 else 1.055 * v ** (1 / 2.4) - 0.055
        return round(max(0.0, min(1.0, v)) * 255)

    return enc(r), enc(g), enc(b)


def dissolve(a, axis, size, band):
    """Spread the hard jump at the middle of `a` over a smooth cross-dissolve.

    axis 0 = rows (horizontal seam), axis 1 = columns (vertical seam).
    """
    n = np.arange(size)
    t = np.clip((n - (size // 2 - band)) / (2.0 * band), 0.0, 1.0)
    t = t * t * (3.0 - 2.0 * t)  # smoothstep
    shape = [1, 1, 1]
    shape[axis] = size
    t = t.reshape(shape)
    shifted = np.roll(a, band, axis=axis)
    return a * t + shifted * (1.0 - t)


def main():
    src = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_SRC
    im = Image.open(src).convert("RGB")
    W, H = im.size
    a = np.asarray(im, dtype=np.float32)

    a = np.roll(a, (H // 2, W // 2), axis=(0, 1))
    a = dissolve(a, 0, H, BAND)
    a = dissolve(a, 1, W, BAND)
    im = Image.fromarray(np.clip(a, 0, 255).astype("uint8"))

    im = ImageEnhance.Contrast(im).enhance(0.75)
    im = im.filter(ImageFilter.GaussianBlur(0.6))
    out = Image.blend(Image.new("RGB", im.size, background_rgb()), im, ALPHA)
    out.save(OUT, "WEBP", quality=78)

    g = np.asarray(out.convert("L"), dtype=np.float32)
    print(f"saved {OUT} {out.size} mean {g.mean():.1f}")


if __name__ == "__main__":
    main()
