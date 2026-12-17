#!/usr/bin/env python3
"""
Découpe une planche d'animation de compétences (docs/prompts-animations-competences.md) et cale chaque image.

    python3 scripts/skill-sheet.py [--sans-rose] [--coupe y,x0,x1 ...] <planche> <faction> "<héros>:<compétence>" [...]
    python3 scripts/skill-sheet.py --allure [--sans-rose] <planche> <faction> "<héros>:course" [...]   (ou :marche)
    ex. python3 scripts/skill-sheet.py --sans-rose scribs-A.webp scribs "sukel:Chemin de croix" "kujom:Vol plané" ...

La planche a une ligne par héros (dans l'ordre des arguments) et cinq images par ligne : départ, élan, apogée,
relâchement, retour au calme. --allure découpe à la place une planche de course ou de marche
(docs/prompts-animations-course.md) : mêmes règles, écrites dans heroes/<faction>/run/ et run.json. --coupe sépare deux lignes qui se touchent (tornade qui monte jusqu'au héros du
dessus) : la ligne y de la planche, de x0 à x1, est repeinte en fond avant la découpe. Le script écrit dans src/assets/heroes/<faction>/skills/ :
  - <héros>-<compétence>-1.png … -5.png (détourés par slice-sheet.py, comme les poses) ;
  - skills.json : { <héros>: { <compétence>: { sheet, ref, frames: [{ ax, ay } × 5] } } }.

Calage : `ref` est la hauteur du corps à la première image (le plus gros morceau : les runes, oiseaux ou éclats
détachés ne comptent pas) ; il sert d'étalon de taille, comme la pose de repos. Le point d'appui (ax, ay) est le
milieu des pieds sur la ligne de sol de la première image ; les effets dessinés au sol (cercles, flaques) faussant
la mesure sur les autres images, on garde pour celles-ci le même écart au centre de leur colonne (les colonnes de
la planche sont régulières). Comme pour les poses, `"manual": true` sur une image la protège, et `scale` (par
compétence) corrige la taille d'ensemble.
"""
import importlib.util
import json
import os
import re
import sys
import tempfile
import unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
STEPS = ['1', '2', '3', '4', '5']  # --images N : bandes de N images (animation d'attente à 6 images)


def load(name, file):
    spec = importlib.util.spec_from_file_location(name, os.path.join(HERE, file))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def slug(s):
    """Exactement `slug` de src/components/sprites.js : accents ôtés, apostrophes supprimées, le reste (œ compris) en tirets."""
    s = ''.join(c for c in unicodedata.normalize('NFD', s) if not unicodedata.combining(c)).lower()
    s = re.sub(r"['’]", '', s)
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


def body(slicer, px, w, h):
    """Plus gros morceau opaque de l'image : liste d'indices de pixels."""
    mask = bytearray(1 if px[p * 4 + 3] > 60 else 0 for p in range(w * h))
    return max(slicer.components(mask, w, h, diag=True), key=len)


def main():
    strong = '--sans-rose' in sys.argv
    gait = '--allure' in sys.argv
    argv, cuts = [a for a in sys.argv[1:] if a not in ('--allure', '--avec-rose')], []
    if '--images' in argv:
        i = argv.index('--images')
        STEPS[:] = [str(k + 1) for k in range(int(argv[i + 1]))]
        del argv[i:i + 2]
    while '--coupe' in argv:
        i = argv.index('--coupe')
        cuts.append(tuple(int(v) for v in argv[i + 1].split(',')))
        del argv[i:i + 2]
    args = [a for a in argv if a != '--sans-rose']
    if len(args) < 3 or not all(':' in a for a in args[2:]):
        sys.exit(__doc__)
    sheet, faction, *rows = args
    rows = [r.split(':', 1) for r in rows]
    names = [f'{hero}-{slug(skill)}' for hero, skill in rows]
    out_dir = os.path.join(HERE, '..', 'src', 'assets', 'heroes', faction, 'run' if gait else 'skills')
    poses = load('pose_sheet', 'pose-sheet.py')
    slicer = poses.load_slicer()
    sheet_w, sheet_h, px = slicer.read_rgba(sheet)
    with tempfile.TemporaryDirectory() as tmp:
        if cuts:
            # Fond = couleur moyenne du bord gauche de la planche.
            bg = [round(sum(px[(y * sheet_w) * 4 + k] for y in range(sheet_h)) / sheet_h) for k in range(3)]
            for y, x0, x1 in cuts:
                for yy in (y - 1, y, y + 1):
                    for x in range(x0, x1 + 1):
                        px[(yy * sheet_w + x) * 4:(yy * sheet_w + x) * 4 + 4] = bytes(bg + [255])
            cut_sheet = os.path.join(tmp, os.path.basename(sheet).rsplit('.', 1)[0] + '.png')
            slicer.write_png(cut_sheet, sheet_w, sheet_h, px)
        origin = poses.slice_grid(slicer, cut_sheet if cuts else sheet, out_dir, names, STEPS)
    sizes = os.path.join(out_dir, 'sizes.json')
    if os.path.exists(sizes):
        os.remove(sizes)
    col = lambda k: (k + 0.5) * sheet_w / len(STEPS)

    path = os.path.join(out_dir, 'run.json' if gait else 'skills.json')
    data = json.load(open(path)) if os.path.exists(path) else {}
    for (hero, skill), name in zip(rows, names):
        entry = data.setdefault(hero, {}).get(skill, {})
        old = entry.get('frames', [])
        frames, ground, ref, offset = [], None, None, None
        print(f'{hero} — {skill}')
        for k, f in enumerate(STEPS):
            file = os.path.join(out_dir, f'{name}-{f}.png')
            poses.despill(slicer, file, strong)
            w, h, px = slicer.read_rgba(file)
            x0, y0 = origin[f'{name}-{f}']
            part = body(slicer, px, w, h)
            ys = [p // w for p in part]
            top, bottom = min(ys), max(ys)
            if k == 0:
                ground, ref = y0 + bottom, bottom - top + 1
            ay = ground - y0
            band = [p % w for p in part if ay - 0.05 * ref <= p // w <= ay + 0.01 * ref]
            feet = (min(band) + max(band)) / 2 if band else w / 2
            if k == 0:
                offset = x0 + feet - col(0)
            ax = col(k) + offset - x0
            keep = k < len(old) and old[k].get('manual')
            frames.append(old[k] if keep else {'ax': round(ax), 'ay': round(ay)})
            print(f'  {f}  appui ({frames[k]["ax"]}, {frames[k]["ay"]})  pieds mesurés à {round(feet)}'
                  f'{"  (manuel)" if keep else ""}')
        data[hero][skill] = {**entry, 'sheet': os.path.basename(sheet), 'ref': ref, 'frames': frames}
    with open(path, 'w') as fh:
        json.dump(data, fh, indent=2, ensure_ascii=False, sort_keys=True)
        fh.write('\n')


if __name__ == '__main__':
    main()
