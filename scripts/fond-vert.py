#!/usr/bin/env python3
"""Retire un fond vert vif (#00FF00) d'une image, pour un héros qui porte du rose ou du magenta (Amanda) et ne peut donc
pas être généré sur le fond magenta habituel. Écrit un PNG transparent (ou sur fond bleu uni, voir --bleu).

    python3 scripts/fond-vert.py <image> <sortie.png> [--rogne] [--bleu]

--rogne : recadre au plus près du personnage (image de héros seule).
--bleu : au lieu de la transparence, remplace le vert par du bleu pur (#0000FF), fond uni que les scripts
de découpe savent retirer sans toucher au rose du personnage (un gris clair se confondrait avec sa peau et ses cheveux).
"""
import importlib.util, os, sys

spec = importlib.util.spec_from_file_location('slice_sheet', os.path.join(os.path.dirname(__file__), 'slice-sheet.py'))
ss = importlib.util.module_from_spec(spec); spec.loader.exec_module(ss)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    solid = '--bleu' in sys.argv
    w, h, px = ss.read_rgba(args[0])
    px = bytearray(px)
    bg = bytearray(w * h)
    for i in range(w * h):
        r, g, b = px[4 * i], px[4 * i + 1], px[4 * i + 2]
        if g > 140 and g > r * 1.5 and g > b * 1.5:
            bg[i] = 1
    # Liseré : un pixel du personnage voisin du fond garde un reflet vert, ramené au neutre.
    for y in range(h):
        for x in range(w):
            i = y * w + x
            if bg[i]:
                continue
            near = any(0 <= x + dx < w and 0 <= y + dy < h and bg[(y + dy) * w + x + dx] for dx in (-2, -1, 0, 1, 2) for dy in (-2, -1, 0, 1, 2))
            if near:
                r, g, b = px[4 * i], px[4 * i + 1], px[4 * i + 2]
                if g > max(r, b):
                    px[4 * i + 1] = max(r, b)
    for i in range(w * h):
        if bg[i]:
            px[4 * i:4 * i + 4] = bytes((0, 0, 255, 255)) if solid else bytes((0, 0, 0, 0))
    # --rogne : l'image est recadrée au plus près du personnage (image de héros seule).
    if '--rogne' in sys.argv and not solid:
        xs = [i % w for i in range(w * h) if not bg[i]]; ys = [i // w for i in range(w * h) if not bg[i]]
        x0, x1, y0, y1 = min(xs), max(xs) + 1, min(ys), max(ys) + 1
        px = b''.join(bytes(px[4 * (y * w + x0):4 * (y * w + x1)]) for y in range(y0, y1))
        w, h = x1 - x0, y1 - y0
    ss.write_png(args[1], w, h, bytes(px))
    print(f'{sum(bg)} pixel(s) de fond vert retiré(s) → {args[1]}')


if __name__ == '__main__':
    main()
