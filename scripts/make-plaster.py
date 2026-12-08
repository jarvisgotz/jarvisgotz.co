#!/usr/bin/env python3
"""
Builds the wall texture behind the whole page: public/plaster.webp.

The owner's download (Concrete034_2K-JPG_Color.jpg, a 1920x960 crop of a
seamless ambientCG tile) is the only file that is needed; the normal, roughness,
displacement and scene files are 3D lighting maps and are not used.

The wall has to read as a real plaster surface while staying the site's light
off-white, so the photo is split into two parts and treated differently:

* the slow part (soft blotches) carries the lightness, and
* the fine part (grain) carries the texture.

Both are amplified around their own mean and then added to a warm off-white
base, which keeps the colour the owner approved while the grain stays visible.
CLIP stops a stray dark speck in the photo from becoming a black dot.

The crop's own edges do not line up, so repeated tiles would show a straight
line across the wall. Rolling the photo half a tile moves that mismatch into the
middle, where a cross-dissolve spreads the hard jump of the *slow* part over
BAND pixels and it stops reading as a line. The fine grain is added back
untouched: a grain mismatch is invisible, a brightness step is not. The outer
border becomes the original centre, so the tile still repeats.

Usage:  python3 scripts/make-plaster.py [path/to/Concrete034_2K-JPG_Color.jpg]
"""

import math
import sys

import numpy as np
from PIL import Image, ImageFilter

DEFAULT_SRC = "/mnt/user-uploads/project/Concrete034_2K-JPG_Color.jpg"
OUT = "public/plaster.webp"

BAND = 64  # half-width of the cross-dissolve that hides the tile seam
BLUR = 20  # how slowly the blotches are read
GAIN_SLOW = 1.8  # amplification of the soft blotches
GAIN_HIGH = 2.4  # amplification of the fine grain
CLIP = 20.0  # keeps a stray dark speck from becoming a black dot
BASE = (236.0, 232.0, 225.0)  # warm off-white, the colour the owner approved
WARM = (0.95, 1.0, 1.12)  # shadows lose a little blue, so they read cream
QUALITY = 72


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


def dissolve(low, axis, size, band):
    """Spread the hard jump at the middle of `low` over a smooth cross-dissolve.

    axis 0 = rows (horizontal seam), axis 1 = columns (vertical seam).
    """
    n = np.arange(size, dtype=np.float32)
    t = np.clip((n - (size // 2 - band)) / (2.0 * band), 0.0, 1.0)
    t = t * t * (3.0 - 2.0 * t)  # smoothstep
    shape = [1, 1]
    shape[axis] = size
    t = t.reshape(shape)
    return low * t + np.roll(low, band, axis=axis) * (1.0 - t)


def main():
    src = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_SRC
    im = Image.open(src).convert("L")
    W, H = im.size

    g = np.roll(np.asarray(im, dtype=np.float32), (H // 2, W // 2), axis=(0, 1))
    u8 = Image.fromarray(np.clip(g, 0, 255).astype("uint8"))
    slow = np.asarray(
        u8.filter(ImageFilter.GaussianBlur(BLUR)).convert("L"), dtype=np.float32
    )
    high = g - slow

    diss = dissolve(slow, 0, H, BAND)
    diss = dissolve(diss, 1, W, BAND)

    dev = np.clip(
        (slow - slow.mean()) * GAIN_SLOW
        + high * GAIN_HIGH
        + (diss - slow) * GAIN_SLOW,
        -CLIP,
        CLIP,
    )

    out = np.empty((H, W, 3), dtype="uint8")
    for c in range(3):
        out[:, :, c] = np.clip(BASE[c] - dev * WARM[c], 0, 255)

    o = Image.fromarray(out)
    o.save(OUT, "WEBP", quality=QUALITY, method=6)

    go = np.asarray(o.convert("L"), dtype=np.float32)
    rgb = np.asarray(o, dtype=np.float32).reshape(-1, 3).mean(0)
    print(
        f"saved {OUT} {o.size} mean {go.mean():.1f} std {go.std():.2f} "
        f"rgb ({rgb[0]:.0f}, {rgb[1]:.0f}, {rgb[2]:.0f})"
    )


if __name__ == "__main__":
    main()
