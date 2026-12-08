#!/usr/bin/env python3
"""
Détoure une image peinte sur fond uni vif (jaune ou magenta), avec un bord doux : décor plein écran comme le plafond
du marais de Nalga (docs/prompts-arenes.md, « Niveau -1 sans cône, et plafond du marais »).

    python3 scripts/detoure.py <image> <sortie.png>

Le fond est la couleur médiane du bord de l'image. Chaque pixel reçoit une opacité selon son écart au fond (nul en
dessous de NEAR, plein au-dessus de FAR), et sa couleur est « démélangée » du fond pour ne pas garder de liseré jaune.
L'image est recadrée au plus près de ce qui reste.
"""
import importlib.util
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
NEAR, FAR = 40, 130


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    spec = importlib.util.spec_from_file_location('slice_sheet', os.path.join(HERE, 'slice-sheet.py'))
    sl = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(sl)
    w, h, px = sl.read_rgba(sys.argv[1])
    border = [(x, y) for x in range(w) for y in (0, h - 1)] + [(x, y) for y in range(h) for x in (0, w - 1)]
    # Médiane du bord : le décor peut toucher un ou deux côtés (le plafond couvre tout le haut).
    bg = [sorted(px[(y * w + x) * 4 + c] for x, y in border)[len(border) // 2] for c in range(3)]
    out = bytearray(w * h * 4)
    x0, y0, x1, y1 = w, h, -1, -1
    for p in range(w * h):
        rgb = px[p * 4:p * 4 + 3]
        d = max(abs(rgb[c] - bg[c]) for c in range(3))
        a = 0.0 if d <= NEAR else 1.0 if d >= FAR else (d - NEAR) / (FAR - NEAR)
        if a <= 0:
            continue
        for c in range(3):
            out[p * 4 + c] = max(0, min(255, round((rgb[c] - (1 - a) * bg[c]) / a)))
        out[p * 4 + 3] = round(a * 255)
        x, y = p % w, p // w
        x0, y0, x1, y1 = min(x0, x), min(y0, y), max(x1, x), max(y1, y)
    if x1 < 0:
        sys.exit('Rien à garder : image vide ?')
    cw, ch = x1 - x0 + 1, y1 - y0 + 1
    crop = bytearray(cw * ch * 4)
    for y in range(ch):
        crop[y * cw * 4:(y + 1) * cw * 4] = out[((y + y0) * w + x0) * 4:((y + y0) * w + x1 + 1) * 4]
    sl.write_png(sys.argv[2], cw, ch, crop)
    print(f'{sys.argv[2]} : {cw}×{ch} (fond {bg}, recadré de {w}×{h} à partir de {x0},{y0})')


if __name__ == '__main__':
    main()
