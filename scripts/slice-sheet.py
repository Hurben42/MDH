#!/usr/bin/env python3
"""
Découpe une planche d'éléments générée par IA (fond uni ou faux damier) en PNG détourés.

    python3 scripts/slice-sheet.py [--opaque | --plein] <planche> <dossier_sortie> nom1 nom2 ...

Les éléments sont lus ligne par ligne, de gauche à droite, et nommés dans cet ordre.
Avec un seul nom, toute l'image est un seul élément (personnage seul avec ses éclaboussures détachées).
Le fond peut être blanc, gris, un faux damier ou une couleur unie (magenta conseillé) : la couleur du fond
est retirée des pixels de contour pour éviter les liserés.
--plein : élément massif (logo, blason) qui contient des couleurs proches du fond (gemmes violettes sur fond
magenta) : seul le fond relié au bord de l'image est retiré, avec une tolérance stricte, plus les poches de
fond collées au contour (entre deux feuilles, deux branches). Rien n'est creusé plus loin à l'intérieur.
Dépendances : Python 3 (bibliothèque standard) + `sips` (macOS) pour lire webp/png/jpg.
"""
import json
import os
import struct
import subprocess
import sys
import tempfile
import zlib
from collections import Counter, deque

TOL = 22          # écart max (par canal) avec une couleur de fond
TOL_VIVID = 70    # idem quand le fond est une couleur vive (magenta…)
MIN_HOLE = 0.0008  # trou de fond enclavé à retirer, en fraction de l'image
MIN_PART = 0.0004  # morceau minimal conservé, en fraction de l'image
MERGE_GAP = 12     # deux morceaux plus proches que ça (px) forment un seul élément
PLEIN_REACH = 15   # --plein : une poche de fond n'est retirée qu'à moins de ça (px) du contour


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
    args = sys.argv[1:]
    # --opaque : éléments pleins (icônes carrées) ; on découpe sans rien rendre transparent.
    opaque = '--opaque' in args
    # --plein : seul le fond relié au bord part ; rien n'est creusé à l'intérieur de l'élément.
    plein = '--plein' in args
    args = [a for a in args if a not in ('--opaque', '--plein')]
    if len(args) < 3:
        sys.exit(__doc__)
    src, out_dir, names = args[0], args[1], args[2:]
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

    # Fond coloré (magenta…) : sa couleur n'existe pas dans les personnages, on peut être plus large
    # (mélanges rosés autour des runes, des éclats fins) et retirer même les petites poches enfermées.
    vivid = all(max(c) - min(c) > 80 for c in refs)
    wide = vivid and not plein
    tol = TOL_VIVID if wide else TOL
    is_bg = bytearray(1 if px[p * 4 + 3] < 10 or dist(p) <= tol else 0 for p in range(n))
    orig = bytearray(px) if opaque else None

    # 2. Fond relié au bord + grands trous enclavés → transparent.
    min_hole = float('inf') if opaque or plein else 6 if vivid else n * MIN_HOLE
    clear = bytearray(n)
    for comp in components(is_bg, w, h):
        touches = any(p % w in (0, w - 1) or p // w in (0, h - 1) for p in comp)
        if touches or len(comp) >= min_hole:
            for p in comp:
                clear[p] = 1
    if plein and vivid:
        # Poches de fond près du contour (entre les branches d'un corail, sous une feuille) : le générateur les
        # ombre souvent, d'où un test sur la teinte (le fond, en plus sombre) plutôt que sur l'écart brut.
        # Plus loin à l'intérieur, la même teinte est une gemme ou une plume : on n'y touche pas.
        depth = {p: 0 for p in range(n) if clear[p]}
        todo = deque(depth)
        while todo:
            p = todo.popleft()
            if depth[p] >= PLEIN_REACH:
                continue
            x, y = p % w, p // w
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < w and 0 <= ny < h and ny * w + nx not in depth:
                    depth[ny * w + nx] = depth[p] + 1
                    todo.append(ny * w + nx)

        def shaded_bg(p):
            i = p * 4
            for r, g, b in refs:
                t = (px[i] + px[i + 1] + px[i + 2]) / (r + g + b)
                if t >= 0.4 and max(abs(px[i] - r * t), abs(px[i + 1] - g * t), abs(px[i + 2] - b * t)) <= 30:
                    return True
            return False

        pockets = bytearray(1 if not clear[p] and shaded_bg(p) else 0 for p in range(n))
        for comp in components(pockets, w, h):
            if len(comp) >= 6 and any(p in depth for p in comp):
                for p in comp:
                    clear[p] = 1
    for p in range(n):
        if clear[p]:
            px[p * 4 + 3] = 0

    # Bords : les pixels de contour mélangent personnage et fond (liseré blanc, rose sur fond magenta…).
    # On estime leur opacité par rapport à un pixel intérieur voisin, puis on retire la couleur du fond.
    band = bytearray(n)
    reach = range(-3, 4) if wide else range(-2, 3)
    for p in range(n):
        if clear[p]:
            continue
        x, y = p % w, p // w
        for dy in reach:
            for dx in reach:
                nx, ny = x + dx, y + dy
                if 0 <= nx < w and 0 <= ny < h and clear[ny * w + nx]:
                    band[p] = 1
                    break
            if band[p]:
                break

    def nearest_ref(p):
        i = p * 4
        return min(refs, key=lambda c: max(abs(px[i] - c[0]), abs(px[i + 1] - c[1]), abs(px[i + 2] - c[2])))

    fixes = []
    for p in range(n):
        if not band[p]:
            continue
        x, y = p % w, p // w
        bg = nearest_ref(p)
        # Couleur « pure » de référence : le pixel voisin le plus éloigné du fond (intérieur de préférence ;
        # sur un éclat très fin, un pixel de bord fait l'affaire).
        inner, best = None, -1
        for dy in (-4, -3, -2, -1, 0, 1, 2, 3, 4):
            for dx in (-4, -3, -2, -1, 0, 1, 2, 3, 4):
                nx, ny = x + dx, y + dy
                if 0 <= nx < w and 0 <= ny < h:
                    q = ny * w + nx
                    if not clear[q] and (vivid or not band[q]):
                        j = q * 4
                        d = max(abs(px[j] - bg[0]), abs(px[j + 1] - bg[1]), abs(px[j + 2] - bg[2]))
                        if d > best:
                            best, inner = d, q
        i = p * 4
        c = (px[i], px[i + 1], px[i + 2])
        if inner is None:
            a = min(1, dist(p) / (TOL * 3))
            fixes.append((p, c, a))
            continue
        j = inner * 4
        f = (px[j], px[j + 1], px[j + 2])
        fb = [f[k] - bg[k] for k in range(3)]
        norm = sum(v * v for v in fb) or 1
        a = max(0.0, min(1.0, sum((c[k] - bg[k]) * fb[k] for k in range(3)) / norm))
        if a > 0.04:
            o = c
            c = tuple(max(0, min(255, round(bg[k] + (c[k] - bg[k]) / a))) for k in range(3))
            # Retirer le fond ne doit pas inventer du vert : un pixel qui n'était pas vert (trait fin et sombre sur
            # fond magenta, sans voisin intérieur fiable) ne ressort pas plus vert que rouge ou bleu.
            if o[1] <= max(o[0], o[2]) and c[1] > max(c[0], c[2]):
                c = (c[0], max(c[0], c[2]), c[2])
        fixes.append((p, c, a))
    for p, c, a in fixes:
        i = p * 4
        if a < 0.08:
            px[i + 3] = 0
        else:
            px[i], px[i + 1], px[i + 2] = c
            px[i + 3] = round(px[i + 3] * a)

    # 3. Morceaux visibles, regroupés quand ils sont proches (feuilles détachées, mousse…).
    if opaque:
        solid = bytearray(0 if clear[p] else 1 for p in range(n))
        px = orig  # pixels d'origine, intacts
    else:
        solid = bytearray(1 if px[p * 4 + 3] > 24 else 0 for p in range(n))
    boxes = []
    label = [0] * n  # numéro du morceau de chaque pixel (0 = aucun)
    for cid, comp in enumerate(components(solid, w, h, diag=True), start=1):
        if len(comp) < n * MIN_PART * 0.05:
            continue
        for p in comp:
            label[p] = cid
        xs = [p % w for p in comp]; ys = [p // w for p in comp]
        boxes.append([min(xs), min(ys), max(xs), max(ys), len(comp), max(ys) - min(ys) + 1, [cid]])
    merged = True
    while merged:
        merged = False
        for i in range(len(boxes)):
            for j in range(i + 1, len(boxes)):
                a, b = boxes[i], boxes[j]
                # Seuls les petits fragments (feuilles, gouttes) rejoignent un voisin : deux gros morceaux
                # (deux personnages dont les armes se croisent) restent séparés.
                small = min(a[4], b[4]) < 0.15 * max(a[4], b[4])
                if small and a[0] - MERGE_GAP <= b[2] and b[0] - MERGE_GAP <= a[2] and a[1] - MERGE_GAP <= b[3] and b[1] - MERGE_GAP <= a[3]:
                    boxes[i] = [min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3]), a[4] + b[4],
                                max(a[3], b[3]) - min(a[1], b[1]) + 1, a[6] + b[6]]
                    del boxes[j]
                    merged = True
                    break
            if merged:
                break
    # Plus de morceaux que de noms (runes flottantes, gouttes…) : les plus gros sont les éléments,
    # chaque petit morceau rejoint l'élément le plus proche horizontalement.
    if len(boxes) > len(names) >= 1:
        boxes.sort(key=lambda b: -b[4])
        anchors, extra = boxes[:len(names)], boxes[len(names):]
        for e in extra:
            ex = (e[0] + e[2]) / 2
            a = min(anchors, key=lambda a: 0 if a[0] <= ex <= a[2] else min(abs(ex - a[0]), abs(ex - a[2])))
            a[0], a[1], a[2], a[3], a[4] = min(a[0], e[0]), min(a[1], e[1]), max(a[2], e[2]), max(a[3], e[3]), a[4] + e[4]
            a[6] = a[6] + e[6]
        boxes = anchors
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
    if len(names) == 1 and ordered:
        # Image d'un seul personnage : tous les morceaux (éclaboussures, gouttes…) lui appartiennent.
        ordered = [[min(b[0] for b in ordered), min(b[1] for b in ordered),
                    max(b[2] for b in ordered), max(b[3] for b in ordered), sum(b[4] for b in ordered),
                    max(b[5] for b in ordered), [c for b in ordered for c in b[6]]]]

    print(f'{len(ordered)} élément(s) trouvé(s) pour {len(names)} nom(s)')
    os.makedirs(out_dir, exist_ok=True)
    sizes_path = os.path.join(out_dir, 'sizes.json')
    sizes = json.load(open(sizes_path)) if os.path.exists(sizes_path) else {}
    sheet = os.path.basename(src)
    for name, (x0, y0, x1, y1, _, core, ids) in zip(names, ordered):
        own = set(ids)
        pad = 0 if opaque else 2
        x0, y0 = max(0, x0 - pad), max(0, y0 - pad)
        x1, y1 = min(w - 1, x1 + pad), min(h - 1, y1 + pad)
        cw, ch = x1 - x0 + 1, y1 - y0 + 1
        crop = bytearray()
        for y in range(y0, y1 + 1):
            row = bytearray(px[(y * w + x0) * 4:(y * w + x1 + 1) * 4])
            if not opaque:
                # Les rectangles de deux personnages peuvent se chevaucher (arme tendue) :
                # on efface ce qui appartient à un autre élément.
                for x in range(x0, x1 + 1):
                    lb = label[y * w + x]
                    if lb and lb not in own:
                        row[(x - x0) * 4 + 3] = 0
            crop += row
        path = os.path.join(out_dir, f'{name}.png')
        write_png(path, cw, ch, crop)
        print(f'  {name}.png  {cw}×{ch}  (x={x0}, y={y0})')
        sizes[name] = {'sheet': sheet, 'h': core}
    # Hauteur de chaque personnage sur sa planche (hors runes / gouttes détachées) : le jeu garde
    # les proportions entre héros d'une même planche.
    if not opaque:  # icônes : pas de tailles à conserver
        with open(sizes_path, 'w') as f:
            json.dump(sizes, f, indent=2, ensure_ascii=False, sort_keys=True)
            f.write('\n')


if __name__ == '__main__':
    main()
