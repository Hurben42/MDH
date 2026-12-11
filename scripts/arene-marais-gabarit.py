#!/usr/bin/env python3
"""
Gabarit du Marécage des profondeurs (Nalga) : la grille 18 × 18, île carrée au centre d'une berge ronde, la même pour
la surface et pour les profondeurs (docs/prompts-arenes.md).

    python3 scripts/arene-marais-gabarit.py

Écrit docs/gabarits/plateau-nalga.png, 1536 × 1536, sur fond magenta, et ses coins dans plateau-nalga.json (à
remesurer sur l'image peinte, plateau-sheet.py --coins=…). Code couleur :
  - damier gris : sol de la grille (vase et mousse à la surface, sable et pierres sous l'eau ; rien qui se dresse) ;
  - vert : pied d'un petit décor (palétuvier, roseaux, souche…) · bleu : pied d'un décor en L — posés par le jeu ;
  - noir : le chenal, un espace vide tout autour de l'île carrée de la grille ;
  - beige : la berge ronde (le sol décoratif) ;
  - orange : son bord (roseaux à la surface, coraux et algues dans les profondeurs), bas ;
  - gris : l'épaisseur de la berge et la masse dessous.
"""
import json, math, os, subprocess
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..')
arena = json.loads(subprocess.run(
    ['node', '-e', "import('./src/engine/maps.js').then(m => console.log(JSON.stringify(m.arenaById('nalga'))))"],
    cwd=ROOT, capture_output=True, text=True, check=True).stdout)
N = arena['width']
S = 1536
TW = 64                      # largeur d'une case à l'écran (losange 2:1)
TH = TW / 2
CENTER = (S / 2, 610)        # centre de la grille à l'écran
iso = lambda x, y: (CENTER[0] + (x - y - 0) * TW / 2, CENTER[1] + (x + y - N) * TH / 2)
GAP = 0.55                   # largeur du fossé autour de l'île, en cases
R = N / 2 * math.sqrt(2) + GAP + 1.0     # rayon de la berge ronde, en cases
SIDE = 30                    # épaisseur de l'enclos à l'écran

def decagon(r, dy=0):
    """Cercle de rayon r (en cases) autour du centre de la grille, vu en isométrie (polygone de 120 côtés)."""
    pts = []
    for k in range(120):
        a = math.radians(3 * k)
        x, y = N / 2 + r * math.cos(a), N / 2 + r * math.sin(a)
        px, py = iso(x, y)
        pts.append((px, py + dy))
    return pts

img = Image.new('RGB', (S, S), (255, 0, 255))
d = ImageDraw.Draw(img)
outer = decagon(R)
# Masse sous la berge : l'épaisseur, puis une pointe.
low = decagon(R, SIDE)
xs = [p[0] for p in outer]
d.polygon([(min(xs), CENTER[1] + SIDE), (min(xs) + 120, 1180), (S / 2, 1390), (max(xs) - 120, 1180), (max(xs), CENTER[1] + SIDE)], fill=(112, 112, 112))
d.polygon(low, fill=(92, 84, 78))
# Berge ronde, chenal carré, île de la grille.
d.polygon(outer, fill=(204, 192, 168))
g = GAP
d.polygon([iso(-g, -g), iso(N + g, -g), iso(N + g, N + g), iso(-g, N + g)], fill=(0, 0, 0))
# Bord de la berge : un trait orange (roseaux ou coraux, bas).
d.line(outer + [outer[0]], fill=(232, 120, 24), width=9)
# Grille : damier, zones maudites, pieds de décors.
feet = {}
for o in arena['obstacles']:
    feet[(o['x'], o['y'])] = (40, 96, 220) if o['kind'] == 'colonnade' else (24, 160, 72)
zone = set()
for y in range(N):
    for x in range(N):
        fill = feet.get((x, y)) or ((150, 60, 200) if (x, y) in zone else (150, 146, 140) if (x + y) % 2 else (128, 124, 118))
        d.polygon([iso(x, y), iso(x + 1, y), iso(x + 1, y + 1), iso(x, y + 1)], fill=fill, outline=(60, 58, 54))
out = os.path.join(ROOT, 'docs', 'gabarits', 'plateau-nalga.png')
img.save(out)
corners = {'top': iso(0, 0), 'left': iso(0, N), 'right': iso(N, 0), 'bottom': iso(N, N)}
with open(out.replace('.png', '.json'), 'w') as fp:
    json.dump({k: [round(v, 1) for v in p] for k, p in corners.items()}, fp, indent=1)
print(out, corners)
