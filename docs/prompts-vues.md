# Quatre vues : plateaux et décors

Le bouton **⟲ Tourner** (touche **R**, **Maj+R** dans l'autre sens) fait tourner le plateau d'un quart de tour. Sans
images en plus, le jeu se débrouille : le sol tourne, mais la bordure, l'épaisseur, le socle et les décors restent vus
de face. Ce document liste tout ce qu'il faut générer pour que chaque vue soit vraiment peinte, et dans quel ordre.

Le jeu prend chaque image dès qu'elle est installée, sans rien changer au code : on peut avancer arène par arène,
décor par décor.

## Ordre de travail conseillé

1. **Définition** : refaire en haute définition les plateaux de face trop petits (§ 1). Ils servent ensuite de
   référence aux autres vues : autant partir d'une bonne image.
2. **Décors** : une planche par décor, qui donne d'un coup **le nouveau style** (plus simple, comme les héros) et
   **les 4 vues** (§ 3).
3. **Plateaux** : les vues 90, 180 et 270 de chaque arène (§ 4).

Pour chaque image : me l'envoyer, je la découpe, je l'installe et je vérifie en jeu (commandes en fin de section).

---

## 1. Définition : viser le zoom 200 %

À 100 % de zoom sur un écran de 1440 px, la grille fait environ 1 100 px de large ; sur un écran de 1920 px, environ
1 500 px. Pour rester net à 200 %, **la grille peinte doit faire au moins 3 000 px de large**, soit une image d'environ
**3 300 à 3 600 px**.

| Plateau | Largeur de la grille peinte aujourd'hui | Net jusqu'à |
|---|---|---|
| Aire des augures (`scribs`) | 1 075 px | ~ 90 % |
| Ruche d'ambre (`hexapoda`) | 1 000 px | ~ 90 % |
| Mines de mithril (`nain`) | 1 150 px | ~ 100 % |
| Atelier, étage 0 (`gnome/plateau`) | 2 080 px (image de 1 360 px agrandie) | ~ 100 % |
| Les autres | 1 780 à 2 900 px, mais agrandis ×2 au découpage | ~ 120 % |

Les images « agrandies ×2 » ont plus de pixels, mais pas plus de détails : `plateau-sheet.py` les agrandit pour lisser
le contour. Pour gagner vraiment en netteté, il faut des détails nouveaux :

- **Générer plus grand** : choisir la plus haute définition proposée par le générateur (2K ou 4K). Ajouter au prompt
  la ligne de qualité ci-dessous.
- **Sinon, agrandir avec une IA d'agrandissement** (bouton « Upscale » du générateur, ou un logiciel comme Upscayl) en
  ×2 ou ×4, **avant** de m'envoyer l'image : elle invente les détails fins, contrairement à un simple agrandissement.
  Garder le fond magenta tel quel.
- Je découpe alors avec `--x1` (pas d'agrandissement en plus).

Ligne de qualité, à ajouter à la fin de **tous** les prompts de plateau :

```text
Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise.
```

À savoir : quatre vues en 4K, c'est quatre grosses images. Le jeu ne charge que celle de la vue affichée.

---

## 2. Le style commun : décors ≈ héros

Les décors actuels sont souvent **plus détaillés** que les héros et que le sol : beaucoup de petits motifs, de reflets
dorés et de textures fines (statue et gisement des Mines, machine de l'Atelier, mausolée de l'Ossuaire). Sur le
plateau, à la taille d'une case, ces détails deviennent du bruit, et les héros, plus simples, paraissent pâles à côté.
La règle pour tous les nouveaux décors : **la même densité de détails que les héros**.

Bloc de style, à placer dans **tous** les prompts de décors :

```text
Style: exactly the rendering of the attached hero image — stylised hand-painted 3D game art with chunky, simple,
readable shapes; a strong clear silhouette; big flat planes of colour with soft painted shading; only a few large
details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments; the same saturation,
the same soft outline and the same warm light from the upper left as the hero. It must read clearly when it is only
80 px tall on a game board.
```

---

## 3. Décors en 4 vues

### Le gabarit d'une case

`docs/gabarits/decor-1x1-vues.png` (et `decor-2x2-vues.png` pour un décor de 2 × 2 cases) : 4 colonnes, et dans chacune
l'**emprise exacte** du décor au sol (le losange vert, à l'angle exact du plateau) et le **volume** où le dessiner (la
boîte en pointillés). Le générateur pose le décor pile sur la case, sous le bon angle, à la même taille dans les
4 vues. Le vert est retiré à la découpe, comme le fond magenta.

Ordre des colonnes, qui est celui des vues du jeu :

1. **de face** (vue 0) ;
2. **tourné d'un quart de tour**, face vers la **gauche** de l'image (vue 90) ;
3. **de dos** (vue 180) ;
4. face vers la **droite** de l'image (vue 270).

### Ce qu'il faut pour chaque décor

- **Rond** : il se ressemble sous tous les angles. Aucune vue à faire ; seulement la refonte de style si besoin.
- **Symétrique** : sa gauche et sa droite se répondent. Les colonnes 2 et 3 suffisent ; le jeu fait la 4 en miroir de
  la 2. Laisser la colonne 4 vide est permis.
- **Asymétrique** : les 4 colonnes.

| Arène | Décor (image) | Taille | Type | Priorité |
|---|---|---|---|---|
| Mines | statue | 1×1 | symétrique | haute |
| Mines | colosse | 2×2 | symétrique | haute |
| Mines | gisement | 1×1 | rond | style seulement |
| Mines | decor-chariot, decor-outils | 1×1 | asymétrique | basse |
| Désert | tipi | 1×1 | symétrique (entrée devant) | haute |
| Désert | totem | 1×1 | symétrique | haute |
| Désert | rocher, decor-cactus | 1×1 | rond | — |
| Désert | decor-squelette | 1×1 | asymétrique | basse |
| Lac givré | rune, epave | 1×1, 2×2 | asymétrique | voir note |
| Lac givré | monticule, glace, decor-glacons, decor-neige | 1×1 | rond | — |
| Clairière (× 4 saisons) | statue | 1×1 | symétrique | haute |
| Clairière (× 4 saisons) | arbre, buisson, colonne | 1×1 | rond | style seulement |
| Atelier | machine, tuyaux | 1×1 | asymétrique | haute |
| Atelier | poteau | 1×1 | symétrique | moyenne |
| Atelier | decor-rouages, decor-boulons | 1×1 | rond | — |
| Terres de lave | pics | 1×1 | rond (dalle) | — |
| Terres de lave | decor-os | 1×1 | asymétrique | basse |
| Marécage | souche | 1×1 | asymétrique | moyenne |
| Marécage | algue, corail, decor-nenuphar, decor-coquillage | 1×1 | rond | — |
| Aire des augures | menhir | 1×1 | symétrique | haute |
| Aire des augures | nid | 2×2 | rond | style seulement |
| Aire des augures | ossements, decor-plumes, decor-crane | 1×1 | asymétrique | basse |
| Ossuaire | mausolee | 2×2 | symétrique | haute |
| Ossuaire | decor-ossements, decor-bougies | 1×1 | rond | — |
| Ruche d'ambre | obelisque | 1×1 | symétrique | haute |
| Ruche d'ambre | ruche | 2×2 | symétrique | haute |
| Ruche d'ambre | cocon, decor-lanterne | 1×1 | rond | — |
| Ruche d'ambre | decor-mue | 1×1 | asymétrique | basse |

Note : les décors posés « à plat » sur leur case (rune et épave du Lac givré, pics des Terres de lave) gardent pour
l'instant leur image de face dans toutes les vues ; je les brancherai quand leurs vues existeront.

Pour la Clairière, chaque saison a son image (`statue-ete`, `statue-automne`…) : une planche par saison.

### Prompt d'une planche de décor

Joindre **trois images, dans cet ordre** :

1. le gabarit (`docs/gabarits/decor-1x1-vues.png` ou `decor-2x2-vues.png`) ;
2. le décor actuel (`src/assets/tiles/<arène>/<image>.png`), pour ce qu'il représente ;
3. un héros de la faction de l'arène (`src/assets/heroes/<faction>/<héros>-se.png`), pour le style.

Remplacer `<DÉCOR>` par une courte description du décor, en anglais (par exemple : *a seated dwarf king statue on a
square stone plinth*).

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: <DÉCOR>, the object shown in the
SECOND attached image, drawn 4 times on the FIRST attached image, which is an exact layout guide.

The guide: 4 columns on a magenta background. In each column, the solid green diamond is the exact footprint of the
object on the ground, seen from the isometric game camera (2:1 diamond), and the dotted green box is the volume it
may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays inside the box, and
it has exactly the same size and the same height in the 4 columns. Paint over the green: no green must remain
visible, and the background stays plain flat magenta (#FF00FF) everywhere else.

The 4 columns show the same object turning on the spot, the camera never moves (same isometric angle from above):
1) front view: the object faces the viewer, as in the second image;
2) the object turned a quarter turn, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style: exactly the rendering of the third attached image (a hero of the same game) — stylised hand-painted 3D game
art with chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour with soft painted
shading; only a few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated
ornaments; the same saturation, the same soft outline and the same warm light from the upper left as the hero. It
must read clearly when it is only 80 px tall on a game board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available.
```

Pour un décor **symétrique**, on peut ajouter : *« Column 4 may stay empty. »* ; pour un décor **rond** qui ne change
que de style, demander seulement la colonne 1 : *« Fill only column 1; leave columns 2, 3 and 4 empty. »*

Installation (je m'en charge) : `--face` remplace aussi l'image de face par celle de la colonne 1 (nouveau style),
à la même taille en jeu ; l'ancienne est archivée.

```bash
python3 scripts/vues-sheet.py --face <planche> <arène> <image>
```

---

## 4. Plateaux en 4 vues

Chaque plateau (et chaque variante : saisons de la Clairière, niveau bas du Marécage, étages de l'Atelier) a besoin
de 3 images de plus : `-90`, `-180` et `-270`. Soit **51 images** en tout :

| Arène | Plateaux | Images |
|---|---|---|
| Mines, Désert, Lac givré, Terres de lave, Aire des augures, Ossuaire, Ruche d'ambre | 1 chacune | 7 × 3 = 21 |
| Clairière des saisons | printemps, été, automne, hiver | 4 × 3 = 12 |
| Atelier à vapeur | étages 0 à 3 | 4 × 3 = 12 |
| Marécage des profondeurs | surface, niveau bas | 2 × 3 = 6 |

### Les gabarits (déjà générés)

Dans `docs/gabarits/`, pour chaque vue : les cases tournées comme dans le jeu, et la forme du plateau vue sous ce
nouvel angle (un hexagone tourné d'un quart de tour a sa pointe en haut et ses flancs verticaux).

| Arène | Gabarits | Commande (pour moi) |
|---|---|---|
| Mines | `plateau-nain-{90,180,270}.png` | `--hexagone --vue=… nain` |
| Désert | `plateau-kawap-{90,180,270}-extension-sol.png` | `--extension --sol --vue=… kawap` |
| Lac givré | `plateau-devian-{90,180,270}-extension.png` | `--extension --bordure=3 --vue=… devian` |
| Clairière | `plateau-elfe-{90,180,270}-extension-sol.png` | `--sol --extension --bordure=0.6 --vue=… elfe` |
| Atelier | `atelier-etage-{0,1,2,3}-{90,180,270}.png` | `node scripts/atelier-maquette.mjs <étage> <vue>` |
| Terres de lave | `plateau-drakko-{90,180,270}-sol.png` | `--sol --vue=… drakko` |
| Marécage | `plateau-nalga-{90,180,270}-sans-socle.png` | `--sans-socle --vue=… nalga` |
| Aire des augures | `plateau-scribs-{90,180,270}-ebauche.png` | `--ebauche --vue=… scribs` |
| Ossuaire | `plateau-necro-{90,180,270}-extension.png` | `--extension --vue=… necro` |
| Ruche d'ambre | `plateau-hexapoda-{90,180,270}.png` | `--hexagone --vue=… hexapoda` |

(Commande complète : `node scripts/plateau-gabarit.mjs <options> <arène>`.)

### Prompt d'une vue de plateau

Joindre **deux images, dans cet ordre** :

1. le gabarit de la vue ;
2. le plateau de face actuel (`src/assets/tiles/<arène>/plateau.webp`, ou la variante : `plateau-ete.webp`,
   `plateau-bas.webp`, `plateau-etage-2.webp`…).

Remplacer `<SENS>` selon la vue :

- vue **90** : *a quarter turn to the right around the island: the side that was on the RIGHT of the reference
  image is now in front*
- vue **180** : *half a turn around the island: the side that was at the BACK of the reference image is now in front*
- vue **270** : *a quarter turn to the left around the island: the side that was on the LEFT of the reference image
  is now in front*

```text
This is the SAME floating island arena as the second attached image, seen after the camera walked <SENS>.
Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view: keep its geometry
exactly (same image framing, same position, outline and isometric angle of the top, same thickness edge, same
overall shape of the mass below). Do not copy the outline, framing or angle of the second image: it is a reference
for materials, colours, ground texture, details and style only, so both images clearly show the same place.

