#!/usr/bin/env python3
"""
Gabarit d'un décor en L de 3 cases (Marécage des profondeurs : barrière de bois pourri · colonnes d'acropole), comme
decor-gabarit-2x1.py.

    python3 scripts/decor-gabarit-L.py

Écrit docs/gabarits/decor-L-vues.png : 2048 × 1024, fond magenta, 4 colonnes de 512 px. Chaque colonne montre le carré
de 2 × 2 cases à l'écran avec une case vide : en haut, à droite, en bas, à gauche (c'est le nom de l'image découpée :
colonnade-haut, -droite, -bas, -gauche). Les trois cases du L en vert (#00C800), et la boîte où dessiner le décor,
haute (vert vif #00FF00), au-dessus de chacune. Le vert est retiré à la découpe avec le magenta.
"""
import os
from PIL import Image, ImageDraw

W, H, COL, CELL = 2048, 1024, 512, 170  # CELL : largeur d'une case (losange 2:1)
BOX, BOTTOM = 300, 930
img = Image.new('RGB', (W, H), (255, 0, 255))
d = ImageDraw.Draw(img)
iso = lambda x, y: ((x - y) * CELL / 2, (x + y) * CELL / 4)
# Case vide du carré, dans l'ordre des colonnes : en haut (0, 0), à droite (1, 0), en bas (1, 1), à gauche (0, 1).
MISSING = [(0, 0), (1, 0), (1, 1), (0, 1)]
for c, miss in enumerate(MISSING):
    ox, oy = c * COL + COL / 2, BOTTOM - iso(2, 2)[1]
    cells = [(x, y) for y in range(2) for x in range(2) if (x, y) != miss]
    # Du fond vers l'avant : les boîtes de devant recouvrent celles de derrière.
    for x, y in sorted(cells, key=lambda p: p[0] + p[1]):
        P = [(ox + a, oy + b) for a, b in (iso(x, y), iso(x + 1, y), iso(x + 1, y + 1), iso(x, y + 1))]
        d.polygon(P, fill=(0, 200, 0), outline=(0, 120, 0))
        up = [(a, b - BOX) for a, b in P]
        for a, b in zip(P, up):
            d.line([a, b], fill=(0, 255, 0), width=3)
        d.line(up + [up[0]], fill=(0, 255, 0), width=3)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs', 'gabarits', 'decor-L-vues.png')
img.save(out)
print(os.path.normpath(out))
