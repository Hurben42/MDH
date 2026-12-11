#!/usr/bin/env python3
"""
Gabarit du Lac givré (Dévian) : la grille 18 × 18, île carrée de glace au centre d'une rive enneigée en étoile à
huit branches (un flocon, une rose des vents), une crevasse entre les deux (docs/prompts-arenes.md). Une seule peinture pour les quatre vues : tout ce qui se dresse
(l'épave, les pierres runiques, les blocs de glace, les congères) est posé par le jeu, en 4 vues.

    python3 scripts/arene-givre-gabarit.py

Écrit docs/gabarits/plateau-devian.png, 1536 × 1536, sur fond magenta, et ses coins dans plateau-devian.json (à
remesurer sur l'image peinte, plateau-sheet.py --coins=…). Code couleur :
  - damier gris : la glace du lac (rien qui se dresse) ;
  - vert : pied d'un décor (pierre runique, bloc de glace, congère) · bleu : pied de l'épave (2 × 2) — posés par le jeu ;
  - noir : la crevasse, un espace vide tout autour de l'île carrée ;
  - beige : la rive en étoile à huit branches (neige, roche) · orange : son bord, bas ;
  - gris : l'épaisseur de la rive et la masse dessous.
"""
import json, math, os, subprocess
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..')
arena = json.loads(subprocess.run(
    ['node', '-e', "import('./src/engine/maps.js').then(m => console.log(JSON.stringify(m.arenaById('devian'))))"],
    cwd=ROOT, capture_output=True, text=True, check=True).stdout)
N = arena['width']
S = 1536
TW = 56                      # largeur d'une case à l'écran (losange 2:1)
TH = TW / 2
CENTER = (S / 2, 610)        # centre de la grille à l'écran
iso = lambda x, y: (CENTER[0] + (x - y - 0) * TW / 2, CENTER[1] + (x + y - N) * TH / 2)
GAP = 0.55                   # largeur du fossé autour de l'île, en cases
R = (N / 2 * math.sqrt(2) + GAP + 1.0) / 0.80 * 0.97  # rayon des pointes de l'étoile, en cases
SIDE = 30                    # épaisseur de l'enclos à l'écran

def decagon(r, dy=0):
    """Étoile à 8 branches autour du centre de la grille, vue en isométrie : une branche vers chaque coin de la grille
    et vers le milieu de chaque bord (identique d'un quart de tour à l'autre). `r` : rayon des pointes, en cases."""
    pts = []
    for k in range(16):
        a = math.radians(22.5 * k)
        rr = r if k % 2 == 0 else r * 0.80
        x, y = N / 2 + rr * math.cos(a), N / 2 + rr * math.sin(a)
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
# Bord de la rive : un trait orange (congères basses, glaçons).
d.line(outer + [outer[0]], fill=(232, 120, 24), width=9)
# Grille : damier, zones maudites, pieds de décors.
feet = {}
for o in arena['obstacles']:
    feet[(o['x'], o['y'])] = (40, 96, 220) if o['kind'] == 'epave' else (24, 160, 72)
zone = set()
for y in range(N):
    for x in range(N):
        fill = feet.get((x, y)) or ((150, 60, 200) if (x, y) in zone else (150, 146, 140) if (x + y) % 2 else (128, 124, 118))
        d.polygon([iso(x, y), iso(x + 1, y), iso(x + 1, y + 1), iso(x, y + 1)], fill=fill, outline=(60, 58, 54))
out = os.path.join(ROOT, 'docs', 'gabarits', 'plateau-devian.png')
img.save(out)
corners = {'top': iso(0, 0), 'left': iso(0, N), 'right': iso(N, 0), 'bottom': iso(N, N)}
with open(out.replace('.png', '.json'), 'w') as fp:
    json.dump({k: [round(v, 1) for v in p] for k, p in corners.items()}, fp, indent=1)
print(out, corners)
