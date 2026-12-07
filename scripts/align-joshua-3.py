"""Rebuild the eye-registered slideshow without altering the source photographs."""
from pathlib import Path
import json
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public/portraits/joshua-3"
OUTPUT = SOURCE / "aligned"
# Visually checked pupil centers, in original photograph pixels, viewer-left first.
EYES = {
    "blueboy-01.jpg": [(491, 820), (791, 821)],
    "blueboy-02.jpg": [(489, 816), (784, 816)],
    "blueboy-03.jpg": [(477, 806), (769, 805)],
    "blueboy-04.jpg": [(486, 819), (783, 819)],
    "blueboy-05.jpg": [(494, 785), (797, 783)],
    "blueboy-final.jpg": [(482, 806), (795, 808)],
}


def registration(eyes):
    left, right = np.asarray(eyes, dtype=float)
    target_left, target_right = np.asarray(EYES["blueboy-01.jpg"], dtype=float)
    delta, target = right - left, target_right - target_left
    a = np.dot(target, delta) / np.dot(delta, delta)
    b = (target[1] * delta[0] - target[0] * delta[1]) / np.dot(delta, delta)
    matrix = np.array([[a, -b], [b, a]])
    return matrix, target_left - matrix @ left


def main():
    OUTPUT.mkdir(exist_ok=True)
    transforms = {name: registration(eyes) for name, eyes in EYES.items()}
    # Largest shared 2:3 rectangle around the original framing, with no invented edges.
    center = np.array([645, 960])
    crop = None
    for height in range(1920, 1000, -3):
        width = height * 2 / 3
        origin = center - np.array([width, height]) / 2
        corners = origin + np.array([[0, 0], [width, 0], [0, height], [width, height]])
        valid = True
        for name, (matrix, offset) in transforms.items():
            size = np.asarray(Image.open(SOURCE / name).size)
            source_corners = (corners - offset) @ np.linalg.inv(matrix).T
            if not ((source_corners >= 2).all() and (source_corners <= size - 3).all()):
                valid = False
                break
        if valid:
            crop = (origin, width, height)
            break
    if crop is None:
        raise ValueError("No safe common crop")
    origin, width, height = crop
    scale = width / 1280
    report = {"output_size": [1280, 1920], "crop": [*origin.tolist(), width, height], "photos": {}}
    for name, (matrix, offset) in transforms.items():
        inverse = np.linalg.inv(matrix)
        linear = inverse * scale
        translation = inverse @ (origin - offset)
        coefficients = (linear[0, 0], linear[0, 1], translation[0], linear[1, 0], linear[1, 1], translation[1])
        with Image.open(SOURCE / name) as image:
            result = image.transform((1280, 1920), Image.Transform.AFFINE, coefficients, Image.Resampling.BICUBIC)
            result.save(OUTPUT / name, quality=94, progressive=True, subsampling=0)
        registered = (np.asarray(EYES[name]) @ matrix.T + offset - origin) / scale
        report["photos"][name] = {"source_eyes": EYES[name], "aligned_eyes": registered.tolist()}
    (OUTPUT / "alignment.json").write_text(json.dumps(report, indent=2) + "\n")
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()