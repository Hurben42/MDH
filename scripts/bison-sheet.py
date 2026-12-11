#!/usr/bin/env python3
"""
Découpe la planche du bison esprit (Arène du bison, docs/prompts-arenes.md) et l'illustration de l'annonce.

    python3 scripts/bison-sheet.py <planche> [<illustration>]

La planche, sur fond magenta : rangée 1, 8 images de galop ; rangée 2, 4 images d'impact.
Écrit src/assets/tiles/kawap/bison-galop.webp (8 images côte à côte, même case) et bison-impact.webp (4 images),
plus bison-anim.json (taille des cases). Avec l'illustration : bison-esprit.webp (image de la fenêtre d'annonce).

Le fond est retiré en « décontaminant » les bords : la lueur turquoise posée sur le magenta retrouve sa couleur au
lieu de garder un liseré violet.
"""
import json
import os
import sys

import numpy as np
from PIL import Image

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'assets', 'tiles', 'kawap')
MAGENTA = np.array([255, 0, 255.0])


def unmagenta(im):
    a = np.asarray(im.convert('RGB')).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    alpha = np.clip(1 - (np.minimum(r, b) - g) / 250, 0, 1)
    alpha[alpha < 0.04] = 0
    rgb = (a - (1 - alpha)[..., None] * MAGENTA) / np.maximum(alpha, 1e-3)[..., None]
    return np.dstack([np.clip(rgb, 0, 255), alpha * 255]).astype('uint8')


def bbox(x):
    ys, xs = np.where(x[..., 3] > 20)
    return (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1) if len(xs) else None


def strip(rgba, top, bottom, n, scale):
    """Coupe la bande [top, bottom) en n cases égales ; même cadre pour toutes (union des contours), pieds alignés."""
    w = rgba.shape[1] / n
    cells = [rgba[top:bottom, round(i * w):round((i + 1) * w)] for i in range(n)]
    boxes = [bbox(c) for c in cells]
    x0, y0 = min(b[0] for b in boxes), min(b[1] for b in boxes)
    x1, y1 = max(b[2] for b in boxes), max(b[3] for b in boxes)
    frames = [Image.fromarray(np.ascontiguousarray(c[y0:y1, x0:x1])) for c in cells]
    fw, fh = round((x1 - x0) * scale), round((y1 - y0) * scale)
    sheet = Image.new('RGBA', (fw * n, fh))
    for i, f in enumerate(frames):
        sheet.paste(f.resize((fw, fh), Image.LANCZOS), (i * fw, 0))
    return sheet, fw, fh


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    rgba = unmagenta(Image.open(sys.argv[1]))
    h = rgba.shape[0]
    # Séparation des deux rangées : la ligne la plus vide entre 35 % et 65 % de la hauteur.
    rows = (rgba[..., 3] > 20).sum(axis=1)
    cut = int(h * 0.35) + int(np.argmin(rows[int(h * 0.35):int(h * 0.65)]))
    galop, gw, gh = strip(rgba, 0, cut, 8, 0.75)
    impact, iw, ih = strip(rgba, cut, h, 4, 0.75)
    galop.save(os.path.join(OUT, 'bison-galop.webp'), quality=88, method=6)
    impact.save(os.path.join(OUT, 'bison-impact.webp'), quality=88, method=6)
    meta = {'galop': {'w': gw, 'h': gh, 'frames': 8}, 'impact': {'w': iw, 'h': ih, 'frames': 4}}
    with open(os.path.join(OUT, 'bison-anim.json'), 'w') as fp:
        json.dump(meta, fp, indent=1)
    print(meta)
    if len(sys.argv) > 2:
        art = unmagenta(Image.open(sys.argv[2]))
        x0, y0, x1, y1 = bbox(art)
        o = Image.fromarray(np.ascontiguousarray(art[y0:y1, x0:x1]))
        o.resize((1000, round(o.height * 1000 / o.width)), Image.LANCZOS).save(os.path.join(OUT, 'bison-esprit.webp'), quality=90, method=6)


if __name__ == '__main__':
    main()
