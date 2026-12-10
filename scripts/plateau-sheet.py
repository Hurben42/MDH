#!/usr/bin/env python3
"""
Détoure un plateau peint d'un seul tenant (docs/prompts-arenes.md, « Plateau peint d'un seul tenant »).

    python3 scripts/plateau-sheet.py [--gabarit] [--180] [--bas] [--x1] <image> <arène>
    ex. python3 scripts/plateau-sheet.py plateau-lave.png drakko

--vue=90|180|270 (ou --180) : plateau vu sous un autre angle (peint sur docs/gabarits/plateau-<arène>-<angle>.png) :
écrit plateau-<angle>.png et plateau-<angle>.json au lieu de plateau.png et plateau.json.
--nom=<base> : autre plateau de l'arène (plateau-bas, plateau-ete, plateau-etage-2…) ; avec --vue, écrit <base>-<angle>.
--x1 : sans agrandissement (par défaut, l'image est agrandie ×2 avant le détourage, pour un contour lisse :
scripts/contour.py).
--bas : plateau du NIVEAU -1 d'une arène à deux niveaux (Nalga) : écrit plateau-bas.png et plateau-bas.json
(plateau-bas-180 avec --180).

L'image a été peinte sur le gabarit docs/gabarits/plateau-<arène>.png (scripts/plateau-gabarit.mjs), fond magenta
(ou jaune).
Le script garde tout ce qui n'est pas le fond et écrit dans src/assets/tiles/<arène>/ :
  - plateau.png : le plateau et son socle, recadrés au plus près ;
  - plateau.json : sa taille et trois coins du dessus du plateau (`top`, `left`, `right`, en pixels), que le jeu cale
    sur les coins du plateau 12 × 12.

Les coins sont d'abord ceux du gabarit (mis à l'échelle de l'image), puis affinés sur l'image : pointe du haut
(premier pixel plein près du milieu) et pointes gauche et droite (pixels pleins les plus à l'écart, à hauteur du
coin attendu). --gabarit garde les coins du gabarit tels quels, si l'affinage se trompe (éclaboussure qui dépasse…).
"""
import importlib.util
import json
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
PAD = 2
# Gabarit (scripts/plateau-gabarit.mjs) : image de 1536 px, coins du dessus du plateau.
G_SIZE = 1536
G_TOP, G_LEFT, G_RIGHT = (768, 140), (128, 460), (1408, 460)
# Gabarit hexagonal (--hexagone) : demi-largeur et demi-hauteur de l'hexagone autour du centre du plateau.
HEX_A, HEX_H = 740, 350


