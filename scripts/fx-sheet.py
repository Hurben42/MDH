#!/usr/bin/env python3
"""
Découpe une planche d'effets de compétences (docs/prompts-personnages.md, section 7) en bandes d'animation.

    python3 scripts/fx-sheet.py <planche> <images_par_effet> <effet> [<effet> ...]
    ex. python3 scripts/fx-sheet.py effets-1.png 5 seisme explosion brasier poison onde foudre

La planche est une grille sur fond magenta : une ligne par effet, de haut en bas, et sur chaque ligne les images
de l'animation, de gauche à droite. Un effet étant fait de morceaux détachés (éclats, fumées, étincelles), on ne
cherche pas les objets : on coupe la grille dans les couloirs vides les plus proches du quadrillage régulier.

Le script écrit dans src/assets/fx/ :
  - <effet>.png : les images de l'effet côte à côte, toutes de la même taille et calées entre elles ;
  - fx.json : pour chaque effet, `frames`, la taille d'une image (`w`, `h`), le centre de la zone au sol
    (`ax`, `ay`) et `rx`, la demi-largeur de l'effet à son apogée, qui sert d'étalon de taille en jeu.

Tuiles animées d'une arène (docs/prompts-arenes.md) : même planche, même découpage, avec l'option --tuiles :

    python3 scripts/fx-sheet.py --tuiles devian <planche> 5 anim-glace anim-bulle

Les bandes vont alors dans src/assets/tiles/<arène>/ et le calage dans anim.json (au lieu de fx.json) ; les images
d'une ligne sont calées sur le pied de l'objet, qui ne doit pas bouger d'une image à l'autre.

Le calage est estimé (centre des images, sol en bas de l'apogée) : corriger ax / ay / rx à la main dans fx.json
et ajouter `"manual": true` à l'effet, le script n'y touchera plus.
"""
import importlib.util
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'src', 'assets', 'fx')
SEARCH = 0.3  # un couloir est cherché à ± 30 % d'une case autour du quadrillage régulier
PAD = 4


def load_slicer():
    spec = importlib.util.spec_from_file_location('slice_sheet', os.path.join(HERE, 'slice-sheet.py'))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def cuts(profile, n):
    """Coupes d'un profil (pixels d'effet par ligne ou par colonne) en n cases : le creux le plus proche du quadrillage."""
    size = len(profile)
    step = size / n
    out = [0]
    for i in range(1, n):
        mid, reach = round(i * step), int(step * SEARCH)
        best = min(range(mid - reach, mid + reach + 1),
                   key=lambda p: (sum(profile[max(0, p - 2):p + 3]), abs(p - mid)))
        out.append(best)
    return out + [size]