The flat top surface of the playing grid is one continuous ground, exactly like the reference (no tiles, no grid
lines: the game draws its own grid on top), flat and clearly walkable, evenly lit, with nothing standing on it and
no characters. Coloured cells of the guide are instructions, not colours to keep: paint each marked detail of the
reference on its marked cell, flat on the ground; grey checker cells are plain ground; no colour of the guide must
remain visible. Areas outside the grid (rim, walls, non-walkable ground) keep the same materials as the reference.
The side faces of the thickness and the rock mass below now show OTHER sides of the island than the reference:
paint them in the same style, with new but matching details.
Light still comes from the upper left of the image. Keep the pure magenta (#FF00FF) background flat and untouched
everywhere outside the island, with no shadow, glow, dust or sparks on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise.
```

Si le générateur reprend la forme de la référence au lieu du gabarit (c'est arrivé pour les Mines), refaire en ne
joignant **que le gabarit** et en décrivant les matières en mots, avec le prompt de l'arène (`prompts-arenes.md`,
`prompts-atelier.md`).

Installation (je m'en charge) : le nom suit la variante (`--nom=plateau-ete`, `--nom=plateau-bas`,
`--nom=plateau-etage-2`) et la vue.

```bash
python3 scripts/plateau-sheet.py --vue=90 [--nom=plateau-ete] [--x1] <image> <arène>
```

Si le sol peint ne tombe pas pile sur la grille, je le redresse (`scripts/croix-coins.py`, `scripts/croix-redresse.py`),
comme pour les Mines et l'ancienne bibliothèque.

---

## Récapitulatif des fichiers attendus

- `src/assets/tiles/<arène>/plateau-{90,180,270}.webp` (et `plateau-ete-90.webp`, `plateau-bas-180.webp`,
  `plateau-etage-2-270.webp`…) avec leur `.json` : écrits par `plateau-sheet.py`.
- `src/assets/tiles/<arène>/<décor>-{90,180,270}.png` : écrits par `vues-sheet.py`. Il manque la vue 270 ? Le jeu
  utilise la 90 en miroir (et inversement).
- Les héros n'ont besoin de rien : leurs images de face et de dos, et leurs miroirs, couvrent déjà les 4 vues.
