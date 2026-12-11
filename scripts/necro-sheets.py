#!/usr/bin/env python3
"""
Découpe les images de la Nécropole (docs/prompts-arenes.md, « Nécropole ») sur fond magenta.

    python3 scripts/necro-sheets.py vues <planche> <nom> [<arène>]  # 4 vues : <nom>.png, -90, -180, -270 (necro par défaut)
    python3 scripts/necro-sheets.py annonce <image>          # mains-mortes.webp (fenêtre d'annonce)
    python3 scripts/necro-sheets.py mains <planche>          # mains-sortie.webp (6 images) + mains-sortie.json
    python3 scripts/necro-sheets.py art <image> <arène> <nom> [--doux]   # illustration d'annonce : <nom>.webp
    python3 scripts/necro-sheets.py planche <planche> <arène> <nom>        # 6 images sur une rangée : <nom>.webp + .json
    python3 scripts/necro-sheets.py coins <planche> <arène> <nom> [--bas]
                                       # décor en L (gabarit decor-L-vues.png) : <nom>-haut, -droite, -bas, -gauche
                                       # (le coin vide de son carré à l'écran), suivis de -bas pour les profondeurs

Le fond est retiré avec soin : seul le magenta relié au bord de l'image (ou d'un magenta presque pur, entre deux
barreaux par exemple) est du fond, et la lueur posée dessus retrouve sa couleur. Les runes violettes peintes sur le
dessin, proches du magenta, restent donc intactes.
Planche de 4 vues : colonnes 1) de face, 2) tourné vers la gauche de l'image (-90), 3) de dos (-180), 4) tourné vers la
droite (-270), comme scripts/vues-sheet.py ; toutes à la même échelle de pixels.
"""
import json
import os
import sys

import cv2
import numpy as np
from PIL import Image

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'assets', 'tiles', 'necro')
MAGENTA = np.array([255, 0, 255.0])


def soft_cutout(path):
    """Fond retiré partout d'après la part de magenta (lueurs et traînées translucides posées dessus)."""
    a = np.asarray(Image.open(path).convert('RGB')).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    alpha = np.clip(1 - (np.minimum(r, b) - g) / 250, 0, 1)
    alpha[alpha < 0.04] = 0
    rgb = (a - (1 - alpha)[..., None] * MAGENTA) / np.maximum(alpha, 1e-3)[..., None]
    return np.dstack([np.clip(rgb, 0, 255), alpha * 255]).astype('uint8')


