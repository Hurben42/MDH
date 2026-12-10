#!/usr/bin/env python3
"""
Découpe la planche des vues d'un décor (docs/prompts-vues.md, « Décors en 4 vues »).

    python3 scripts/vues-sheet.py <planche> <arène> <image> [--face] [--colonnes=4]
    ex. python3 scripts/vues-sheet.py tipi-vues.png kawap tipi

La planche, sur fond magenta, a 4 colonnes : 1) le décor de face (comme l'image actuelle), 2) tourné d'un quart de tour,
tourné vers la gauche de l'image, 3) de dos, 4) tourné vers la droite de l'image.
Écrit src/assets/tiles/<arène>/<image>-90.png, -180.png et -270.png, détourés, à la MÊME échelle de pixels que l'image
de face actuelle (<image>.png ou .webp) : la colonne 1 sert d'étalon (rapport des hauteurs). Le jeu les dessine à
l'échelle de l'image de face. Une colonne vide (dessin manquant) est sautée : un côté manquant se déduit de l'autre en
miroir dans le jeu.
--face : remplace aussi l'image de face par la colonne 1 (nouveau style), à la même taille affichée ; l'ancienne est
rangée dans docs/archives/decors/<arène>-<image>.<ext>.
Le vert des gabarits (scripts/decor-gabarit.mjs : emprise #00C800, arêtes #00FF00) est retiré comme le fond.
"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as nd

def unmagenta(im):
    a = np.asarray(im.convert('RGB')).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mag = np.clip((np.minimum(r, b) - g - 120) / 90, 0, 1) * np.clip(1 - (np.abs(r - b) - 30) / 60, 0, 1)
    rgb = a.copy(); lum = np.maximum(g, 90)
    rgb[..., 0] = r * (1 - mag) + np.minimum(r, lum + 40) * mag
    rgb[..., 2] = b * (1 - mag) + np.minimum(b, lum + 70) * mag
    # Vert vif des gabarits (emprise et arêtes) : retiré comme le fond.
    green = ((g > 170) & (r < 90) & (b < 90) & (g - np.maximum(r, b) > 120)).astype(float)
    alpha = (1 - np.maximum(mag, green)) * 255
    return np.dstack([rgb, alpha]).clip(0, 255).astype('uint8')

def tight(x):
    al = x[..., 3] > 128
    lab, n = nd.label(al)
    if not n: return None
    sz = nd.sum(al, lab, range(1, n + 1))
    keep = np.isin(lab, [i + 1 for i, v in enumerate(sz) if v > sz.max() * 0.02])
    ys, xs = np.where(keep)
    out = x[ys.min():ys.max() + 1, xs.min():xs.max() + 1].copy()
    return out

def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(args) != 3: sys.exit(__doc__)
    sheet, arena, name = args
    cols = int(next((a.split('=')[1] for a in sys.argv if a.startswith('--colonnes=')), 4))
    folder = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'tiles', arena)
    front = next((os.path.join(folder, name + e) for e in ('.png', '.webp') if os.path.exists(os.path.join(folder, name + e))), None)
    if not front: sys.exit(f'image de face introuvable : {folder}/{name}.png')
    ref = tight(np.asarray(Image.open(front).convert('RGBA')))
    S = unmagenta(Image.open(sheet)); H, W = S.shape[:2]; cw = W / cols
    views = [tight(S[:, round(i * cw):round((i + 1) * cw)]) for i in range(cols)]
    if views[0] is None: sys.exit('colonne 1 (face) vide')
    k = ref.shape[0] / views[0].shape[0]
    if '--face' in sys.argv:
        import shutil
        arch = os.path.join(os.path.dirname(__file__), '..', 'docs', 'archives', 'decors'); os.makedirs(arch, exist_ok=True)
        shutil.copy(front, os.path.join(arch, f'{arena}-{os.path.basename(front)}'))
        v = views[0]
        Image.fromarray(v).resize((max(1, round(v.shape[1] * k)), max(1, round(v.shape[0] * k))), Image.LANCZOS).save(front)
        print(f'{front} : remplacée (ancienne dans docs/archives/decors)')
    for v, angle in zip(views[1:], (90, 180, 270)):
        if v is None: print(f'{angle} : colonne vide, sautée'); continue
        im = Image.fromarray(v).resize((max(1, round(v.shape[1] * k)), max(1, round(v.shape[0] * k))), Image.LANCZOS)
        out = os.path.join(folder, f'{name}-{angle}.png'); im.save(out)
        print(f'{out} : {im.size[0]}×{im.size[1]} (échelle ×{k:.2f}, face {ref.shape[1]}×{ref.shape[0]})')

main()
