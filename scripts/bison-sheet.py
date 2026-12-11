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


def split(mask, n):
    """Bornes [début, fin) des n dessins d'une rangée : on coupe dans les n - 1 plus larges colonnes vides entre eux
    (un éclat d'impact peut déborder de sa part égale de la planche : on ne coupe pas à largeur fixe)."""
    # Colonne occupée : au moins 4 pixels nets (les poussières isolées et le halo pâle ne comptent pas), et les trous
    # de moins de 8 px dans un dessin sont bouchés.
    used = mask.sum(axis=0) >= 4
    used = np.convolve(used.astype(int), np.ones(9, int), 'same') > 0
    xs = np.where(used)[0]
    gaps, run = [], None
    for x in range(xs.min(), xs.max() + 1):
        if not used[x]:
            run = run or [x, x]
            run[1] = x + 1
        elif run:
            gaps.append(run); run = None
    gaps = sorted(sorted(gaps, key=lambda g: g[1] - g[0])[-(n - 1):])
    cuts = [xs.min()] + [(a + b) // 2 for a, b in gaps] + [xs.max() + 1]
    return list(zip(cuts[:-1], cuts[1:]))


def anchor(piece, a, b):
    """Repère horizontal d'un dessin : le milieu des peintures ocre du bison (spirale, zigzags), seules taches rouges
    de la planche. Les images se calent dessus : le bison reste en place d'une image à l'autre, la poussière et
    l'éclat d'impact débordent librement."""
    rgb = piece[..., :3].astype(int)
    red = (piece[..., 3] > 200) & (rgb[..., 0] > 170) & (rgb[..., 1] < 150) & (rgb[..., 2] < 130) & (rgb[..., 0] - rgb[..., 1] > 70)
    xs = np.where(red)[1]
    return float(np.median(xs)) if len(xs) > 20 else (a + b) / 2


def marks_width(rgba, top, bottom):
    """Largeur des peintures ocre du bison (5e au 95e centile), médiane sur la rangée : la taille du bison dessiné."""
    band = rgba[top:bottom]
    parts = split(band[..., 3] > 90, 8 if top == 0 else 4)
    out = []
    for a, b in parts:
        p = band[:, a:b]
        rgb = p[..., :3].astype(int)
        red = (p[..., 3] > 200) & (rgb[..., 0] > 170) & (rgb[..., 1] < 150) & (rgb[..., 2] < 130) & (rgb[..., 0] - rgb[..., 1] > 70)
        xs = np.where(red)[1]
        if len(xs) > 20:
            out.append(np.percentile(xs, 95) - np.percentile(xs, 5))
    return float(np.median(out))


def strip(rgba, top, bottom, n, scale):
    """Les n dessins de la bande [top, bottom), séparés par les vides ; chacun garde sa place dans sa part de la
    planche (même cadre pour tous : union des contours autour du milieu de chaque part), pieds alignés."""
    band = rgba[top:bottom]
    parts = split(band[..., 3] > 90, n)
    shifted = []
    for i, (a, b) in enumerate(parts):
        piece = band.copy()
        piece[:, :a, 3] = 0
        piece[:, b:, 3] = 0
        shifted.append((piece, anchor(piece, a, b)))
    boxes = [bbox(p) for p, _ in shifted]
    left = min(bx[0] - c for bx, (_, c) in zip(boxes, shifted))
    right = max(bx[2] - c for bx, (_, c) in zip(boxes, shifted))
    y0, y1 = min(bx[1] for bx in boxes), max(bx[3] for bx in boxes)
    fw0, fh0 = int(np.ceil(right - left)), y1 - y0
    fw, fh = round(fw0 * scale), round(fh0 * scale)
    sheet = Image.new('RGBA', (fw * n, fh))
    for i, (piece, c) in enumerate(shifted):
        canvas = np.zeros((fh0, fw0, 4), 'uint8')
        x0 = int(round(c + left))
        src = piece[y0:y1, max(0, x0):min(piece.shape[1], x0 + fw0)]
        dx = max(0, -x0)
        canvas[:, dx:dx + src.shape[1]] = src
        sheet.paste(Image.fromarray(canvas).resize((fw, fh), Image.LANCZOS), (i * fw, 0))
    # ax : place du repère (le corps du bison) dans la largeur d'une image, de 0 à 1.
    return sheet, fw, fh, round(-left / fw0, 3)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    rgba = unmagenta(Image.open(sys.argv[1]))
    h = rgba.shape[0]
    # Séparation des deux rangées : la ligne la plus vide entre 35 % et 65 % de la hauteur.
    rows = (rgba[..., 3] > 20).sum(axis=1)
    cut = int(h * 0.35) + int(np.argmin(rows[int(h * 0.35):int(h * 0.65)]))
    galop, gw, gh, gax = strip(rgba, 0, cut, 8, 0.75)
    # Le bison de l'impact est dessiné plus grand que celui du galop : ramené à la même taille.
    impact, iw, ih, iax = strip(rgba, cut, h, 4, 0.75 * marks_width(rgba, 0, cut) / marks_width(rgba, cut, h))
    galop.save(os.path.join(OUT, 'bison-galop.webp'), quality=88, method=6)
    impact.save(os.path.join(OUT, 'bison-impact.webp'), quality=88, method=6)
    meta = {'galop': {'w': gw, 'h': gh, 'ax': gax, 'frames': 8}, 'impact': {'w': iw, 'h': ih, 'ax': iax, 'frames': 4}}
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
