#!/usr/bin/env python3
"""
Découpe une planche d'éléments générée par IA (fond uni ou faux damier) en PNG détourés.

    python3 scripts/slice-sheet.py <planche> <dossier_sortie> nom1 nom2 ...

Les éléments sont lus ligne par ligne, de gauche à droite, et nommés dans cet ordre.
Dépendances : Python 3 (bibliothèque standard) + `sips` (macOS) pour lire webp/png/jpg.
"""
import os
import struct
import subprocess
import sys
import tempfile
import zlib
from collections import Counter

TOL = 22          # écart max (par canal) avec une couleur de fond
MIN_HOLE = 0.0008  # trou de fond enclavé à retirer, en fraction de l'image
MIN_PART = 0.0004  # morceau minimal conservé, en fraction de l'image
MERGE_GAP = 12     # deux morceaux plus proches que ça (px) forment un seul élément


def read_rgba(path):
    """Lit n'importe quelle image via sips (→ BMP 32 bits) ; renvoie (w, h, bytearray RGBA)."""
    with tempfile.TemporaryDirectory() as tmp:
        bmp = os.path.join(tmp, 'sheet.bmp')
        subprocess.run(['sips', '-s', 'format', 'bmp', path, '--out', bmp], check=True, capture_output=True)
        b = open(bmp, 'rb').read()
    off = struct.unpack_from('<I', b, 10)[0]
    w, h = struct.unpack_from('<ii', b, 18)
    bpp = struct.unpack_from('<H', b, 28)[0] // 8
    bottom_up = h > 0
    h = abs(h)
    row = (w * bpp + 3) // 4 * 4
    out = bytearray(w * h * 4)
    for y in range(h):
        src = off + (h - 1 - y if bottom_up else y) * row
        for x in range(w):
            i = src + x * bpp
            o = (y * w + x) * 4
            out[o] = b[i + 2]; out[o + 1] = b[i + 1]; out[o + 2] = b[i]
            out[o + 3] = b[i + 3] if bpp == 4 else 255
    return w, h, out


def write_png(path, w, h, rgba):
    raw = b''.join(b'\x00' + bytes(rgba[y * w * 4:(y + 1) * w * 4]) for y in range(h))
    def chunk(t, d):
        return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d))
    with open(path, 'wb') as f:
        f.write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 6, 0, 0, 0))
                + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b''))


def components(mask, w, h, diag=False):
    """Composantes connexes des pixels à 1 : liste de listes d'indices."""
    seen = bytearray(w * h)
    comps = []
    for s in range(w * h):
        if not mask[s] or seen[s]:
            continue
        seen[s] = 1
        stack, members = [s], []
        while stack:
            p = stack.pop()
            members.append(p)
            x, y = p % w, p // w
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)) + (((1, 1), (-1, -1), (1, -1), (-1, 1)) if diag else ()):
                nx, ny = x + dx, y + dy
                if 0 <= nx < w and 0 <= ny < h:
                    q = ny * w + nx
                    if mask[q] and not seen[q]:
                        seen[q] = 1
                        stack.append(q)
        comps.append(members)
    return comps


def main():
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    src, out_dir, names = sys.argv[1], sys.argv[2], sys.argv[3:]
    w, h, px = read_rgba(src)
    n = w * h

    # 1. Couleurs de fond = couleurs dominantes du bord.
    border = [(x, 0) for x in range(w)] + [(x, h - 1) for x in range(w)] + [(0, y) for y in range(h)] + [(w - 1, y) for y in range(h)]
    bins = Counter()
    acc = {}
    for x, y in border:
        i = (y * w + x) * 4
        key = (px[i] >> 4, px[i + 1] >> 4, px[i + 2] >> 4)
        bins[key] += 1
        a = acc.setdefault(key, [0, 0, 0])
        a[0] += px[i]; a[1] += px[i + 1]; a[2] += px[i + 2]
    refs = [tuple(c / bins[k] for c in acc[k]) for k in bins if bins[k] >= len(border) * 0.04]

    def dist(p):
        i = p * 4
        return min(max(abs(px[i] - r), abs(px[i + 1] - g), abs(px[i + 2] - b)) for r, g, b in refs)

    is_bg = bytearray(1 if px[p * 4 + 3] < 10 or dist(p) <= TOL else 0 for p in range(n))

    # 2. Fond relié au bord + grands trous enclavés → transparent.
    clear = bytearray(n)
    for comp in components(is_bg, w, h):
        touches = any(p % w in (0, w - 1) or p // w in (0, h - 1) for p in comp)
        if touches or len(comp) >= n * MIN_HOLE:
            for p in comp:
                clear[p] = 1
    for p in range(n):
        if clear[p]:
            px[p * 4 + 3] = 0
            continue
        x = p % w
        if (x > 0 and clear[p - 1]) or (x < w - 1 and clear[p + 1]) or (p >= w and clear[p - w]) or (p < n - w and clear[p + w]):
            px[p * 4 + 3] = round(px[p * 4 + 3] * min(1, dist(p) / (TOL * 3)))

    # 3. Morceaux visibles, regroupés quand ils sont proches (feuilles détachées, mousse…).
    solid = bytearray(1 if px[p * 4 + 3] > 24 else 0 for p in range(n))
    boxes = []
    for comp in components(solid, w, h, diag=True):
        if len(comp) < n * MIN_PART * 0.05:
            continue
        xs = [p % w for p in comp]; ys = [p // w for p in comp]
        boxes.append([min(xs), min(ys), max(xs), max(ys), len(comp)])
    merged = True
    while merged:
        merged = False
        for i in range(len(boxes)):
            for j in range(i + 1, len(boxes)):
                a, b = boxes[i], boxes[j]
                if a[0] - MERGE_GAP <= b[2] and b[0] - MERGE_GAP <= a[2] and a[1] - MERGE_GAP <= b[3] and b[1] - MERGE_GAP <= a[3]:
                    boxes[i] = [min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3]), a[4] + b[4]]
                    del boxes[j]
                    merged = True
                    break
            if merged:
                break
    boxes = [b for b in boxes if b[4] >= n * MIN_PART]

    # 4. Ordre de lecture : lignes (centres verticaux proches), puis gauche → droite.
    boxes.sort(key=lambda b: (b[1] + b[3]) / 2)
    rows = []
    for b in boxes:
        cy = (b[1] + b[3]) / 2
        if rows and abs(cy - rows[-1][0]) < (b[3] - b[1]) / 2:
            rows[-1][1].append(b)
        else:
            rows.append([cy, [b]])
    ordered = [b for _, r in rows for b in sorted(r, key=lambda b: b[0])]

    print(f'{len(ordered)} élément(s) trouvé(s) pour {len(names)} nom(s)')
    os.makedirs(out_dir, exist_ok=True)
    for name, (x0, y0, x1, y1, _) in zip(names, ordered):
        x0, y0 = max(0, x0 - 2), max(0, y0 - 2)
        x1, y1 = min(w - 1, x1 + 2), min(h - 1, y1 + 2)
        cw, ch = x1 - x0 + 1, y1 - y0 + 1
        crop = bytearray()
        for y in range(y0, y1 + 1):
            crop += px[(y * w + x0) * 4:(y * w + x1 + 1) * 4]
        path = os.path.join(out_dir, f'{name}.png')
        write_png(path, cw, ch, crop)
        print(f'  {name}.png  {cw}×{ch}  (x={x0}, y={y0})')


if __name__ == '__main__':
    main()
