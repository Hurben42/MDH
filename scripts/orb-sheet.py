#!/usr/bin/env python3
"""
Découpe la planche des socles d'orbes (docs/prompts-orbes.md) en src/assets/tiles/<arène>/orbe.png.

    python3 scripts/orb-sheet.py <planche>
    python3 scripts/orb-sheet.py --ordre=zamba,kosmo --cols=2 <planche>     (planche complémentaire, 2 × 2)

Planche : 4 lignes × 5 colonnes sur fond magenta ; lignes 1 et 3 = socle vide, lignes 2 et 4 = le même, chargé.
Chaque orbe.png est une bande de 2 images carrées de FRAME px (vide, chargée). Le socle vide est mis à l'échelle pour
que sa largeur fasse SLAB px et centré dans l'image ; la version chargée reçoit exactement le même cadrage (elle est
dessinée pixel pour pixel au même endroit, ses étincelles dépassent au-dessus). Le jeu lit ces mesures dans
ORB_SEAL (src/components/IsoBoard.jsx) : { w: SLAB / FRAME }.
"""
import importlib.util
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('ss', os.path.join(HERE, 'slice-sheet.py'))
ss = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ss)

ORDER = ['nain', 'kawap', 'devian', 'elfe', 'gnome', 'drakko', 'nalga', 'scribs', 'necro', 'hexapoda']
FRAME, SLAB = 256, 220
COLS, ROWS = 5, 4


def key(px, w, x, y):
    """Fond magenta retiré ; liseré : alpha partiel et couleur dé-magentée."""
    o = (y * w + x) * 4
    r, g, b = px[o], px[o + 1], px[o + 2]
    d = max(255 - r, g, 255 - b)
    if d < 70:
        return (0, 0, 0, 0)
    if d < 130:
        a = (d - 70) / 60
        # retire la part de magenta : r et b ramenés vers le vert
        k = 1 - a
        return (int(r - (r - g) * k), g, int(b - (b - g) * k), int(255 * a))
    return (r, g, b, 255)