def cutout(path):
    """Image RGBA : fond magenta retiré (relié au bord ou presque pur), bords décontaminés, intérieur intact."""
    a = np.asarray(Image.open(path).convert('RGB')).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    soft = np.clip(1 - (np.minimum(r, b) - g) / 250, 0, 1)   # opacité estimée d'après le magenta
    # Magenta franc seulement : les runes violettes du dessin (~110) n'en font pas partie.
    mag = ((np.minimum(r, b) - g) > 150).astype(np.uint8)
    _, lab = cv2.connectedComponents(mag)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(edge)) | ((g < 70) & (r > 190) & (b > 190))
    # Hors du fond (élargi de quelques pixels pour garder le bord doux) : opaque.
    near = cv2.dilate(bg.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
    alpha = np.where(near, soft, 1.0)
    alpha[bg & (soft < 0.08)] = 0
    rgb = (a - (1 - alpha)[..., None] * MAGENTA) / np.maximum(alpha, 1e-3)[..., None]
    return np.dstack([np.clip(rgb, 0, 255), alpha * 255]).astype('uint8')


def bbox(x, thr=128, pad=8):
    """Contour du dessin : pixels nets (les poussières pâles de bord d'image ne comptent pas), plus une marge pour le halo."""
    ys, xs = np.where(x[..., 3] > thr)
    h, w = x.shape[:2]
    return max(0, xs.min() - pad), max(0, ys.min() - pad), min(w, xs.max() + 1 + pad), min(h, ys.max() + 1 + pad)


def columns(rgba, n):
    w = rgba.shape[1] / n
    return [rgba[:, round(i * w):round((i + 1) * w)] for i in range(n)]


def views(sheet, name, arena='necro'):
    rgba = cutout(sheet)
    for col, suffix in zip(columns(rgba, 4), ['', '-90', '-180', '-270']):
        x0, y0, x1, y1 = bbox(col)
        Image.fromarray(np.ascontiguousarray(col[y0:y1, x0:x1])).save(os.path.join(OUT, '..', arena, f'{name}{suffix}.png'))
        print(f'{name}{suffix}.png', x1 - x0, y1 - y0)


def announce(path):
    rgba = cutout(path)
    x0, y0, x1, y1 = bbox(rgba)
    o = Image.fromarray(np.ascontiguousarray(rgba[y0:y1, x0:x1]))
    o.resize((900, round(o.height * 900 / o.width)), Image.LANCZOS).save(os.path.join(OUT, 'mains-mortes.webp'), quality=90, method=6)


def hands(sheet, n=6):
    """6 images de largeur égale ; même cadre pour toutes (le trou reste en place) ; `ay` : bas du trou (0 à 1)."""
    rgba = cutout(sheet)
    cells = columns(rgba, n)
    boxes = [bbox(c) for c in cells]
    x0, y0 = min(b[0] for b in boxes), min(b[1] for b in boxes)
    x1, y1 = max(b[2] for b in boxes), max(b[3] for b in boxes)
    fw, fh = x1 - x0, y1 - y0
    k = 0.6
    sw, shh = round(fw * k), round(fh * k)
    out = Image.new('RGBA', (sw * n, shh))
    for i, c in enumerate(cells):
        out.paste(Image.fromarray(np.ascontiguousarray(c[y0:y1, x0:x1])).resize((sw, shh), Image.LANCZOS), (i * sw, 0))
    out.save(os.path.join(OUT, 'mains-sortie.webp'), quality=90, method=6)
    # Centre du trou : milieu (en hauteur) des débris de la 1re image, dans le cadre commun.
    f0 = cells[0][y0:y1, x0:x1]
    ys = np.where(f0[..., 3] > 128)[0]
    meta = {'w': sw, 'h': shh, 'frames': n, 'ay': round(float((ys.min() + ys.max()) / 2 / fh), 3)}
    with open(os.path.join(OUT, 'mains-sortie.json'), 'w') as fp:
        json.dump(meta, fp, indent=1)
    print(meta)


def corners(sheet, arena, name, deep=False):
    """Décor en L : une image par coin vide de son carré de 2 × 2 à l'écran, dans l'ordre des colonnes du gabarit."""
    rgba = cutout(sheet)
    out = os.path.join(OUT, '..', arena)
    for col, corner in zip(columns(rgba, 4), ['haut', 'droite', 'bas', 'gauche']):
        x0, y0, x1, y1 = bbox(col)
        file = f'{name}-{corner}{"-bas" if deep else ""}.png'
        Image.fromarray(np.ascontiguousarray(col[y0:y1, x0:x1])).save(os.path.join(out, file))
        print(file, x1 - x0, y1 - y0)


def art(path, arena, name, soft=False, width=900):
    """Illustration seule (fenêtre d'annonce) : <arène>/<nom>.webp, large de `width` px. --doux : fond retiré partout
    d'après la part de magenta (un souffle d'air translucide), sinon seulement le fond relié au bord."""
    rgba = soft_cutout(path) if soft else cutout(path)
    x0, y0, x1, y1 = bbox(rgba, thr=40)
    o = Image.fromarray(np.ascontiguousarray(rgba[y0:y1, x0:x1]))
    o.resize((width, round(o.height * width / o.width)), Image.LANCZOS).save(os.path.join(OUT, '..', arena, f'{name}.webp'), quality=90, method=6)


def strip_sheet(path, arena, name, n=6, k=0.5):
    """Planche d'animation sur une rangée (vague-crete, souffle-rafale) : n images de largeur égale, même cadre pour
    toutes, fond retiré d'après la part de magenta (traînées translucides). Écrit <nom>.webp et <nom>.json."""
    rgba = soft_cutout(path)
    cells = columns(rgba, n)
    boxes = [bbox(c, thr=40) for c in cells]
    x0, y0 = min(b[0] for b in boxes), min(b[1] for b in boxes)
    x1, y1 = max(b[2] for b in boxes), max(b[3] for b in boxes)
    fw, fh = round((x1 - x0) * k), round((y1 - y0) * k)
    out = Image.new('RGBA', (fw * n, fh))
    for i, c in enumerate(cells):
        out.paste(Image.fromarray(np.ascontiguousarray(c[y0:y1, x0:x1])).resize((fw, fh), Image.LANCZOS), (i * fw, 0))
    folder = os.path.join(OUT, '..', arena)
    out.save(os.path.join(folder, f'{name}.webp'), quality=90, method=6)
    with open(os.path.join(folder, f'{name}.json'), 'w') as fp:
        json.dump({'w': fw, 'h': fh, 'frames': n}, fp, indent=1)
    print(name, fw, fh)


if __name__ == '__main__':
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    cmd = sys.argv[1]
    if cmd == 'vues':
        views(sys.argv[2], sys.argv[3], *sys.argv[4:5])
    elif cmd == 'annonce':
        announce(sys.argv[2])
    elif cmd == 'mains':
        hands(sys.argv[2])
    elif cmd == 'planche':
        strip_sheet(sys.argv[2], sys.argv[3], sys.argv[4])
    elif cmd == 'art':
        art(sys.argv[2], sys.argv[3], sys.argv[4], '--doux' in sys.argv)
    elif cmd == 'coins':
        corners(sys.argv[2], sys.argv[3], sys.argv[4], '--bas' in sys.argv)
    else:
        sys.exit(__doc__)
