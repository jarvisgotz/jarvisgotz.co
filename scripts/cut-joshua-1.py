"""Complete only the missing canvas rim and match the existing transparent cutout."""
import argparse
from pathlib import Path
import numpy as np
import cv2
from PIL import Image, ImageOps

parser = argparse.ArgumentParser()
parser.add_argument("source", type=Path)
parser.add_argument("--out", type=Path, required=True)
parser.add_argument("--rotate", type=float, default=4.0,
                    help="clockwise degrees that register this photo with the finished cutout")
args = parser.parse_args()
source = ImageOps.exif_transpose(Image.open(args.source)).convert("RGB")
# Canvas ellipse measured on the original 1440 x 1920 photo. The missing
# sliver is plain green: reflect adjacent paint texture, never repaint sitters.
scale_x, scale_y = source.width / 1440, source.height / 1920
bounds = tuple(round(v * (scale_x if i % 2 == 0 else scale_y))
               for i, v in enumerate((-47, 321, 1455, 1828)))
padding = 220
extended = np.pad(np.asarray(source),
    ((padding, padding), (padding, padding), (0, 0)), mode="reflect")
left, top, right, bottom = bounds
# The photo sits about four degrees off the finished one. Turning the whole
# picture about the canvas centre before cropping lands the painted disc on the
# outline the finished cutout already uses, so the two slides crossfade without
# the sitters drifting; the wide margin keeps the photo's own edge out of frame.
th = np.radians(args.rotate)
c, sn = np.cos(th), np.sin(th)
px, py = (left + right) / 2.0 + padding, (top + bottom) / 2.0 + padding
M = np.array([[c, -sn, px - (px * c - py * sn)],
              [sn, c, py - (px * sn + py * c)]])
rot = cv2.warpAffine(extended, M, (extended.shape[1], extended.shape[0]),
                     flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REFLECT)
canvas = Image.fromarray(rot[top + padding: bottom + padding,
                             left + padding: right + padding])
finished = Image.open(Path(__file__).resolve().parents[1] /
                      "public/portraits/joshua-1/round.webp")
canvas = canvas.resize(finished.size, Image.Resampling.LANCZOS).convert("RGBA")
# Identical alpha contours prevent the two slides showing through each other.
canvas.putalpha(finished.getchannel("A"))
args.out.parent.mkdir(parents=True, exist_ok=True)
canvas.save(args.out, "WEBP", quality=95, exact=True)
