#!/usr/bin/env python3
"""
Contour propre d'une image détourée (plateaux peints, plafond de Nalga) : utilisé par plateau-sheet.py et detoure.py.

Le détourage brut garde un masque tout ou rien : le bord fait des marches d'escalier, et la dernière rangée de pixels
mélange encore la couleur du fond (liseré jaune ou rose). `soften` reprend ce bord :
  1. le masque est rogné de CHOKE px : la rangée teintée par le fond disparaît ;
  2. l'opacité du bord est adoucie (moyenne sur un carré de BLUR px, puis rampe) : plus de marches ;
  3. près du contour, les pixels proches de la couleur du fond (teintés par lui) deviennent transparents à proportion
     et prennent la couleur saine la plus proche : plus aucune trace du fond, même là où il a déteint sur plusieurs
     pixels. Les autres pixels du bord gardent leur couleur (le détail reste).
Seule une bande autour du contour est traitée : l'intérieur de l'image reste intact.

`upscale(path, factor)` : agrandit l'image (rééchantillonnage doux de sips) avant le détourage, pour que le contour
soit calculé finement ; l'image du jeu est alors deux fois plus grande, et son bord reste lisse une fois affichée.
"""
import os
import subprocess
import tempfile
from array import array
from collections import deque

CHOKE = 2   # px rognés au bord du masque (à l'échelle ×2)
BLUR = 2    # rayon du flou du masque rogné
BAND = 9    # largeur de la bande traitée de part et d'autre du contour
SPILL = 135  # tout contre le contour, un pixel à moins de cet écart du fond en est teinté


def upscale(path, factor, tmp_dir):
    """Copie agrandie de l'image (PNG), dans tmp_dir."""
    out = os.path.join(tmp_dir, 'x%d.png' % factor)
    w = int(subprocess.run(['sips', '-g', 'pixelWidth', path], capture_output=True, text=True, check=True)
            .stdout.split()[-1])
    subprocess.run(['sips', '-s', 'format', 'png', '--resampleWidth', str(w * factor), path, '--out', out],
                   check=True, capture_output=True)
    return out


def compress(path):
    """Réenregistre le PNG avec les filtres de sips : environ un tiers plus léger, sans perte."""
    subprocess.run(['sips', '-s', 'format', 'png', path, '--out', path], check=True, capture_output=True)


def _distances(mask, w, h, limit):
    """Distance (en px, 8-voisins) au contour, de chaque côté, jusqu'à `limit` : dict p -> (inside, d)."""
    dist = {}
    q = deque()
    for y in range(h):
        row = y * w
        for x in range(w):
            p = row + x
            m = mask[p]
            # Pixel de contour : un voisin (4-voisins) de l'autre côté.
            if (x > 0 and mask[p - 1] != m) or (x < w - 1 and mask[p + 1] != m) or \
               (y > 0 and mask[p - w] != m) or (y < h - 1 and mask[p + w] != m):
                dist[p] = 1
                q.append(p)
    while q:
        p = q.popleft()
        d = dist[p]
        if d >= limit:
            continue
        x, y = p % w, p // w
        m = mask[p]
        for dy in (-1, 0, 1):
            yy = y + dy
            if yy < 0 or yy >= h:
                continue
            for dx in (-1, 0, 1):
                xx = x + dx
                if (dx or dy) and 0 <= xx < w:
                    n = yy * w + xx
                    if mask[n] == m and n not in dist:
                        dist[n] = d + 1
                        q.append(n)
    return dist


def soften(w, h, px, mask, alpha=None, bg=None):
    """
    px : RGBA de l'image (bytearray), mask : 1 = garder (bytearray). alpha : opacité déjà calculée (0-255) à respecter
    à l'intérieur (pixels translucides), ou None. Renvoie un nouveau bytearray RGBA, fond transparent.
    """
    dist = _distances(mask, w, h, BAND)
    # Masque rogné : on retire les CHOKE premiers pixels intérieurs.
    core = bytearray(mask)
    for p, d in dist.items():
        if mask[p] and d <= CHOKE:
            core[p] = 0
    # Somme cumulée du masque rogné, pour le flou en carré.
    W1 = w + 1
    integ = array('i', [0]) * (W1 * (h + 1))
    for y in range(h):
        s = 0
        row, irow, prev = y * w, (y + 1) * W1, y * W1
        for x in range(w):
            s += core[row + x]
            integ[irow + x + 1] = integ[prev + x + 1] + s

    def box(x, y, r):
        x0, y0, x1, y1 = max(0, x - r), max(0, y - r), min(w, x + r + 1), min(h, y + r + 1)
        n = (x1 - x0) * (y1 - y0)
        return (integ[y1 * W1 + x1] - integ[y0 * W1 + x1] - integ[y1 * W1 + x0] + integ[y0 * W1 + x0]) / n

    # Pixels du bord teintés par le fond : proches de sa couleur. Ils perdent de l'opacité et prennent la couleur
    # saine la plus proche.
    # Le seuil baisse avec la profondeur : tout contre le bord, un pixel même assez loin du fond en est teinté (reflet
    # jaune de la roche) ; plus loin, seul ce qui est presque de la couleur du fond l'est (la mousse jaune-vert reste).
    def spill(p):
        if bg is None or not mask[p]:
            return 0.0
        o = p * 4
        d = max(abs(px[o] - bg[0]), abs(px[o + 1] - bg[1]), abs(px[o + 2] - bg[2]))
        limit = SPILL - (SPILL - 45) * min(1.0, max(0, dist[p] - 4) / (BAND - 4))
        return 0.0 if d >= limit else 1.0 - max(0.0, d - 25) / max(1.0, limit - 25)

    tainted = {p: spill(p) for p, d in dist.items()}
    # Couleur saine la plus proche : propagation depuis les pixels intérieurs gardés tels quels.
    keep = lambda p: mask[p] and dist[p] > CHOKE + 1 and tainted[p] == 0
    color = {}
    q = deque()
    for p in dist:
        if keep(p) or (mask[p] and dist[p] == BAND):
            color[p] = p
            q.append(p)
    while q:
        p = q.popleft()
        x, y = p % w, p // w
        for n in (p - 1 if x > 0 else -1, p + 1 if x < w - 1 else -1, p - w if y > 0 else -1, p + w if y < h - 1 else -1):
            if n >= 0 and n in dist and n not in color:
                color[n] = color[p]
                q.append(n)

    out = bytearray(w * h * 4)
    for p in range(w * h):
        if mask[p] and p not in dist:
            o = p * 4
            out[o:o + 3] = px[o:o + 3]
            out[o + 3] = alpha[p] if alpha else 255
    for p, d in dist.items():
        x, y = p % w, p // w
        b = box(x, y, BLUR)
        # Rampe autour de 0,5 : bord net mais sans marches.
        a = min(1.0, max(0.0, (b - 0.5) * 1.6 + 0.5))
        a = a * a * (3 - 2 * a) * (1 - 0.85 * tainted[p])
        if a <= 0.02:
            continue
        src = p if keep(p) else color.get(p, p)
        o, s = p * 4, src * 4
        out[o:o + 3] = px[s:s + 3]
        inner = (alpha[src] if alpha else 255) / 255
        out[o + 3] = round(255 * a * inner)
    return out
