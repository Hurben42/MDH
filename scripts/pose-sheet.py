#!/usr/bin/env python3
"""
Découpe la planche de poses d'animation d'un héros (docs/prompts-personnages.md, section 6) et cale chaque pose.

    python3 scripts/pose-sheet.py <planche> <faction> <héros> [<héros> ...]
    ex. python3 scripts/pose-sheet.py virgil-poses.webp devian virgil
        python3 scripts/pose-sheet.py kawap-poses.webp kawap gramdah kaliana bawal   (une ligne par héros)
        python3 scripts/pose-sheet.py --sans-rose scribs-poses.png scribs sukel kujom koav
    --avec-rose : le héros porte du rose vif (Amanda) ; planche sur fond vert passée d'abord par fond-vert.py --gris.
    --sans-rose : la faction n'a ni rose ni violet ; toute teinte rosée laissée par le fond magenta est neutralisée.
    --marche : planche de marche (5 images de pas par héros, docs/prompts-personnages.md § 6 bis), écrite en
               <héros>-walk1…5.png et ajoutée aux poses du héros dans poses.json, sans toucher aux autres poses.

La planche montre le même héros cinq fois sur une ligne, de gauche à droite :
repos, préparation d'attaque, frappe, coup reçu, K.O. Avec plusieurs héros, une ligne par héros, de haut en bas
(chaque pose est alors plus petite, donc moins nette en jeu) : la planche est d'abord rangée en cases
(ligne × pose), les lignes pouvant se toucher presque, puis chaque case est détourée à part. Le script écrit dans
src/assets/heroes/<faction>/poses/ :
  - <héros>-idle.png, -prep.png, -strike.png, -hurt.png, -ko.png (détourés par slice-sheet.py) ;
  - poses.json : pour chaque pose, son point d'appui (ax, ay) en pixels de l'image, c'est-à-dire l'endroit
    posé au centre de la case, et `ref`, la hauteur de la pose de repos, qui sert d'étalon de taille.

Le point d'appui est estimé (milieu des pieds sur la ligne de sol de la pose de repos ; centre du corps pour le K.O.).
Une arme posée au sol fausse l'estimation : corriger alors ax / ay à la main dans poses.json et ajouter
`"manual": true` à la pose, le script n'y touchera plus. `scale` (par héros) corrige la taille d'ensemble.
"""
import importlib.util
import json
import os
import re
import subprocess
import sys
import tempfile

FRAMES = ['idle', 'prep', 'strike', 'hurt', 'ko']
WALK = [f'walk{i}' for i in range(1, 6)]
HERE = os.path.dirname(os.path.abspath(__file__))
SLICER = os.path.join(HERE, 'slice-sheet.py')


def load_slicer():
    spec = importlib.util.spec_from_file_location('slice_sheet', SLICER)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run_slicer(sheet, out_dir, names, dx=0, dy=0):
    """Détoure `sheet` en `names` ; renvoie l'origine de chaque découpe sur la planche : {nom: (x, y)}."""
    res = subprocess.run([sys.executable, SLICER, sheet, out_dir, *names], check=True, capture_output=True, text=True)
    found = {}
    # Une ligne par découpe : « nom.png  L×H  (x=…, y=…) » ; (dx, dy) = position de `sheet` sur la planche entière.
    for m in re.finditer(r'(\S+)\.png\s+(\d+×\d+)\s+\(x=(\d+), y=(\d+)\)', res.stdout):
        found[m[1]] = (int(m[3]) + dx, int(m[4]) + dy)
        print(f'  {m[1]}.png  {m[2]}  (x={found[m[1]][0]}, y={found[m[1]][1]})')
    return found


def centres(values, k, span):
    """
    k centres (k-moyennes à une dimension), en partant des quantiles des valeurs (chaque ligne ou colonne a à peu
    près autant de morceaux) ; `span` ne sert que sans valeurs. Des bandes égales comme départ échouent quand les
    valeurs sont toutes d'un même côté de leur bande (les pieds, en bas de chaque ligne).
    """
    v = sorted(values)
    c = [v[min(len(v) - 1, int((i + 0.5) * len(v) / k))] for i in range(k)] if v else [span * (i + 0.5) / k for i in range(k)]
    for _ in range(20):
        groups = [[] for _ in c]
        for v in values:
            groups[min(range(k), key=lambda i: abs(v - c[i]))].append(v)
        c = [sum(g) / len(g) if g else c[i] for i, g in enumerate(groups)]
    return c


