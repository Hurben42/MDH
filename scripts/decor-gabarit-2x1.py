#!/usr/bin/env python3
"""
Gabarit d'un décor de 2 × 1 cases en 4 vues (la barrière basse de l'Arène du bison), comme decor-gabarit.mjs.

    python3 scripts/decor-gabarit-2x1.py

Écrit docs/gabarits/decor-2x1-vues.png : 2048 × 1024, fond magenta, 4 colonnes de 512 px (vue 0, 90, 180, 270).
Dans chaque colonne, l'emprise au sol en vert (#00C800) et la boîte où dessiner le décor, basse (vert vif #00FF00).
En vue 0 et 180, la longueur suit la diagonale qui descend vers la droite ; en vue 90 et 270, celle qui descend vers la
gauche. Le vert est retiré à la découpe avec le magenta (scripts/vues-sheet.py).
"""
import os
from PIL import Image, ImageDraw

W, H, COL, CELL = 2048, 1024, 512, 210  # CELL : largeur d'une case (losange 2:1)
BOX, BOTTOM = 150, 900
img = Image.new('RGB', (W, H), (255, 0, 255))
d = ImageDraw.Draw(img)
for c in range(4):
    long_x = c % 2 == 0
    w, h = (2, 1) if long_x else (1, 2)
    iso = lambda x, y: ((x - y) * CELL / 2, (x + y) * CELL / 4)
    pts = [iso(0, 0), iso(w, 0), iso(w, h), iso(0, h)]
    ox = c * COL + COL / 2 - (pts[1][0] + pts[3][0]) / 2
    oy = BOTTOM - pts[2][1]
    P = [(ox + x, oy + y) for x, y in pts]
    d.polygon(P, fill=(0, 200, 0))
    up = [(x, y - BOX) for x, y in P]
    for a, b in zip(P, up):
        d.line([a, b], fill=(0, 255, 0), width=3)
    d.line(up + [up[0]], fill=(0, 255, 0), width=3)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs', 'gabarits', 'decor-2x1-vues.png')
img.save(out)
print(os.path.normpath(out))
