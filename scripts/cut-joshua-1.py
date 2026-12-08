"""Complete only the missing canvas rim and match the existing transparent cutout."""
import argparse
from pathlib import Path
import numpy as np
from PIL import Image, ImageOps

parser = argparse.ArgumentParser()
parser.add_argument("source", type=Path)
parser.add_argument("--out", type=Path, required=True)
args = parser.parse_args()
source = ImageOps.exif_transpose(Image.open(args.source)).convert("RGB")
# Canvas ellipse measured on the original 1440 x 1920 photo. The missing
# sliver is plain green: reflect adjacent paint texture, never repaint sitters.
scale_x, scale_y = source.width / 1440, source.height / 1920
bounds = tuple(round(v * (scale_x if i % 2 == 0 else scale_y))
               for i, v in enumerate((-47, 321, 1455, 1828)))
padding = 100
extended = Image.fromarray(np.pad(np.asarray(source),
    ((0, 0), (padding, padding), (0, 0)), mode="reflect"))
left, top, right, bottom = bounds
canvas = extended.crop((left + padding, top, right + padding, bottom))
finished = Image.open(Path(__file__).resolve().parents[1] /
                      "public/portraits/joshua-1/round.webp")
canvas = canvas.resize(finished.size, Image.Resampling.LANCZOS).convert("RGBA")
# Identical alpha contours prevent the two slides showing through each other.
canvas.putalpha(finished.getchannel("A"))
args.out.parent.mkdir(parents=True, exist_ok=True)
canvas.save(args.out, "WEBP", quality=95, exact=True)