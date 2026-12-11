"""Planche de la Tempête des glaces (Lac givré) : 6 images sur une rangée, chacune posée sur une case de glace peinte.
La case peinte est retirée (le jeu a déjà la sienne) : dans la case, ne restent que les pixels qui diffèrent de la
1re image (case nue) — le pic, l'éclat, le givre, les fissures. Écrit devian/tempete-pic.webp + .json
(`ax`, `ay` : centre de la case dans le cadre, de 0 à 1 ; `tw` : largeur de la case dans le cadre).

    python3 scripts/tempete-pic.py <planche>
"""
import importlib.util
import json
import os
import sys

import cv2
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('sheets', os.path.join(HERE, 'necro-sheets.py'))
sheets = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sheets)
OUT = os.path.join(HERE, '..', 'src', 'assets', 'tiles', 'devian')


def segments(alpha, gap=15):
    xs = np.where(alpha.any(0))[0]
    segs, st, pv = [], xs[0], xs[0]
    for x in xs[1:]:
        if x - pv > gap:
            segs.append((st, pv))
            st = x
        pv = x
    return segs + [(st, pv)]


def main(path, k=0.55):
    rgba = sheets.cutout(path).astype(np.float32)
    opaque = rgba[..., 3] > 128
    segs = segments(opaque)
    assert len(segs) == 6, segs
    H = rgba.shape[0]
    tw = max(s1 - s0 for s0, s1 in segs) + 1
    bottom = max(np.where(opaque[:, s0:s1 + 1].any(1))[0].max() for s0, s1 in segs) + 1
    top = min(np.where(opaque[:, s0:s1 + 1].any(1))[0].min() for s0, s1 in segs)
    # La case nue (1re image) : sa forme et ses couleurs servent de référence. On l'isole en dessous du pic.
    s0 = segs[0][0]
    ref = rgba[:, s0:s0 + tw]
    ref_rows = np.where(ref[..., 3].max(1) > 128)[0]
    gaps = np.where(np.diff(ref_rows) > 1)[0]
    tile_top = ref_rows[gaps[-1] + 1] if len(gaps) else ref_rows[0]
    tile = np.zeros(ref.shape[:2], bool)
    tile[tile_top:] = ref[tile_top:, :, 3] > 20
    tile = cv2.dilate(tile.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
    left = np.where(ref[:, 0, 3] > 128)[0]
    cy = float(left.mean())  # coin gauche de la case = hauteur de son centre
    frames = []
    for s0, _ in segs:
        f = rgba[:, s0:s0 + tw].copy()
        if f.shape[1] < tw:
            f = np.pad(f, ((0, 0), (0, tw - f.shape[1]), (0, 0)))
        # Recalage au pixel près sur la case de référence (la peinture bouge d'un ou deux pixels d'une image à l'autre).
        best = None
        for dy in range(-4, 5):
            for dx in range(-4, 5):
                r = np.roll(ref, (dy, dx), (0, 1))
                d = np.abs(f[bottom - 60:bottom, :, :3] - r[bottom - 60:bottom, :, :3]).max(2)[np.roll(tile, (dy, dx), (0, 1))[bottom - 60:bottom]].mean()
                if best is None or d < best[0]:
                    best = (d, dy, dx)
        r = np.roll(ref, best[1:], (0, 1))
        mask = np.roll(tile, best[1:], (0, 1))
        diff = np.abs(f[..., :3] - r[..., :3]).max(2)
        diff = cv2.GaussianBlur(diff, (5, 5), 0)
        keep = np.clip((diff - 34) / 50, 0, 1)
        # Les bords de la case s'effacent : seuls restent l'impact et ses fissures, vers le centre.
        yy, xx = np.mgrid[:f.shape[0], :tw]
        dist = np.hypot((xx - tw / 2) / (tw / 2), (yy - cy - best[1]) / (tw / 4))
        keep = np.where(diff > 110, keep, keep * np.clip((0.85 - dist) / 0.3, 0, 1))
        f[..., 3] = np.where(mask, f[..., 3] * keep, f[..., 3])
        frames.append(f[top:bottom])
    fh = bottom - top
    sw, sh = round(tw * k), round(fh * k)
    out = Image.new('RGBA', (sw * 6, sh))
    for i, f in enumerate(frames):
        out.paste(Image.fromarray(np.clip(f, 0, 255).astype('uint8')).resize((sw, sh), Image.LANCZOS), (i * sw, 0))
    out.save(os.path.join(OUT, 'tempete-pic.webp'), quality=90, method=6)
    meta = {'w': sw, 'h': sh, 'frames': 6, 'ax': 0.5, 'ay': round(float((cy - top) / fh), 3), 'tw': round(tw * k)}
    with open(os.path.join(OUT, 'tempete-pic.json'), 'w') as fp:
        json.dump(meta, fp, indent=1)
    print(meta, H)


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    main(sys.argv[1])