def load_module(name, file):
    spec = importlib.util.spec_from_file_location(name, os.path.join(HERE, file))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def load_slicer():
    spec = importlib.util.spec_from_file_location('slice_sheet', os.path.join(HERE, 'slice-sheet.py'))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main():
    args = [a for a in sys.argv[1:] if a not in ('--gabarit', '--180', '--hexagone', '--bas', '--x1', '--extension') and not a.startswith(('--bordure=', '--coins=', '--vue=', '--nom='))]
    # --coins=xh,yh,xg,yg,xd,yd : les trois coins du quadrillage (haut, gauche, droite), mesurés à la main sur l'image
    # d'origine, en pixels. Pour un plateau dont le dessus déborde de la grille et dont le contour ne suit pas le
    # gabarit : on cale la grille sur le carré de jeu peint. Aucune mesure automatique n'est faite.
    coins = next(([float(v) for v in a.split('=')[1].split(',')] for a in sys.argv[1:] if a.startswith('--coins=')), None)
    if coins and len(coins) != 6:
        sys.exit('--coins attend six nombres : xh,yh,xg,yg,xd,yd')
    # --hexagone : plateau peint sur un gabarit hexagonal (plateau-gabarit.mjs --hexagone) ; même principe que --bordure.
    hexa = '--hexagone' in sys.argv
    # --extension : peint sur un gabarit à extension (plateau-gabarit.mjs --extension) : plateau plus petit et plus bas,
    # décor peint derrière lui. Les coins sont ceux de ce gabarit (l'extension tromperait la mesure de la pointe).
    ext = '--extension' in sys.argv
    if ext:
        global G_TOP, G_LEFT, G_RIGHT
        G_TOP, G_LEFT, G_RIGHT = (768, 520), (268, 770), (1268, 770)
    keep = '--gabarit' in sys.argv or ext
    # --bordure=0.5 : le plateau a été peint sur un gabarit à bordure (plateau-gabarit.mjs --bordure=0.5). Les coins
    # mesurés sont ceux du dessus, bordure comprise ; ceux du quadrillage en sont déduits et écrits dans le json.
    rim = next((float(a.split('=')[1]) for a in sys.argv[1:] if a.startswith('--bordure=')), 0.0)
    # --bas : plateau du NIVEAU -1 (arène à deux niveaux, Nalga) : écrit plateau-bas(-180).png et .json.
    view = next((a.split('=')[1] for a in sys.argv[1:] if a.startswith('--vue=')), '180' if '--180' in sys.argv else '')
    base = next((a.split('=')[1] for a in sys.argv[1:] if a.startswith('--nom=')), 'plateau-bas' if '--bas' in sys.argv else 'plateau')
    name = base + (f'-{view}' if view and view != '0' else '')
    if len(args) != 2:
        sys.exit(__doc__)
    sheet, arena = args
    sl = load_slicer()
    ct = load_module('contour', 'contour.py')
    # L'image est agrandie ×2 avant le détourage (sauf --x1) : contour calculé finement, bord lisse en jeu.
    with tempfile.TemporaryDirectory() as tmp:
        w, h, px = sl.read_rgba(sheet if '--x1' in sys.argv else ct.upscale(sheet, 2, tmp))
    border = [(x, y) for x in range(w) for y in (0, h - 1)] + [(x, y) for y in range(h) for x in (0, w - 1)]
    bg = [sum(px[(y * w + x) * 4 + c] for x, y in border) // len(border) for c in range(3)]
    pink = bg[0] > 180 and bg[2] > 180 and bg[1] < 90
    yellow = bg[0] > 180 and bg[1] > 180 and bg[2] < 90

    mask = bytearray(w * h)
    for p in range(w * h):
        r, g, b = px[p * 4], px[p * 4 + 1], px[p * 4 + 2]
        if max(abs(r - bg[0]), abs(g - bg[1]), abs(b - bg[2])) <= sl.TOL_VIVID:
            continue
        if pink and min(r, b) > 130 and min(r, b) - g > 80:  # liseré encore franchement magenta
            continue
        if yellow and min(r, g) > 150 and min(r, g) - b > 90:  # idem sur fond jaune
            continue
        mask[p] = 1
    # Le fond est ce qui touche le bord de l'image. Une zone « couleur de fond » enfermée dans le plateau (halo
    # lumineux d'un champignon vert-jaune sur fond jaune, reflet rose…) n'est retirée que si elle est vraiment
    # de la couleur du fond.
    outside = bytearray(w * h)
    stack = [y * w + x for x, y in border if not mask[y * w + x]]
    for p in stack:
        outside[p] = 1
    while stack:
        p = stack.pop()
        x, y = p % w, p // w
        for q in (p - 1 if x > 0 else -1, p + 1 if x < w - 1 else -1, p - w if y > 0 else -1, p + w if y < h - 1 else -1):
            if q >= 0 and not mask[q] and not outside[q]:
                outside[q] = 1
                stack.append(q)
    for p in range(w * h):
        if not mask[p] and not outside[p]:
            r, g, b = px[p * 4], px[p * 4 + 1], px[p * 4 + 2]
            if max(abs(r - bg[0]), abs(g - bg[1]), abs(b - bg[2])) > 30:
                mask[p] = 1
    k = w / G_SIZE
    # Petits trous enclavés qui ne sont pas du fond pur (mousse jaune-vert prise pour le fond) : rebouchés. Les vraies
    # ouvertures (fond jaune vu à travers la roche) sont de la couleur exacte du fond : elles restent.
    hole = bytearray(1 if not mask[p] and not outside[p] else 0 for p in range(w * h))
    for comp in sl.components(hole, w, h):
        if len(comp) < 0.0004 * w * h:
            far = sorted(max(abs(px[p * 4 + c] - bg[c]) for c in range(3)) for p in comp)[len(comp) // 2]
            # Sur le dessus du plateau (losange du gabarit), il n'y a jamais d'ouverture : tout trou est rebouché.
            cx, cy = sum(p % w for p in comp) / len(comp) / k, sum(p // w for p in comp) / len(comp) / k
            on_top = abs(cx - G_TOP[0]) / (G_RIGHT[0] - G_TOP[0]) + abs(cy - G_LEFT[1]) / (G_LEFT[1] - G_TOP[1]) < 1
            if far > 30 or on_top:
                for p in comp:
                    mask[p] = 1
    for comp in sl.components(mask, w, h, diag=True):
        if len(comp) < 40:
            for p in comp:
                mask[p] = 0

    k = w / G_SIZE
    # Coins attendus du dessus, bordure comprise (plateau de 12 cases : une case fait 1280/12 px de large au gabarit).
    g_tw = (G_RIGHT[0] - G_LEFT[0]) / 12
    g_outer = ((G_TOP[0], G_TOP[1] - rim * g_tw / 2), (G_LEFT[0] - rim * g_tw, G_LEFT[1]), (G_RIGHT[0] + rim * g_tw, G_RIGHT[1]))
    if hexa:
        g_outer = ((G_TOP[0], G_LEFT[1] - HEX_H), (G_TOP[0] - HEX_A, G_LEFT[1]), (G_TOP[0] + HEX_A, G_LEFT[1]))
    top, left, right = [(x * k, y * k) for x, y in g_outer]
    if not keep:
        # Pointe du haut : premier pixel plein dans une bande centrale étroite.
        band = range(int(top[0] - 0.03 * w), int(top[0] + 0.03 * w))
        ys = [y for y in range(int(top[1] + 0.08 * h)) if any(mask[y * w + x] for x in band)]
        if ys:
            y = ys[0]
            xs = [x for x in band if mask[y * w + x]]
            top = (sum(xs) / len(xs), y)
        # Pointes gauche et droite : pixel plein le plus à l'écart, dans une bande de hauteur autour du coin attendu.
        rows = range(int(left[1] - 0.04 * h), int(left[1] + 0.04 * h))
        lx = [(x, y) for y in rows for x in range(int(left[0] + 0.1 * w)) if mask[y * w + x]]
        rx = [(x, y) for y in rows for x in range(int(right[0] - 0.1 * w), w) if mask[y * w + x]]
        if lx:
            x0 = min(x for x, _ in lx)
            left = (x0, min(y for x, y in lx if x == x0))
        if rx:
            x1 = max(x for x, _ in rx)
            right = (x1, min(y for x, y in rx if x == x1))

    if coins:
        f = 1 if '--x1' in sys.argv else 2  # mesurés sur l'image d'origine
        top, left, right = (coins[0] * f, coins[1] * f), (coins[2] * f, coins[3] * f), (coins[4] * f, coins[5] * f)
    elif hexa:
        # De l'hexagone (bord plat du haut, pointes gauche et droite) aux coins du quadrillage : mêmes directions
        # depuis le centre, ramenées aux dimensions du losange du gabarit.
        cx, cy = (left[0] + right[0]) / 2, (left[1] + right[1]) / 2
        qx, qy = (G_RIGHT[0] - G_LEFT[0]) / 2 / HEX_A, (G_LEFT[1] - G_TOP[1]) / HEX_H
        top = (cx, cy + qy * (top[1] - cy))
        left = (cx + qx * (left[0] - cx), cy + qx * (left[1] - cy))
        right = (cx + qx * (right[0] - cx), cy + qx * (right[1] - cy))
    elif rim:
        # Du dessus avec bordure (12 + 2·rim cases de côté) aux coins du quadrillage 12 × 12.
        a, b = rim / (12 + 2 * rim), (12 + rim) / (12 + 2 * rim)
        ux, uy, vx, vy = right[0] - top[0], right[1] - top[1], left[0] - top[0], left[1] - top[1]
        t0 = top
        top = (t0[0] + a * (ux + vx), t0[1] + a * (uy + vy))
        right = (t0[0] + b * ux + a * vx, t0[1] + b * uy + a * vy)
        left = (t0[0] + a * ux + b * vx, t0[1] + a * uy + b * vy)

    xs = [p % w for p in range(w * h) if mask[p]]
    ys = [p // w for p in range(w * h) if mask[p]]
    x0, x1 = max(0, min(xs) - PAD), min(w - 1, max(xs) + PAD)
    y0, y1 = max(0, min(ys) - PAD), min(h - 1, max(ys) + PAD)
    cw, ch = x1 - x0 + 1, y1 - y0 + 1
    alpha = None
    if pink:
        alpha = bytearray(b'\xff') * (w * h)
        for p in range(w * h):
            if mask[p]:
                r, g, b = px[p * 4], px[p * 4 + 1], px[p * 4 + 2]
                if r > g + 10 and b > g + 10:
                    # Reflet du fond magenta (coulée translucide, liseré) : on retire la part de magenta, et le pixel
                    # devient d'autant plus transparent qu'il était rose.
                    spill = min(r, b) - g
                    px[p * 4], px[p * 4 + 2] = r - spill, b - spill
                    alpha[p] = max(0, 255 - int(spill * 2.2))
    # Contour propre (scripts/contour.py) : liseré du fond retiré, bord adouci.
    full = ct.soften(w, h, px, mask, alpha, bg)
    out = bytearray(cw * ch * 4)
    for y in range(y0, y1 + 1):
        out[(y - y0) * cw * 4:(y - y0 + 1) * cw * 4] = full[(y * w + x0) * 4:(y * w + x1 + 1) * 4]

    shift = lambda p: [round(p[0] - x0, 1), round(p[1] - y0, 1)]
    meta = {'w': cw, 'h': ch, 'top': shift(top), 'left': shift(left), 'right': shift(right)}
    out_dir = os.path.join(HERE, '..', 'src', 'assets', 'tiles', arena)
    os.makedirs(out_dir, exist_ok=True)
    sl.write_png(os.path.join(out_dir, f'{name}.png'), cw, ch, out)
    ct.compress(os.path.join(out_dir, f'{name}.png'))
    json.dump(meta, open(os.path.join(out_dir, f'{name}.json'), 'w'), indent=1)
    print(f'{arena}: {name} {cw}×{ch}, coins haut {meta["top"]}, gauche {meta["left"]}, droite {meta["right"]}'
          f' (gabarit : {[round(v * k) for v in G_TOP]}, {[round(v * k) for v in G_LEFT]}, {[round(v * k) for v in G_RIGHT]})')


if __name__ == '__main__':
    main()