def main():
    if len(sys.argv) < 4 or (sys.argv[1] == '--tuiles' and len(sys.argv) < 6):
        sys.exit(__doc__)
    args = sys.argv[1:]
    out_dir, meta_name, tiles = OUT, 'fx.json', False
    if args[0] == '--tuiles':
        out_dir, meta_name, tiles = os.path.join(HERE, '..', 'src', 'assets', 'tiles', args[1]), 'anim.json', True
        args = args[2:]
    sheet, per, names = args[0], int(args[1]), args[2:]
    sl = load_slicer()
    w, h, px = sl.read_rgba(sheet)

    # Fond : moyenne du bord de l'image. Un pixel est « effet » s'il s'en écarte nettement.
    border = [(x, y) for x in range(w) for y in (0, h - 1)] + [(x, y) for y in range(h) for x in (0, w - 1)]
    bg = [sum(px[(y * w + x) * 4 + c] for x, y in border) // len(border) for c in range(3)]
    # Le liseré rosé n'est traqué que sur un fond magenta (une arène violette se détoure sur fond jaune).
    pink_bg = bg[0] > 180 and bg[2] > 180 and bg[1] < 90
    mask = bytearray(w * h)
    for p in range(w * h):
        i = p * 4
        r, g, b = px[i], px[i + 1], px[i + 2]
        low = min(r, b)
        if max(abs(r - bg[0]), abs(g - bg[1]), abs(b - bg[2])) <= sl.TOL_VIVID:
            continue
        if pink_bg and low > 130 and low - g > 80:  # liseré encore franchement magenta
            continue
        mask[p] = 1
    # Poussières : un morceau de moins de 12 pixels n'est pas un éclat, c'est du bruit de compression.
    for comp in sl.components(mask, w, h, diag=True):
        if len(comp) < 12:
            for p in comp:
                mask[p] = 0

    # Liseré : un pixel de bord encore rosé est un mélange avec le fond, on le rogne (deux passes).
    for _ in range(2 if pink_bg else 0):
        edge = []
        for p in range(w * h):
            if not mask[p]:
                continue
            i = p * 4
            low = min(px[i], px[i + 2])
            if low <= 110 or low - px[i + 1] <= 40:
                continue
            x, y = p % w, p // w
            if x == 0 or y == 0 or x == w - 1 or y == h - 1 or not (mask[p - 1] and mask[p + 1] and mask[p - w] and mask[p + w]):
                edge.append(p)
        for p in edge:
            mask[p] = 0

    rows = cuts([sum(mask[y * w:(y + 1) * w]) for y in range(h)], len(names))
    cols = cuts([sum(mask[y * w + x] for y in range(h)) for x in range(w)], per)

    os.makedirs(out_dir, exist_ok=True)
    meta_path = os.path.join(out_dir, meta_name)
    meta = json.load(open(meta_path)) if os.path.exists(meta_path) else {}

    for r, name in enumerate(names):
        y0, y1 = rows[r], rows[r + 1]
        # Chaque image est repérée par rapport au centre de sa case : c'est ce qui cale l'animation.
        cells = []
        for c in range(per):
            x0, x1 = cols[c], cols[c + 1]
            pts = [(x, y) for y in range(y0, y1) for x in range(x0, x1) if mask[y * w + x]]
            cells.append((x0, x1, pts))
        cx = [(x0 + x1) // 2 for x0, x1, _ in cells]
        if tiles:
            # Tuile animée : le même objet posé au sol dans chaque image. On les cale sur leur pied (le bas de
            # l'objet, là où rien ne vole), plus fiable que le centre de cases que le générateur dessine inégales.
            foot = max(8, int(0.3 * min(max(y for _, y in pts) - min(y for _, y in pts) for _, _, pts in cells)))
            lows = [max(y for _, y in pts) for _, _, pts in cells]
            for c, (_, _, pts) in enumerate(cells):
                band = [x for x, y in pts if y > lows[c] - foot]
                cx[c] = (min(band) + max(band)) // 2
            drop = [max(lows) - low for low in lows]
            cells = [(x0, x1, [(x, y + drop[c]) for x, y in pts]) for c, (x0, x1, pts) in enumerate(cells)]
        left = max(cx[c] - min(x for x, _ in pts) for c, (_, _, pts) in enumerate(cells) if pts) + PAD
        right = max(max(x for x, _ in pts) - cx[c] for c, (_, _, pts) in enumerate(cells) if pts) + PAD
        top = min(y for _, _, pts in cells for _, y in pts) - PAD
        bottom = max(y for _, _, pts in cells for _, y in pts) + PAD
        fw, fh = left + right + 1, bottom - top + 1
        strip = bytearray(fw * per * fh * 4)
        for c, (_, _, pts) in enumerate(cells):
            for x, y in pts:
                s = ((y - (drop[c] if tiles else 0)) * w + x) * 4
                d = ((y - top) * fw * per + c * fw + (x - cx[c] + left)) * 4
                strip[d:d + 3] = px[s:s + 3]
                strip[d + 3] = 255
        sl.write_png(os.path.join(out_dir, f'{name}.png'), fw * per, fh, strip)

        # Apogée : l'image la plus large. Son emprise donne l'étalon ; le sol est une ellipse deux fois plus large que haute.
        peak = max(cells, key=lambda cell: max(x for x, _ in cell[2]) - min(x for x, _ in cell[2]))[2]
        xs, ys = [x for x, _ in peak], [y for _, y in peak]
        rx = (max(xs) - min(xs)) // 2
        entry = {'frames': per, 'w': fw, 'h': fh, 'ax': left, 'ay': max(ys) - top - rx // 2, 'rx': rx}
        old = meta.get(name, {})
        if old.get('manual'):
            entry.update({k: old[k] for k in ('ax', 'ay', 'rx', 'manual') if k in old})
        for k in old:
            entry.setdefault(k, old[k])
        meta[name] = entry
        print(f'{name}: {per} images de {fw}×{fh}, appui ({entry["ax"]}, {entry["ay"]}), rayon {entry["rx"]}')

    json.dump(meta, open(meta_path, 'w'), ensure_ascii=False, indent=1)
    print(f'→ {os.path.relpath(out_dir)}')


if __name__ == '__main__':
    main()
