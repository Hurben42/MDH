#!/usr/bin/env python3
"""
Détoure une image peinte sur fond uni vif (jaune ou magenta), avec un contour propre : décor plein écran comme le
plafond du marais de Nalga (docs/prompts-arenes.md, « Niveau -1 sans cône, et plafond du marais »).

    python3 scripts/detoure.py [--x1] <image> <sortie.png>

Le fond est la couleur médiane du bord de l'image (le décor peut toucher un ou deux côtés). L'image est agrandie ×2
(sauf --x1), le masque est calculé (écart au fond, petits trous rebouchés), puis le contour est repris par
scripts/contour.py : liseré du fond retiré, bord adouci. L'image est recadrée au plus près de ce qui reste.
"""
import importlib.util
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
TOL = 60  # écart (par canal) au-delà duquel un pixel n'est plus du fond


def load(name, file):
    spec = importlib.util.spec_from_file_location(name, os.path.join(HERE, file))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main():
    args = [a for a in sys.argv[1:] if a != '--x1']
    if len(args) != 2:
        sys.exit(__doc__)
    src, dst = args
    sl, ct = load('slice_sheet', 'slice-sheet.py'), load('contour', 'contour.py')
    with tempfile.TemporaryDirectory() as tmp:
        w, h, px = sl.read_rgba(src if '--x1' in sys.argv else ct.upscale(src, 2, tmp))
    border = [(x, y) for x in range(w) for y in (0, h - 1)] + [(x, y) for y in range(h) for x in (0, w - 1)]
    bg = [sorted(px[(y * w + x) * 4 + c] for x, y in border)[len(border) // 2] for c in range(3)]
    far = lambda p: max(abs(px[p * 4 + c] - bg[c]) for c in range(3))
    mask = bytearray(1 if far(p) > TOL else 0 for p in range(w * h))
    # Petits trous qui ne sont pas du fond pur : rebouchés ; miettes isolées : retirées.
    for comp in sl.components(bytearray(1 - m for m in mask), w, h):
        if len(comp) < 0.0004 * w * h and sorted(far(p) for p in comp)[len(comp) // 2] > 30:
            for p in comp:
                mask[p] = 1
    for comp in sl.components(mask, w, h, diag=True):
        if len(comp) < 40:
            for p in comp:
                mask[p] = 0
    out = ct.soften(w, h, px, mask, None, bg)
    xs = [p % w for p in range(w * h) if out[p * 4 + 3]]
    ys = [p // w for p in range(w * h) if out[p * 4 + 3]]
    if not xs:
        sys.exit('Rien à garder : image vide ?')
    x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
    cw, ch = x1 - x0 + 1, y1 - y0 + 1
    crop = bytearray(cw * ch * 4)
    for y in range(ch):
        crop[y * cw * 4:(y + 1) * cw * 4] = out[((y + y0) * w + x0) * 4:((y + y0) * w + x1 + 1) * 4]
    sl.write_png(dst, cw, ch, crop)
    ct.compress(dst)
    print(f'{dst} : {cw}×{ch} (fond {bg}, recadré de {w}×{h} à partir de {x0},{y0})')


if __name__ == '__main__':
    main()