def cell(px, w, h, col, row):
    """Case de la planche, fond magenta retiré. Seul le magenta relié au bord de la case est du fond : une couleur
    proche à l'intérieur du dessin (le violet de l'orbe chargée) reste opaque."""
    cw, ch = w / COLS, h / ROWS
    x0, y0, x1, y1 = int(col * cw), int(row * ch), int((col + 1) * cw), int((row + 1) * ch)
    img = [[key(px, w, x, y) for x in range(x0, x1)] for y in range(y0, y1)]
    H, W = len(img), len(img[0])
    seen = [[False] * W for _ in range(H)]
    todo = [(x, y) for x in range(W) for y in (0, H - 1)] + [(x, y) for y in range(H) for x in (0, W - 1)]
    while todo:
        x, y = todo.pop()
        if x < 0 or y < 0 or x >= W or y >= H or seen[y][x] or img[y][x][3] == 255: continue
        seen[y][x] = True
        todo += [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
    for y in range(H):
        for x in range(W):
            if img[y][x][3] < 255 and not seen[y][x]:
                o = ((y0 + y) * w + x0 + x) * 4
                img[y][x] = (px[o], px[o + 1], px[o + 2], 255)
    return img


def bbox(img, minrun=12):
    """Cadre du socle : lignes et colonnes assez remplies (les étincelles voisines qui débordent ne comptent pas)."""
    def longest(flags):
        best, start, run = (0, 0), None, 0
        for i, f in enumerate(flags + [False]):
            if f and start is None: start = i
            if not f and start is not None:
                if i - start > best[1] - best[0]: best = (start, i)
                start = None
        return best
    y0, y1 = longest([sum(1 for p in row if p[3] > 128) >= minrun for row in img])
    x0, x1 = longest([sum(1 for y in range(y0, y1) if img[y][x][3] > 128) >= minrun for x in range(len(img[0]))])
    return x0, y0, x1, y1


def resample(img, sx, sy, scale, out, ox, squash=1.0):
    """Échantillonnage par moyenne de zone : l'image source (cadrée en sx, sy) réduite de `scale` (et de `squash` en
    plus à la verticale), posée en (ox, 0)."""
    h, w = len(img), len(img[0])
    inv, invy = 1 / scale, 1 / (scale * squash)
    for Y in range(FRAME):
        for X in range(FRAME):
            fx0, fy0 = sx + X * inv, sy + Y * invy
            acc = [0.0] * 4
            n = 0
            for yy in range(int(fy0), int(fy0 + invy) + 1):
                for xx in range(int(fx0), int(fx0 + inv) + 1):
                    if 0 <= xx < w and 0 <= yy < h:
                        r, g, b, a = img[yy][xx]
                        acc[0] += r * a; acc[1] += g * a; acc[2] += b * a; acc[3] += a
                    n += 1
            o = (Y * FRAME * 2 + ox + X) * 4
            if acc[3]:
                out[o:o + 4] = bytes((int(acc[0] / acc[3]), int(acc[1] / acc[3]), int(acc[2] / acc[3]), int(acc[3] / n)))


def mass_center(img):
    """Centre de la silhouette entière (dessus et épaisseur, sans les étincelles qui flottent au-dessus) : c'est lui qui
    se pose au centre de la case, pour que la zone y paraisse centrée (le centre du seul dessus la faisait paraître
    trop basse, son épaisseur pendant dessous)."""
    x0, y0, x1, y1 = bbox(img)
    return (x0 + x1) / 2, (y0 + y1) / 2


def slope(img):
    """Pente des bords du losange (0,5 pour une case du jeu) : médiane des quatre bords de la silhouette, mesurés sur
    leur partie centrale (les coins et les ornements qui dépassent faussent moins la médiane)."""
    x0, y0, x1, y1 = bbox(img)
    top, bot = {}, {}
    for x in range(x0, x1):
        ys = [y for y in range(y0, y1) if img[y][x][3] > 128]
        if ys: top[x], bot[x] = ys[0], ys[-1]
    c, q = (x0 + x1) / 2, (x1 - x0) / 4
    def fit(edge, a, b):
        pts = [(x, edge[x]) for x in edge if a < x < b]
        mx, my = sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts)
        return abs(sum((p[0] - mx) * (p[1] - my) for p in pts) / sum((p[0] - mx) ** 2 for p in pts))
    left, right = (x0 + q * 0.3, c - q * 0.3), (c + q * 0.3, x1 - q * 0.3)
    k = sorted([fit(top, *left), fit(top, *right), fit(bot, *left), fit(bot, *right)])
    return (k[1] + k[2]) / 2


def main():
    global ORDER, COLS, ROWS
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    for opt in (a for a in sys.argv[1:] if a.startswith('--')):
        k, _, v = opt[2:].partition('=')
        if k == 'ordre': ORDER = v.split(',')
        elif k == 'cols': COLS = int(v)
    ROWS = 2 * -(-len(ORDER) // COLS)
    sheet = args[0]
    root = os.path.join(HERE, '..', 'src', 'assets', 'tiles')
    w, h, px = ss.read_rgba(sheet)
    for i, arena in enumerate(ORDER):
        col, row = i % COLS, (i // COLS) * 2
        dormant, charged = cell(px, w, h, col, row), cell(px, w, h, col, row + 1)
        x0, y0, x1, y1 = bbox(dormant)
        scale = SLAB / (x1 - x0)
        # Le socle vide ne garde que son cadre (pas une étincelle voisine qui déborde dans la case).
        dormant = [[p if x0 - 6 <= x < x1 + 6 and y0 - 6 <= y < y1 + 6 else (0, 0, 0, 0) for x, p in enumerate(row)] for y, row in enumerate(dormant)]
        # Le losange dessiné est souvent plus haut que celui d'une case (pente 0,5) : on l'écrase à la verticale.
        squash = 0.5 / slope(dormant)
        out = bytearray(FRAME * 2 * FRAME * 4)
        for img, ox in ((dormant, 0), (charged, FRAME)):
            cx, cy = mass_center(img)
            resample(img, cx - FRAME / 2 / scale, cy - FRAME / 2 / (scale * squash), scale, out, ox, squash)
        ss.write_png(os.path.join(root, arena, 'orbe.png'), FRAME * 2, FRAME, bytes(out))
        print(f'  {arena}/orbe.png  socle {x1 - x0}×{y1 - y0} px → ×{scale:.2f}, écrasé ×{squash:.2f}')


if __name__ == '__main__':
    main()
