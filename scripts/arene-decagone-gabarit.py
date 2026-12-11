#!/usr/bin/env python3
"""
Gabarit de la Nécropole (Nécro) : la grille 18 × 18, île carrée au centre d'un enclos à dix côtés (docs/prompts-arenes.md).

    python3 scripts/arene-decagone-gabarit.py

Écrit docs/gabarits/plateau-necro.png, 1536 × 1536, sur fond magenta. La grille est plus petite que sur les autres
gabarits (l'enclos doit tenir dans l'image) : ses coins (haut, gauche, droite) sont écrits dans
docs/gabarits/plateau-necro.json, à mesurer de nouveau sur l'image peinte (plateau-sheet.py --coins=…).
Code couleur :
  - damier gris : sol de la grille (dalles et terre du cimetière, rien qui se dresse) ;
  - violet : les quatre zones maudites de 3 × 3 cases, peintes à plat (terre craquelée, cercle de runes) ;
  - vert : pied d'un petit décor (tombe, gibet, statue, ossements) · bleu : pied du mausolée — posés par le jeu ;
  - noir : le fossé, un espace vide tout autour de l'île carrée de la grille ;
  - beige : le sol décoratif de l'enclos (terre, gravier, herbe morte), à dix côtés ;
  - orange : la grille de fer forgé rouillée qui ferme l'enclos, sur son bord ;
  - gris : l'épaisseur de l'enclos et la masse de terre et de racines dessous.
"""
import json, math, os, subprocess
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..')
arena = json.loads(subprocess.run(
    ['node', '-e', "import('./src/engine/maps.js').then(m => console.log(JSON.stringify(m.arenaById('necro'))))"],
    cwd=ROOT, capture_output=True, text=True, check=True).stdout)
N = arena['width']
S = 1536
TW = 64                      # largeur d'une case à l'écran (losange 2:1)
TH = TW / 2
CENTER = (S / 2, 610)        # centre de la grille à l'écran
iso = lambda x, y: (CENTER[0] + (x - y - 0) * TW / 2, CENTER[1] + (x + y - N) * TH / 2)
GAP = 0.55                   # largeur du fossé autour de l'île, en cases
R = (N / 2 * math.sqrt(2) + GAP + 1.0) / math.cos(math.pi / 10)  # rayon du décagone (au sommet), en cases
SIDE = 30                    # épaisseur de l'enclos à l'écran

def decagon(r, dy=0):
    """Décagone de rayon r (en cases) autour du centre de la grille, un sommet en haut et en bas de l'écran."""
    pts = []
    for k in range(10):
        a = math.radians(45 + 36 * k)  # direction (1, 1) = bas de l'écran : symétrique gauche-droite
        x, y = N / 2 + r * math.cos(a), N / 2 + r * math.sin(a)
        px, py = iso(x, y)
        pts.append((px, py + dy))
    return pts

img = Image.new('RGB', (S, S), (255, 0, 255))
d = ImageDraw.Draw(img)
outer = decagon(R)
# Masse sous l'enclos : l'épaisseur, puis une pointe de terre et de racines.
low = decagon(R, SIDE)
xs = [p[0] for p in outer]
d.polygon([(min(xs), CENTER[1] + SIDE), (min(xs) + 120, 1180), (S / 2, 1390), (max(xs) - 120, 1180), (max(xs), CENTER[1] + SIDE)], fill=(112, 112, 112))
d.polygon(low, fill=(92, 84, 78))
# Sol décoratif à dix côtés, fossé carré, île de la grille.
d.polygon(outer, fill=(204, 192, 168))
g = GAP
d.polygon([iso(-g, -g), iso(N + g, -g), iso(N + g, N + g), iso(-g, N + g)], fill=(0, 0, 0))
# Grille de fer forgé : un trait épais sur le bord du décagone, et des barreaux.
for p, q in zip(outer, outer[1:] + outer[:1]):
    d.line([p, q], fill=(232, 120, 24), width=7)
    for k in range(1, 8):
        x, y = p[0] + (q[0] - p[0]) * k / 8, p[1] + (q[1] - p[1]) * k / 8
        d.line([(x, y), (x, y - 26)], fill=(232, 120, 24), width=3)
# Grille : damier, zones maudites, pieds de décors.
feet = {}
for o in arena['obstacles']:
    feet[(o['x'], o['y'])] = (40, 96, 220) if o['kind'] == 'mausolee' else (24, 160, 72)
zone = {(c['x'], c['y']) for cells in arena['hands'].values() for c in cells}
for y in range(N):
    for x in range(N):
        fill = feet.get((x, y)) or ((150, 60, 200) if (x, y) in zone else (150, 146, 140) if (x + y) % 2 else (128, 124, 118))
        d.polygon([iso(x, y), iso(x + 1, y), iso(x + 1, y + 1), iso(x, y + 1)], fill=fill, outline=(60, 58, 54))
out = os.path.join(ROOT, 'docs', 'gabarits', 'plateau-necro.png')
img.save(out)
corners = {'top': iso(0, 0), 'left': iso(0, N), 'right': iso(N, 0), 'bottom': iso(N, N)}
with open(out.replace('.png', '.json'), 'w') as fp:
    json.dump({k: [round(v, 1) for v in p] for k, p in corners.items()}, fp, indent=1)
print(out, corners)
