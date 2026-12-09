#!/usr/bin/env python3
"""
Recale le plateau peint en croix de la Grande bibliothèque (scribs, 15 × 15, bras de 5) sur la grille du jeu.

    python3 scripts/croix-recale.py [--apercu=<dossier>]

Lit src/assets/tiles/scribs/plateau.png et plateau.json (coins de grille top/left/right) et réécrit plateau.png en
place : l'image est déformée (spline) pour que le sol VISIBLE tombe exactement sur la croix de la grille. Le json ne
change pas.

Sol visible :
  - bord arrière (normale qui monte à l'écran) : le pied du garde-corps (plinthe), là où le marbre s'arrête ;
  - bord avant : le bord intérieur de la main courante dorée (le garde-corps de devant cache le reste du sol).

BORDS donne, pour chacun des 12 bords de la croix (dans l'ordre de ORDRE, de A vers B), où se trouve le sol visible
par rapport au bord de la grille : écart (en cases, positif = vers l'extérieur) au début (t = 0) et à la fin (t = 1)
du bord. Mesures faites sur des bandes « dépliées » de chaque bord (bord vertical, ±1 case), lues entre t = 0.2 et
t = 0.8 (les piliers d'angle cachent les extrémités) puis prolongées. Les coins sont les intersections des bords.

--apercu=<dossier> écrit aussi <dossier>/croix-grille.png : l'image recalée avec la grille par-dessus.
Dépendances : numpy, scipy, opencv-python, pillow.
"""
import json
import os
import sys

import cv2
import numpy as np
from PIL import Image, ImageDraw
from scipy.interpolate import RBFInterpolator

HERE = os.path.dirname(os.path.abspath(__file__))
DIR = os.path.join(HERE, '..', 'src', 'assets', 'tiles', 'scribs')
N, ARM = 15, 5
ORDRE = [(0, 5), (0, 10), (5, 10), (5, 15), (10, 15), (10, 10), (15, 10), (15, 5), (10, 5), (10, 0), (5, 0), (5, 5)]
# (écart à t = 0, écart à t = 1), en cases, pour le bord ORDRE[i] -> ORDRE[i + 1].
BORDS = [
    (+0.25, -0.55),  # (0,5) -> (0,10)    arrière, bout du bras gauche (penché sur l'image)
    (-0.13, -0.13),  # (0,10) -> (5,10)   avant
    (+0.03, -0.17),  # (5,10) -> (5,15)   arrière
    (-0.03, -0.03),  # (5,15) -> (10,15)  avant
    (-0.07, -0.07),  # (10,15) -> (10,10) avant
    (-0.07, -0.07),  # (10,10) -> (15,10) avant
    (0.00, 0.00),    # (15,10) -> (15,5)  avant
    (-0.12, -0.12),  # (15,5) -> (10,5)   arrière
    (-0.11, -0.11),  # (10,5) -> (10,0)   avant
    (-0.03, -0.03),  # (10,0) -> (5,0)    arrière
    (-0.02, -0.20),  # (5,0) -> (5,5)     arrière
    (-0.45, +0.25),  # (5,5) -> (0,5)     arrière, bras gauche (penché sur l'image)
]


def normale(a, b):
    """Normale sortante (en coordonnées de grille) du bord a -> b de la croix."""
    mid = (a + b) / 2
    return np.sign(mid - (N / 2)) * (a == b)


def main():
    apercu = next((a.split('=', 1)[1] for a in sys.argv[1:] if a.startswith('--apercu=')), None)
    meta = json.load(open(os.path.join(DIR, 'plateau.json')))
    t0, l0, r0 = (np.array(meta[k], float) for k in ('top', 'left', 'right'))
    ecran = lambda g: t0 + (r0 - t0) * g[0] / N + (l0 - t0) * g[1] / N

    # Chaque bord mesuré est une droite (dans la grille) : deux points, à t = 0 et t = 1.
    droites = []
    for i, (s0, s1) in enumerate(BORDS):
        a, b = np.array(ORDRE[i], float), np.array(ORDRE[(i + 1) % 12], float)
        n = normale(a, b)
        droites.append((a + n * s0, b + n * s1))
    cible, mesure = [], []
    # Coins : intersection du bord qui arrive et du bord qui part.
    for i in range(12):
        (p0, p1), (q0, q1) = droites[i - 1], droites[i]
        u, v = p1 - p0, q1 - q0
        k = np.linalg.solve(np.array([u, -v]).T, q0 - p0)
        cible.append(np.array(ORDRE[i], float))
        mesure.append(p0 + u * k[0])
    # Points le long des bords.
    for i in range(12):
        a, b = np.array(ORDRE[i], float), np.array(ORDRE[(i + 1) % 12], float)
        p0, p1 = droites[i]
        for t in np.linspace(0.1, 0.9, 9):
            cible.append(a + (b - a) * t)
            mesure.append(p0 + (p1 - p0) * t)
    cible = np.array([ecran(g) for g in cible])
    mesure = np.array([ecran(g) for g in mesure])
    print('déplacement max', round(float(np.abs(mesure - cible).max()), 1), 'px')

    img = np.asarray(Image.open(os.path.join(DIR, 'plateau.png')).convert('RGBA'))
    h, w = img.shape[:2]
    # Ancres immobiles : bords de l'image (le socle de livres ne bouge pas loin du dessus).
    bord = [[x, y] for x in np.linspace(0, w - 1, 6) for y in (0, h - 1)] + [[x, y] for y in np.linspace(0, h - 1, 9)[1:-1] for x in (0, w - 1)]
    pts = np.vstack([cible, bord])
    dep = np.vstack([mesure - cible, np.zeros((len(bord), 2))])
    rbf = RBFInterpolator(pts, dep, kernel='thin_plate_spline', smoothing=0)
    yy, xx = np.mgrid[0:h:4, 0:w:4]
    d = rbf(np.c_[xx.ravel(), yy.ravel()]).reshape(yy.shape + (2,)).astype(np.float32)
    dx = cv2.resize(d[..., 0], (w, h), interpolation=cv2.INTER_LINEAR)
    dy = cv2.resize(d[..., 1], (w, h), interpolation=cv2.INTER_LINEAR)
    X, Y = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    # Alpha prémultiplié pour que l'interpolation ne fasse pas baver le fond transparent.
    f = img.astype(np.float32)
    f[..., :3] *= f[..., 3:] / 255
    out = cv2.remap(f, X + dx, Y + dy, cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT, borderValue=0)
    out = np.clip(out, 0, 255)
    a = out[..., 3:]
    out[..., :3] = np.where(a > 0, out[..., :3] * 255 / np.maximum(a, 1e-3), 0)
    res = Image.fromarray(np.clip(out, 0, 255).round().astype(np.uint8))
    res.save(os.path.join(DIR, 'plateau.png'), optimize=True)

    if apercu:
        im = Image.new('RGBA', res.size, (40, 40, 40, 255))
        im.alpha_composite(res)
        dr = ImageDraw.Draw(im)
        vide = lambda x, y: (x < ARM or x >= N - ARM) and (y < ARM or y >= N - ARM)
        for x in range(N):
            for y in range(N):
                if not vide(x, y):
                    dr.polygon([tuple(ecran(p)) for p in ((x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1))], outline=(0, 255, 255))
        im.convert('RGB').save(os.path.join(apercu, 'croix-grille.png'))


if __name__ == '__main__':
    main()
