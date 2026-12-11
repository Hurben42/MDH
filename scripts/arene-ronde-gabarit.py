#!/usr/bin/env python3
"""
Gabarit de l'Arène du bison (Kawap) : la grille 18 × 18 au centre d'une piste ronde (docs/prompts-arenes.md).

    python3 scripts/arene-ronde-gabarit.py

Écrit docs/gabarits/plateau-kawap.png, 1536 × 1536, la grille au même endroit que les autres gabarits de plateau
(coins haut 768,140 · gauche 128,460 · droite 1408,460 · bas 768,780), sur fond magenta :
  - damier gris-beige : sol de la grille (sable, rien qui se dresse) ;
  - vert : pied d'un totem · bleu : pied d'une barrière basse (2 × 1) — décors posés par le jeu, pas peints ;
  - cercle jaune au centre : le grand soleil peint à plat ;
  - sable clair autour de la grille : la piste ronde ; brun-rouge : le mur bas, ses 4 portes du toril en brun foncé,
    dans l'axe du milieu de chaque bord (là où charge le bison) ;
  - gris : l'épaisseur de la piste et la masse de grès sous l'arène.
"""
import json, math, os, subprocess
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..')
arena = json.loads(subprocess.run(
    ['node', '-e', "import('./src/engine/maps.js').then(m => console.log(JSON.stringify(m.arenaById('kawap'))))"],
    cwd=ROOT, capture_output=True, text=True, check=True).stdout)
N = arena['width']
S = 1536
TOP, LEFT, RIGHT, BOTTOM = (768, 140), (128, 460), (1408, 460), (768, 780)
tw, th = (RIGHT[0] - LEFT[0]) / N, (BOTTOM[1] - TOP[1]) / N
iso = lambda x, y: (TOP[0] + (x - y) * tw / 2, TOP[1] + (x + y) * th / 2)
C = iso(N / 2, N / 2)

def ellipse_pts(r, n=180, dy=0):
    """Cercle de rayon r (en cases) autour du centre de la grille, vu en isométrie."""
    return [(C[0] + r * tw / math.sqrt(2) * math.cos(a), C[1] + dy + r * th / math.sqrt(2) * math.sin(a))
            for a in (2 * math.pi * i / n for i in range(n))]

img = Image.new('RGB', (S, S), (255, 0, 255))
d = ImageDraw.Draw(img)
R_IN, R_OUT, SIDE = N / 2 * math.sqrt(2) + 0.9, N / 2 * math.sqrt(2) + 1.5, 28
# Masse de grès sous l'arène : la moitié basse du cercle, puis une pointe.
rx = R_OUT * tw / math.sqrt(2)
mass = [p for p in ellipse_pts(R_OUT, dy=SIDE) if p[1] >= C[1] + SIDE] 
mass.sort(key=lambda p: p[0])
d.polygon([(C[0] - rx, C[1] + SIDE), *[(x, y) for x, y in mass], (C[0] + rx, C[1] + SIDE), (C[0] + rx * 0.55, 1180), (C[0], 1360), (C[0] - rx * 0.55, 1180)][::1], fill=(112, 112, 112))
# Épaisseur de la piste, mur, piste de sable.
d.polygon(ellipse_pts(R_OUT, dy=SIDE), fill=(92, 80, 70))
d.polygon(ellipse_pts(R_OUT), fill=(138, 75, 58))
d.polygon(ellipse_pts(R_IN), fill=(204, 190, 160))
# Portes du toril : dans le mur, dans l'axe du milieu de chaque bord de la grille.
for gx, gy in [(N / 2, -1), (N + 1, N / 2), (N / 2, N + 1), (-1, N / 2)]:
    ang = math.atan2(gy - N / 2, gx - N / 2)
    mid = (R_IN + R_OUT) / 2
    cx, cy = N / 2 + mid * math.cos(ang), N / 2 + mid * math.sin(ang)
    ux, uy = -math.sin(ang), math.cos(ang)  # le long du mur
    hw, hd = 1.3, 0.45
    quad = [iso(cx + ux * a + math.cos(ang) * b, cy + uy * a + math.sin(ang) * b) for a, b in [(-hw, -hd), (hw, -hd), (hw, hd), (-hw, hd)]]
    d.polygon(quad, fill=(70, 38, 20))
# Grille : damier, pieds de décors.
COLORS = {'totem': (24, 160, 72), 'barriere': (40, 96, 220)}
feet = {(o['x'], o['y']): COLORS.get(o['kind']) for o in arena['obstacles']}
for y in range(N):
    for x in range(N):
        fill = feet.get((x, y)) or ((150, 140, 124) if (x + y) % 2 else (134, 124, 110))
        d.polygon([iso(x, y), iso(x + 1, y), iso(x + 1, y + 1), iso(x, y + 1)], fill=fill, outline=(70, 60, 50))
# Soleil peint à plat au centre.
d.line(ellipse_pts(2.6) + [ellipse_pts(2.6)[0]], fill=(255, 214, 0), width=5)
d.line(ellipse_pts(1.2) + [ellipse_pts(1.2)[0]], fill=(255, 214, 0), width=4)
out = os.path.join(ROOT, 'docs', 'gabarits', 'plateau-kawap.png')
img.save(out)
print(out)