def slice_grid(slicer, sheet, out_dir, heroes, frames=FRAMES):
    """
    Planche de faction (une ligne par héros, une colonne par pose). Les lignes se touchent parfois presque et une
    pose peut être en plusieurs morceaux (bâton tombé à côté du corps) : on range d'abord chaque morceau dans sa
    case, puis chaque case est détourée seule, ce qui appartient aux cases voisines étant repeint en fond.
    """
    w, h, px = slicer.read_rgba(sheet)
    edge = [(x, y) for x in range(w) for y in (0, h - 1)] + [(x, y) for y in range(h) for x in (0, w - 1)]
    bg = [round(sum(px[(y * w + x) * 4 + k] for x, y in edge) / len(edge)) for k in range(3)]
    mask = bytearray(1 if max(abs(px[p * 4 + k] - bg[k]) for k in range(3)) > slicer.TOL_VIVID else 0
                     for p in range(w * h))
    parts = []
    for comp in slicer.components(mask, w, h, diag=True):
        if len(comp) < 20:
            continue
        xs = [p % w for p in comp]; ys = [p // w for p in comp]
        parts.append({'px': comp, 'n': len(comp), 'box': (min(xs), min(ys), max(xs), max(ys))})
    parts.sort(key=lambda c: -c['n'])
    want = len(heroes) * len(frames)
    if len(parts) < want:
        sys.exit(f'{len(parts)} morceau(x) trouvé(s) pour {want} poses : vérifier la planche.')
    # Les gros morceaux sont les corps : ils donnent les lignes et les colonnes de la grille.
    big = sorted(c['n'] for c in parts[:want])[want // 2] * 0.3
    major = [c for c in parts if c['n'] >= big]
    mid = lambda c: ((c['box'][0] + c['box'][2]) / 2, (c['box'][1] + c['box'][3]) / 2)
    # Les lignes se reconnaissent aux pieds (bas du morceau) : un effet très haut (tornade, flammes) déborde sur la
    # ligne du dessus, mais il part du sol de la sienne.
    foot = lambda c: c['box'][3]
    row_c = centres([foot(c) for c in major], len(heroes), h)
    col_c = centres([mid(c)[0] for c in major], len(frames), w)
    nearest = lambda c: (min(range(len(row_c)), key=lambda i: abs(foot(c) - row_c[i])),
                         min(range(len(col_c)), key=lambda i: abs(mid(c)[0] - col_c[i])))
    for c in major:
        c['cell'] = nearest(c)
    # Case sans gros morceau (héros qui s'efface dans l'ombre : il ne reste que ses yeux) : son plus gros morceau
    # en tient lieu.
    held = {c['cell'] for c in major}
    for c in parts:
        if 'cell' not in c and nearest(c) not in held:
            c['cell'] = nearest(c)
            held.add(c['cell'])
            major.append(c)
    # Les petits morceaux (arme tombée, feuille détachée) rejoignent le gros morceau le plus proche.
    def gap(a, b):
        return max(a[0] - b[2], b[0] - a[2], a[1] - b[3], b[1] - a[3], 0)
    for c in parts:
        if 'cell' not in c:
            c['cell'] = min(major, key=lambda m: gap(c['box'], m['box']))['cell']
    owner = {}
    for c in parts:
        for p in c['px']:
            owner[p] = c['cell']

    origin = {}
    with tempfile.TemporaryDirectory() as tmp:
        for r, hero in enumerate(heroes):
            for k, f in enumerate(frames):
                mine = [c for c in parts if c['cell'] == (r, k)]
                if not mine:
                    sys.exit(f'Case vide : {hero}, pose « {f} ». Vérifier la planche.')
                pad = 8
                x0 = max(0, min(c['box'][0] for c in mine) - pad); y0 = max(0, min(c['box'][1] for c in mine) - pad)
                x1 = min(w - 1, max(c['box'][2] for c in mine) + pad); y1 = min(h - 1, max(c['box'][3] for c in mine) + pad)
                cw, ch = x1 - x0 + 1, y1 - y0 + 1
                cell = bytearray()
                for y in range(y0, y1 + 1):
                    cell += px[(y * w + x0) * 4:(y * w + x1 + 1) * 4]
                # Ce qui dépasse d'une case voisine (et son liseré) redevient du fond.
                for y in range(y0, y1 + 1):
                    for x in range(x0, x1 + 1):
                        o = owner.get(y * w + x)
                        if o is None or o == (r, k):
                            continue
                        for yy in range(max(y0, y - 3), min(y1, y + 3) + 1):
                            for xx in range(max(x0, x - 3), min(x1, x + 3) + 1):
                                if owner.get(yy * w + xx) != (r, k):
                                    i = ((yy - y0) * cw + xx - x0) * 4
                                    cell[i:i + 4] = bytes(bg + [255])
                path = os.path.join(tmp, f'{hero}-{f}.png')
                slicer.write_png(path, cw, ch, cell)
                origin.update(run_slicer(path, out_dir, [f'{hero}-{f}'], x0, y0))
    return origin


def despill(slicer, path, strong=False):
    """
    Retire les restes de fond magenta que le détourage laisse dans les petits trous (ailes déchirées, branches) :
    un pixel franchement magenta (rouge et bleu forts, presque pas de vert) n'appartient à aucun personnage.
    `strong` (option --sans-rose, pour une faction sans rose ni violet) : en plus, toute teinte rosée restante
    (plumes blanches mêlées au fond) est ramenée à une couleur neutre.
    """
    # --avec-rose : héros qui porte du rose vif (Amanda), dessiné sur fond vert et passé par fond-vert.py --gris :
    # il n'y a pas de magenta à retirer, et ce nettoyage mangerait ses cheveux.
    if '--avec-rose' in sys.argv:
        return 0
    w, h, px = slicer.read_rgba(path)
    hit = 0
    for i in range(0, w * h * 4, 4):
        if not px[i + 3]:
            continue
        low = min(px[i], px[i + 2])
        if low > 130 and low - px[i + 1] > 80:
            px[i + 3] = 0
            hit += 1
        elif strong and low > 110 and low - px[i + 1] > 40 and abs(px[i] - px[i + 2]) < 90:
            px[i + 1] = (px[i] + px[i + 2]) // 2
            hit += 1
    if hit:
        slicer.write_png(path, w, h, px)
    return hit


def main():
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    args = [a for a in sys.argv[1:] if a not in ('--sans-rose', '--marche', '--avec-rose')]
    strong = '--sans-rose' in sys.argv
    if '--marche' in sys.argv:
        return walk_main(args, strong)
    if len(args) < 3:
        sys.exit(__doc__)
    sheet, faction, *heroes = args
    out_dir = os.path.join(HERE, '..', 'src', 'assets', 'heroes', faction, 'poses')
    names = [f'{hero}-{f}' for hero in heroes for f in FRAMES]
    slicer = load_slicer()
    if len(heroes) > 1:
        origin = slice_grid(slicer, sheet, out_dir, heroes)
    else:
        origin = run_slicer(sheet, out_dir, names)
    if len(origin) != len(names):
        sys.exit(f'{len(origin)} pose(s) trouvée(s) au lieu de {len(names)} : vérifier la planche.')
    # Les tailles par planche ne servent qu'aux planches de faction.
    sizes = os.path.join(out_dir, 'sizes.json')
    if os.path.exists(sizes):
        os.remove(sizes)

    path = os.path.join(out_dir, 'poses.json')
    data = json.load(open(path)) if os.path.exists(path) else {}
    for hero in heroes:
        entry = data.get(hero, {})
        old = entry.get('frames', {})
        frames, ground, ref = {}, None, None
        print(hero)
        for f in FRAMES:
            despill(slicer, os.path.join(out_dir, f'{hero}-{f}.png'), strong)
            w, h, px = slicer.read_rgba(os.path.join(out_dir, f'{hero}-{f}.png'))
            solid = lambda x, y: px[(y * w + x) * 4 + 3] > 60
            rows = [y for y in range(h) if any(solid(x, y) for x in range(w))]
            top, bottom = rows[0], rows[-1]
            y0 = origin[f'{hero}-{f}'][1]
            if f == 'idle':
                ground, ref = y0 + bottom, bottom - top + 1
            if f == 'ko':
                ax, ay = w / 2, top + (bottom - top) * 0.56
            else:
                ay = min(ground - y0, bottom)
                band = range(max(0, round(ay - 0.05 * ref)), min(h, round(ay + 0.01 * ref) + 1))
                cols = [x for x in range(w) if any(solid(x, y) for y in band)]
                ax = (cols[0] + cols[-1]) / 2 if cols else w / 2
            frames[f] = old[f] if old.get(f, {}).get('manual') else {'ax': round(ax), 'ay': round(ay)}
            print(f'  {f:<7} appui ({frames[f]["ax"]}, {frames[f]["ay"]}){"  (manuel)" if frames[f].get("manual") else ""}')
        data[hero] = {**entry, 'sheet': os.path.basename(sheet), 'ref': ref, 'frames': frames}
    with open(path, 'w') as fh:
        json.dump(data, fh, indent=2, ensure_ascii=False, sort_keys=True)
        fh.write('\n')


def walk_main(args, strong):
    """
    Planche de marche : une ligne de 5 pas par héros. Chaque pas est calé sur le sol commun de sa ligne (le corps
    monte et descend naturellement) et sur le centre de son bas du corps (pas de glissade d'une image à l'autre).
    `k` ramène la taille de la marche à celle de la pose de repos (ref) : la planche n'a pas la même échelle.
    """
    sheet, faction, *heroes = args
    out_dir = os.path.join(HERE, '..', 'src', 'assets', 'heroes', faction, 'poses')
    path = os.path.join(out_dir, 'poses.json')
    data = json.load(open(path)) if os.path.exists(path) else {}
    missing = [h for h in heroes if not data.get(h, {}).get('ref')]
    if missing:
        sys.exit(f'Pas de pose de repos pour {", ".join(missing)} : découper d\'abord sa planche de poses.')
    slicer = load_slicer()
    origin = slice_grid(slicer, sheet, out_dir, heroes, WALK)
    sizes = os.path.join(out_dir, 'sizes.json')
    if os.path.exists(sizes):
        os.remove(sizes)
    for hero in heroes:
        entry = data[hero]
        print(hero)
        got = {}
        for f in WALK:
            despill(slicer, os.path.join(out_dir, f'{hero}-{f}.png'), strong)
            w, h, px = slicer.read_rgba(os.path.join(out_dir, f'{hero}-{f}.png'))
            solid = lambda x, y: px[(y * w + x) * 4 + 3] > 60
            rows = [y for y in range(h) if any(solid(x, y) for x in range(w))]
            top, bottom = rows[0], rows[-1]
            low = [x for y in range(round(top + (bottom - top) * 0.5), bottom + 1) for x in range(w) if solid(x, y)]
            got[f] = (w, top, bottom, sum(low) / len(low))
        ground = max(origin[f'{hero}-{f}'][1] + got[f][2] for f in WALK)
        heights = sorted(got[f][2] - got[f][1] + 1 for f in WALK)
        k = entry['ref'] / heights[len(heights) // 2]
        frames = entry.get('frames', {})
        for f in WALK:
            if frames.get(f, {}).get('manual'):
                continue
            frames[f] = {'ax': round(got[f][3]), 'ay': ground - origin[f'{hero}-{f}'][1], 'k': round(k, 3)}
            print(f'  {f:<6} appui ({frames[f]["ax"]}, {frames[f]["ay"]})  ×{frames[f]["k"]}')
        entry['frames'] = frames
        entry['walkSheet'] = os.path.basename(sheet)
    with open(path, 'w') as fh:
        json.dump(data, fh, indent=2, ensure_ascii=False, sort_keys=True)
        fh.write('\n')


if __name__ == '__main__':
    main()
