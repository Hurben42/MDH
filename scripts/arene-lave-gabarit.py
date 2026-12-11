#!/usr/bin/env python3
"""
Gabarit des Terres de lave (Drakko) : un champ de lave en ébullition dans un cratère rond, la grille 17 × 17 au centre,
ses cinq plateformes flottantes et les quatre croix qui relient chaque coin au centre (docs/prompts-arenes.md). Une
seule peinture pour les quatre vues : tout ce qui y est peint est identique d'un quart de tour à l'autre. Les deux
longues passerelles (qui ne le sont pas) sont posées par le jeu, case par case, comme les pics et les portes.

    python3 scripts/arene-lave-gabarit.py

Écrit docs/gabarits/plateau-drakko-lave.png, 1536 × 1536, sur fond magenta, et ses coins dans plateau-drakko-lave.json
(à remesurer sur l'image peinte, plateau-sheet.py --coins=…). Code couleur :
  - damier gris : le dessus des cinq plateformes (rien qui se dresse) ;
  - cyan : les quatre croix de passage, à plat, au niveau des plateformes ;
  - vert : pied d'un décor (ferraille, poteau, chaînes) · bleu : un pic · violet : une porte — posés par le jeu ;
  - orange : la lave, partout ailleurs dans le cratère, y compris sous les deux longues passerelles (posées par le jeu) ;
  - brun : le bord du cratère, bas ; gris dessous : l'épaisseur du cratère et la masse de roche.
"""
import json, math, os, subprocess
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..')
arena = json.loads(subprocess.run(
    ['node', '-e', "import('./src/engine/maps.js').then(m => console.log(JSON.stringify(m.arenaById('drakko'))))"],
    cwd=ROOT, capture_output=True, text=True, check=True).stdout)
N = arena['width']
S = 1536
TW = 66                      # largeur d'une case à l'écran (losange 2:1)
TH = TW / 2
CENTER = (S / 2, 610)        # centre de la grille à l'écran
iso = lambda x, y: (CENTER[0] + (x - y - 0) * TW / 2, CENTER[1] + (x + y - N) * TH / 2)
GAP = 0.0
R = N / 2 * math.sqrt(2) + 1.2     # rayon du cratère, en cases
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
# Masse sous le cratère : l'épaisseur, puis une pointe de roche.
low = decagon(R, SIDE)
xs = [p[0] for p in outer]
d.polygon([(min(xs), CENTER[1] + SIDE), (min(xs) + 120, 1180), (S / 2, 1390), (max(xs) - 120, 1180), (max(xs), CENTER[1] + SIDE)], fill=(112, 112, 112))
d.polygon(low, fill=(92, 84, 78))
# Cratère : bord brun (bas), lave orange dedans.
d.polygon(outer, fill=(120, 72, 40))
d.polygon(decagon(R - 0.7), fill=(255, 140, 0))
d.line(outer + [outer[0]], fill=(80, 46, 24), width=6)
# Grille : plateformes (damier), croix (cyan), pieds de décors, pics, portes ; le vide et les longues passerelles restent
# de la lave.
void = {(o['x'], o['y']) for o in arena['obstacles'] if o.get('void')}
CROSS = {(x, y) for cx, cy in [(5, 5), (11, 5), (5, 11), (11, 11)] for x, y in [(cx, cy), (cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)]}
bridges = {(b['x'], b['y']) for b in arena['bridges']}
feet = {(o['x'], o['y']): (60, 110, 255) if o['kind'] == 'pics' else (24, 160, 72) for o in arena['obstacles'] if not o.get('void')}
for p in arena['portals']:
    feet[(p['x'], p['y'])] = (150, 60, 200)
for y in range(N):
    for x in range(N):
        if (x, y) in CROSS:
            fill = (0, 220, 230)
        elif (x, y) in bridges:
            continue  # longue passerelle : de la lave sur la peinture, le jeu la pose
        elif (x, y) in void:
            # Trou de lave au milieu d'une plateforme : peint comme le dessus (le jeu y anime la lave).
            inside = sum((x + dx, y + dy) not in void and (x + dx, y + dy) not in bridges and 0 <= x + dx < N and 0 <= y + dy < N
                         for dx, dy in [(1, 0), (-1, 0), (0, 1), (0, -1)]) >= 3
            if not inside:
                continue
            fill = (150, 146, 140) if (x + y) % 2 else (128, 124, 118)
        else:
            fill = feet.get((x, y)) or ((150, 146, 140) if (x + y) % 2 else (128, 124, 118))
        d.polygon([iso(x, y), iso(x + 1, y), iso(x + 1, y + 1), iso(x, y + 1)], fill=fill, outline=(60, 58, 54))
out = os.path.join(ROOT, 'docs', 'gabarits', 'plateau-drakko-lave.png')
img.save(out)
corners = {'top': iso(0, 0), 'left': iso(0, N), 'right': iso(N, 0), 'bottom': iso(N, N)}
with open(out.replace('.png', '.json'), 'w') as fp:
    json.dump({k: [round(v, 1) for v in p] for k, p in corners.items()}, fp, indent=1)
print(out, corners)
