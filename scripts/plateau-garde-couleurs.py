#!/usr/bin/env python3
"""
Après scripts/plateau-sheet.py : remet opaques les pixels du plateau que le détourage a pris pour du fond.

    python3 scripts/plateau-garde-couleurs.py <image d'origine> <arène> [--nom=plateau-bas]

plateau-sheet.py retire tout ce qui ressemble au magenta, même au milieu du dessin : les runes violettes, les
nénuphars mauves ou les coraux roses y passent. Ici, seul le magenta relié au bord de l'image (ou un magenta presque
pur, entre deux barreaux par exemple) est du fond ; tout le reste reprend sa couleur d'origine, opaque. Le bord du
dessin garde le contour doux de plateau-sheet.py. Lit et réécrit src/assets/tiles/<arène>/<nom>.png (agrandi × 2,
recadré : le décalage se déduit des coins de <nom>.json et de ceux passés à --coins=… sur l'image d'origine).
"""
import json, os, sys
import cv2
import numpy as np
from PIL import Image

args = [a for a in sys.argv[1:] if not a.startswith('--')]
name = next((a.split('=')[1] for a in sys.argv[1:] if a.startswith('--nom=')), 'plateau')
coins = next(([float(v) for v in a.split('=')[1].split(',')] for a in sys.argv[1:] if a.startswith('--coins=')), None)
if len(args) != 2 or not coins:
    sys.exit(__doc__ + '\nIl faut aussi --coins=xh,yh,… (les mêmes que pour plateau-sheet.py).')
src_path, arena = args
T = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'assets', 'tiles', arena)
meta = json.load(open(os.path.join(T, f'{name}.json')))
# Image découpée : agrandie × 2, recadrée ; le coin haut (xh, yh) de l'origine y est à meta.top.
ox, oy = round(coins[0] * 2 - meta['top'][0]), round(coins[1] * 2 - meta['top'][1])
src = np.asarray(Image.open(src_path).convert('RGB'))
h, w = src.shape[:2]
r, g, b = [src[..., i].astype(int) for i in range(3)]
mag = ((np.minimum(r, b) - g) > 150).astype(np.uint8)
_, lab = cv2.connectedComponents(mag)
edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(edge)) | ((g < 70) & (r > 190) & (b > 190))
fg = cv2.erode((~bg).astype(np.uint8), np.ones((7, 7), np.uint8))
out_path = os.path.join(T, f'{name}.png')
cur = np.asarray(Image.open(out_path).convert('RGBA')).copy()
big = cv2.resize(src, (w * 2, h * 2), interpolation=cv2.INTER_LANCZOS4)
fg2 = cv2.resize(fg, (w * 2, h * 2), interpolation=cv2.INTER_NEAREST)
H, W = cur.shape[:2]
m = fg2[oy:oy + H, ox:ox + W] == 1
cur[m, :3] = big[oy:oy + H, ox:ox + W][m]
cur[m, 3] = 255
Image.fromarray(cur).save(out_path)
print(out_path, int(m.sum()), 'pixels gardés')
