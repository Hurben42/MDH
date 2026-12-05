#!/usr/bin/env python3
"""
Détoure le socle rocheux d'une arène (docs/prompts-arenes.md, « Socle rocheux sous le plateau »).

    python3 scripts/socle-sheet.py <image> <arène>
    ex. python3 scripts/socle-sheet.py socle-lave.png drakko

L'image montre le dessous du plateau sur un fond uni (magenta, ou jaune pour une arène violette). Le script garde
tout ce qui n'est pas le fond, y compris les éclats de roche et les gouttes détachés, et écrit dans
src/assets/tiles/<arène>/ :
  - socle.png : le socle détouré, recadré au plus près ;
  - socle.json : sa taille et les trois pointes du V de son bord du haut (`left`, `mid`, `right`, en pixels),
    que le jeu cale sur les coins gauche, avant et droit du plateau.

Le V est mesuré en ajustant une droite sur chacune de ses deux branches (le haut de chaque colonne), puis en les
prolongeant jusqu'aux bords et jusqu'à leur croisement : les petites irrégularités du bord ne le faussent pas.
"""
import importlib.util
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PAD = 2


def load_slicer():
    spec = importlib.util.spec_from_file_location('slice_sheet', os.path.join(HERE, 'slice-sheet.py'))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def fit(points):
    """Droite y = a·x + b au sens des moindres carrés."""
    n = len(points)
    sx = sum(x for x, _ in points); sy = sum(y for _, y in points)
    sxx = sum(x * x for x, _ in points); sxy = sum(x * y for x, y in points)
    a = (n * sxy - sx * sy) / (n * sxx - sx * sx)
    return a, (sy - a * sx) / n


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    sheet, arena = sys.argv[1], sys.argv[2]
    sl = load_slicer()
    w, h, px = sl.read_rgba(sheet)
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
    for comp in sl.components(mask, w, h, diag=True):
        if len(comp) < 12:  # poussières de compression
            for p in comp:
                mask[p] = 0
    # Liseré : un pixel de bord encore teinté du fond est un mélange, on le rogne (deux passes).
    for _ in range(2):
        edge = []
        for p in range(w * h):
            if not mask[p]:
                continue
            r, g, b = px[p * 4], px[p * 4 + 1], px[p * 4 + 2]
            tinted = (pink and min(r, b) > 110 and min(r, b) - g > 40) or (yellow and min(r, g) > 140 and min(r, g) - b > 60)
            if not tinted:
                continue
            x, y = p % w, p // w
            if x in (0, w - 1) or y in (0, h - 1) or not (mask[p - 1] and mask[p + 1] and mask[p - w] and mask[p + w]):
                edge.append(p)
        for p in edge:
            mask[p] = 0

    xs = [p % w for p in range(w * h) if mask[p]]
    ys = [p // w for p in range(w * h) if mask[p]]
    x0, x1 = max(0, min(xs) - PAD), min(w - 1, max(xs) + PAD)
    y0, y1 = max(0, min(ys) - PAD), min(h - 1, max(ys) + PAD)
    cw, ch = x1 - x0 + 1, y1 - y0 + 1
    out = bytearray(cw * ch * 4)
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if mask[y * w + x]:
                s, d = (y * w + x) * 4, ((y - y0) * cw + (x - x0)) * 4
                out[d:d + 3] = px[s:s + 3]
                out[d + 3] = 255

    # Bord du haut : première case pleine de chaque colonne, sur les deux branches du V (hors pointes et milieu).
    top = {}
    for x in range(cw):
        for y in range(ch):
            if out[(y * cw + x) * 4 + 3]:
                top[x] = y
                break
    left = [(x, top[x]) for x in range(int(cw * 0.08), int(cw * 0.42)) if x in top]
    right = [(x, top[x]) for x in range(int(cw * 0.58), int(cw * 0.92)) if x in top]
    (al, bl), (ar, br) = fit(left), fit(right)
    mx = (br - bl) / (al - ar)
    lx, rx = min(top), max(top)
    meta = {
        'w': cw, 'h': ch,
        'left': [lx, round(al * lx + bl, 1)],
        'mid': [round(mx, 1), round(al * mx + bl, 1)],
        'right': [rx, round(ar * rx + br, 1)],
    }
    out_dir = os.path.join(HERE, '..', 'src', 'assets', 'tiles', arena)
    os.makedirs(out_dir, exist_ok=True)
    sl.write_png(os.path.join(out_dir, 'socle.png'), cw, ch, out)
    json.dump(meta, open(os.path.join(out_dir, 'socle.json'), 'w'), indent=1)
    print(f'{arena}: socle {cw}×{ch}, V {meta["left"]} → {meta["mid"]} → {meta["right"]}, pentes {al:.3f} / {ar:.3f}')


if __name__ == '__main__':
    main()
