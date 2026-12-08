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
parser.add_argument("--shift-dx", type=float, default=15.0,
                    help="output pixels the picture moves right to line up with the finished cutout")
parser.add_argument("--shift-dy", type=float, default=24.0,
                    help="output pixels the picture moves down to line up with the finished cutout")
parser.add_argument("--zoom", type=float, default=1.0,
                    help="enlarge the picture so its own canvas edge clears the finished outline")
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
finished = Image.open(Path(__file__).resolve().parents[1] /
                      "public/portraits/joshua-1/round.webp")
# The photo also sits a little north-west of the finished one, so the crop window
# slides the other way: that lands the painted disc on the outline the finished
# cutout already uses, and the two slides crossfade without the sitters sliding.
# Zooming the window in a touch makes the disc a little larger than the outline,
# so the photo's own background cannot show inside it.
cw0, ch0 = right - left, bottom - top
cw, ch = cw0 / args.zoom, ch0 / args.zoom
sx, sy = cw / finished.width, ch / finished.height
wcx = left + cw0 / 2.0 - args.shift_dx * sx
wcy = top + ch0 / 2.0 - args.shift_dy * sy
x0 = int(round(wcx - cw / 2.0))
y0 = int(round(wcy - ch / 2.0))
canvas = Image.fromarray(rot[y0 + padding: y0 + padding + int(round(ch)),
                             x0 + padding: x0 + padding + int(round(cw))])
canvas = canvas.resize(finished.size, Image.Resampling.LANCZOS).convert("RGBA")
# The photo's own canvas edge sits a little inside the finished outline along one
# side, which would read as a crescent of wall. Ease the rim's paint outward until
# it covers that band: the push fades to nothing a short way in, so the sitters,
# who sit well inside the canvas, never move.
alpha = np.asarray(finished.getchannel("A")) > 127
depth = cv2.distanceTransform(alpha.astype(np.uint8), cv2.DIST_L2, 3)
gy, gx = np.gradient(depth)
n = np.hypot(gx, gy) + 1e-6
REACH, PUSH = 60.0, 18.0
push = np.clip((REACH - depth) / REACH, 0.0, 1.0) ** 1.5 * PUSH
yy, xx = np.mgrid[0:depth.shape[0], 0:depth.shape[1]]
mapx = (xx + push * gx / n).astype(np.float32)
mapy = (yy + push * gy / n).astype(np.float32)
canvas = Image.fromarray(cv2.remap(np.asarray(canvas.convert("RGB")), mapx, mapy,
                                   cv2.INTER_LANCZOS4,
                                   borderMode=cv2.BORDER_REFLECT)).convert("RGBA")
# Sliding the picture leaves the photo's own canvas edge a little inside the
# finished outline along one side, which would read as a crescent of wall. Push
# the adjacent paint outward into that band: it is rim background, nowhere near
# the sitters, and it keeps the fade showing one continuous canvas.
alpha = np.asarray(finished.getchannel("A")) > 127
base = np.asarray(canvas.convert("RGB")).astype(np.float32)
R, G, B = base[:, :, 0], base[:, :, 1], base[:, :, 2]
# The wall behind the canvas is beige, the painted rim is green.
wall = (R - B > 40) & (R > G) & (R > 150)
depth = cv2.distanceTransform(alpha.astype(np.uint8), cv2.DIST_L2, 3)
write = (alpha & (depth <= 60) & wall) | (alpha & (depth < 3))
if write.any():
    # Carry the rim's own paint outward through that band: each pass moves one
    # ring of colour in from the solid paint beside it, and only the band and the
    # outline's soft edge take the new values.
    open_ = ~(alpha & ~wall)
    rgb = base.copy()
    kernel = np.ones((3, 3), np.float32)
    for _ in range(150):
        known = (~open_).astype(np.float32)
        den = cv2.filter2D(known, -1, kernel)
        reach = open_ & (den > 0)
        if not reach.any():
            break
        for ch in range(3):
            num = cv2.filter2D(rgb[:, :, ch] * known, -1, kernel)
            rgb[:, :, ch][reach] = (num / np.maximum(den, 1e-6))[reach]
        open_ &= ~reach
    base[write] = rgb[write]
    canvas = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8)).convert("RGBA")
# Identical alpha contours prevent the two slides showing through each other.
canvas.putalpha(finished.getchannel("A"))
args.out.parent.mkdir(parents=True, exist_ok=True)
canvas.save(args.out, "WEBP", quality=95, exact=True)
