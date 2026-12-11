#!/usr/bin/env python3
"""
Remplace la porte d'un portail en gardant son tourbillon animé (docs/prompts-portails.md).

    python3 scripts/portail-remplace.py <nouvelle porte> <arène>

La nouvelle porte est peinte sur fond magenta, son ouverture vide (magenta). Le script reprend les 5 images × 2 couleurs
du tourbillon dans l'ouverture de la porte actuelle (src/assets/tiles/<arène>/portail.png, cadre `hole` de
tiles/portails.json), les recale dans l'ouverture de la nouvelle, et réécrit portail.png et l'entrée de l'arène dans
portails.json ({ frames, w, h, ax, ay, hole, plate }). L'ancienne planche est rangée dans docs/archives/portails/.
"""
import json
import os
import shutil
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as nd

HERE = os.path.dirname(os.path.abspath(__file__))
TILES = os.path.join(HERE, '..', 'src', 'assets', 'tiles')
MAGENTA = np.array([255, 0, 255.0])


def cutout(path):
    """Fond magenta retiré (aussi dans l'ouverture : un magenta presque pur), bords décontaminés."""
    a = np.asarray(Image.open(path).convert('RGB')).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    alpha = np.clip(1 - (np.minimum(r, b) - g) / 250, 0, 1)
    alpha[alpha < 0.08] = 0
    rgb = (a - (1 - alpha)[..., None] * MAGENTA) / np.maximum(alpha, 1e-3)[..., None]
    return np.dstack([np.clip(rgb, 0, 255), alpha * 255]).astype('uint8')


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    path, arena = sys.argv[1:]
    meta_path = os.path.join(TILES, 'portails.json')
    metas = json.load(open(meta_path))
    old_meta = metas[arena]
    old_path = os.path.join(TILES, arena, 'portail.png')
    old = np.asarray(Image.open(old_path).convert('RGBA'))
    archive = os.path.join(HERE, '..', 'docs', 'archives', 'portails')
    os.makedirs(archive, exist_ok=True)
    shutil.copy(old_path, os.path.join(archive, f'{arena}-portail.png'))

    gate = cutout(path)
    ys, xs = np.where(gate[..., 3] > 128)
    gate = gate[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    h, w = gate.shape[:2]
    solid = gate[..., 3] > 128
    # Dessus de la dalle : la rangée la plus large du bas de l'image (les pointes gauche et droite du losange).
    widths = [(r.nonzero()[0].max() - r.nonzero()[0].min()) if r.any() else 0 for r in solid]
    low = range(int(h * 0.6), h)
    wmax = max(widths[y] for y in low)
    ay = min(y for y in low if widths[y] >= wmax - 3)
    row = solid[ay].nonzero()[0]
    ax = (row.min() + row.max()) / 2
    # Ouverture : le vide enfermé entre les piliers, sous l'arche, fermé en bas au niveau de la dalle.
    closed = solid.copy()
    closed[ay:, :] = True
    hole = nd.binary_fill_holes(closed) & ~closed
    lab, k = nd.label(hole)
    if not k:
        sys.exit("Pas d'ouverture fermée dans la porte : vérifier que l'arche est vide (magenta) et fermée en haut.")
    sizes = nd.sum(hole, lab, range(1, k + 1))
    hole = nd.binary_dilation(lab == (np.argmax(sizes) + 1), iterations=2)
    hy, hx = np.where(hole)
    oy0, oy1, ox0, ox1 = hy.min(), hy.max(), hx.min(), hx.max()

    # Tourbillon de l'ancienne planche : le cadre `hole` de chaque image (5 × 2), recalé dans la nouvelle ouverture.
    fw, fh, frames = old_meta['w'], old_meta['h'], old_meta['frames']
    hx0, hy0, hx1, hy1 = old_meta['hole']
    sheet = Image.new('RGBA', (w * frames, h * 2))
    for c in range(2):
        for f in range(frames):
            v = old[c * fh + hy0:c * fh + hy1, f * fw + hx0:f * fw + hx1]
            v = np.asarray(Image.fromarray(v).resize((ox1 - ox0 + 1, oy1 - oy0 + 1), Image.LANCZOS)).copy()
            layer = np.zeros((h, w, 4), 'uint8')
            layer[oy0:oy1 + 1, ox0:ox1 + 1] = v
            layer[..., 3] = (layer[..., 3] * hole).astype('uint8')
            frame = Image.fromarray(layer)
            frame.alpha_composite(Image.fromarray(gate))
            sheet.paste(frame, (f * w, c * h))
    sheet.save(old_path)
    plate = {'cx': round(ax / w, 4), 'cy': round(ay / h, 4), 'w': round((row.max() - row.min()) / w, 4)}
    metas[arena] = {'frames': frames, 'w': w, 'h': h, 'ax': round(float(ax), 1), 'ay': int(ay),
                    'hole': [int(ox0), int(oy0), int(ox1), int(oy1)], 'plate': plate}
    with open(meta_path, 'w') as fp:
        json.dump(metas, fp, indent=1)
    print(arena, metas[arena])


if __name__ == '__main__':
    main()
