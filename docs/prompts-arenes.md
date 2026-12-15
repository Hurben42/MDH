# Génération des arènes (décor, tuiles, tuiles animées)

Il y a **une arène par faction** (`src/engine/maps.js`), tirée au sort en début de partie parmi les huit, quelles que
soient les factions des deux joueurs. Pour essayer une arène précise : `http://localhost:5173/?arene=devian`.

Tant qu'une image manque, le jeu dessine l'élément à la main aux couleurs de l'arène : on peut donc générer les
arènes une par une. Chaque arène demande **deux images** :

1. **La planche de tuiles** : 3 sols, les obstacles, les petits décors.
2. **La planche de tuiles animées** : une ligne par tuile, 5 images par ligne. Joindre la planche de l'étape 1.

Derrière le plateau, le jeu met un dégradé sobre aux couleurs de l'arène. Le vide au-dessus du plateau est comblé par
l'**extension** du plateau peint lui-même (voir « Extension du plateau » à la fin). Les anciens prompts « Décor » plus
bas ne servent plus que de référence d'ambiance.

Conseil : générer d'abord **une seule arène complète** (le Lac givré, par exemple) et me l'envoyer ; j'ajusterai les
prompts des autres selon ce que le générateur aura respecté.

## Ce que le jeu fait tout seul

- **Sol** : `floor-3` est le sol courant, `floor-2` le cœur des taches, `floor-1` leur bord. Un sol trop chargé
  peut être éteint par le thème (`floorTone` : désaturé, assombri), comme dans les mines et l'atelier.
- **Obstacles** : bloquent le passage et la vue. Un grand décor (colosse, épave) occupe 2 × 2 cases.
- **Petits décors** (`decor-…`) : posés au hasard sur les cases libres, sans effet de jeu.
- **Tuiles animées** (`anim-…`) : une classe à part, déclarée dans `animated` de chaque thème
  (`src/ui/arenaThemes.js`). Elles sont posées sur certaines cases du sol (ou sur un obstacle : flammes de l'arbre,
  éclat du gisement, vapeur de la machine) et s'animent chacune à son rythme.
- **Ambiance** : particules sur tout l'écran (neige, braises, sable, pétales…) et **nappe passagère** (brouillard
  givrant, vapeur, gaz des marais) qui apparaît quelques secondes sur une zone, s'efface, puis revient ailleurs.
  Ces deux effets sont dessinés par le jeu : aucune image à générer.

## Tracé des arènes

| Arène | Faction | Bloquants | Disposition | Déploiement |
| --- | --- | --- | --- | --- |
| Mines de mithril | Nains | 5 | statue colossale au centre (4 cases), deux statues, deux gisements | équerre |
| Désert aride | Kawaps | 4 | deux tipis, deux totems, plateau très ouvert | bord |
| Lac givré | Dévians | 9 | épave au centre (4 cases), deux congères en L autour d'une pierre runique, deux blocs de glace | coins |
| Clairière des anciens | Elfes | 10 | deux ruines en U (arbre, colonne, statue, colonne, arbre) | coins |
| Atelier à vapeur | Gnomes | 10 | deux piles de caisses en L, deux machines au centre, deux lampadaires | postes |
| Terres de lave | Drakko | 7 | cinq plateformes de 5 × 5 (le 5 d'un dé), passerelles fixes, pics du centre levés un tour sur deux, portes vers le coin d'en face | lave |
| Marécage des profondeurs | Nalga | 6 | deux algues, deux coraux, deux souches au centre | postes |
| Aire des augures | Scribs | 12 | cinq pitons au-dessus des nuages, reliés par quatre passerelles de 3 cases de large et deux ponts courts ; Grand nid au centre (4 cases), quatre pierres levées autour, deux perchoirs à l'entrée des camps, deux tas d'os (bas : infranchissables, mais ils ne coupent pas la ligne de vue) | aire (tout son camp) |

Déploiement (`DEPLOYMENTS` dans `src/engine/maps.js`), le joueur 2 ayant toujours le reflet de la zone du joueur 1 :

- **bord** : une bande le long de son bord, élargie d'une case en haut et terminée en bas par un crochet vers le camp adverse (20 cases) ;
- **coins** : ses deux coins, 3 × 3 cases chacun, et un H couché au milieu de son bord (27 cases) ;
- **postes** : trois postes dessinés case par case (`POSTES`), **un seul héros par poste** : un dans chaque coin de son bord (10 cases) et un au milieu (6 cases : une file de 4 vers le camp adverse, épaulée de 2 cases) ;
- **équerre** : un pavé de 5 × 5 dans un coin, moins les deux cases qu'occupe un décor (pile de livres, gisement), prolongé de 2 cases le long de son bord (25 cases).

Les dispositions sont dessinées case par case dans `DEPLOYMENTS` (une chaîne par rangée).

---

## Mines de mithril (Nains) : `nain`

**Intégrée.** Les trois images sont sorties conformes du premier coup (grille, angle, fond, 2 × 2 cases du colosse).
Réglages faits à l'intégration, à garder en tête pour les autres arènes :

- le sol `floor-1` (veines lumineuses) est très voyant : ses taches ont été réduites (`floorMix` du thème) ;
- la ligne « éclat » a été dessinée comme un cristal entier, pas comme un simple éclat : elle sert de petit cristal
  posé au sol, et l'éclat du gisement reste dessiné par le jeu.
### 1. Décor

```text
Wide 16:9 landscape background illustration for a fantasy tactics video game, in exactly the same hand-painted style
as the reference image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.
Scene: a vast dwarven mine hall carved in warm brown rock, veins of mithril glowing pale blue-white in the walls, wooden beams, rails, hanging lanterns with warm golden light, gold and gemstones glinting.
Palette: warm brown and grey rock, pale blue-white mithril glow, rich gold, warm lantern light.
Composition: a large empty flat area of ground fills the centre and the lower middle of the image, evenly lit and
free of objects (a game board will be placed on it); the scenery stands behind it and frames it on the left and
right; the bottom corners hold only small dark foreground details that do not cover the centre.
No characters, no creatures, no text, no signature, no watermark, no frame.
```

### 2. Planche de tuiles

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/nain floor-1 floor-2 floor-3 statue gisement colosse decor-outils decor-chariot
```

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same hand-painted style, palette and mood
as the reference background image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left; consistent scale and camera angle.
Palette: warm brown and grey rock, pale blue-white mithril glow, rich gold, warm lantern light.
Image format: landscape with a 3:2 aspect ratio. All assets are separate, evenly spaced in a clean grid with generous
empty space between them, nothing overlapping.

Row 1, three floor tiles, each a thin square slab in true 2:1 isometric projection (the top face is a diamond exactly
twice as wide as it is tall; the two front side faces show a thin edge, about one tenth of the tile width), all three
exactly the same size and orientation so they tile seamlessly together:
1) worn stone mine floor with a few thin veins of pale blue-white mithril running through the cracks,
2) rough dark rock split by one wide vein of glowing pale blue-white mithril crystals,
3) plain worn grey-brown stone mine floor, dusty, with a little gravel.

Row 2, 3 obstacles, each standing on an area the size of one floor tile unless stated otherwise, same
isometric angle, with no floor tile under them:
4) a majestic stone statue of a dwarf king holding a hammer, banded with gold and set with gemstones, on a square plinth, about two tiles tall,
5) a rocky outcrop bristling with pale blue-white mithril crystals, about one tile tall,
6) a gigantic stone and gold statue of a dwarf ancestor in armor, on a wide square plinth; this one is drawn twice as wide as the others (its base covers a square of 2 by 2 tiles) and about four tiles tall.

Row 3, 2 small ground decorations, each much smaller than a floor tile:
7) a miner pickaxe, a shovel and a small lantern lying on the ground,
8) a small wooden mine cart tipped on its side, spilling a little ore.

On a plain flat solid magenta (#FF00FF) background, no ground plane around the assets, no cast shadows on the background,
no text, no labels, no numbers, no signature, no watermark, no frame.
```

### 3. Planche de tuiles animées

```bash
python3 scripts/fx-sheet.py --tuiles nain <planche> 5 anim-mithril anim-eclat
```

```text
Animation sprite sheet for a fantasy tactics board game: 2 small animated ground details, five animation frames each, in
exactly the same hand-painted style and palette as the reference asset sheet: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape. Each row is one detail; its
five columns are the five steps of the same animation, from left to right.

Camera: the same 3/4 view from above as an isometric game board. Each detail lies on flat ground and is small, about
half as wide as a floor tile; a round shape on the ground is drawn as a flat ellipse twice as wide as it is tall. The
detail is drawn at exactly the same place, the same size and the same angle in the five cells of its row: only what
is described changes from one frame to the next. Do not draw any floor tile under it.

ROW 1, a thin vein of mithril in the ground that glints:
1) A short thin pale blue-white mithril vein, dull.
2) The same vein, a small white glint at one end.
3) The vein bright, a four-pointed white sparkle in its middle.
4) The sparkle smaller, at the other end.
5) The vein dull again with one tiny spark.

ROW 2, a sparkle on a mithril crystal:
1) A tiny white dot.
2) A small four-pointed white star.
3) A large bright four-pointed white and pale blue star with small rays.
4) The star smaller.
5) Two tiny white dots.

Opaque shapes with clean edges: no soft glow, no halo, no blur, no transparency. No character, no scenery, no cast
shadow. Wide empty gaps between the cells; nothing touches or crosses into another cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no frame,
no watermark.
```

---

## Désert aride (Kawaps) : `kawap`

**Intégrée.** Les trois images sont conformes. Le tourbillon de sable n'est dessiné que pendant son animation
(`idle: false`) : rien ne reste au sol entre deux passages.
### 1. Décor

```text
Wide 16:9 landscape background illustration for a fantasy tactics video game, in exactly the same hand-painted style
as the reference image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.
Scene: an arid desert at the end of the afternoon, rolling sand dunes, cracked dry earth, a few painted hide tents and carved totem poles in the distance, bleached bones, heat haze, a huge warm sky.
Palette: warm sand yellow and ochre, sun-baked orange, bleached bone white, touches of turquoise and red paint.
Composition: a large empty flat area of ground fills the centre and the lower middle of the image, evenly lit and
free of objects (a game board will be placed on it); the scenery stands behind it and frames it on the left and
right; the bottom corners hold only small dark foreground details that do not cover the centre.
No characters, no creatures, no text, no signature, no watermark, no frame.
```

### 2. Planche de tuiles

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/kawap floor-1 floor-2 floor-3 tipi totem decor-squelette decor-cactus
```

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same hand-painted style, palette and mood
as the reference background image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left; consistent scale and camera angle.
Palette: warm sand yellow and ochre, sun-baked orange, bleached bone white, touches of turquoise and red paint.
Image format: landscape with a 3:2 aspect ratio. All assets are separate, evenly spaced in a clean grid with generous
empty space between them, nothing overlapping.

Row 1, three floor tiles, each a thin square slab in true 2:1 isometric projection (the top face is a diamond exactly
twice as wide as it is tall; the two front side faces show a thin edge, about one tenth of the tile width), all three
exactly the same size and orientation so they tile seamlessly together:
1) sand with small wind ripples and a few pebbles,
2) soft dune sand with deep curved wind ripples,
3) flat packed sand over cracked dry earth.

Row 2, 2 obstacles, each standing on an area the size of one floor tile unless stated otherwise, same
isometric angle, with no floor tile under them:
4) a tall conical tent of painted hides on wooden poles, decorated with red and turquoise patterns and feathers, about two tiles tall,
5) a tall carved and painted wooden totem pole with animal faces and wings at the top, about two tiles tall.

Row 3, 2 small ground decorations, each much smaller than a floor tile:
6) the bleached skeleton of a dead camel half buried in the sand, low on the ground,
7) a small cactus with a dry bush.

On a plain flat solid magenta (#FF00FF) background, no ground plane around the assets, no cast shadows on the background,
no text, no labels, no numbers, no signature, no watermark, no frame.
```

### 3. Planche de tuiles animées

```bash
python3 scripts/fx-sheet.py --tuiles kawap <planche> 5 anim-sable
```

```text
Animation sprite sheet for a fantasy tactics board game: 1 small animated ground detail, five animation frames each, in
exactly the same hand-painted style and palette as the reference asset sheet: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.

Layout: a strict grid of 1 row and 5 columns of equal cells. Image format: landscape. Each row is one detail; its
five columns are the five steps of the same animation, from left to right.

Camera: the same 3/4 view from above as an isometric game board. Each detail lies on flat ground and is small, about
half as wide as a floor tile; a round shape on the ground is drawn as a flat ellipse twice as wide as it is tall. The
detail is drawn at exactly the same place, the same size and the same angle in the five cells of its row: only what
is described changes from one frame to the next. Do not draw any floor tile under it.

ROW 1, a small swirl of sand lifted by the wind:
1) A few grains of sand lifted from the ground.
2) A small low curl of sand.
3) A small whirl of sand about half a tile wide, with a few grains flying.
4) The whirl breaking into two thin curls.
5) A few grains falling back.

Opaque shapes with clean edges: no soft glow, no halo, no blur, no transparency. No character, no scenery, no cast
shadow. Wide empty gaps between the cells; nothing touches or crosses into another cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no frame,
no watermark.
```

---

## Lac givré (Dévians) : `devian`

**Intégrée.** Les trois images sont conformes. Deux retouches au découpage : `slice-sheet.py` a mal ordonné la
rangée des obstacles (hauteurs très différentes), les fichiers monticule / glace / rune / epave ont été renommés à
la main ; et les cases de la planche animée étant inégales, `fx-sheet.py --tuiles` cale désormais chaque image sur
le pied de l'objet.
### 1. Décor

```text
Wide 16:9 landscape background illustration for a fantasy tactics video game, in exactly the same hand-painted style
as the reference image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.
Scene: a frozen northern lake under a cold pale sky, snow drifts, blocks of blue ice, standing stones carved with Norse runes, the wreck of a longship caught in the ice, dark pine forest and mountains far away, light snowfall.
Palette: white snow, pale and deep ice blue, cold grey stone, dark weathered wood.
Composition: a large empty flat area of ground fills the centre and the lower middle of the image, evenly lit and
free of objects (a game board will be placed on it); the scenery stands behind it and frames it on the left and
right; the bottom corners hold only small dark foreground details that do not cover the centre.
No characters, no creatures, no text, no signature, no watermark, no frame.
```

### 2. Planche de tuiles

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/devian floor-1 floor-2 floor-3 monticule glace rune epave decor-neige decor-glacons
```

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same hand-painted style, palette and mood
as the reference background image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left; consistent scale and camera angle.
Palette: white snow, pale and deep ice blue, cold grey stone, dark weathered wood.
Image format: landscape with a 3:2 aspect ratio. All assets are separate, evenly spaced in a clean grid with generous
empty space between them, nothing overlapping.

Row 1, three floor tiles, each a thin square slab in true 2:1 isometric projection (the top face is a diamond exactly
twice as wide as it is tall; the two front side faces show a thin edge, about one tenth of the tile width), all three
exactly the same size and orientation so they tile seamlessly together:
1) packed snow with patches of blue ice showing through,
2) smooth frozen lake ice, deep blue, with white cracks and small trapped air bubbles,
3) plain packed white snow with soft footprints of wind.

Row 2, 4 obstacles, each standing on an area the size of one floor tile unless stated otherwise, same
isometric angle, with no floor tile under them:
4) a tall rounded snowdrift, about one tile tall,
5) a big block of clear blue ice with sharp facets, about one and a half tiles tall,
6) a tall grey standing stone carved with glowing pale blue Norse runes, snow on its top, about two tiles tall,
7) the wreck of a wooden Viking longship with a carved dragon prow and a broken mast, caught in the ice and covered with snow; this one is drawn twice as wide as the others (its base covers a square of 2 by 2 tiles) and about three tiles tall.

Row 3, 2 small ground decorations, each much smaller than a floor tile:
8) a small pile of snow with two dry twigs,
9) a few small shards of ice.

On a plain flat solid magenta (#FF00FF) background, no ground plane around the assets, no cast shadows on the background,
no text, no labels, no numbers, no signature, no watermark, no frame.
```

### 3. Planche de tuiles animées

```bash
python3 scripts/fx-sheet.py --tuiles devian <planche> 5 anim-glace anim-bulle
```

```text
Animation sprite sheet for a fantasy tactics board game: 2 small animated ground details, five animation frames each, in
exactly the same hand-painted style and palette as the reference asset sheet: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape. Each row is one detail; its
five columns are the five steps of the same animation, from left to right.

Camera: the same 3/4 view from above as an isometric game board. Each detail lies on flat ground and is small, about
half as wide as a floor tile; a round shape on the ground is drawn as a flat ellipse twice as wide as it is tall. The
detail is drawn at exactly the same place, the same size and the same angle in the five cells of its row: only what
is described changes from one frame to the next. Do not draw any floor tile under it.

ROW 1, a puddle of ice that cracks:
1) A flat oval puddle of smooth blue ice, intact.
2) The same puddle with one thin white crack starting from its centre.
3) The same puddle with cracks spreading in a star.
4) The same puddle fully cracked, two small shards of ice popping up.
5) The same puddle with its cracks, the shards fallen flat.

ROW 2, a hole in the ice where a bubble surfaces:
1) A small round hole in the ice with dark blue water, calm.
2) The same hole, a small bubble rising under the surface.
3) The same hole, a big round bubble swelling at the surface.
4) The same hole, the bubble bursting in small drops.
5) The same hole, one ripple ring on the water.

Opaque shapes with clean edges: no soft glow, no halo, no blur, no transparency. No character, no scenery, no cast
shadow. Wide empty gaps between the cells; nothing touches or crosses into another cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no frame,
no watermark.
```

---

## Clairière des anciens (Elfes) : `elfe`

**Intégrée.** Les trois images sont conformes. La touffe de fleurs au papillon (`anim-fleurs`) est semée sur
n'importe quelle case, pas seulement sur les parterres fleuris.
### 1. Décor

```text
Wide 16:9 landscape background illustration for a fantasy tactics video game, in exactly the same hand-painted style
as the reference image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.
Scene: a sunny forest glade, very floral and pastoral, tall trees, meadows of wild flowers, white marble columns and ancient statues of heroes overgrown with moss and ivy, soft golden light through the leaves.
Palette: fresh greens, white marble, soft pink, yellow and blue flowers, golden light.
Composition: a large empty flat area of ground fills the centre and the lower middle of the image, evenly lit and
free of objects (a game board will be placed on it); the scenery stands behind it and frames it on the left and
right; the bottom corners hold only small dark foreground details that do not cover the centre.
No characters, no creatures, no text, no signature, no watermark, no frame.
```

### 2. Planche de tuiles

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/elfe floor-1 floor-2 floor-3 arbre colonne statue decor-fleurs decor-champignons
```

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same hand-painted style, palette and mood
as the reference background image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left; consistent scale and camera angle.
Palette: fresh greens, white marble, soft pink, yellow and blue flowers, golden light.
Image format: landscape with a 3:2 aspect ratio. All assets are separate, evenly spaced in a clean grid with generous
empty space between them, nothing overlapping.

Row 1, three floor tiles, each a thin square slab in true 2:1 isometric projection (the top face is a diamond exactly
twice as wide as it is tall; the two front side faces show a thin edge, about one tenth of the tile width), all three
exactly the same size and orientation so they tile seamlessly together:
1) short green grass with a few small wild flowers,
2) a dense meadow of pink, yellow and blue wild flowers,
3) plain short green grass with clover.

Row 2, 3 obstacles, each standing on an area the size of one floor tile unless stated otherwise, same
isometric angle, with no floor tile under them:
4) a tall leafy tree with a thick trunk and flowers at its foot, about two tiles tall,
5) a white marble column, cracked, wrapped in ivy and moss, about two tiles tall,
6) an ancient white marble statue of an elven hero holding a bow, covered with patches of moss, on a round plinth, about two tiles tall.

Row 3, 2 small ground decorations, each much smaller than a floor tile:
7) a small bunch of wild flowers,
8) three small mushrooms on a mossy stone.

On a plain flat solid magenta (#FF00FF) background, no ground plane around the assets, no cast shadows on the background,
no text, no labels, no numbers, no signature, no watermark, no frame.
```

### 3. Planche de tuiles animées

```bash
python3 scripts/fx-sheet.py --tuiles elfe <planche> 5 anim-fleurs
```

```text
Animation sprite sheet for a fantasy tactics board game: 1 small animated ground detail, five animation frames each, in
exactly the same hand-painted style and palette as the reference asset sheet: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.

Layout: a strict grid of 1 row and 5 columns of equal cells. Image format: landscape. Each row is one detail; its
five columns are the five steps of the same animation, from left to right.

Camera: the same 3/4 view from above as an isometric game board. Each detail lies on flat ground and is small, about
half as wide as a floor tile; a round shape on the ground is drawn as a flat ellipse twice as wide as it is tall. The
detail is drawn at exactly the same place, the same size and the same angle in the five cells of its row: only what
is described changes from one frame to the next. Do not draw any floor tile under it.

ROW 1, a tuft of flowers from which a butterfly takes off:
1) A small tuft of wild flowers with a yellow butterfly resting on it.
2) The same tuft, the butterfly opening its wings.
3) The same tuft, leaning in the breeze, the butterfly just above it.
4) The same tuft, the butterfly higher, two petals flying.
5) The same tuft, upright, the butterfly gone, one petal falling.

Opaque shapes with clean edges: no soft glow, no halo, no blur, no transparency. No character, no scenery, no cast
shadow. Wide empty gaps between the cells; nothing touches or crosses into another cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no frame,
no watermark.
```

---

## Atelier à vapeur (Gnomes) : `gnome`

> **Obsolète** (ancien plateau 15 × 15) : l'Atelier est maintenant la tour à monte-charge, voir [prompts-atelier.md](prompts-atelier.md).

**Intégrée.** Trois retouches à la main après le découpage, à refaire si les planches sont régénérées :
la fumée dessinée sur `machine.png` a été effacée (elle était figée) ; `anim-vapeur.png` a été rognée au-dessus du
tuyau pour ne garder que la fumée, que le jeu pose en boucle sur la cheminée de la machine ; et la fumée en fin de
dissipation, rosie par le fond magenta, a été reteintée en crème translucide sur les deux bandes. La grille qui
fume (`anim-grille`) se pose sur les dalles à grille (`floor-2`).
### 1. Décor

```text
Wide 16:9 landscape background illustration for a fantasy tactics video game, in exactly the same hand-painted style
as the reference image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.
Scene: a medieval steampunk workshop and foundry, brass pipes, big gears, boilers, chimneys, riveted metal, gas lamps, wooden crates, warm furnace light and drifting steam.
Palette: brass and copper, dark iron, worn cobblestone grey, warm amber lamp light, white steam.
Composition: a large empty flat area of ground fills the centre and the lower middle of the image, evenly lit and
free of objects (a game board will be placed on it); the scenery stands behind it and frames it on the left and
right; the bottom corners hold only small dark foreground details that do not cover the centre.
No characters, no creatures, no text, no signature, no watermark, no frame.
```

### 2. Planche de tuiles

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/gnome floor-1 floor-2 floor-3 poteau caisse machine decor-rouages decor-boulons
```

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same hand-painted style, palette and mood
as the reference background image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left; consistent scale and camera angle.
Palette: brass and copper, dark iron, worn cobblestone grey, warm amber lamp light, white steam.
Image format: landscape with a 3:2 aspect ratio. All assets are separate, evenly spaced in a clean grid with generous
empty space between them, nothing overlapping.

Row 1, three floor tiles, each a thin square slab in true 2:1 isometric projection (the top face is a diamond exactly
twice as wide as it is tall; the two front side faces show a thin edge, about one tenth of the tile width), all three
exactly the same size and orientation so they tile seamlessly together:
1) worn cobblestones with a brass pipe inlaid across the tile,
2) riveted iron plates with a round grate in the middle,
3) plain worn grey cobblestones with a little soot.

Row 2, 3 obstacles, each standing on an area the size of one floor tile unless stated otherwise, same
isometric angle, with no floor tile under them:
4) a tall cast-iron gas lamp post with brass pipes, a valve wheel and a glowing amber lantern, about two tiles tall,
5) a stack of sturdy wooden crates with iron corners and stamped gear marks, about one tile tall,
6) a bulky brass and iron steam machine with a boiler, gears, a pressure gauge and a short chimney, about one and a half tiles tall.

Row 3, 2 small ground decorations, each much smaller than a floor tile:
7) two brass gears and a wrench lying on the ground,
8) a few bolts, nuts and a small oil can.

On a plain flat solid magenta (#FF00FF) background, no ground plane around the assets, no cast shadows on the background,
no text, no labels, no numbers, no signature, no watermark, no frame.
```

### 3. Planche de tuiles animées

```bash
python3 scripts/fx-sheet.py --tuiles gnome <planche> 5 anim-grille anim-vapeur
```

```text
Animation sprite sheet for a fantasy tactics board game: 2 small animated ground details, five animation frames each, in
exactly the same hand-painted style and palette as the reference asset sheet: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape. Each row is one detail; its
five columns are the five steps of the same animation, from left to right.

Camera: the same 3/4 view from above as an isometric game board. Each detail lies on flat ground and is small, about
half as wide as a floor tile; a round shape on the ground is drawn as a flat ellipse twice as wide as it is tall. The
detail is drawn at exactly the same place, the same size and the same angle in the five cells of its row: only what
is described changes from one frame to the next. Do not draw any floor tile under it.

ROW 1, a floor grate that lets out a puff of steam:
1) A round iron grate, nothing coming out.
2) The same grate, a small white puff of steam coming out.
3) The same grate, a big tall white puff of steam.
4) The same grate, the puff higher and breaking apart.
5) The same grate, two small wisps of steam.

ROW 2, steam coming out of a chimney:
1) One small white puff.
2) Two white puffs, the first one higher.
3) Three white puffs rising in a column, the top one largest.
4) The puffs higher and spreading.
5) Two faint thin puffs.

Opaque shapes with clean edges: no soft glow, no halo, no blur, no transparency. No character, no scenery, no cast
shadow. Wide empty gaps between the cells; nothing touches or crosses into another cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no frame,
no watermark.
```

---

## Terres de lave (Drakko) : `drakko`

**Intégrée.** Planches conformes. Les tuiles de la bêta (rocher, plante, caisse, pousse) sont remplacées ; la carte
garde le tracé de la bêta, ses obstacles sont désormais typés (caisses, arbres, poteaux). La branche en feu
(`anim-flammes`) brûle en boucle au pied des arbres calcinés et, plus rarement, seule sur le sol.
Arène de la bêta, à régénérer : le décor existe déjà (`arena-drakko.webp`, à garder ou à refaire), les tuiles actuelles
restent en place tant que la nouvelle planche n'est pas intégrée (les obstacles changent de nom : je mettrai le thème à jour).
### 1. Décor

```text
Wide 16:9 landscape background illustration for a fantasy tactics video game, in exactly the same hand-painted style
as the reference image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.
Scene: volcanic lands, dusty flagstones split by glowing lava cracks, charred posts, burning trees, rusty iron crates, bones, a burning cave and jagged rocks under a dusky sky full of smoke and embers.
Palette: dusty warm grey-brown stone, glowing orange lava, charred black wood, rust, dusky purple shadows.
Composition: a large empty flat area of ground fills the centre and the lower middle of the image, evenly lit and
free of objects (a game board will be placed on it); the scenery stands behind it and frames it on the left and
right; the bottom corners hold only small dark foreground details that do not cover the centre.
No characters, no creatures, no text, no signature, no watermark, no frame.
```

### 2. Planche de tuiles

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/drakko floor-1 floor-2 floor-3 arbre poteau caisse decor-os
```

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same hand-painted style, palette and mood
as the reference background image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left; consistent scale and camera angle.
Palette: dusty warm grey-brown stone, glowing orange lava, charred black wood, rust, dusky purple shadows.
Image format: landscape with a 3:2 aspect ratio. All assets are separate, evenly spaced in a clean grid with generous
empty space between them, nothing overlapping.

Row 1, three floor tiles, each a thin square slab in true 2:1 isometric projection (the top face is a diamond exactly
twice as wide as it is tall; the two front side faces show a thin edge, about one tenth of the tile width), all three
exactly the same size and orientation so they tile seamlessly together:
1) dusty warm grey-brown flagstones with a few thin glowing orange lava seams in the cracks,
2) the same flagstones broken apart by wide glowing orange lava cracks with dark charred edges,
3) the same flagstones plain and dusty, with a little ash and one small tuft of dry grass.

Row 2, 3 obstacles, each standing on an area the size of one floor tile unless stated otherwise, same
isometric angle, with no floor tile under them:
4) a charred dead tree with twisted black branches, glowing embers along the bark, but no flames (the flames are added by the game), about one and a half tiles tall,
5) a charred wooden post with a heavy rusty chain, planted in a small pile of dark stones, about one and a half tiles tall,
6) a stack of rusty dented iron crates with rivets, about one tile tall.

Row 3, 1 small ground decoration, each much smaller than a floor tile:
7) a few bleached rib bones sticking out of the ground with a small tuft of dry grass.

On a plain flat solid magenta (#FF00FF) background, no ground plane around the assets, no cast shadows on the background,
no text, no labels, no numbers, no signature, no watermark, no frame.
```

### 3. Planche de tuiles animées

```bash
python3 scripts/fx-sheet.py --tuiles drakko <planche> 5 anim-lave anim-flammes
```

```text
Animation sprite sheet for a fantasy tactics board game: 2 small animated ground details, five animation frames each, in
exactly the same hand-painted style and palette as the reference asset sheet: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape. Each row is one detail; its
five columns are the five steps of the same animation, from left to right.

Camera: the same 3/4 view from above as an isometric game board. Each detail lies on flat ground and is small, about
half as wide as a floor tile; a round shape on the ground is drawn as a flat ellipse twice as wide as it is tall. The
detail is drawn at exactly the same place, the same size and the same angle in the five cells of its row: only what
is described changes from one frame to the next. Do not draw any floor tile under it.

ROW 1, a bubble of lava that bursts in a crack:
1) A small pool of glowing orange lava, calm.
2) The same pool, a bubble swelling at its surface.
3) The same pool, a big bright yellow bubble.
4) The same pool, the bubble bursting in drops of lava.
5) The same pool with one ripple and a tiny spark.

ROW 2, flames burning on a tree:
1) A cluster of three flames, leaning left.
2) The same cluster, flames taller and upright.
3) The same cluster, flames leaning right, two sparks above.
4) The same cluster, flames shorter and wider.
5) The same cluster, flames leaning left again, one spark.

Opaque shapes with clean edges: no soft glow, no halo, no blur, no transparency. No character, no scenery, no cast
shadow. Wide empty gaps between the cells; nothing touches or crosses into another cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no frame,
no watermark.
```

---

## Marécage des profondeurs (Nalga) : `nalga`

**Intégrée.** Planches conformes, fond jaune bien détouré. Une retouche : le découpage avait collé l'étoile de mer à
la souche ; elle a été rattachée au coquillage (`decor-coquillage`).
Cette arène contient du violet : ses planches se détourent sur **fond jaune**, pas magenta.
### 1. Décor

```text
Wide 16:9 landscape background illustration for a fantasy tactics video game, in exactly the same hand-painted style
as the reference image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.
Scene: a deep swamp that looks like the bottom of the sea, thick silt and mud, murky green water, giant kelp, violet corals, drowned stumps covered with shells, glowing spores, greenish and violet light.
Palette: murky greens, deep violet and indigo, teal water, pale glowing green spores.
Composition: a large empty flat area of ground fills the centre and the lower middle of the image, evenly lit and
free of objects (a game board will be placed on it); the scenery stands behind it and frames it on the left and
right; the bottom corners hold only small dark foreground details that do not cover the centre.
No characters, no creatures, no text, no signature, no watermark, no frame.
```

### 2. Planche de tuiles

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/nalga floor-1 floor-2 floor-3 algue corail souche decor-nenuphar decor-coquillage
```

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same hand-painted style, palette and mood
as the reference background image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left; consistent scale and camera angle.
Palette: murky greens, deep violet and indigo, teal water, pale glowing green spores.
Image format: landscape with a 3:2 aspect ratio. All assets are separate, evenly spaced in a clean grid with generous
empty space between them, nothing overlapping.

Row 1, three floor tiles, each a thin square slab in true 2:1 isometric projection (the top face is a diamond exactly
twice as wide as it is tall; the two front side faces show a thin edge, about one tenth of the tile width), all three
exactly the same size and orientation so they tile seamlessly together:
1) dark mud with shallow puddles of green water,
2) shallow murky green and violet water with small ripples and floating duckweed,
3) thick dark greenish silt with a little moss.

Row 2, 3 obstacles, each standing on an area the size of one floor tile unless stated otherwise, same
isometric angle, with no floor tile under them:
4) a tall cluster of giant kelp and deep-sea plants, green with violet tips, swaying, about two tiles tall,
5) a big cluster of violet and indigo branching coral with small glowing green polyps, about one and a half tiles tall,
6) a drowned rotten tree stump covered with barnacles, shells and slimy green algae, about one tile tall.

Row 3, 2 small ground decorations, each much smaller than a floor tile:
7) two water lily pads with one pale violet flower,
8) a spiral seashell and a small starfish.

On a plain flat solid bright yellow (#FFFF00) background, no ground plane around the assets, no cast shadows on the background,
no text, no labels, no numbers, no signature, no watermark, no frame.
```

### 3. Planche de tuiles animées

```bash
python3 scripts/fx-sheet.py --tuiles nalga <planche> 5 anim-eau anim-vase
```

```text
Animation sprite sheet for a fantasy tactics board game: 2 small animated ground details, five animation frames each, in
exactly the same hand-painted style and palette as the reference asset sheet: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape. Each row is one detail; its
five columns are the five steps of the same animation, from left to right.

Camera: the same 3/4 view from above as an isometric game board. Each detail lies on flat ground and is small, about
half as wide as a floor tile; a round shape on the ground is drawn as a flat ellipse twice as wide as it is tall. The
detail is drawn at exactly the same place, the same size and the same angle in the five cells of its row: only what
is described changes from one frame to the next. Do not draw any floor tile under it.

ROW 1, ripples on the swamp water:
1) A small patch of green water with one tiny ring.
2) The same patch with a wider ring.
3) The same patch with two rings, the outer one wide.
4) The same patch with the rings fading at the edge.
5) The same patch almost calm, a faint ring.

ROW 2, a bubble of gas bursting in the mud:
1) A small patch of wet mud, calm.
2) The same patch, a dome of mud swelling.
3) The same patch, a big glossy mud bubble.
4) The same patch, the bubble bursting in drops, a small puff of pale green gas.
5) The same patch with a small crater.

Opaque shapes with clean edges: no soft glow, no halo, no blur, no transparency. No character, no scenery, no cast
shadow. Wide empty gaps between the cells; nothing touches or crosses into another cell.

On a plain flat solid bright yellow (#FFFF00) background: no grid lines, no cell borders, no text, no labels, no numbers, no frame,
no watermark.
```

---

## Aire des augures (Scribs) : `scribs`

> Sera remplacée par le **Sanctuaire des augures** (section « Sanctuaire des augures », plus bas), en préparation.

Remplace la Grande bibliothèque (rangée dans `docs/archives/scribs-bibliotheque/`). Les Scribs sont des chamanes à
crâne d'oiseau, plumes, aigle, serpent, parchemins aux runes vertes griffonnées : leur arène est le sommet d'une
montagne sacrée au-dessus des nuages, où ils lisent l'avenir dans le vol des oiseaux.

Carte (`AIRE_PLAN` dans `src/engine/maps.js`, 16 × 16) : cinq pitons reliés par des ponts de cordes et de planches.
Un camp par joueur dans deux coins opposés (sa bannière au fond), le piton central et son Grand nid (2 × 2) entouré
de quatre pierres levées (un pont court de 2 cases de large depuis chaque camp), deux pitons des présages avec une
orbe chacun, reliés aux deux camps par de longues passerelles de 3 cases de large. Entre eux, la
mer de nuages : cases vides, infranchissables, mais on voit et on tire par-dessus.

Ordre de génération : **d'abord la planche de tuiles** (étape 2 : décors posés par le jeu), puis les **tuiles animées**
(étape 3), puis **le plateau peint** (plus bas, « Prompt : Aire des augures (Scribs) »), qui donne le sol, les ponts
et la roche des pitons. Tant qu'une image manque, le jeu dessine l'élément à la main (pitons ocre, ponts de planches).

Style : celui des héros Scribs, **3D stylisée low-poly** aux arêtes nettes (pas de peinture à la main).

### 1. Décor

Pas de décor peint (inutile depuis les plateaux peints) : le fond de l'écran est un dégradé bleu-gris de ciel.

### 2. Planche de tuiles

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/scribs floor-1 floor-2 floor-3 menhir perchoir ossements nid decor-plumes decor-crane
```

Joindre en référence **une image de héros Scribs** (style, palette, matériaux).

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same style as the reference character
image: high quality stylized 3D game art, low-poly sculpted look with crisp faceted edges, soft daylight from the upper
left, gentle shadows, readable at small size; consistent scale and camera angle.
Theme: the sacred mountain-top eyrie of bird-skull shamans, high above a sea of clouds.
Palette: warm ochre and sand-coloured sandstone, bleached bone, cream and brown feathers, dark weathered wood, rope,
dark red cloth, and bright acid-green glowing runes scribbled like a child's scrawl.
Image format: landscape with a 3:2 aspect ratio. All assets are separate, evenly spaced in a clean grid with generous
empty space between them, nothing overlapping.

Row 1, three floor tiles, each a thin square slab in true 2:1 isometric projection (the top face is a diamond exactly
twice as wide as it is tall; the two front side faces show a thin rocky edge, about one tenth of the tile width), all
three exactly the same size and orientation so they tile seamlessly together:
1) weathered ochre sandstone with a few thin scratched glyphs,
2) the same sandstone covered in scribbled carved glyphs, a few of them faintly green,
3) plain weathered ochre sandstone, a little grit and one small white feather.

Row 2, 4 obstacles, each standing on an area the size of one floor tile unless stated otherwise, same isometric
angle, with no floor tile under them:
4) a tall rough standing stone, slightly leaning, covered in scribbled glyphs glowing acid green, a strip of dark red
   cloth tied around it, about two tiles tall,
5) a tall wooden perch pole for a great eagle: a twisted dark wooden pole with a crossbar at the top, wrapped in
   rope and dark red cloth, bunches of white and brown feathers and small bird skulls hanging from the crossbar,
   about two and a half tiles tall,
6) a low heap of bleached bones and small bird skulls with a few feathers, about half a tile tall,
7) a huge round nest of woven dark branches standing on an area of 2 × 2 floor tiles, rim about one tile tall, lined
   with feathers, bones and scraps of parchment, holding one big pale egg with glowing green scribbled glyphs.

Row 3, 2 small ground decorations, each much smaller than a floor tile:
8) three scattered feathers, one white, one brown, one black,
9) a small bird skull lying on its side.

On a plain flat solid magenta (#FF00FF) background, no ground plane around the assets, no cast shadows on the background,
no text, no labels, no numbers, no signature, no watermark, no frame.
```

### 3. Planche de tuiles animées

```bash
python3 scripts/fx-sheet.py --tuiles scribs <planche> 5 anim-runes anim-brasier
```

Joindre en référence **la planche de tuiles** de l'étape 2.

```text
Animation sprite sheet for a fantasy tactics board game: 2 small animated ground details, five animation frames each,
in exactly the same style and palette as the reference asset sheet: high quality stylized 3D game art, low-poly
sculpted look with crisp faceted edges, soft daylight from the upper left.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape. Each row is one detail; its
five columns are the five steps of the same animation, from left to right.

Camera: the same 3/4 view from above as an isometric game board. Each detail lies on flat ground and is small, about
half as wide as a floor tile; a round shape on the ground is drawn as a flat ellipse twice as wide as it is tall. The
detail is drawn at exactly the same place, the same size and the same angle in the five cells of its row: only what
is described changes from one frame to the next. Do not draw any floor tile under it.

ROW 1, scribbled glyphs carved in the ground that light up and rewrite themselves:
1) A few scribbled glyphs carved flat in a small patch of sandstone, dark and unlit.
2) The same glyphs, the first ones glowing acid green.
3) All the glyphs glowing bright acid green, two tiny green sparks above them.
4) The glyphs glowing, but scribbled into different shapes, as if rewritten.
5) The new glyphs fading back to dark.

ROW 2, a small ritual fire in a ring of stones and bones:
1) Small orange flames in a ring of stones and bird bones, leaning left.
2) The flames taller, one green tongue of fire in the middle.
3) The flames leaning right, a few sparks rising.
4) The flames lower, the green tongue larger.
5) The flames straight up, one spark high above.

Opaque shapes with clean edges: no soft glow, no halo, no blur, no transparency. No character, no scenery, no cast
shadow. Wide empty gaps between the cells; nothing touches or crosses into another cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no frame,
no watermark.
```

---

## Socle rocheux sous le plateau (toutes les arènes)

Sous chaque plateau, un **socle rocheux** dans l'ambiance de l'arène : le plateau devient une île de roche qui
flotte dans le vide, comme une maquette. Une image par arène, à joindre avec **la planche de tuiles de l'arène**
comme référence de style et de couleurs.

**Intégrés** (les huit arènes). Détourage et mesure du V :

```bash
python3 scripts/socle-sheet.py <image> <arène>
```

Le script garde aussi les éclats et gouttes détachés, et écrit `src/assets/tiles/<arène>/socle.png` et `socle.json`
(les trois pointes du V). Le jeu met le socle à la largeur du plateau et cale ses pointes sur les coins gauche,
avant et droit. Le générateur a dessiné un V moins pentu que le plateau (pente 0,3 au lieu de 0,5) : chaque moitié
est cisaillée verticalement pour rattraper l'écart, ce qui garde droits les chaînes, lanternes et cascades. Le bord
du haut doit donc rester **un V bien droit** ; le reste (pointe, éperons, ce qui pend) est libre.

Chaque prompt ci-dessous est complet : copier le bloc de l'arène tel quel.

### Mines de mithril (Nains) : `nain`

```text
Game asset for a fantasy tactics board game, in exactly the same hand-painted style and palette as the reference
asset sheet: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle
highlights, soft light from the upper left.

Subject: the rocky underside of a floating island, seen from the front in 3/4 view, as if a square game board had
been cut out of the ground and lifted into the air. Only the underside is drawn, nothing on top.
Shape: the top edge is a wide, perfectly straight, shallow V running the full width of the image: a straight line
from the top-left corner down to the bottom of the V at the exact horizontal centre, then a straight line up to the
top-right corner; each side descends with a 1 to 2 slope (it drops one unit for every two units across, about 26.5
degrees). Below this edge the rock forms two big faces, the left face lit, the right face in shadow, meeting at the
central ridge under the bottom of the V. The mass tapers down into an irregular jagged point, about as deep as 60 %
of the image width below the V, with a few smaller rock spurs and hanging chunks.
Theme: a dwarven mine. Warm brown and grey rock in thick strata, veins of mithril glowing pale blue-white running
through the faces, clusters of mithril crystals sticking out, old wooden mine beams and props bracing the rock, a
broken rail and a small mine cart hanging over the edge, a lantern on a chain, a few gold nuggets.
Palette: warm brown and grey rock, pale blue-white mithril glow, rich gold, warm lantern light.

Image format: landscape with a 4:3 aspect ratio, the rock filling the whole width, its V edge touching the left and
right borders. On a plain flat solid magenta (#FF00FF) background, no ground, no sky, no cast shadow, no text, no
labels, no signature, no watermark, no frame.
```

### Désert aride (Kawaps) : `kawap`

```text
Game asset for a fantasy tactics board game, in exactly the same hand-painted style and palette as the reference
asset sheet: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle
highlights, soft light from the upper left.

Subject: the rocky underside of a floating island, seen from the front in 3/4 view, as if a square game board had
been cut out of the ground and lifted into the air. Only the underside is drawn, nothing on top.
Shape: the top edge is a wide, perfectly straight, shallow V running the full width of the image: a straight line
from the top-left corner down to the bottom of the V at the exact horizontal centre, then a straight line up to the
top-right corner; each side descends with a 1 to 2 slope (it drops one unit for every two units across, about 26.5
degrees). Below this edge the rock forms two big faces, the left face lit, the right face in shadow, meeting at the
central ridge under the bottom of the V. The mass tapers down into an irregular jagged point, about as deep as 60 %
of the image width below the V, with a few smaller rock spurs and hanging chunks.
Theme: an arid desert. Layered sandstone in bands of ochre, orange and pale cream, carved by the wind into smooth
curves, thin streams of sand pouring from cracks, dry roots dangling, a bleached animal skull and ribs half buried in
a ledge, a few small cacti clinging to the rock.
Palette: warm ochre, burnt orange, pale sand, sun-bleached bone, a touch of dusty green.

Image format: landscape with a 4:3 aspect ratio, the rock filling the whole width, its V edge touching the left and
right borders. On a plain flat solid magenta (#FF00FF) background, no ground, no sky, no cast shadow, no text, no
labels, no signature, no watermark, no frame.
```

### Lac givré (Dévians) : `devian`

```text
Game asset for a fantasy tactics board game, in exactly the same hand-painted style and palette as the reference
asset sheet: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle
highlights, soft light from the upper left.

Subject: the rocky underside of a floating island, seen from the front in 3/4 view, as if a square game board had
been cut out of the ground and lifted into the air. Only the underside is drawn, nothing on top.
Shape: the top edge is a wide, perfectly straight, shallow V running the full width of the image: a straight line
from the top-left corner down to the bottom of the V at the exact horizontal centre, then a straight line up to the
top-right corner; each side descends with a 1 to 2 slope (it drops one unit for every two units across, about 26.5
degrees). Below this edge the rock forms two big faces, the left face lit, the right face in shadow, meeting at the
central ridge under the bottom of the V. The mass tapers down into an irregular jagged point, about as deep as 60 %
of the image width below the V, with a few smaller rock spurs and hanging chunks.
Theme: a frozen northern lake. Dark blue-grey rock encased in thick translucent blue glacier ice, a thick layer of
clear ice just under the top edge, long icicles hanging from every ledge, snow caps on the spurs, a frozen waterfall
spilling down one face, a carved Nordic rune stone embedded in the rock.
Palette: icy blue, pale cyan, snow white, cold blue-grey stone.

Image format: landscape with a 4:3 aspect ratio, the rock filling the whole width, its V edge touching the left and
right borders. On a plain flat solid magenta (#FF00FF) background, no ground, no sky, no cast shadow, no text, no
labels, no signature, no watermark, no frame.
```

### Clairière des anciens (Elfes) : `elfe`

```text
Game asset for a fantasy tactics board game, in exactly the same hand-painted style and palette as the reference
asset sheet: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle
highlights, soft light from the upper left.

Subject: the rocky underside of a floating island, seen from the front in 3/4 view, as if a square game board had
been cut out of the ground and lifted into the air. Only the underside is drawn, nothing on top.
Shape: the top edge is a wide, perfectly straight, shallow V running the full width of the image: a straight line
from the top-left corner down to the bottom of the V at the exact horizontal centre, then a straight line up to the
top-right corner; each side descends with a 1 to 2 slope (it drops one unit for every two units across, about 26.5
degrees). Below this edge the rock forms two big faces, the left face lit, the right face in shadow, meeting at the
central ridge under the bottom of the V. The mass tapers down into an irregular jagged point, about as deep as 60 %
of the image width below the V, with a few smaller rock spurs and hanging chunks.
Theme: an enchanted forest clearing. A thick layer of rich dark earth under the top edge, then pale mossy stone,
long tree roots and ivy hanging down, clusters of pink, yellow and blue flowers on the ledges, broken white marble
column fragments embedded in the rock, a thin waterfall trickling from one side.
Palette: fresh spring green, moss green, white marble, pink, yellow and blue flowers, warm brown roots.

Image format: landscape with a 4:3 aspect ratio, the rock filling the whole width, its V edge touching the left and
right borders. On a plain flat solid magenta (#FF00FF) background, no ground, no sky, no cast shadow, no text, no
labels, no signature, no watermark, no frame.
```

### Atelier à vapeur (Gnomes) : `gnome`

```text
Game asset for a fantasy tactics board game, in exactly the same hand-painted style and palette as the reference
asset sheet: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle
highlights, soft light from the upper left.

Subject: the rocky underside of a floating island, seen from the front in 3/4 view, as if a square game board had
been cut out of the ground and lifted into the air. Only the underside is drawn, nothing on top.
Shape: the top edge is a wide, perfectly straight, shallow V running the full width of the image: a straight line
from the top-left corner down to the bottom of the V at the exact horizontal centre, then a straight line up to the
top-right corner; each side descends with a 1 to 2 slope (it drops one unit for every two units across, about 26.5
degrees). Below this edge the rock forms two big faces, the left face lit, the right face in shadow, meeting at the
central ridge under the bottom of the V. The mass tapers down into an irregular jagged point, about as deep as 60 %
of the image width below the V, with a few smaller rock spurs and hanging chunks.
Theme: a steampunk workshop foundation. Grey stone blocks and masonry held together by riveted brass and copper
plates, copper pipes running along the faces and sticking out with small puffs of white steam, a big brass gear
half sunk in the rock, a hanging lantern with warm light, chains and a dangling hook.
Palette: grey stone, polished brass, copper, rust brown, warm lantern light, white steam.

Image format: landscape with a 4:3 aspect ratio, the rock filling the whole width, its V edge touching the left and
right borders. On a plain flat solid magenta (#FF00FF) background, no ground, no sky, no cast shadow, no text, no
labels, no signature, no watermark, no frame.
```

### Terres de lave (Drakko) : `drakko`

```text
Game asset for a fantasy tactics board game, in exactly the same hand-painted style and palette as the reference
asset sheet: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle
highlights, soft light from the upper left.

Subject: the rocky underside of a floating island, seen from the front in 3/4 view, as if a square game board had
been cut out of the ground and lifted into the air. Only the underside is drawn, nothing on top.
Shape: the top edge is a wide, perfectly straight, shallow V running the full width of the image: a straight line
from the top-left corner down to the bottom of the V at the exact horizontal centre, then a straight line up to the
top-right corner; each side descends with a 1 to 2 slope (it drops one unit for every two units across, about 26.5
degrees). Below this edge the rock forms two big faces, the left face lit, the right face in shadow, meeting at the
central ridge under the bottom of the V. The mass tapers down into an irregular jagged point, about as deep as 60 %
of the image width below the V, with a few smaller rock spurs and hanging chunks.
Theme: volcanic lands. Dark brown and charcoal basalt split by glowing cracks of orange-yellow lava, molten lava
dripping from the spurs in thick drops, a small lava fall pouring from one face, charred roots, a few rusty iron
spikes and a chain driven into the rock, a dragon bone stuck in a ledge.
Palette: charcoal and dark brown rock, glowing orange and yellow lava, rust, bone white.

Image format: landscape with a 4:3 aspect ratio, the rock filling the whole width, its V edge touching the left and
right borders. On a plain flat solid magenta (#FF00FF) background, no ground, no sky, no cast shadow, no text, no
labels, no signature, no watermark, no frame.
```

### Marécage des profondeurs (Nalga) : `nalga`

Fond **jaune** : le magenta se confondrait avec les coraux violets.

```text
Game asset for a fantasy tactics board game, in exactly the same hand-painted style and palette as the reference
asset sheet: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle
highlights, soft light from the upper left.

Subject: the rocky underside of a floating island, seen from the front in 3/4 view, as if a square game board had
been cut out of the ground and lifted into the air. Only the underside is drawn, nothing on top.
Shape: the top edge is a wide, perfectly straight, shallow V running the full width of the image: a straight line
from the top-left corner down to the bottom of the V at the exact horizontal centre, then a straight line up to the
top-right corner; each side descends with a 1 to 2 slope (it drops one unit for every two units across, about 26.5
degrees). Below this edge the rock forms two big faces, the left face lit, the right face in shadow, meeting at the
central ridge under the bottom of the V. The mass tapers down into an irregular jagged point, about as deep as 60 %
of the image width below the V, with a few smaller rock spurs and hanging chunks.
Theme: a sunken deep-sea swamp. Dark wet slate rock covered in thick green algae and slime, long strands of
seaweed hanging down, purple tube corals and branching corals on the ledges, glowing green mushrooms, barnacles and
shells, murky water dripping from the point.
Palette: deep teal, swamp green, violet and purple corals, glowing lime green, dark wet slate.

Image format: landscape with a 4:3 aspect ratio, the rock filling the whole width, its V edge touching the left and
right borders. On a plain flat solid bright yellow (#FFFF00) background, no ground, no sky, no cast shadow, no text,
no labels, no signature, no watermark, no frame.
```

### Aire des augures (Scribs) : `scribs`

Pas de socle : chaque piton a son éperon de roche, peint avec le plateau (voir « Prompt : Aire des augures »).

## Plateau peint d'un seul tenant (toutes les arènes)

Au lieu d'assembler des dalles, on peint **tout le plateau 12 × 12 d'un coup**, avec son épaisseur et son socle rocheux :
le sol est cohérent d'une case à l'autre (fissures, coulées, usure), et rien ne se répète.

Le principe : un **gabarit** donne au générateur la géométrie exacte du plateau du jeu, et le jeu recale l'image sur ses
coins. Le gabarit marque aussi les cases qui ont un rôle :

| Couleur sur le gabarit | Case | Ce qu'il faut peindre |
|---|---|---|
| damier gris-beige | sol normal | sol continu, **sans dalles** (le jeu dessine la grille) |
| bleu, vert, blanc, violet | pied d'un décor posé par le jeu (un type par couleur) | sol normal, avec juste une base ou des racines au ras du sol |
| orange, puis jaune (rouge sur fond jaune) | case **animée** (une animation par couleur) | un petit motif au centre de la case, sur lequel l'animation se joue |

La légende exacte de chaque arène est donnée avec son prompt (et affichée par le script du gabarit). Les gabarits
des huit arènes sont dans `docs/gabarits/` ; Nalga est sur fond jaune (ses teintes violettes se détoureraient mal
sur du magenta).

Les cases animées sont fixées dans `src/data/plateaux.json` : le jeu joue la lave et les flammes **exactement sur ces
cases**, par-dessus l'image. Pour les déplacer, modifier ce fichier puis régénérer le gabarit (et repeindre).

1. Générer le gabarit (déjà fait pour les huit arènes, dans `docs/gabarits/`) :

   ```bash
   node scripts/plateau-gabarit.mjs drakko
   ```

2. Joindre au générateur **le gabarit** (géométrie à respecter) et, si possible, **une dalle et le socle actuels** de
   l'arène (`src/assets/tiles/drakko/floor-1.png`, `socle.png`) comme références de style, avec le prompt ci-dessous.

3. **Ne pas dépasser ×2.** Le script agrandit l'image ×2 en interne (~2200 px de large pour une image de ~1250 px).
   Un plateau ×4 (~4400 px) est plus net mais fait ramer le jeu (constaté sur l'Ossuaire, 8 décembre) : on garde le ×2.
   Une image agrandie par IA reste un bon point de départ pour la netteté, à condition de la ramener à ~1250 px (ou de
   l'installer avec `--x1` à ~2200 px) avant de l'installer.

4. Caler l'image et l'installer (écrit `src/assets/tiles/drakko/plateau.png` et `plateau.json`) :

   ```bash
   python3 scripts/plateau-sheet.py <image> drakko
   ```

   Puis convertir le plateau détouré en WebP (qualité 90, transparence gardée) et supprimer le PNG : dix fois plus
   léger, et le jeu charge `plateau.webp` comme `plateau.png` (conversion faite avec `sharp`, paquet npm).

   Le script affiche les coins trouvés à côté de ceux du gabarit ; s'ils sont faux (une éclaboussure dépasse d'un coin),
   relancer avec `--gabarit`. Dès que `plateau.png` existe, il remplace dans le jeu les dalles, le petit décor et le socle
   de l'arène ; les décors (caisses, arbres, poteaux) et les animations restent dessinés par le jeu.

**Pas de dalles peintes** : au premier essai, le générateur a peint environ 14 dalles par côté au lieu de 12 ; leurs joints
ne tombaient pas sur la grille du jeu et faisaient une double grille. Un sol continu évite ce problème : la grille reste
celle du jeu, toujours juste.

### Prompt : Terres de lave (Drakko) — intégré

Gabarit : `docs/gabarits/plateau-drakko.png` · légende : bleu = caisses, vert = arbres, blanc = poteaux, orange = bouche de lave animée, jaune = foyer de flammes animé.

```text
Use the attached template image as an exact layout guide: repaint it as a finished game board, keeping its geometry
exactly — same image size, same position and outline of the board, same isometric angle (the template grid only shows
where things go: do not paint it), same thickness edge and the same overall shape of the rock mass below. Keep the pure magenta (#FF00FF) background
everywhere outside the board and the rock, flat and untouched, with no shadow, glow, smoke or sparks on it.

Subject: a floating island arena in a volcanic land, seen from above at the template's isometric angle.
The flat top surface is one continuous slab of dark volcanic rock, like a natural cooled lava plateau: NO tiles,
NO flagstones, NO bricks, NO square pattern and NO grid lines at all (the game draws its own grid on top). Its texture is
organic and irregular: charcoal and dark brown basalt, fine cracks running in every direction, grey ash, a few small
glowing ember cracks. The whole top must stay flat and clearly walkable, evenly lit, with no tall objects, no rocks
standing up, no pillars, no trees, no characters on it.

Colored cells of the template are instructions, not colors to keep:
- orange cells: a small round pool of molten lava, bright orange-yellow, centered in the cell and filling about half of it,
  with a crusted dark rim;
- yellow cells: a small glowing fissure in the slab, centered in the cell, with a few embers;
- blue, green and white cells: plain rock ground with a little extra ash and scorch marks (objects will be added
  on top later);
- grey checker cells: plain rock ground (the checker only shows where the cells are; do not paint it).
No color of the template must remain visible.

The board edge is a thick slab of layered dark rock with glowing seams. Below it, the rock mass is a jagged inverted
mountain of black volcanic rock and cooled lava, hanging down to a point, with bright lava falls and glowing veins
running down its sides, a few small floating rock shards around it, in the same palette as the top.

Style: high quality stylized 3D game art like a polished tactics game, low-poly sculpted look with crisp edges,
warm orange rim light from the lava, deep shadows, readable at small size, no text, no letters, no grid overlay,
no frame, no characters.
```

### Prompt : Mines de mithril (Nains)

Gabarit : `docs/gabarits/plateau-nain.png` · légende : bleu = statues, vert = gisements, blanc = colosse (2×2), orange = veine de mithril animée, jaune = éclat de mithril animé.

```text
Use the attached template image as an exact layout guide: repaint it as a finished game board, keeping its geometry
exactly — same image size, same position and outline of the board, same isometric angle (the template grid only shows
where things go: do not paint it), same thickness edge and the same overall shape of the rock mass below. Keep the pure
magenta (#FF00FF) background everywhere outside the board and the rock, flat and untouched, with no shadow, glow, smoke
or sparks on it.

Subject: a floating island arena, inside a great dwarven mine hall, seen from above at the template's isometric angle.
The flat top surface is one continuous natural ground: NO tiles, NO flagstones, NO bricks, NO square pattern and NO grid
lines at all (the game draws its own grid on top). It is the floor of the mine: packed earth and worn grey-brown bedrock, fine cracks running in every direction, scattered gravel and pebbles, a faint dust of pale blue mithril here and there. The whole top must stay flat and clearly walkable, evenly
lit, with no tall objects, nothing standing up, no characters on it.

Colored cells of the template are instructions, not colors to keep:
- blue cells: plain ground with a small square stone pedestal base (a statue will be added on top later);
- green cells: plain ground with a few loose rock chips and a faint pale blue shimmer (an ore deposit will be added later);
- the four white cells together: one single low, flat square stone plinth covering all four, flush with the ground (a giant statue will stand on it);
- orange cells: a small vein of glowing pale blue-white mithril crystal set flat in the ground, centered in the cell;
- yellow cells: a small sparkling shard of mithril lying flat on the ground, centered in the cell;
- grey checker cells: plain ground (the checker only shows where the cells are; do not paint it).
No color of the template must remain visible.

The board edge is a thick slab of layered brown and grey rock strata. Below it, the rock mass is a jagged inverted
mountain of brown and grey rock with veins of pale blue-white mithril, clusters of mithril crystals sticking out, old
wooden mine beams bracing the rock, a broken rail with a small mine cart hanging over the edge, a lantern on a chain,
a few small floating rock shards around it.

Style: high quality stylized 3D game art like a polished tactics game, low-poly sculpted look with crisp edges,
warm lantern light and a cool pale blue glow from the mithril, soft shadows, readable at small size, no text, no letters, no grid overlay, no frame, no characters.
```

```bash
python3 scripts/plateau-sheet.py <image> nain
```

### Prompt : Désert aride (Kawaps)

Gabarit : `docs/gabarits/plateau-kawap.png` · légende : bleu = tipis, vert = totems, orange = tourbillon de sable animé.

```text
Use the attached template image as an exact layout guide: repaint it as a finished game board, keeping its geometry
exactly — same image size, same position and outline of the board, same isometric angle (the template grid only shows
where things go: do not paint it), same thickness edge and the same overall shape of the rock mass below. Keep the pure
magenta (#FF00FF) background everywhere outside the board and the rock, flat and untouched, with no shadow, glow, smoke
or sparks on it.

Subject: a floating island arena, in an arid desert, seen from above at the template's isometric angle.
The flat top surface is one continuous natural ground: NO tiles, NO flagstones, NO bricks, NO square pattern and NO grid
lines at all (the game draws its own grid on top). It is hard-packed sand and sun-baked cracked clay, ochre and pale cream, gentle wind ripples in the sand, scattered pebbles and a few dry grass tufts lying flat. The whole top must stay flat and clearly walkable, evenly
lit, with no tall objects, nothing standing up, no characters on it.

Colored cells of the template are instructions, not colors to keep:
- blue cells: plain ground with a ring of small stones on the ground (a tent will be added on top later);
- green cells: plain ground with a small flat wooden base (a carved totem will be added later);
- orange cells: a small round swirl of finer, paler sand, centered in the cell (a little dust devil will spin there);
- grey checker cells: plain ground (the checker only shows where the cells are; do not paint it).
No color of the template must remain visible.

The board edge is a thick band of layered sandstone. Below it, the rock mass is a jagged inverted mountain of
sandstone in bands of ochre, orange and pale cream, carved by the wind into smooth curves, thin streams of sand
pouring from cracks, dry roots dangling, a bleached animal skull half buried in a ledge, a few small cacti clinging
to the rock, a few small floating rock shards around it.

Style: high quality stylized 3D game art like a polished tactics game, low-poly sculpted look with crisp edges,
bright warm sunlight from the upper left, soft warm shadows, readable at small size, no text, no letters, no grid overlay, no frame, no characters.
```

```bash
python3 scripts/plateau-sheet.py <image> kawap
```

### Prompt : Lac givré (Dévians)

Gabarit : `docs/gabarits/plateau-devian.png` · légende : bleu = pierres runiques, vert = monticules de neige, blanc = blocs de glace, violet = épave (2×2), orange = fissure de glace animée, jaune = bulles sous la glace animées.

```text
Use the attached template image as an exact layout guide: repaint it as a finished game board, keeping its geometry
exactly — same image size, same position and outline of the board, same isometric angle (the template grid only shows
where things go: do not paint it), same thickness edge and the same overall shape of the rock mass below. Keep the pure
magenta (#FF00FF) background everywhere outside the board and the rock, flat and untouched, with no shadow, glow, smoke
or sparks on it.

Subject: a floating island arena, on a frozen northern lake, seen from above at the template's isometric angle.
The flat top surface is one continuous natural ground: NO tiles, NO flagstones, NO bricks, NO square pattern and NO grid
lines at all (the game draws its own grid on top). It is the frozen lake itself: smooth thick ice, pale blue and white, with drifts of packed snow in places, subtle white cracks and frost. The whole top must stay flat and clearly walkable, evenly
lit, with no tall objects, nothing standing up, no characters on it.

Colored cells of the template are instructions, not colors to keep:
- blue cells: snowy ground with a small carved stone base (a rune stone will be added on top later);
- green cells: a little extra packed snow (a snow mound will be added later);
- white cells: plain ice with a few frost crystals (an ice block will be added later);
- the four violet cells together: one dark area of broken ice plates and black water, covering all four (a wrecked longship will sit there);
- orange cells: a small star-shaped crack in clear blue ice, centered in the cell;
- yellow cells: a small round patch of very clear dark ice with air bubbles trapped underneath, centered in the cell;
- grey checker cells: plain ground (the checker only shows where the cells are; do not paint it).
No color of the template must remain visible.

The board edge is a thick slab of blue-grey rock capped with snow and glacier ice. Below it, the rock mass is a
jagged inverted mountain of dark blue-grey rock encased in translucent blue glacier ice, long icicles hanging from
the spurs, a frozen waterfall spilling down one face, a carved Nordic rune stone embedded in the rock, a few small
floating ice shards around it.

Style: high quality stylized 3D game art like a polished tactics game, low-poly sculpted look with crisp edges,
cold pale daylight from the upper left, soft blue shadows, readable at small size, no text, no letters, no grid overlay, no frame, no characters.
```

```bash
python3 scripts/plateau-sheet.py <image> devian
```

### Prompt : Clairière des anciens (Elfes)

Gabarit : `docs/gabarits/plateau-elfe.png` · légende : bleu = arbres, vert = colonnes, blanc = statues, orange = fleurs animées.

```text
Use the attached template image as an exact layout guide: repaint it as a finished game board, keeping its geometry
exactly — same image size, same position and outline of the board, same isometric angle (the template grid only shows
where things go: do not paint it), same thickness edge and the same overall shape of the rock mass below. Keep the pure
magenta (#FF00FF) background everywhere outside the board and the rock, flat and untouched, with no shadow, glow, smoke
or sparks on it.

Subject: a floating island arena, in an ancient elven forest clearing, seen from above at the template's isometric angle.
The flat top surface is one continuous natural ground: NO tiles, NO flagstones, NO bricks, NO square pattern and NO grid
lines at all (the game draws its own grid on top). It is soft short grass and moss with small patches of dark earth, a few fallen leaves and tiny white flowers. The whole top must stay flat and clearly walkable, evenly
lit, with no tall objects, nothing standing up, no characters on it.

Colored cells of the template are instructions, not colors to keep:
- blue cells: plain grass with big tree roots spreading at ground level (a tree will be added on top later);
- green cells: a round white marble base set in the grass (a column will be added later);
- white cells: a square white marble pedestal base flush with the ground (a statue will be added later);
- orange cells: a small round cluster of closed flower buds, pink, yellow and blue, centered in the cell;
- grey checker cells: plain ground (the checker only shows where the cells are; do not paint it).
No color of the template must remain visible.

The board edge is a thick layer of dark earth and grey rock held by roots. Below it, the rock mass is a jagged
inverted mountain of earth and mossy rock, long tree roots and ivy hanging down, clusters of pink, yellow and blue
flowers on the ledges, broken white marble column fragments embedded in the rock, a thin waterfall trickling from
one side, a few small floating rock shards around it.

Style: high quality stylized 3D game art like a polished tactics game, low-poly sculpted look with crisp edges,
soft golden light filtering from the upper left, gentle green shadows, readable at small size, no text, no letters, no grid overlay, no frame, no characters.
```

```bash
python3 scripts/plateau-sheet.py <image> elfe
```

### Prompt : Atelier à vapeur (Gnomes)

Gabarit : `docs/gabarits/plateau-gnome.png` · légende : bleu = caisses, vert = machines, blanc = poteaux, orange = grille à vapeur animée.

```text
Use the attached template image as an exact layout guide: repaint it as a finished game board, keeping its geometry
exactly — same image size, same position and outline of the board, same isometric angle (the template grid only shows
where things go: do not paint it), same thickness edge and the same overall shape of the rock mass below. Keep the pure
magenta (#FF00FF) background everywhere outside the board and the rock, flat and untouched, with no shadow, glow, smoke
or sparks on it.

Subject: a floating island arena, built as a gnome steam workshop, seen from above at the template's isometric angle.
The flat top surface is one continuous natural ground: NO tiles, NO flagstones, NO bricks, NO square pattern and NO grid
lines at all (the game draws its own grid on top). It is a worn workshop floor: grey stone with a few large irregular riveted brass plates set flush (not aligned to any grid), oil stains, scattered bolts and sawdust. The whole top must stay flat and clearly walkable, evenly
lit, with no tall objects, nothing standing up, no characters on it.

Colored cells of the template are instructions, not colors to keep:
- blue cells: plain floor with some sawdust and straw (a crate will be added on top later);
- green cells: a round brass base plate with bolts, flush with the floor (a machine will be added later);
- white cells: a small square iron base plate (a post will be added later);
- orange cells: a small round brass floor grate, centered in the cell (steam will puff from it);
- grey checker cells: plain ground (the checker only shows where the cells are; do not paint it).
No color of the template must remain visible.

The board edge is a thick band of grey masonry with riveted brass plates. Below it, the rock mass is a jagged
inverted mountain of grey stone blocks held together by riveted brass and copper plates, copper pipes running along
the faces with small puffs of white steam, a big brass gear half sunk in the rock, a hanging lantern with warm light,
chains and a dangling hook, a few small floating rock shards around it.

Style: high quality stylized 3D game art like a polished tactics game, low-poly sculpted look with crisp edges,
warm lantern light and brass reflections, soft shadows, readable at small size, no text, no letters, no grid overlay, no frame, no characters.
```

```bash
python3 scripts/plateau-sheet.py <image> gnome
```

### Prompt : Marécage des profondeurs (Nalga) — deux niveaux

L'arène Nalga est une **odyssée sous-marine** : le combat alterne à chaque tour entre la **surface** et le **niveau -1**,
sous l'eau. Le terrain est exactement le même aux deux niveaux (mêmes cases, mêmes obstacles, mêmes flaques) : seul le
rendu change. Il faut donc **deux plateaux peints sur le même gabarit**, qu'on reconnaît au premier coup d'œil :

| | Surface | Niveau -1 |
|---|---|---|
| lumière | plein jour, chaude, soleil doré venu d'en haut à gauche | pénombre bleu nuit, rais de lumière qui tombent de la surface |
| sol | vase mouillée, ardoise, mousse, nénuphars, reflets du ciel | sable pâle et roche de fond, coquillages, reflets ondulants (caustiques) |
| couleurs | vert marais, ocre, brun, touches de rose (fleurs de nénuphar) | bleu profond, turquoise, violet, accents vert fluo bioluminescents |
| socle (le « cône ») | une colonne d'eau translucide où l'on devine le niveau -1 | roche de fond massive, coraux et algues géantes, bulles qui montent |

Gabarits : `docs/gabarits/plateau-nalga.png` (et `plateau-nalga-180.png` pour la vue opposée), plateau 18 × 18 ·
légende : bleu = algues, vert = souches, blanc = coraux, orange = flaque d'eau animée.

Pour que les deux images se superposent case pour case, peindre d'abord la surface, puis joindre **le gabarit et la
surface peinte** au générateur pour le niveau -1 (« same board, same layout, now underwater »).

#### Surface

```text
Use the attached template image as an exact layout guide: repaint it as a finished game board, keeping its geometry
exactly — same image size, same position and outline of the board, same isometric angle (the template grid only shows
where things go: do not paint it), same thickness edge and the same overall shape of the mass below. Keep the pure
yellow (#FFE600) background everywhere outside the board and the mass, flat and untouched, with no shadow, glow, smoke
or sparks on it.

Subject: the SURFACE level of a sunken swamp arena, in broad daylight, seen from above at the template's isometric
angle. The flat top surface is one continuous natural ground: NO tiles, NO flagstones, NO bricks, NO square pattern and
NO grid lines at all (the game draws its own grid on top). It is a shallow sunlit marsh: dark wet mud and slate, tufts
of moss and short grass, scattered lily pads with a few pink water-lily flowers, thin films of water reflecting a blue
sky, small pebbles. The whole top must stay flat and clearly walkable, evenly lit, with no tall objects, nothing
standing up, no characters on it.

Colored cells of the template are instructions, not colors to keep:
- blue cells: plain mud with the base of a clump of reeds and seaweed at ground level (tall plants will be added later);
- green cells: a dark ring of rotten wood and roots at ground level (a drowned stump will be added later);
- white cells: plain ground with a small flat ring of pale coral rubble and shells (a coral will be added later);
- orange cells: a small round puddle of clear shallow teal water, centered in the cell, filling about half of it;
- grey checker cells: plain ground (the checker only shows where the cells are; do not paint it).
No color of the template must remain visible.

The board edge is a thick slab of wet mud and slate, with water lapping along it. The mass below the board is NOT rock:
it is a deep column of clear blue-green WATER, seen in cross-section like a cut-away aquarium, the same shape as the
template mass. The water gets darker and bluer with depth. Inside it, blurred and dim as if seen through deep water,
we glimpse the drowned level below: a pale sandy seabed with kelp forests, violet and pink corals, sunken stumps and
glowing lime green specks; shafts of sunlight slanting down from the surface, small bubbles and a few small fish.
The bottom tip of the mass fades into dark navy blue.

Style: high quality stylized 3D game art like a polished tactics game, hand-painted textures, crisp readable shapes,
warm golden daylight from the upper left, readable at small size, no text, no letters, no grid overlay, no frame, no
characters.
```

```bash
python3 scripts/plateau-sheet.py <image> nalga
```

#### Niveau -1 (sous l'eau)

Joindre le gabarit **et** la surface peinte.

```text
The first attached image is a layout template, the second is the same game board already painted at the surface.
Paint the SAME board one level deeper, UNDERWATER, keeping the template's geometry exactly — same image size, same
position and outline of the board, same isometric angle, same thickness edge and the same overall shape of the mass
below (the template grid only shows where things go: do not paint it). Keep the pure yellow (#FFE600) background
everywhere outside the board and the mass, flat and untouched, with no shadow, glow, bubbles or particles on it.

Subject: the UNDERWATER level -1 of a sunken swamp arena, on the sea floor, seen from above at the template's isometric
angle. The flat top surface is one continuous natural sea floor: NO tiles, NO flagstones, NO bricks, NO square pattern
and NO grid lines at all (the game draws its own grid on top). Pale blue-grey sand and smooth dark seabed rock, shells,
starfish, small sea urchins, patches of short sea grass, rippling light caustics dancing on the sand, everything bathed
in deep blue-teal water light. The whole top must stay flat and clearly walkable, evenly lit, with no tall objects,
nothing standing up, no characters on it. It must look unmistakably underwater, much darker and bluer than the surface
board, while staying readable.

Colored cells of the template are instructions, not colors to keep (they are at the same places as on the surface board):
- blue cells: sand with the holdfast base of a giant kelp at ground level (the tall kelp will be added later);
- green cells: a dark ring of drowned rotten wood covered in barnacles at ground level (a stump will be added later);
- white cells: a small flat ring of glowing violet coral rubble (a coral will be added later);
- orange cells: a small round spring of clear glowing turquoise water with tiny bubbles rising, centered in the cell,
  filling about half of it;
- grey checker cells: plain sea floor (do not paint the checker).
No color of the template must remain visible.

The board edge is a thick slab of dark seabed rock crusted with barnacles. Below it, the mass is a jagged inverted
mountain of dark blue-black rock, covered in violet tube corals, branching pink corals, sea anemones, long ribbons of
kelp swaying down, glowing lime green and cyan bioluminescent spots, small strings of bubbles rising along it. No sky,
no sunlight from the side: only faint light rays falling from far above.

Style: high quality stylized 3D game art like a polished tactics game, hand-painted textures, crisp readable shapes,
cold deep-blue underwater light with soft light rays from above, glowing cyan and lime accents, readable at small size,
no text, no letters, no grid overlay, no frame, no characters.
```

```bash
python3 scripts/plateau-sheet.py --bas <image> nalga
```

Le même couple de prompts sert pour la vue opposée, sur `plateau-nalga-180.png` (`--180`, et `--bas --180`).

#### Niveau -1 sans cône, et plafond du marais

Au niveau -1, le cône sous le plateau disparaît : on est **sous** le marais, pas au-dessus du vide. Le plateau du -1
est repeint sans socle, et l'ambiance vient d'une **image fixée en haut de l'écran** : le dessous du marais vu
d'en bas, comme un plafond de vase, de racines et d'algues qui pend sur toute la largeur de la page.

Gabarit : `docs/gabarits/plateau-nalga-sans-socle.png` (dessus et épaisseur seulement) :

```bash
node scripts/plateau-gabarit.mjs --sans-socle nalga
```

Plateau du -1 sans cône : joindre ce gabarit **et** le plateau du -1 déjà peint (pour garder le même sol).

```text
The first attached image is a layout template, the second is the same underwater game board already painted.
Repaint ONLY the board itself: its flat top and its thin thickness edge, keeping the template's geometry exactly —
same image size, same position and outline of the board, same isometric angle, same thickness edge (the template grid
only shows where things go: do not paint it). There is NOTHING below the board: no rock mass, no cone, no roots, no
seaweed or bubbles hanging under it, no shadow. Keep the pure yellow (#FFE600) background everywhere outside the board,
flat and untouched.

Keep the top surface exactly as on the painted reference: the UNDERWATER sea floor of a sunken swamp, pale blue-grey
sand and smooth dark seabed rock, shells, starfish, small sea urchins, short sea grass, rippling light caustics, deep
blue-teal water light. NO tiles, NO square pattern and NO grid lines (the game draws its own grid). Flat, walkable,
nothing standing up, no characters.

Colored cells of the template are instructions, not colors to keep:
- blue cells: sand with the holdfast base of a giant kelp at ground level;
- green cells: a dark ring of drowned rotten wood covered in barnacles at ground level;
- white cells: a small flat ring of glowing violet coral rubble;
- orange cells: a small round spring of clear glowing turquoise water with tiny bubbles, centered in the cell;
- grey checker cells: plain sea floor.
No color of the template must remain visible.

The thickness edge is a thin slab of dark seabed rock crusted with barnacles, with a clean straight bottom edge.

Style: high quality stylized 3D game art like a polished tactics game, hand-painted textures, cold deep-blue underwater
light, glowing cyan and lime accents, no text, no letters, no grid overlay, no frame, no characters.
```

```bash
python3 scripts/plateau-sheet.py --bas <image> nalga
```

Plafond du marais (image en haut de l'écran au niveau -1) :

```text
Game background overlay for a fantasy tactics game, hand-painted stylized illustration in the same style as the
attached underwater board: soft painterly brushwork, chunky readable shapes, deep blue-teal underwater light.

Subject: the UNDERSIDE of a deep swamp, seen from below, from the bottom of the water: a ceiling of dark wet mud,
peat and tangled roots that fills the TOP of the image across its whole width, as if the viewer were deep under the
marsh looking up. Hanging from it: drowned tree roots, long ribbons of dark green seaweed and kelp, drips of mud
forming soft stalactites, barnacles, a few shells and bones stuck in the mud, small glowing lime green and cyan
mushrooms and bioluminescent specks, tiny strings of bubbles. A faint, cold greenish light filters through a few
thin gaps in the mud, in soft rays.

Shape: the top edge of the image is fully covered by the mud ceiling. Its BOTTOM edge is a very irregular, jagged
hanging silhouette, like an inverted mountain range: shallow in most places (about 10 to 20 % of the image height),
with a few long hanging masses of roots and seaweed that reach much lower — one long mass hanging down at the far
left, one at the far right (both reaching about 45 % of the image height), and smaller drips around one fifth and
two thirds of the width. The centre of the image stays fairly shallow so the game board below stays visible.
The lower parts of the hanging shapes fade slightly into the murky blue water, darker at the top, lighter at the tips.

Image format: very wide landscape, 3:1 aspect ratio. Below the hanging silhouette, a plain flat solid bright yellow
(#FFFF00) background everywhere, no water haze, no particles, no shadow on it. No ground, no characters, no text,
no letters, no frame.
```

Détourage (bord doux, sans liseré jaune), puis le jeu la pose en haut de l'écran, sur toute la largeur, et la fait
descendre en fondu quand on passe au -1 :

```bash
python3 scripts/detoure.py <image> src/assets/tiles/nalga/plafond.png
```

### Prompt : Aire des augures (Scribs)

Gabarit : `docs/gabarits/plateau-scribs.png` (`node scripts/plateau-gabarit.mjs scribs`) · légende : **cyan** = ponts,
**bleu** = perchoirs, **vert** = tas d'os, **blanc** = pierres levées, **violet** = Grand nid, **orange** = glyphes
animés, **jaune** = brasiers animés ; magenta = la mer de nuages (rien à peindre), gris sous chaque piton = son éperon
de roche. Joindre **le gabarit** et **une image de héros Scribs** (style). Le jeu pose lui-même perchoirs, os, pierres,
nid, orbes, bannières et animations.

```text
Two images are attached: a template and a character for style. Use the template as an exact layout guide and repaint
it as a finished game board, keeping its geometry exactly: same image size, same position and outline of every rock
top and every bridge, same isometric angle (the template grid only shows where things go: do not paint it), same
thickness edges and the same shape of the grey rock spurs below. Keep the pure magenta (#FF00FF) background everywhere
outside the rocks and bridges, flat and untouched: no cloud, no sky, no shadow, glow, dust or feathers on it.

SHAPE, the most important rule: the board is NOT one island. It is FIVE separate flat-topped rock pillars floating in
the air, exactly where the template puts them (one at the left, one at the right, a large one in the centre, a small
one at the top and a small one at the bottom), linked only by the cyan strips, which are rope-and-plank bridges:
four long wide walkways, three cells wide, around the outside, and two short bridges, two cells wide, from the left
and right pillars to the centre. Between them there is nothing: magenta background. Do not join the pillars, do not
fill the gaps, do not change the width of the bridges.

Subject: the sacred mountain-top eyrie of bird-skull shamans, high above the clouds, seen from above at the template's
isometric angle. Materials: warm ochre and sand-coloured sandstone, bleached bone, cream and brown feathers, dark
weathered wood, frayed rope, dark red cloth, acid-green glowing scribbled glyphs.
The flat top of each pillar is one continuous natural ground: weathered ochre sandstone with soft cracks, grit, a few
small feathers and faint scratched glyphs. NO tiles, NO flagstones, NO square pattern and NO grid lines at all (the
game draws its own grid on top). The tops must stay flat and clearly walkable, evenly lit, with nothing standing up
and no characters.

Colored cells of the template are instructions, not colors to keep. Paint each detail on its exact cell, no more, no
less:
- cyan cells: a wide rope-and-plank walkway covering every cyan cell, its whole width, dark weathered planks laid
  ACROSS the walkway (from one side rope to the other), two thick ropes along its two outer sides only, held by
  short wooden posts where it meets a pillar; under a walkway there is no rock, only the thin planks and a few
  hanging ropes;
- blue cells: plain sandstone with a small ring of stones at the foot (a tall eagle perch will stand there);
- green cells: plain sandstone with a few scattered small bones (a heap of bones will be added);
- white cells: plain sandstone with a darker patch at the foot (a standing stone will be added);
- the 4 violet cells in the centre, as one group: a shallow round hollow in the rock lined with twigs and feathers,
  covering exactly those four cells (a giant nest will be added);
- orange cells: a few scribbled glyphs carved flat in the rock, centred in the cell;
- yellow cells: a small flat ring of stones and bird bones with ash in the middle, centred in the cell;
- grey checker cells: plain ground (the checker only shows where the cells are; do not paint it).
No color of the template must remain visible.

Edges: each pillar top ends in a clean sharp rock edge exactly where the template's grid ends, with a few small tufts
of dry grass and feathers caught on it. Below each pillar, its rock spur follows the template's grey shape: layered
ochre and grey sandstone tapering to a jagged point, carved with large scribbled glyphs glowing acid green, a few
eagle nests tucked into ledges, strips of dark red cloth and strings of small bird skulls hanging from the rock,
wisps of white cloud clinging to the lower part, one or two small rocks floating beside it.

Style: high quality stylized 3D game art like a polished tactics game, low-poly sculpted look with crisp faceted
edges, bright daylight from the upper left, soft shadows, readable at small size, no text, no letters, no grid
overlay, no frame, no characters.
```

```bash
python3 scripts/plateau-sheet.py <image> scribs
```

Les quatre coins du quadrillage sont des cases de rocher (piton du haut, camp de droite, piton du bas, camp de
gauche) : le script les trouve comme pour un plateau carré. S'ils sont faux, relancer avec `--gabarit`.

#### Retouche : remettre le plateau sur la géométrie du gabarit

Premier essai (1254 × 1254) : beau rendu, mais hors gabarit, donc inutilisable tel quel (la grille du jeu ne tombe
pas sur le sol peint) :
- **perspective** : l'avant est plus grand que l'arrière (le piton du bas descend à y ≈ 865 au lieu de ≈ 775), les
  bords ne sont pas parallèles ;
- **camps carrés** (5 × 5 environ) au lieu de rectangles de 7 cases le long du bord sur 4 de profondeur ;
- **passerelles extérieures de 2 cases** au lieu de 3 (aussi larges que les petits pitons) ;
- **ponts intérieurs** posés en travers, d'un coin de camp au coin du piton central, au lieu de partir tout droit
  du bord intérieur du camp ;
- un **dallage** carré peint sur le dessus (double grille avec celle du jeu).

Joindre **le gabarit en première image** et **le plateau raté en seconde** (pour le style seulement) :

```text
Two images are attached. Image 1 is a layout template; image 2 is a previous painting of the same game board.
Repaint the board of image 2 so that it matches the geometry of image 1 EXACTLY, keeping the style, materials,
colors, lighting and decorations of image 2 (ochre sandstone pillars, rope-and-plank walkways with wooden posts and
dark red cloth, bird skulls, nests, feathers, green glowing glyphs on the rock, little clouds under the spurs).
Output: the same size as image 1. Every rock top, every walkway and every edge must sit exactly on top of the
corresponding shape of image 1, as if image 1 were traced; nothing may be larger, smaller or shifted.

Fix these mistakes of image 2:
1. CAMERA: true orthographic isometric projection, NO perspective at all. All parallel edges stay parallel; the far
   pillar and the near pillar are drawn at exactly the same scale; each cell of the template grid is a diamond
   exactly twice as wide as it is tall, the same size everywhere on the board.
2. CAMPS: the left and right pillars are NOT squares. Each one is a long rectangle, 7 cells long along the outer edge
   of the board and 4 cells deep, exactly like the template.
3. OUTER WALKWAYS: the four long walkways are 3 cells wide, as wide as the small top and bottom pillars, covering
   every cyan cell of the template, with the ropes only along their two outer sides.
4. INNER BRIDGES: the two short bridges are 2 cells wide and 1 cell long; each goes straight from the inner edge of
   a camp to the facing edge of the central pillar, exactly on the template's cyan cells, never from corner to
   corner.
5. GROUND: the top of every pillar is one continuous natural sandstone surface with soft cracks, grit and a few
   feathers: NO tiles, NO flagstones, NO square pattern, NO grid lines (the game draws its own grid).
6. Painted details stay on their template cells: a small ring of stones on each blue cell, a few small bones on each
   green cell, a darker patch on each white cell, a shallow hollow lined with twigs and feathers over the 4 violet
   cells, scribbled glyphs on each orange cell, a small ring of stones and bird bones with ash on each yellow cell.
   Nothing standing up on the tops, no characters, no color of the template left visible.

Keep the pure magenta (#FF00FF) background everywhere outside the pillars, walkways and rock spurs, flat and
untouched. No text, no letters, no grid overlay, no frame.
```

Deuxième essai, avec ce prompt et les deux images : même défaut (camps carrés, passerelles de 2 cases, ponts
intérieurs de coin à coin, perspective). Le générateur recopie la forme du plateau joint, comme pour les Mines.

#### Ébauche à habiller (troisième méthode)

**Intégré** (plateau retenu 1254 × 1254). Ce qui a marché : l'ébauche seule, dans une **conversation neuve** du
générateur (dans l'ancienne, il redessinait le plateau gardé en mémoire, quelle que soit l'image jointe). Le rendu
suit l'ébauche à quelques pixels près, un peu plus grand ; découpé avec les coins mesurés à la main :
`python3 scripts/plateau-sheet.py --coins=633,87,88,375,1163,378 <image> scribs`. Les animations sont posées sur les
motifs peints (positions fractionnaires de `plateaux.json`).

On ne lui donne plus de consigne en couleurs, mais une **ébauche aux couleurs du rendu** : sable des pitons, planches
des passerelles (joints en travers), roche des éperons, aux formes exactes, sans quadrillage. Il n'a plus qu'à
l'habiller. `node scripts/plateau-gabarit.mjs --ebauche scribs` → `docs/gabarits/plateau-scribs-ebauche.png`.
Joindre **l'ébauche seule** (aucun plateau précédent, aucun personnage) :

```text
One image is attached: a rough flat-colored 3D blockout of a game board. Turn it into a finished, detailed painting
of the SAME board: keep every shape exactly where it is and exactly as large as it is. This is a texturing and
detailing pass, not a redesign: same image size, same camera, same outline of every rock top, every walkway and
every rock spur, pixel for pixel. Do not move, resize, rotate, reshape, add or remove any pillar or walkway. The
camera is a true orthographic isometric view with no perspective: keep it.

The blockout shows five flat-topped sandstone pillars floating in the air (two long rectangular camps at the left
and right, a square one in the centre, two small square ones at the top and bottom), linked by plank walkways: four
long walkways three cells wide around the outside, and two very short ones from the camps to the centre. The magenta
background is empty sky: keep it pure flat magenta (#FF00FF), untouched, with no cloud, shadow, glow or dust on it.

Paint it as the sacred mountain-top eyrie of bird-skull shamans:
- pillar tops: one continuous surface of weathered ochre sandstone with soft cracks, grit, a few small tufts of dry
  grass and feathers along the edges. NO tiles, NO flagstones, NO square pattern, NO grid lines. Flat, evenly lit,
  nothing standing up, no characters;
- walkways: dark weathered wooden planks laid across exactly as in the blockout, a thick rope along each of their two
  outer sides held by short wooden posts at both ends, a few frayed ropes and strips of dark red cloth hanging
  underneath; no rock under the walkways;
- rock spurs under the pillars: layered ochre and brown sandstone tapering to a jagged point, large scribbled glyphs
  glowing acid green carved into the rock, eagle nests with eggs tucked into ledges, strings of small bird skulls and
  long strips of dark red cloth with a white feather hanging from the edges, a few wisps of white cloud clinging to
  the lower part, one or two small rocks floating beside each spur.
The small colored marks on the tops become flat details painted on the ground, at exactly the same spot and the same
size, and no mark color may remain:
- blue mark: a small flat ring of grey stones; green mark: a few small scattered bones;
- white mark: a darker round patch of ground; the large violet square in the centre: a shallow round hollow lined
  with twigs and feathers, exactly as large as the violet square;
- orange mark: a small scribbled sun-and-eye glyph carved flat in the rock; yellow mark: a small flat ring of stones
  and bird bones with ash in the middle.

Style: high quality stylized 3D game art like a polished tactics game, low-poly sculpted look with crisp faceted
edges, bright daylight from the upper left, soft shadows, readable at small size. No text, no letters, no grid
overlay, no frame, no characters.
```

## Vue opposée (180°) : plateau vu depuis le coin d'en face

Le bouton **⟲ Tourner** (ou la touche **R**) montre le plateau depuis le coin opposé : les héros et les décors passent
de l'autre côté et se dessinent dans le bon ordre, les clics visent la bonne case.

**Sans image en plus**, le jeu réutilise le plateau de face : il tourne le **dessus** d'un demi-tour (le sol vu de
l'autre côté), et garde l'épaisseur et le socle tels quels. Comme les sols sont continus, sans objet debout, le rendu
tient déjà. La lumière, elle, vient alors de la droite.

**Pour une vue opposée parfaite**, avec la lumière à gauche et les deux autres flancs du socle, on peint un deuxième
plateau par arène :

1. Le gabarit de la vue opposée, avec les cases de décors et d'animations tournées d'un demi-tour (déjà généré pour
   les huit arènes, dans `docs/gabarits/plateau-<arène>-180.png`) :

   ```bash
   node scripts/plateau-gabarit.mjs --180 elfe
   ```

2. Joindre au générateur **ce gabarit** et **le plateau de face** (`src/assets/tiles/elfe/plateau.png`), comme
   référence de matières et de couleurs, avec le prompt de l'arène (plus haut) précédé du bloc ci-dessous.

3. Installer l'image : le script écrit `plateau-180.png` et `plateau-180.json` à côté du plateau de face.

   ```bash
   python3 scripts/plateau-sheet.py --180 <image> elfe
   ```

   Dès que ces deux fichiers sont là, le jeu les utilise pour la vue opposée, au lieu du dessus tourné.

### Bloc à placer AVANT le prompt de l'arène

```text
This is the SAME floating island arena as the second attached image, now seen from the opposite corner (the camera
walked around to the other side): repaint it on the attached template, which gives the exact geometry and where each
marked cell is from this new point of view. Keep exactly the same materials, colors, ground texture and style as the
reference image, so both views clearly show the same place; light still comes from the upper left of the image.
The two side faces of the thickness and the rock mass below are the two OTHER sides of the island (not visible on the
reference): paint them in the same style, with new but matching details (roots, cracks, waterfalls, crystals…).
```

---

## Mines de mithril : plateau hexagonal

Nouveau tracé (x,y) : statues (3,2) (8,3) (3,8) (8,9) ; gisements (9,2) (2,9) ; colosse 2 × 2 en (5,5) ; mithril animé
(8,1) (10,3) (1,8) (3,10) ; cases à orbes (7,4) (4,7) ; bases bleue (0,11) et rouge (11,0) ; portail A (0,0) ↔ B (11,11).
Bases, orbes et portails ne sont pas peints : le jeu les pose.

Gabarit : `docs/gabarits/plateau-nain.png` (`node scripts/plateau-gabarit.mjs --hexagone nain`) · légende : **bleu** =
statues, **vert** = gisements, **blanc** = colosse, **orange** = mithril animé, **brun-rouge** = hors quadrillage.

Joindre **le gabarit seul**. Avec l'ancien plateau carré en référence de style, le générateur reprenait sa forme carrée
et sa disposition (1er essai : losange, 2 socles de statue au lieu de 4, veines mal placées) ; le style est donc décrit
en mots. Découpe : `python3 scripts/plateau-sheet.py --coins=697,107,123,371,1275,365 <image> nain`.

```text
One image is attached: a template. Use it as an exact layout guide and repaint it as a finished game board, keeping its
geometry exactly: same image size, same position and outline of the board, same isometric angle, same thickness edge
and the same overall shape of the mass below. Keep the pure magenta (#FF00FF) background everywhere outside the board
and the mass below, flat and untouched, with no shadow, glow, dust or sparks on it.

SHAPE, the most important rule: the board is a wide HEXAGON, exactly like the template, NOT a square and NOT a diamond.
Its top edge and its bottom edge are long flat horizontal lines; its left and right ends are sharp points. The square
playing grid sits inside the hexagon as a diamond, and the four triangular areas between the diamond and the hexagon's
edge are non-walkable ground. Do not turn the board into a square island and do not put pillars at the diamond's
corners.

Subject: a floating island arena, the great hexagonal hall of a dwarven mithril mine, seen from above at the
template's isometric angle. Materials: warm brown and grey mine rock, pale blue-white glowing mithril, polished gold,
hammered steel, old wooden beams, warm golden lantern light.
The flat top surface of the playing field (the diamond) is one continuous natural ground: NO tiles, NO flagstones, NO
bricks, NO square pattern and NO grid lines at all (the game draws its own grid on top). It is worn, packed mine rock
in warm brown and grey, with a few hairline cracks, scattered gravel, rock dust and a few small gold flecks. The whole
top must stay flat and clearly walkable, evenly lit, with no tall objects, nothing standing up, no characters on it.

Colored cells of the template are instructions, not colors to keep. Paint each detail on its exact cell, and paint
exactly as many as there are colored cells, no more, no less:
- the 4 blue cells: plain rock with a low flat square plinth of cut stone edged with a thin band of gold, filling the
  cell (a dwarf statue will be added on top later);
- the 2 green cells: plain rock with a low flat bed of rubble and small mithril shards (a mithril deposit will be
  added later);
- the 4 white cells in the middle, as one group: one single low, flat octagonal dais of cut stone covering exactly
  those four cells, inlaid with a ring of gold and angular dwarven runes, flush with the ground (a colossal statue
  will stand on it);
- the 4 orange cells: a short, thin vein of pale blue-white mithril showing through a crack in the rock, flat,
  centered in the cell;
- grey checker cells: plain ground (the checker only shows where the cells are; do not paint it);
- the brown-red area between the grid and the hexagon's edge: NOT part of the playing field. Paint it as a different,
  clearly non-walkable ground, a step lower: rough dark rock crossed by mine-cart rails and wooden sleepers, heaps of
  ore and rubble, wide glowing mithril veins, a few crates, picks and barrels lying flat. The playing field ends in a
  clean straight line exactly where the grid ends; it is exactly as large as the grid, its four corners are the four
  corners of the grid, and the brown-red area is never wider than on the template.
No color of the template must remain visible.

All along the outer rim of the hexagon, and only there, runs a low wall of massive cut stone blocks banded with
hammered steel and gold, carved with angular dwarven runes, with a short squat stone pillar carrying a small golden
lantern at each of the SIX corners of the hexagon (two at the pointed left and right ends, four at the ends of the
flat top and bottom edges).
Below it, the mass is a huge chunk of mine rock shaped as an inverted wedge that tapers to a point, following the
template's grey shape: layers of brown and grey rock run through with glowing veins of pale blue-white mithril and
clusters of mithril crystals, wooden support beams bolted to the rock, a length of broken rail hanging over the edge,
chains, one hanging mine cart and two lanterns with warm golden light, a few loose rocks and crystals floating around.

Style: high quality stylized 3D game art like a polished tactics game, low-poly sculpted look with crisp edges, warm
lantern light from the upper left and a cool pale blue glow from the mithril, soft shadows, readable at small size,
no text, no letters, no grid overlay, no frame, no characters.
```

Plateau retenu (1402 × 1122) : généré avec le prompt ci-dessus, puis retouché par le générateur pour **effacer** les
socles de statue, les gravats et les veines peints sur le sol (mal placés d'une case environ) ; seul l'octogone du
colosse est gardé. Le jeu dessine statues, gisements et veines animées à leurs cases. Découpé avec les coins ci-dessus.
Le sol peint n'était pas un parallélogramme exact (bords du haut moins pentus que ceux du bas) : l'image a été
redressée par une déformation en perspective qui ramène les 4 coins du sol sur un parallélogramme, puis découpée avec
`--coins=700,88,123,370,1277,369`.

---

## Totems de Kaliana (Planté totémique) : `totems`

Quatre totems posés sur le plateau par Kaliana (Kawap), communs à toutes les arènes : `src/assets/tiles/totems/`.
Joindre une capture du plateau comme référence de style et d'angle. Sans image, le jeu dessine un poteau à leur couleur.

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/totems totem-feu totem-eau totem-foudre totem-terre
```

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same hand-painted style as the reference
image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights,
soft light from the upper left; consistent scale and camera angle (true 2:1 isometric view from the front).
Image format: landscape with a 3:2 aspect ratio. Four separate assets in a single row, evenly spaced, with generous
empty space between them, nothing overlapping, all exactly the same size and height.

Each asset is a small shamanic tribal totem pole of carved wood planted in a small mound of earth and stones, standing
on an area the size of one floor tile, about one and a half tiles tall, with no floor tile under it. Same shape for
all four, carved with a stylized animal face, feathers and painted bands; only the elemental spirit on top changes,
with a soft glow of its color:
1) fire totem: a blazing flame crowning the pole, orange and red painted bands, glowing embers;
2) water totem: a floating swirl of water droplets crowning the pole, blue and turquoise painted bands;
3) lightning totem: a crackling yellow lightning bolt crowning the pole, yellow and white painted bands, small sparks;
4) earth totem: a mossy rock with a sprouting green shoot crowning the pole, green and brown painted bands, small leaves.

On a plain flat solid magenta (#FF00FF) background, no ground plane around the assets, no cast shadows on the background,
no text, no labels, no numbers, no signature, no watermark, no frame.
```

## Extension du plateau : le décor peint derrière le haut de la map (toutes les arènes)

Au-dessus du plateau, l'écran est vide. L'**extension** le comble : un décor peint **d'un seul tenant avec le
plateau**, dans la même image, aussi soigné que lui (sanctuaire, ruines, temple…). Il se dresse derrière les deux
bords du haut, du coin gauche au coin droit, comme si l'île continuait vers l'arrière. Il n'a **pas de quadrillage** et
**n'est pas jouable** : la grille du jeu reste le losange, calé sur ses trois coins comme avant. Le jeu dessine
tout ce qui dépasse de la grille tel quel : l'extension suit le zoom et le déplacement de la vue.

1. Gabarit à extension : le plateau est un peu plus petit et plus bas, pour laisser la place au décor.

   ```bash
   node scripts/plateau-gabarit.mjs --extension necro
   ```

   → `docs/gabarits/plateau-necro-extension.png`. Couleurs : celles du plateau peint (damier = sol, bleu, vert,
   blanc = pieds de décors, orange = cases animées), plus le **bleu ardoise** : l'extension.

2. Joindre au générateur **le gabarit** et **le plateau actuel** de l'arène (`src/assets/tiles/<arène>/plateau.png`,
   pour garder exactement son style), avec le prompt de l'arène. Format carré.

3. Découper et installer, avec les coins du gabarit à extension :

   ```bash
   python3 scripts/plateau-sheet.py --extension <image> necro
   ```

### Prompt : Ossuaire des âmes (Nécro) avec son sanctuaire

Gabarit : `docs/gabarits/plateau-necro-extension.png` (plan du crâne, 18 × 18) · légende : bleu = gibets, vert = tas
d'os, blanc = orbites (fosses à crâne), violet = mausolée (2 × 2), orange = âmes animées, bleu ardoise =
extension (le sanctuaire).
Joindre aussi le plateau actuel (`src/assets/tiles/necro/plateau.webp`) : **le plateau garde exactement ce design**.
Puis l'installer en ×2 au plus (voir « Plateau peint d'un seul tenant ») : le ×4 fait ramer le jeu.

Premier essai (8 décembre) : le sanctuaire est exactement celui qu'on veut, mais le générateur a **agrandi le plateau**
(il remplit presque toute l'image) et a **bâti le sanctuaire sur les dernières rangées du dessus** au lieu de derrière.
D'où les règles strictes en tête du prompt. Si ça recommence, lui renvoyer le gabarit et le résultat avec la correction
ci-dessous.

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. Do NOT move, enlarge, shrink or re-frame the board. The output must have exactly the same size as the template,
   and the four corners of the board's flat top surface must land on exactly the same pixels as in the template.
   The board stays as small and as low in the image as in the template, with the same empty space around it.
2. The flat top surface of the board (the gridded diamond of the template) is ground only, from edge to edge,
   all the way to its two back edges: nothing of the sanctuary stands on it, not even on its back rows — no wall,
   fence, statue, tomb, tree, step or stair on any grid cell. The sanctuary starts just BEHIND the two back edges.
3. The sanctuary is painted ONLY inside the slate-blue area of the template and never outside it.
4. The colored cells of the template keep their exact positions (see below).

Use the first attached image as an exact layout guide and the second attached image as the exact style and design
reference. Repaint the template as a finished game board: the floating ossuary island of the second image, same design,
same materials, same colors, same details, same rock mass below with its skull niches, roots, hanging cage lantern and
teal spectral waterfalls, but fitted exactly to the template's geometry — same image size, same position and outline of
the board, same isometric angle, same thickness edge. The template grid only shows where things go: do not paint it.

The flat top surface is one continuous ground of packed dark earth, worn slate flagstones half sunk in it, moss and dry
grass, scattered bones and small skulls, a few cracked slabs glowing teal: NO regular tiles, NO grid lines (the game
draws its own grid on top). It stays flat, clearly walkable and evenly lit, with no tall objects on it.
Colored cells are instructions, not colors to keep:
- blue cells: plain ground with a rusty iron ring and chain fixed in the ground (a gibbet will be added on top);
- green cells: plain ground with a few scattered bones (a low pile of bones will be added on top);
- white cells: a small dug grave pit, its bottom glowing teal (the eyes of the skull: a soul beam comes out of them);
- violet cells (2 × 2 block in the center): a low square base of worn grey stone with a faint violet glow (a mausoleum
  will be added on top);
- orange cells: a small cracked slab with a teal soul glow coming from below, centered in the cell.

SHARPNESS: render at the highest resolution available (4096 × 4096 if possible), crisp and sharp everywhere:
clean edges, readable stone and earth texture, fine brushwork. No blur, no soft focus, no depth of field, no haze.

THE EXTENSION (slate-blue area of the template, behind the two top edges of the board): paint there, as one piece with
the island and with the same quality, care and level of detail, the SANCTUARY OF SOULS standing on the back of the
island, as if the island continues backward and rises: the same blue-grey stone, built on the same rock mass.
Behind the top corner: a ruined gothic chapel of dark stone with a broken pointed arch, a cracked rose window glowing
pale teal from within, a small bell tower with a silent bell, and a wide worn staircase coming down to the top edge of
the board. Left and right, behind the two top edges, down to the left and right corners: terraces of an old graveyard
climbing toward the chapel — leaning tombstones, celtic crosses, two small mausoleums with rusty iron doors, a statue
of a hooded weeping angel with folded wings on each side, wrought-iron fences, dead twisted trees with bare branches,
candles on the steps, ghostly teal soul wisps rising from open graves, a few crows. Its silhouette follows the
slate-blue area: highest behind the top corner, lower toward the left and right corners.
Everything of the extension stands BEHIND the board: nothing covers, overlaps or casts shadow on the top surface of the
board, and the board's two top edges stay clearly visible as a clean border. No grid, no tiles on the extension.

Keep the pure magenta (#FF00FF) background everywhere outside the island, its rock mass and the extension, flat and
untouched, with no shadow, glow, smoke or particles on it. No characters, no text, no labels, no frame, no watermark.
```

Correction à envoyer avec le gabarit et l'image ratée, si le plateau a encore bougé :

```text
The sanctuary design is perfect, keep it exactly. But fix the layout: put the board back at exactly the size and
position of the template (first image) — smaller and lower in the frame, its four top corners on the same pixels as
the template. Its flat top is ground only, edge to edge: move every wall, fence, statue, tomb, tree and stair of the
sanctuary off the top surface, to just behind its two back edges, inside the slate-blue area of the template.
Do not change anything else.
```

### Idées d'extension pour les autres arènes

Même méthode ; le bloc « THE EXTENSION » du prompt change, le reste du prompt de l'arène ne bouge pas :

| Arène | Extension derrière le plateau |
|---|---|
| Nalga, `nalga` | ruines d'un temple englouti à demi sorti du marais, racines géantes, saules, lucioles |
| Scribs, `scribs` | pitons de roche plus hauts, grands nids, mâts à bannières de prière, plumes au vent |
| Nains, `nain` | façade d'une forteresse taillée dans la roche, grande porte, statues de rois, forges |
| Kawap, `kawap` | falaise de grès en gradins, arche naturelle, tipis, totems |
| Dévian, `devian` | rive gelée, proue de drakkar prise dans la glace, longue maison, pierres runiques |
| Elfes, `elfe` | racines d'un arbre millénaire, temple de lune, escaliers de marbre, lucioles |
| Gnomes, `gnome` | façade d'atelier, cheminées, engrenages géants, passerelles |
| Drakko, `drakko` | autel draconique en ruine, crâne de dragon géant, coulées de lave figées |
| Hexapoda, `hexapoda` | flanc de ruche d'ambre, alvéoles lumineuses, colonnes de cire |

### Animation des fosses à crâne : dessinée par le jeu

Une planche `anim-orbite` (âmes qui forment un crâne fantôme) a été essayée le 8 décembre puis abandonnée : son image de
repos (un anneau turquoise) restait posée sur la fosse comme un socle. Les fosses sont maintenant animées par le jeu
lui-même, sans image (`fallback: 'souls'` sur l'obstacle `orbite`, `src/ui/arenaThemes.js`) : une lueur qui respire au
fond et des feux follets qui montent en lumière additive. Aucune image à générer.

---

## Lac givré (Dévian) : plateau avec bordure de glace et poste de garde

Comme l'Ossuaire : un plateau peint d'un seul tenant avec un décor derrière lui. En plus, le quadrillage 18 × 18 est
entouré d'une **bordure de 3 cases de large, sans cases** (non jouable) : glace, stalactites, neige.

1. Plan validé dans l'éditeur, puis le gabarit :

   ```bash
   node scripts/plateau-gabarit.mjs --extension --bordure=3 devian
   ```

   → `docs/gabarits/plateau-devian-extension.png`. Couleurs : damier = sol jouable, bleu = pierres runiques,
   vert = congères, blanc = blocs de glace, violet = épave (2 × 2), rose = glaçons, orange = glace qui se fissure,
   jaune = bulles,
   brun-rouge = bordure de 3 cases, bleu ardoise = décor du fond.
2. Joindre le gabarit et le plateau actuel (`src/assets/tiles/devian/plateau.webp`, référence de style).
3. Installer en ×2 au plus, coins du quadrillage mesurés à la main (`--coins`, comme l'Ossuaire), puis WebP.

### Prompt

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. Do NOT move, enlarge, shrink or re-frame the board. The output must have exactly the same size as the template,
   and the corners of the board's flat top surface (the inner gridded diamond AND the outer red-brown border) must
   land on exactly the same pixels as in the template.
2. The inner gridded diamond is the playable ice field: flat, evenly lit, clearly walkable from edge to edge. Nothing
   tall stands on it except where a colored cell asks for an object. Do NOT paint any grid lines.
3. The red-brown band around it (3 cells wide) is a NON-playable frozen rim, on the same flat level as the field: it is
   decoration only, with no grid and no cells.
4. The slate-blue area behind the board is NOT a sky and NOT a picture: it only marks where the guard post may
   stand. Do not fill it; leave magenta everywhere around the guard post.
5. The colored cells keep their exact positions (see below).

Use the first attached image as an exact layout guide and the second attached image as the exact style reference.
Repaint the template as a finished game board for a fantasy tactics game: a frozen lake island floating in the air, same hand-painted style, same palette of icy blues, snow white and cold grey stone as the second image, same
isometric angle, same thickness edge, same rock and ice mass below with long icicles and a frozen waterfall.

The playable field (inner diamond): smooth blue lake ice with faint white cracks and swirls of frost, a little powdery
snow, readable and calm. No regular tiles, no grid lines (the game draws its own grid on top).
Colored cells are instructions, not colors to keep:
- blue cells: a tall carved standing rune stone, grey granite with glowing pale-blue runes;
- green cells: a low rounded snowdrift;
- white cells: a jagged block of clear blue ice;
- violet cells (2 x 2): the wreck of a Viking longship caught in the ice, dragon prow, broken mast, torn sail;
- orange cells: a patch of ice with a spider web of fresh white cracks (the game animates it);
- yellow cells: a darker patch of clear ice with trapped air bubbles under the surface (the game animates it);
- pink cells: a low line of small icicles and ice spikes sticking out of the ice, ankle-high, small enough to walk over.

The frozen rim (red-brown band, 3 cells wide, all around the field): a thick crust of packed snow and blue ice on the
same level as the field, rougher than the field, with jagged ice shards and crystals pushing up along its outer edge,
small snow mounds and a few half-buried rocks; along the outer edge of the island, long icicles and stalactites of
ice hang down the thickness edge. The rim must look clearly different from the playable field (rougher, more snow,
more relief) but keep its top flat and low, so it never hides the field.

NO BACKGROUND PICTURE: do NOT paint any sky, clouds, distant mountains, horizon or landscape panel, and NO dome or
half-circle shape behind the board. Everything that is not the island or the guard post must be plain flat magenta
(#FF00FF), so the game can cut it out.
The slate-blue area only tells where the guard post may stand: right behind the far edge of the island, a Nordic
stone guard post built like a fortified bunker, standing ON the island's back rim and attached to it (its base merges
into the rock and snow of the rim): low thick walls of massive grey stone blocks, a squat round watchtower with a few
narrow arrow slits, a heavy wooden door reinforced with iron, a sloped roof of stone slabs heavy with snow, a brazier
with a small cold-blue fire, icicles hanging from every edge, a Dévian banner frozen stiff on a pole, and two or
three jagged snowy rock spurs rising behind it like the tips of a mountain. The guard post sits low and wide, a
little smaller than the board, so it frames the board without hiding it; magenta shows all around its silhouette.

Count check before finishing (exactly as in the template, no more, no less): 4 rune stones, 2 ice blocks,
4 snowdrifts, 1 longship wreck, 2 lines of 3 pink icicle cells, 2 cracked patches, 4 bubble patches.

Lighting: cold morning light from the upper left, soft blue shadows. No snowflakes floating over the magenta.
On a plain flat solid bright magenta (#FF00FF) background outside the island and the guard post.
No characters, no creatures, no text, no letters, no signature, no watermark, no frame.
```

### Variante « maquette » (si l'outil ne suit pas les cases colorées)

Le premier essai a redessiné sa propre carte. On lui donne alors une maquette : le gabarit avec les sprites du jeu posés
à leurs cases exactes (`docs/gabarits/plateau-devian-maquette.png`), à repeindre par-dessus. Joindre la maquette en
premier, le plateau actuel en second, et le prompt suivant.

```text
This is an IMAGE EDIT, not a new picture. The first attached image is a rough mockup of a game board: repaint it in
the finished hand-painted style of the second image, keeping EVERYTHING exactly where it is.

ABSOLUTE RULES:
1. Same canvas size, same framing. The board's diamond, its red-brown border and its thickness edge stay on exactly
   the same pixels. Do not zoom, crop, rotate or recenter.
2. Every object of the mockup stays at its exact position and keeps its size: do not move, add, remove, duplicate or
   mirror anything. The layout is deliberately NOT mirrored left-right: do not make it symmetric.
   There are exactly: 4 rune stones (near the top, left, right and bottom corners of the field), 2 ice blocks,
   4 snowdrifts (two pairs), 1 longship wreck in the center, 2 short lines of small icicles (one on the upper-right
   side, one on the lower-left side), 2 orange cells, 4 yellow cells.
3. The grey checkered diamond becomes smooth blue lake ice with faint white cracks and frost swirls. No grid lines.
4. Orange cells become patches of ice with a spider web of fresh white cracks; yellow cells become darker patches of
   clear ice with trapped air bubbles. Pink cells under the small icicles become plain ice.
5. The red-brown border (3 cells wide) becomes a non-playable frozen rim on the same flat level: packed snow, blue
   ice, jagged ice crystals along its outer edge, a few half-buried rocks, long icicles and stalactites hanging down
   the thickness edge. Rougher than the field, but low and flat, never hiding the field.
6. The grey mass below becomes the island's rock and ice underside, as in the second image (long icicles, a frozen
   waterfall, the hexagonal snowflake emblem).
7. The slate-blue half-circle is NOT a sky: remove it entirely, and do NOT build walls along the back edges of the
   board. In its place, one single compact landmark rising behind the TOP corner of the island only: a jagged cliff
   of dark grey granite and blue glacier ice, with an ancient Nordic stone bunker carved INTO the cliff face: a deep
   squat entrance framed by two huge monolithic pillars carved with glowing pale-blue runes, a heavy lintel stone
   shaped like a stylised dragon head, a massive round iron-bound door half covered by frost, two narrow slit windows
   glowing cold blue, snow piled on every ledge, long icicles. The cliff is narrow (about a third of the board's
   width) and its base merges into the snow and rock of the back rim. Magenta all around its silhouette; the rim on
   both back edges stays open and low.

Lighting: cold morning light from the upper left, soft blue shadows. No snowflakes over the magenta.
Plain flat solid bright magenta (#FF00FF) everywhere outside the island and the cliff.
No characters, no creatures, no text, no letters, no signature, no watermark, no frame.
```

## Arène du bison (Kawap) : nouvelle arène circulaire, en préparation (11 décembre)

**Remplace le Désert aride** (section suivante, gardée pour mémoire). Une arène de toréador dans une ambiance
amérindienne de fantasy : une piste de sable **circulaire**, et au centre la grille classique de **18 × 18**. Le cercle
est le même sous les quatre angles : **une seule image de plateau** suffit, la rotation se lit dans les décors posés.

Principes (comme les Mines) : le sol reste **vierge de décors** (seuls ses détails à plat sont peints) ; autour, un
rebord **minimaliste** ; tout ce qui se dresse est un **décor en quatre vues posé sur une case**, qui devient bloquante,
et **jamais sur une case du bord**.

Plan validé (11 décembre, à poser dans l'éditeur) :
- départs face à face, au milieu des côtés gauche et droit (3 × 6 cases chacun) ;
- **pas de bannière** : c'est une arène, on y vient pour la mise à mort ;
- 4 **totems** (décor existant, `src/assets/tiles/kawap/totem`) en carré autour du centre ;
- 2 **barrières basses** en bois, chacune **un seul décor de 2 × 1 cases** en longueur (abris du toréador : on ne passe
  pas, on voit et on tire par-dessus), au milieu des deux côtés libres ;
- 4 cases à orbes ; au centre, un **grand soleil peint à plat** sur le sable ;
- **quatre portes du toril**, dans le mur, **dans l'axe du milieu de chaque bord** de la grille : aux extrémités des
  deux lignes de charge, côté barrières et côté camps ;
- sur le mur circulaire, des **peintures de style préhistorique** : bisons des plaines, chevaux et aigles.

**Le bison sacré (règle de l'arène).** À **chaque tour**, un bison en forme d'**esprit** jaillit d'une des quatre
portes du toril et traverse **toute l'arène en ligne droite, par le centre**, jusqu'à la porte d'en face :
il frappe la **bande des 2 cases du milieu** (les colonnes 9-10 de haut en bas, ou les rangées 9-10 de gauche à
droite). La charge gauche-droite traverse les deux camps ; la charge haut-bas passe sur les deux barrières basses.
**C'est un esprit : il traverse tout** (barrières, totems, héros), rien ne l'arrête et rien ne protège dans la bande.
Réglages validés (11 décembre) :
- **quand** : au **début de chaque tour à partir du tour 2**, juste après la fermeture de la fenêtre de fin de tour ;
- **où** : une des quatre portes, au hasard ; la charge part vers la porte d'en face ;
- **impact** : chaque héros dans la bande perd **2 PV** et a son **mouvement divisé par 2, arrondi au supérieur,
  pendant 1 tour** (MOUV 5 → 3). Rien d'autre : pas de recul, pas de jet de dés, pas de résistance.

**Images : toutes faites et intégrées ✅** (plateau, barrière en 4 vues, illustration de l'annonce, planche du bison).
Les totems (4 vues) existaient déjà.

Pour les refaire :
- plateau : le carré peint n'était pas un losange parfait (pointe du bas ~10 px trop basse). L'image est d'abord
  redressée (transformation sur ses 4 coins vers un losange 2:1, OpenCV `getPerspectiveTransform`), puis
  `python3 scripts/plateau-sheet.py --coins=<haut>,<gauche>,<droite> <image redressée> kawap`, converti en webp ;
- barrière : la planche n'a pas suivi le gabarit (colonnes 1 et 3 de face). Les colonnes 2 et 4 (vues de côté) servent,
  en miroir pour les vues 0 et 180 : `barriere.png` = miroir col. 4, `-90` = col. 2, `-180` = miroir col. 2, `-270` = col. 4 ;
- bison : `python3 scripts/bison-sheet.py <planche> <illustration>` → `bison-galop.webp`, `bison-impact.webp`,
  `bison-anim.json` (dessinés sur le plateau pendant la charge) et `bison-esprit.webp` (fenêtre d'annonce).

### Prompt : plateau

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The attached image is the exact layout guide: same size and framing; the square playing grid, the round floor,
   the wall ring and the four gates land on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt
   anything. Color code of the guide (replace every color by the real painting): grey checker = the sand of the grid;
   green and blue cells = where the game will place a totem or a low barrier (paint plain sand there); yellow rings =
   the sun painted flat on the sand; light beige = the round sand floor around the grid; red-brown ring = the low
   wall; dark brown blocks = the four gates; grey = the thickness of the floor and the sandstone mass below.
2. Isometric game camera: the four corners of the square grid point straight UP, DOWN, LEFT and RIGHT.
3. The playing grid is BARE GROUND ONLY. Paint the sand itself and its flat details (raked ochre sand, faint hoof
   prints and wind ripples, a large sun disc painted flat in red ochre and turquoise in the very center), and nothing
   that rises from it: no totems, no tents, no rocks, no cactus, no skulls, no barrels, no props of any kind. Those
   are separate game pieces placed by the game on a cell, which then becomes blocking.
4. NOTHING TALL IN THE FOREGROUND: the lower part of the picture (the two front edges and the front corner of the
   arena) stays low and open, so that the front edge of the grid is never hidden. The wall and the four gates are LOW
   (no higher than a character's waist), so even the front gate never covers the grid.

A bullfighting arena of the plains tribes, for a fantasy tactics game, seen from the isometric game camera: a
perfectly ROUND arena floating on a short mass of red sandstone. The square playing grid sits in the middle of a
circular floor of the same raked ochre sand, which continues around the grid up to the wall. The wall is a low
circular barrier of sun-bleached wooden planks set on a base of red adobe, simple and clean, the same all the way
round (the arena must look the same from every side). On the inner face of the wall, paintings in a prehistoric cave
art style, in red ochre, black charcoal and white clay: herds of plains bison, galloping horses and soaring eagles,
with handprints and dots, simple and slightly naive like ancient rock art. Four plain wooden double gates (the bull pens),
as low as the wall, are set in the wall exactly where the guide shows them, each one facing the gate opposite. Behind the wall, only a narrow
ring of low red sandstone steps, nothing else: no tents, no crowd, no flags, no tall scenery.
Below the arena, a short mass of layered red and orange sandstone with a few roots and small cacti on its sides.

Style: hand-painted fantasy game art, the same style and rendering as the game's heroes and boards: large clean
shapes, warm sunny desert palette (ochre, terracotta, sun-bleached wood, touches of turquoise), soft shading, light
from the upper left, readable at a glance. The grid area is evenly lit, flat and clearly walkable, with no tiles, no
flagstones and no grid lines (the game draws its own grid).
Pure magenta (#FF00FF) background, flat and untouched around the floating arena: no shadow, glow, dust or clouds on it.
Output: the largest resolution available (at least 3072 px wide), crisp and fully detailed, no text, no frame.
```

### Prompt : le bison esprit (planche d'animation)

Une planche de 8 images de galop en boucle, puis 4 images d'impact. Le jeu la retourne en miroir pour les autres
directions de charge et l'étire le long de la bande.

```text
Animation sheet for a fantasy tactics video game: a SPIRIT BISON charging. Two rows on a plain flat magenta (#FF00FF)
background, every frame the same size, separated by wide magenta gutters, nothing touching.
Row 1, 8 frames: a looping full gallop of a huge plains bison seen in three-quarter view from the isometric game
camera, running towards the lower right of the picture, straight across the board: head lowered, horns forward, mane flying. The bison is a
spirit: made of glowing turquoise and white light, semi-transparent at the edges, with ghostly flowing fur that trails
behind it like smoke, faint red ochre markings on its body in a prehistoric rock art style (simple lines, dots and a
spiral), glowing eyes. Same size and position in every frame, only the legs, head and flowing fur move.
Row 2, 4 frames: the impact as the spirit hits: a burst of turquoise light and sand dust shaped like a horizontal
shockwave, growing then fading into sparks.
Style: hand-painted fantasy game art, same style and rendering as the game's heroes, large clean shapes, readable at
a small size. No ground, no shadow, no text, no frame.
```

### Prompt : illustration de l'annonce (fenêtre « Charge du Bison-Esprit »)

Une seule image, affichée dans la fenêtre épique ; fichier `src/assets/tiles/kawap/bison-esprit.png`.

```text
A single illustration for a fantasy tactics video game: a SPIRIT BISON charging, seen in three-quarter view, facing
right, head lowered, horns forward, all four legs in full gallop, kicking up a cloud of sand. A huge plains bison made
of glowing turquoise and white light, semi-transparent at the edges, its mane and fur flowing behind it like smoke,
glowing eyes, faint red ochre markings on its body in a prehistoric rock art style (simple lines, dots and a spiral).
Hand-painted fantasy game art, the same style as the game's heroes: large clean shapes, strong silhouette, readable
at a small size, a soft turquoise glow around the body. Centered, the whole bison and its dust visible, nothing
cropped. Plain flat magenta (#FF00FF) background, no ground, no shadow, no text, no frame.
```

### Prompt : barrière basse (décor en quatre vues)

Planche de 4 vues. Joindre 1) `docs/gabarits/decor-2x1-vues.png`, 2) un héros Kawap (par ex. `src/assets/heroes/kawap/`),
3) l'image du totem (`src/assets/tiles/kawap/totem.png`) pour le style.

```text
A low protective wooden barrier from a plains-tribe bullfighting arena, for a fantasy tactics game: a short wall of
sun-bleached vertical planks bound with rawhide, set on a low base of red adobe, painted with a small red ochre
bison and a few white dots in a prehistoric rock art style. It is LOW: about a third of a character's height, so
characters can see and shoot over it, and LONG: one straight barrier covering exactly two floor cells side by side
(a 2 x 1 footprint), seen lengthwise in the front view. Same hand-painted style, large clean shapes
and warm desert palette as the attached Kawap hero and arena. Shown in the four columns of the FIRST attached image, one
view per column (front, quarter turn right, back, quarter turn left), each standing exactly on its green footprint
(two cells long) and filling its green box, which is low.
Opaque shapes with clean edges, no cast shadow, no glow, no ground tile. Plain flat magenta (#FF00FF) background, no
green left anywhere.
```

## Sanctuaire des augures (Scribs) : nouvelle arène, en préparation (12 décembre)

**Remplacera l'Aire des augures** (section plus haut, gardée tant que le nouveau plateau n'est pas peint). On garde son
ambiance, validée : grès ocre et sable, glyphes vert acide griffonnés comme un dessin d'enfant, os et crânes
d'oiseaux, plumes blanches et brunes, bois sombre, cordes, tissus rouge sombre, nuages sous le plateau. On y ajoute le
papyrus et le chamanisme des augures : lire l'avenir dans le vol des aigles.

### Plan (validé le 12 décembre)

`AUGURES_PLAN` dans `src/engine/maps.js` (arène `sanctuaireDesAugures()`, encore hors tirage : `DRAFT_ARENAS`).
Un plateau **carré de 17 × 17**, flottant, en **miroir parfait** (reflet (x, y) → (16 - x, 16 - y)) :
- les deux camps dans les **coins gauche et droit** de l'écran (triangles de 15 cases), le bleu à gauche ;
- **pas d'orbe, pas de portail, pas de bannière** : l'enjeu de l'arène, c'est l'augure ;
- la **voie des augures** : la diagonale d'un camp à l'autre, horizontale à l'écran, 7 positions marquées par des
  **glyphes peints à plat** (franchissables), de −3 côté bleu à +3 côté rouge ; le **Grand nid** au centre (position 0) ;
- **cinq pylônes en « 5 » de dé** (en X à l'écran) : le Grand nid au centre, deux pylônes du côté de chaque camp ;
- deux **pierres levées** aux deux bouts de la voie et deux en haut et en bas, deux **tas d'os** (bas) près des pylônes.

Gabarit : `node scripts/plateau-gabarit.mjs scribs-augures` → `docs/gabarits/plateau-scribs-augures.png` · légende :
**blanc** = pylônes, **violet** = Grand nid, **rose** = glyphes de la voie, **vert** = pierres levées, **bleu** = tas d'os.

### La règle : le Rouleau des augures (tir à la corde)

L'**augure** est un esprit d'aigle qui plane au-dessus de la voie. Le **Rouleau des augures**, un papyrus déroulé en
haut de l'écran, montre sa position sur la voie (de la poignée bleue à la poignée rouge) et les **présages** à venir.

- **Le présage.** Au début de chaque tour, le rouleau révèle le présage du tour, et le suivant en filigrane. Deux
  bonus, deux malus :

| Présage | Type | Effet sur le camp visé, au début du tour suivant (cran 1 / 2 / 3) |
|---|---|---|
| L'Ibis blanc | bonus | chaque héros soigne 1 / 2 / 3 PV |
| L'Aigle royal | bonus | chaque héros a +1 / +2 / +3 MOUV pendant le tour |
| Le Serpent d'encre | malus | chaque héros perd 1 / 2 / 3 PV |
| Les Vautours | malus | le camp perd 1 / 2 / 3 PE |

- **Le rythme.** L'augure dort au tour 1. Au début du tour 2, il s'éveille et annonce un présage, qu'on se dispute
  pendant ce tour ; au début du tour 3, ce présage frappe et un nouveau est annoncé, et ainsi de suite (le tour N se
  joue pour le début du tour N + 1). On n'affiche que le présage à disputer, jamais celui d'après.
- **Qui est visé.** Au début du tour suivant, le présage frappe le camp du côté duquel plane l'augure ; sa force est la
  distance au centre (cran 1 à 3). Au centre (0), rien ne se passe.
- **Les neuf pylônes.** Les quatre pierres levées, les quatre **mâts à l'aigle** et l'œuf du Grand nid. Un héros
  juste à côté de l'un d'eux peut, **gratuitement**, le cliquer et **pousser
  l'augure d'un cran vers le camp de son choix**, quel que soit le sien : on **tire** un bonus vers soi, on **pousse**
  un malus vers l'adversaire. Pendant son tour, chaque pylône encore allumé est cerclé d'or pâle au sol ; celui au pied
  duquel se tient le héros actif brille, avec une bulle de clic. Chaque pylône sert **une fois par tour** (il se grise
  jusqu'au tour suivant, avec un cercle à la couleur du camp qui l'a activé) ; l'augure ne
  dépasse pas ±3 et **revient au centre après chaque présage (début de tour)**.
- **Lecture.** Comme on voit le présage du tour suivant, chaque camp prépare son tir à la corde à l'avance : garder un
  héros près de ses pylônes, couper l'accès de l'adversaire aux siens, se battre pour le Grand nid.

### Images à générer

Ordre : plateau, décors (pylône, Grand nid, glyphe), l'augure, le rouleau, les présages, l'icône. Style de toutes les
images : celui des héros Scribs et de l'Aire des augures actuelle ; joindre **un héros Scribs** en référence de style
(jamais l'ancien plateau : le générateur en recopierait la forme).

#### Prompt : plateau

Joindre **le gabarit** (`docs/gabarits/plateau-scribs-augures.png`) et **un héros Scribs**.

**Intégré ✅ (12 décembre)**, image de 1254 × 1254 : la peinture est plus grande que le gabarit et a un rebord autour
de la grille, donc découpée avec les coins intérieurs du rebord mesurés à la main :
`python3 scripts/plateau-sheet.py --coins=627,62,127,348,1127,348 <image> scribs`, puis converti en webp. Les glyphes
de la voie sont peints plus espacés que les cases : l'augure se calera sur les glyphes peints (positions fractionnaires),
pas sur les cases. L'ancien plateau de l'Aire des augures est rangé dans `docs/archives/scribs-aire/`.
Installation : `python3 scripts/plateau-sheet.py <image> scribs` (au besoin `--coins=<haut>,<gauche>,<droite>`).

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The first attached image is the exact layout guide: same size and framing; the square playing grid, its thickness
   and the rock mass below land on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt anything.
   True orthographic isometric camera, no perspective: the four corners of the square grid point straight UP, DOWN,
   LEFT and RIGHT. Color code of the guide (replace every color by the real painting): grey checker = the ground of
   the grid; white, green and blue cells = where the game will place a pylon, a standing stone or a heap of bones
   (paint plain ground there, with a slightly darker patch at the foot); the violet cell in the very center = where the
   game will place the Great Nest (paint a small flat ring of twigs and feathers); the 6 pink cells in a horizontal
   line through the center = the Path of Omens: paint on each one a flat glyph carved into the stone and glowing acid
   green, a different bird glyph on each (eagle, feather, eye, wing, claw, egg), so that the 7 cells including the
   center read as one straight line from the left corner to the right corner; grey = the thickness of the board and
   the rock mass below.
2. The playing grid is BARE GROUND ONLY: the ground and its flat details, and nothing that rises from it. No pylons,
   no totems, no stones, no nests, no bones, no characters: they are separate game pieces placed by the game.
3. Nothing tall in the foreground: the two front edges and the front corner stay low and open.

The sacred mountain-top sanctuary of bird-skull shamans who read the future in the flight of eagles, floating high
above a sea of clouds, seen from the isometric game camera. The square top is one continuous natural ground of
weathered ochre and sand-coloured sandstone, with soft cracks, grit, a few small white and brown feathers and faint
scratched glyphs, plus scraps of old papyrus scrolls covered in green scribbles lying flat here and there. Along the
left and right corners, the ground is slightly worn where the two camps stand. The edges of the top are a clean sharp
rock rim with tufts of dry grass and feathers caught on it, and long strips of papyrus and dark red cloth tied to
small wooden pegs, fluttering over the edge.
Below the board, the rock mass follows the guide's grey shape: layered ochre and grey sandstone tapering to a jagged
point, carved with large scribbled glyphs glowing acid green, eagle nests tucked into ledges, strings of small bird
skulls and long papyrus scrolls hanging from the rock, wisps of white cloud clinging to its lower part, two or three
small rocks floating beside it, and a great eagle in flight circling below the board.

Style: the same style and rendering as the attached Scribs character: high quality stylized game art, crisp faceted
low-poly look, warm palette (ochre, sand, bone, dark wood, dark red cloth) with acid-green glowing glyphs, bright
daylight from the upper left, soft shadows, readable at a glance. The grid area is evenly lit, flat and clearly
walkable, with no tiles, no flagstones and no grid lines (the game draws its own grid).
Pure magenta (#FF00FF) background, flat and untouched around the floating board: no cloud, shadow, glow or dust on it
outside the rock mass. Output: the largest resolution available (at least 3072 px wide), no text, no frame.
```

#### Prompt : pylône et Grand nid (décors en quatre vues)

Deux planches de 4 vues. Joindre 1) `docs/gabarits/decor-1x1-vues.png`, 2) un héros Scribs. Fichiers :
`src/assets/tiles/scribs/pylone[-90|-180|-270].png` et `nid-totem[...]`. Le jeu les fait luire en bleu ou en rouge à
l'activation, puis les éteint jusqu'au tour suivant : ils doivent être peints **éteints**, glyphes vert pâle.

```text
A sacred augury pylon for a fantasy tactics game: a tall carved pole of dark weathered wood on a base of stacked
ochre sandstone, topped by a great eagle with half-open wings carved in bone and wood, holding a rolled papyrus scroll
in its talons; the pole is wrapped in rope and dark red cloth, hung with bunches of white and brown feathers, small
bird skulls and strips of papyrus covered in scribbled glyphs; the glyphs carved in the wood glow a faint pale green.
About two characters tall, slim, standing on one floor cell.
Shown in the four columns of the FIRST attached image, one view per column (front, quarter turn right, back, quarter
turn left), each standing exactly on its green footprint and filling its green box. Same style and palette as the
attached Scribs character: stylized game art, crisp faceted look, warm ochre, bone and dark wood, acid-green glyphs.
Opaque shapes with clean edges, no cast shadow, no glow around the object, no ground tile. Plain flat magenta
(#FF00FF) background, no green left anywhere.
```

Pour le Grand nid, même prompt en remplaçant le premier paragraphe :

```text
The Great Nest, heart of an augury sanctuary, for a fantasy tactics game: a round nest of woven dark branches on a
low pedestal of ochre sandstone, its rim about half a character tall, lined with feathers, bones and scraps of papyrus,
holding one big pale egg covered in glowing green scribbled glyphs; from its center rises a short totem pole topped
by a carved bird skull with spread wings. Standing on one floor cell, a little wider than the cell.
```

#### Prompt : mât à l'aigle et pierre levée, version camp bleu

Les deux décors du sanctuaire portent des bandeaux rouges. Pour le camp bleu (les quatre du côté gauche de l'écran),
une copie conforme aux bandeaux **bleus** ; les rouges restent du côté rouge. C'est une retouche d'image : joindre la
planche rouge et ne demander que le changement de couleur du tissu. Fichiers attendus :
`src/assets/tiles/scribs/pylone-bleu[-90|-180|-270].png` et `menhir-bleu.png`.

**Intégré ✅ (15 décembre)** : découpe avec `scripts/slice-sheet.py`, chaque image ramenée à la hauteur de sa jumelle
rouge ; `maps.js` pose la teinte `bleu` sur les décors de la moitié du joueur 1.

Mât à l'aigle : joindre [pylone-rouge-vues.png](gabarits/pylone-rouge-vues.png) (les quatre vues actuelles).

```text
Edit the attached image. It shows the same carved eagle pole four times, in four views, on a flat magenta background.
Change ONLY the colour of the cloth: every dark red strip of cloth wrapped around the pole and hanging from it becomes
deep royal blue (around #1F4FB8, with darker blue folds and lighter blue highlights), in all four views.
Keep everything else strictly identical, pixel for pixel where possible: the four poles at the same size and the same
position in the image, the same poses and view angles, the eagle, the wings, the papyrus scroll, the ropes, the white
feathers, the bird skull, the papyrus strips, the acid-green glyphs, the wood and the sandstone base, the faceted
painting style and the light. Do not add, remove, move or redraw anything. No red cloth left anywhere, and no blue
anywhere else than on the cloth.
Same plain flat magenta (#FF00FF) background, untouched, no shadow, no glow, no text, no frame. Same resolution and
same framing as the attached image.
```

Pierre levée : joindre [menhir-rouge.png](gabarits/menhir-rouge.png).

```text
Edit the attached image. It shows a carved standing stone on a flat magenta background.
Change ONLY the colour of the cloth: every dark red band of cloth and every red ribbon tied around the stone becomes
deep royal blue (around #1F4FB8, with darker blue folds and lighter blue highlights).
Keep everything else strictly identical, pixel for pixel where possible: the stone at the same size and the same
position in the image, its shape, cracks and ochre colour, the carved eagle glyph and the other glyphs in the same
yellow-green, the ropes, feathers and ornaments, the faceted painting style and the light. Do not add, remove, move or
redraw anything. No red cloth left anywhere, and no blue anywhere else than on the cloth.
Same plain flat magenta (#FF00FF) background, untouched, no shadow, no glow, no text, no frame. Same resolution and
same framing as the attached image.
```

#### Prompt : l'augure (planche d'animation)

Joindre un héros Scribs. Le jeu fait planer l'augure au-dessus de sa case de la voie, et le fait glisser d'un cran
quand on active un pylône. Fichiers : `augure-vol.webp`, `augure-cri.webp`, `augure-annonce.webp`.

**Intégré ✅ (12 décembre)** : `node scripts/augure-sheet.mjs <planche>` découpe la planche (8 images de vol, 4 de cri,
fond magenta retiré et bords décontaminés) et écrit aussi `augure-anim.json` ; l'annonce est l'apogée du cri.

```text
Animation sheet for a fantasy tactics video game: the AUGUR, a great spirit eagle. Two rows on a plain flat magenta
(#FF00FF) background, every frame the same size, separated by wide magenta gutters, nothing touching.
Row 1, 8 frames: a looping hover of a huge eagle seen in three-quarter view from the isometric game camera, wings
spread wide, slowly beating, facing left. The eagle is a spirit: made of glowing acid-green and white light,
semi-transparent at the edges, its feathers turning into strips of papyrus covered in scribbled glyphs that flutter
behind it like smoke, a bird-skull mask on its head, glowing eyes. Same size and position in every frame, only the
wings and the papyrus strips move.
Row 2, 4 frames: the same eagle throwing its head back in a cry, wings raised, a burst of green glyphs and feathers
around it, growing then fading.
Style: the same style as the attached Scribs character, large clean shapes, readable at a small size. No ground, no
shadow, no text, no frame.
```

#### Prompt : le Rouleau des augures (interface)

Une bande de papyrus, posée en haut de l'écran ; le jeu y dessine lui-même les 7 positions, l'augure et les présages.
Fichier : `src/assets/ui/rouleau-augures.png`.

```text
A user interface element for a fantasy tactics video game: a long horizontal papyrus scroll, unrolled, seen straight
from the front, about eight times wider than tall. Old cream papyrus with fibers, a few stains and torn edges, faint
scribbled green glyphs in the margins, a row of seven small empty circles drawn in brown ink evenly spaced along the
middle, the middle one larger. Both ends are rolled around carved wooden handles topped by small bird skulls: the LEFT
handle is wrapped in deep blue cloth with blue feathers, the RIGHT handle in deep red cloth with red feathers. The
centre of the scroll stays clear and readable (the game draws on it). Stylized game art, crisp, warm palette, soft
light from the upper left. Plain flat magenta (#FF00FF) background, no shadow, no text, no letters, no frame.
```

#### Prompt : les quatre présages (illustrations et icônes)

Une illustration par présage pour l'annonce (fenêtre épique, `src/assets/tiles/scribs/presage-<id>.png`), puis une
planche de 4 icônes rondes pour le rouleau, le journal et les règles (`src/assets/icons/arenes/presage-<id>.png`).
Gabarit commun, en remplaçant `<SUJET>` :

```text
A single illustration for a fantasy tactics video game: <SUJET>. A spirit drawn as if the shamans' scribbled ink
and papyrus had come alive: glowing light, semi-transparent at the edges, strips of papyrus covered in scribbled
glyphs trailing behind it like smoke, glowing eyes. Same style as the attached Scribs character: large clean shapes,
strong silhouette, readable at a small size. Centered, nothing cropped. Plain flat magenta (#FF00FF) background, no
ground, no shadow, no text, no frame.
```

- `ibis` (bonus) : `a WHITE IBIS spirit gliding with wings spread, in soft white and pale gold light, a few healing
  sparks and feathers falling from its wings`
- `aigle` (bonus) : `a ROYAL EAGLE spirit soaring upward, wings raised, in bright white and gold light, a gust of wind
  and feathers swirling around it`
- `serpent` (malus) : `an INK SERPENT spirit, a long snake made of dripping black ink and scribbled green glyphs,
  coiled and striking, ink splashes around it`
- `vautours` (malus) : `three VULTURE spirits circling in a ring, in dark violet and sickly green light, bald heads,
  ragged wings, bone fragments falling`

Icônes : la même planche que les icônes d'état (`docs/prompts-icones.md`, format rond peint), une ligne de 4 :
ibis blanc, aigle royal, serpent d'encre, vautours, chacun en buste, cerclé d'or (bonus) ou de violet (malus).

#### Prompt : icône de l'arène

`src/assets/icons/arenes/augure.png`, même style que `arenes/bison.png` : la tête de l'aigle-esprit de face, masque de
crâne d'oiseau, vert acide sur fond de papyrus, cerclée d'un liseré mi-bleu mi-rouge (le tir à la corde).


### Installation (12 décembre)

- **Grand nid** ✅ : `node scripts/vues-sheet.mjs <planche> scribs nid-totem --face` (4 vues), réglé dans
  `src/ui/arenaThemes.js` (`nid-totem`).
- **Rouleau** ✅ : détouré dans `augure-rouleau.webp` (1200 px de large). La place des 7 cercles (de −3 à +3, en
  fraction de l'image, et leur rayon) est dans `augure-anim.json`, clé `rouleau`, pour y poser l'augure.
- **Pylône** ✅ : `node scripts/vues-sheet.mjs <planche> scribs pylone --face` (4 vues), réglé dans `arenaThemes.js`.
- **Présages** ✅ : `node scripts/presage-sheet.mjs <image> <ibis|aigle|serpent|vautours>` (détouré, recadré, 640 px au
  plus) → `presage-<id>.webp`, montré par l'annonce du présage et la fiche de l'arène.

## Nécropole (Nécro) : île carrée dans un enclos à dix côtés

Plan tracé dans l'éditeur de carte (11 décembre, `NECROPOLE_PLAN` dans `src/engine/maps.js`, 18 × 18) : mausolée au
centre, tombes, deux gibets, deux statues d'ange, ossements, bougies, deux orbes aux coins libres. Pas de bannière.
Reflet face à face (joueur 1 en haut). Remplace l'Ossuaire des âmes (gardé dans le code, hors du tirage).

Quatre **zones maudites** de 3 × 3 cases peintes au sol : A et B dans la moitié du joueur 1, C et D dans celle du
joueur 2. **Étreinte des Trépassés** : dès le tour 2, au début de chaque tour (après la fenêtre de fin de tour, une
annonce épique comme pour le bison), une zone de chaque moitié s'éveille au hasard ; des mains de morts-vivants sortent
de terre et immobilisent jusqu'à la fin du tour les héros qui s'y tiennent (les insensibilités et les résistances de
rôle jouent). La zone tremble et crépite tout le tour (dessiné par le jeu, sous les héros).

Gabarit : `docs/gabarits/plateau-necro.png` (`python3 scripts/arene-decagone-gabarit.py`). La grille y est plus petite
que sur les autres gabarits pour que l'enclos tienne : ses coins sont dans `plateau-necro.json`, et se remesurent sur
l'image peinte (`plateau-sheet.py --coins=…`, après redressement si besoin, comme l'Arène du bison).

Images : le plateau, la statue d'ange et la crypte en 4 vues (les tombes, les gibets et le mausolée existent),
l'illustration de l'annonce (`src/assets/tiles/necro/mains-mortes.png`, affichée d'office) et la planche des mains.

**Toutes faites et intégrées ✅ (11 décembre).** Pour les refaire :
- plateau : `plateau-sheet.py --coins=627,219,137,462,1117,462 <image> necro` (coins mesurés sur l'île), puis les
  pixels hors du fond (magenta relié au bord) sont remis opaques : sinon les runes violettes des zones, proches du
  magenta, disparaissent avec le fond ;
- `python3 scripts/necro-sheets.py vues <planche> ange` (et `crypte`), `annonce <image>`, `mains <planche>` : même
  détourage qui garde les violets du dessin.

### Prompt : plateau

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The attached image is the exact layout guide: same size and framing; the square playing grid, the black gap around
   it, the ten-sided enclosure and its fence land on exactly the same pixels. Do not move, enlarge, shrink, re-frame or
   tilt anything. Color code of the guide (replace every color by the real painting): grey checker = the ground of the
   grid; purple 3 x 3 squares = four cursed patches painted flat on the ground; green and blue cells = where the game
   will place a tomb, a gibbet, a statue or the mausoleum (paint plain ground there); black band = an empty gap all
   around the square grid; beige = the decorative ground of the enclosure; orange line = the fence on its edge;
   grey below = the thickness of the enclosure and the mass of earth under it.
2. Isometric game camera: the four corners of the square grid point straight UP, DOWN, LEFT and RIGHT.
3. The playing grid is BARE GROUND ONLY. Paint the ground itself and its flat details (old cracked flagstones mixed
   with packed dark earth, a few dead grass tufts flat on the ground, faint ghostly green moss in the cracks), and
   nothing that rises from it: no tombs, no statues, no crypts, no gibbets, no candles, no bones. Those are separate
   game pieces placed by the game on a cell, which then becomes blocking.
4. NOTHING TALL IN THE FOREGROUND: the fence is LOW (waist high), so even at the front of the picture it never hides
   the grid.

A haunted cemetery sanctuary of the undead, for a fantasy tactics game, seen from the isometric game camera: a square
island of cemetery ground (the playing grid) standing in the middle of a TEN-SIDED enclosure, separated from it all
around by a narrow empty gap: a dark trench with a faint green mist at the bottom, where we can see the stone edge of
the square island going down. Four cursed patches of 3 x 3 cells are painted FLAT on the grid exactly where the guide
shows them: cracked black earth with a thin glowing violet ring of runes and tiny skull marks, clearly readable as
danger zones but completely flat. The ten-sided enclosure around the gap is a band of dark earth, gravel and dead
grass with a few flat grave slabs lying in the ground, closed on its outer edge by a LOW fence of rusted wrought iron
(spiked bars, scrolls, orange and brown rust), straight along each of the ten sides, with a small square iron post at
each corner. Nothing else around: no trees, no buildings, no painted background, no crowd.
Below the enclosure, a short mass of dark earth and old stones with roots, a few bones and faint green mist.

Style: hand-painted fantasy game art, the same style and rendering as the game's heroes and boards: large clean
shapes, a cold night palette (blue-grey stone, dark earth, rusted iron) with ghostly green and violet glows, soft
shading, moonlight from the upper left, readable at a glance. The grid area is evenly lit, flat and clearly walkable,
with no grid lines (the game draws its own grid).
Pure magenta (#FF00FF) background, flat and untouched around the floating enclosure: no shadow, glow, mist or clouds
on it.
Output: the largest resolution available (at least 3072 px wide), crisp and fully detailed, no text, no frame.
```

### Prompt : statue d'ange (décor en quatre vues)

Joindre 1) `docs/gabarits/decor-1x1-vues.png`, 2) un héros nécro (`src/assets/heroes/necro/`), 3) le mausolée
(`src/assets/tiles/necro/mausolee.png`) pour le style.

```text
A weeping angel statue from a haunted cemetery, for a fantasy tactics game: a cracked grey stone angel on a small
square pedestal, wings folded, head bowed, hands over its face, moss and a few ghostly green cracks glowing faintly in
the stone. About one and a half times a character's height. Same hand-painted style, large clean shapes and cold
palette as the attached Necro hero and mausoleum. Shown in the four columns of the FIRST attached image, one view per
column (front, quarter turn right, back, quarter turn left), each standing exactly on its green footprint and filling
its green box. Opaque shapes with clean edges, no cast shadow, no ground tile. Plain flat magenta (#FF00FF) background,
no green left anywhere.
```

### Prompt : crypte (décor bas en quatre vues)

Même pièces jointes que la statue.

```text
A low crypt entrance from a haunted cemetery, for a fantasy tactics game: a heavy stone slab frame set in the ground
with a sloping iron trapdoor half open on a dark staircase going down, rusted chains, a faint green glow rising from
below. It is LOW: below a character's knee, so characters can see and shoot over it, and it fills one floor cell.
Same hand-painted style, large clean shapes and cold palette as the attached Necro hero and mausoleum. Shown in the
four columns of the FIRST attached image, one view per column (front, quarter turn right, back, quarter turn left),
each standing exactly on its green footprint, keeping only the lower part of its green box. Opaque shapes with clean
edges, no cast shadow, no ground tile. Plain flat magenta (#FF00FF) background, no green left anywhere.
```

### Prompt : illustration de l'annonce

Enregistrer sous `src/assets/tiles/necro/mains-mortes.png` (fond retiré).

```text
A single illustration for a fantasy tactics video game: several skeletal undead hands bursting out of cracked
cemetery earth, reaching up and clawing, rotten bandage scraps around the wrists, clods of black earth flying, a
glowing ghostly green light coming out of the cracks and a faint violet rune circle on the ground. Seen slightly from
above, centered, the whole group visible, nothing cropped. Hand-painted fantasy game art, the same style as the game's
heroes: large clean shapes, bone white and dark earth with green and violet glows, readable at a small size. Plain
flat magenta (#FF00FF) background, no shadow, no text, no frame.
```

### Prompt : planche des mains (sortie sur le plateau)

Une rangée de 6 images ; les mains sortent sous les héros pris (aujourd'hui dessinées par le jeu en attendant).

```text
Animation sheet for a fantasy tactics video game: ONE skeletal undead hand coming out of the ground, seen from the
isometric game camera, in 6 frames on one row on a plain flat magenta (#FF00FF) background, every frame the same size,
separated by wide magenta gutters, nothing touching: 1) the earth cracks with a green glow, 2) fingertips break out,
3) the hand rises to the wrist, 4) the whole forearm is out, fingers open, 5) the fingers close into a claw grip,
6) the hand sinks back into the ground. The hole in the ground stays at the same place in every frame. Bone white with
rotten bandage scraps, black earth, ghostly green glow. Hand-painted fantasy game art, same style and rendering as the
game's heroes, large clean shapes. No shadow, no text, no frame.
```

## Marécage des profondeurs (Nalga) : une île carrée, deux niveaux

Plan tracé dans l'éditeur de carte (11 décembre, `MARAIS_PLAN` dans `src/engine/maps.js`, 18 × 18). Remplace
l'ancien Marécage (`NALGA_PLAN`, gardé hors du tirage). Les deux niveaux gardent les mêmes cases : la **surface**
(tours impairs, un marais) et les **profondeurs** (tours pairs, sous l'eau). Chaque décor a deux visages :

| Plan | Surface (`<image>.png`) | Profondeurs (`<image>-bas.png`) |
| --- | --- | --- |
| `L` (L de 3 cases, cache la vue) | barrière haute en bois pourri (`colonnade-…`) | colonnes d'acropole engloutie (`colonnade-…-bas`) |
| `R` | palétuvier (`paletuvier`) | corail branchu (`paletuvier-bas`) |
| `A` | roseaux géants (`roseaux`) | algue géante (`roseaux-bas`) |
| `S` (bas) | souche (`souche`, existe) | rocher de corail (`souche-bas`) |

Les quatre L entourent le centre, la pointe tournée vers lui : on s'abrite dans leur creux en arrivant des côtés, et
le passage libre entre eux dessine un +. Un décor en L a une image par **coin vide** de son carré de 2 × 2 à l'écran
(`colonnade-haut`, `-droite`, `-bas`, `-gauche`), quelle que soit la vue : le jeu choisit la bonne.

**La Grande Vague et le Souffle des Marais** (dès le tour 2, dans la fenêtre du changement de niveau) : en descendant,
une vague part d'un côté au hasard et balaie le plateau (+1 PV à tous) ; en remontant, un souffle d'air repart du côté
où la vague a fini, en sens inverse (+1 mouvement à tous jusqu'à la fin du tour). Dessinés par le jeu.

**Installés (11 décembre) ✅** : les deux plateaux (le carré peint n'était pas un losange parfait : redressé sur ses
4 coins, puis `plateau-sheet.py --coins=628.5,177,137.5,422.5,1119.5,422.5` (`--bas` pour les profondeurs) et
`scripts/plateau-garde-couleurs.py`, qui garde les nénuphars mauves et les coraux roses), la barrière en L de surface
(`python3 scripts/necro-sheets.py coins <planche> nalga colonnade`, `--bas` pour la planche des profondeurs).

Gabarits : `docs/gabarits/plateau-nalga.png` (`scripts/arene-marais-gabarit.py`, le même pour les deux niveaux ; la
grille y est plus petite, ses coins dans `plateau-nalga.json`), `docs/gabarits/decor-L-vues.png`
(`scripts/decor-gabarit-L.py`) et `docs/gabarits/decor-1x1-vues.png`.

### Prompt : plateau de la surface

Joindre `plateau-nalga.png`.

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The attached image is the exact layout guide: same size and framing; the square playing grid, the black gap around
   it, the round bank and its edge land on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt
   anything. Color code of the guide (replace every color by the real painting): grey checker = the ground of the
   grid; green and blue cells = where the game will place a tree, reeds, a stump or a tall L-shaped wall (paint plain
   ground there); black band = a channel of dark water all around the square grid; beige = the round bank around it;
   orange line = the low edge of the bank; grey below = the thickness of the bank and the mass under it.
2. Isometric game camera: the four corners of the square grid point straight UP, DOWN, LEFT and RIGHT.
3. The playing grid is BARE GROUND ONLY. Paint the ground itself and its flat details (dark wet mud, patches of moss,
   shallow puddles reflecting the sky, a few flat lily pads at the very edge), and nothing that rises from it: no
   trees, no reeds, no stumps, no walls, no huts. Those are separate game pieces placed by the game on a cell, which
   then becomes blocking.
4. NOTHING TALL IN THE FOREGROUND: the edge of the bank is LOW, so it never hides the grid.

A haunted swamp for a fantasy tactics game, seen from the isometric game camera: a square island of firm dark mud and
moss (the playing grid) in the middle of a ROUND bank, separated from it all around by a narrow channel of still dark
green water with floating duckweed and a few lily pads. The round bank is a band of mud, mangrove roots creeping flat
on the ground, moss and small puddles, edged by low tufts of reeds and cattails all around (knee high). Nothing tall
around: no trees, no huts, no painted background.
Below the bank, a short mass of mud, tangled roots and dripping water, with a few glowing green bubbles.

Style: hand-painted fantasy game art, the same style and rendering as the game's heroes and boards: large clean
shapes, a murky green and brown palette with touches of teal and soft violet glow, soft shading, misty light from the
upper left, readable at a glance. The grid area is evenly lit, flat and clearly walkable, with no grid lines.
Pure magenta (#FF00FF) background, flat and untouched around the floating bank: no shadow, glow, mist or clouds on it.
Output: the largest resolution available (at least 3072 px wide), crisp and fully detailed, no text, no frame.
```

### Prompt : plateau des profondeurs

Joindre 1) `plateau-nalga.png`, 2) le plateau de la surface une fois peint (même cadrage).

```text
STRICT LAYOUT RULES: exactly the same framing, shape and pixel positions as the attached guide and as the attached
surface board (second image): the square grid, the gap around it, the round bank and its edge all land on exactly the
same pixels. Same color code as the guide. The playing grid is BARE GROUND ONLY: pale sand, scattered pebbles and flat
ancient stone tiles half buried in the sand, faint light ripples (caustics) on the ground; nothing that rises from it
(no coral, no algae, no columns: the game places them). The edge of the bank stays LOW.

The SAME place deep underwater, as the second level of the arena: the square island is now a sandy seabed of a sunken
ancient city, the channel around it is a dark abyss with faint blue light rising from below, the round bank is a ring
of coral reef, sea anemones, shells and swaying seaweed (all LOW, knee high), and the mass under it is rock covered
with coral and glowing plankton. Shafts of light come down from the surface, small bubbles rise. Same hand-painted
style as the surface board and the game's heroes, a deep teal and turquoise palette with pink and violet coral
accents. Pure magenta (#FF00FF) background, flat and untouched around the bank. At least 3072 px wide, no text, no frame.
```

### Prompt : décor en L, surface (barrière haute en bois pourri)

Joindre 1) `docs/gabarits/decor-L-vues.png`, 2) un héros Nalga (`src/assets/heroes/nalga/`).

```text
A tall L-shaped wall from a haunted swamp, for a fantasy tactics game: a high barrier of rotten wooden planks and
stakes, green with moss, bound with old ropes, leaning a little, with hanging weeds and a small lantern of swamp fire.
It covers exactly THREE floor cells forming an L, and is taller than a character (about one and a half times a
character's height), so it hides who stands behind it. Same hand-painted style, large clean shapes and murky green
palette as the attached Nalga hero. Shown in the four columns of the FIRST attached image: in each column, the wall
follows exactly the three green cells (the fourth cell of the square stays empty) and fills the green boxes above
them. Opaque shapes with clean edges, no cast shadow, no ground tile. Plain flat magenta (#FF00FF) background, no
green left anywhere.
```

### Prompt : décor en L, profondeurs (colonnes d'acropole engloutie)

Joindre 1) `decor-L-vues.png`, 2) la planche de la barrière de surface une fois faite (même taille, même place).

```text
The same L-shaped piece deep underwater: a ruined colonnade of a sunken acropolis, white marble columns with broken
capitals standing on a stepped stone base, linked by a fallen lintel, covered with coral, barnacles and swaying
seaweed, small fish around it. Exactly the same footprint, size and place as in the second attached image, column by
column (three cells forming an L, the fourth cell empty), taller than a character. Same hand-painted style, teal and
white palette with pink coral accents. Opaque shapes with clean edges, no cast shadow, no ground tile. Plain flat
magenta (#FF00FF) background, no green left anywhere.
```

### Prompts : décors d'une case en quatre vues (surface et profondeurs)

Joindre 1) `docs/gabarits/decor-1x1-vues.png`, 2) un héros Nalga. Coller le bloc commun, puis la ligne de l'objet.

```text
An isometric game asset for a fantasy tactics game, in the same hand-painted style, large clean shapes and palette as
the attached Nalga hero. Shown in the four columns of the FIRST attached image, one view per column (front, quarter
turn right, back, quarter turn left), each standing exactly on its green footprint and filling its green box. Opaque
shapes with clean edges, no cast shadow, no ground tile. Plain flat magenta (#FF00FF) background, no green left
anywhere. The object:
```

- `paletuvier` : *A twisted mangrove tree of a haunted swamp, arching stilt roots, dark leaves, hanging moss, a few
  glowing green fireflies; about twice a character's height.*
- `paletuvier-bas` : *A large branching coral tree on the seabed, pink and violet branches, small fish, a few bubbles;
  about twice a character's height.*
- `roseaux` : *A dense clump of giant reeds and cattails of a swamp, taller than a character, a dragonfly on one stem.*
- `roseaux-bas` : *A tall kelp of giant seaweed swaying upward, ribbon leaves, small air bladders, taller than a
  character.*
- `souche-bas` : *A LOW rock of brain coral and anemones on the seabed, below a character's knee (keep only the lower
  part of the green box).*

### Prompts : la Grande Vague et le Souffle des Marais

Illustrations de la fenêtre d'annonce (`src/assets/tiles/nalga/vague.png` et `souffle.png`, affichées d'office au
centre du halo), et planches du passage sur le plateau (aujourd'hui dessiné par le jeu).

```text
A single illustration for a fantasy tactics video game: a huge curling wave of murky swamp water rising and breaking,
dark green and teal water with white foam, lily pads, reeds and a few glowing green bubbles caught in it, seen in
three-quarter view, the crest curling to the right. Hand-painted fantasy game art, the same style as the game's heroes:
large clean shapes, readable at a small size. Centered, nothing cropped. Plain flat magenta (#FF00FF) background, no
ground, no shadow, no text, no frame.
```

```text
A single illustration for a fantasy tactics video game: a swirling gust of fresh swamp wind, pale turquoise and white
spiralling air currents carrying reed seeds, small leaves, spores and a few fireflies, blowing from left to right, seen
in three-quarter view. Hand-painted fantasy game art, the same style as the game's heroes: large clean shapes, readable
at a small size, light and airy. Centered, nothing cropped. Plain flat magenta (#FF00FF) background, no ground, no
shadow, no text, no frame.
```

Planche de la crête (`vague-crete.png`, 6 images) :

```text
Animation sheet for a fantasy tactics video game: a short segment of a rushing wave crest of murky green swamp water
with white foam, about one floor cell wide, seen from the isometric game camera, moving toward the lower right. 6
frames on one row, every frame the same size, separated by wide magenta gutters, nothing touching: the crest rises,
curls, breaks into foam and spray, and falls back. Same place and size in every frame. Hand-painted fantasy game art,
same style as the game's heroes. Plain flat magenta (#FF00FF) background, no ground, no shadow, no text, no frame.
```

Planche de la rafale (`souffle-rafale.png`, 6 images) :

```text
Animation sheet for a fantasy tactics video game: a small gust of swamp wind about one floor cell wide, seen from the
isometric game camera, blowing toward the lower right: pale turquoise and white curling air streaks carrying a few reed
seeds and leaves. 6 frames on one row, every frame the same size, separated by wide magenta gutters, nothing touching:
the gust appears, swirls, stretches and fades. Same place and size in every frame. Hand-painted fantasy game art, same
style as the game's heroes, light and translucent but with clean shapes. Plain flat magenta (#FF00FF) background, no
ground, no shadow, no text, no frame.
```

## Lac givré (Dévian) : une seule peinture, rive en étoile à huit branches (11 décembre)

La carte ne change pas (`DEVIAN_PLAN`). Le lac gelé devient une île carrée de glace, entourée d'une crevasse et d'une
rive enneigée en étoile à huit branches (un flocon, une rose des vents viking) : identique d'un quart de tour à l'autre,
une seule peinture sert aux quatre vues (elle remplace plateau, plateau-90, -180, -270). Tout ce qui se dresse est
posé par le jeu, en 4 vues : l'épave du drakkar (2 × 2), la pierre runique, le bloc de glace, la congère. Les
animations (glace qui se fissure, bulles sous la glace) et les petits décors (glaçons, tas de neige) restent.

Gabarits : `docs/gabarits/plateau-devian.png` (`python3 scripts/arene-givre-gabarit.py`, coins dans
`plateau-devian.json`), `decor-2x2-vues.png` (l'épave), `decor-1x1-vues.png` (les trois autres).

### Prompt : plateau

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The attached image is the exact layout guide: same size and framing; the square playing grid, the black gap around
   it, the eight-pointed star-shaped shore and its edge land on exactly the same pixels. Do not move, enlarge, shrink,
   re-frame or tilt anything. Color code of the guide (replace every color by the real painting): grey checker = the
   frozen lake; green and blue cells = where the game will place a rune stone, an ice block, a snowdrift or the
   wrecked longship (paint plain ice there); black band = a narrow crevasse all around the square lake; beige = the
   snowy shore shaped like an eight-pointed star; orange line = its low edge; grey below = the thickness of the shore
   and the mass under it.
2. Isometric game camera: the four corners of the square grid point straight UP, DOWN, LEFT and RIGHT.
3. The frozen lake is BARE GROUND ONLY: thick blue-white ice, clear in places with dark water and a few bubbles seen
   beneath, white frost patches, fine cracks, a few flat snow drifts at the very edges. Nothing that rises from it: no
   ship, no stones, no ice blocks, no snow mounds. Those are separate game pieces placed by the game.
4. NOTHING TALL IN THE FOREGROUND: the edge of the shore is LOW, so it never hides the lake.

The frozen lake of a Viking-like clan of the north, for a fantasy tactics game, seen from the isometric game camera:
a square sheet of thick lake ice (the playing grid) floating in the middle of a snowy shore shaped like a big
EIGHT-POINTED STAR (a snowflake, a viking compass rose), separated from it all around by a narrow crevasse of deep blue
ice with a cold glow at the bottom. Each of the eight points of the star is a sharp spur of snow and dark rock; along
the shore, packed snow, frozen pebbles, a few small carved runes glowing pale cyan on flat stones laid in the snow,
and a low rim of icicles and snowdrifts (knee high). Nothing tall around: no trees, no huts, no painted background.
Below the shore, a short mass of dark rock and blue glacier ice with hanging icicles.

Style: hand-painted fantasy game art, the same style and rendering as the game's heroes and boards: large clean
shapes, a cold palette (white, ice blue, steel grey, deep navy shadows, a touch of pale cyan magic), soft shading,
pale sunlight from the upper left, readable at a glance. The lake is evenly lit, flat and clearly walkable, with no
grid lines. Pure magenta (#FF00FF) background, flat and untouched around the shore: no shadow, glow, snow or mist on
it. Output: the largest resolution available (at least 3072 px wide), crisp, no text, no frame.
```

### Prompts : décors en quatre vues

Joindre 1) le gabarit (`decor-2x2-vues.png` pour l'épave, `decor-1x1-vues.png` pour les autres), 2) un héros Dévian,
3) le plateau une fois peint. Coller le bloc commun, puis la ligne de l'objet.

```text
An isometric game asset for a fantasy tactics game, in the same hand-painted style, large clean shapes and cold
palette as the attached Devian hero and frozen lake board. Shown in the four columns of the FIRST attached image, one
view per column (front, quarter turn right, back, quarter turn left), each standing exactly on its green footprint
and filling its green box. Opaque shapes with clean edges, no cast shadow, no ground tile. Plain flat magenta
(#FF00FF) background, no green left anywhere. The object:
```

- `epave` (gabarit 2 × 2) : *The wreck of a viking longship caught in the lake ice, tilted, its curved dragon-head prow
  rising, broken mast, torn striped sail frozen stiff, shields along the hull, icicles hanging from it, half sunk in
  the ice; it fills the two-by-two footprint.*
- `rune` : *A tall standing rune stone of grey granite, carved with viking knotwork and runes glowing pale cyan, a cap
  of snow on top, icicles; about one and a half times a character's height.*
- `glace` : *A large jagged block of clear blue glacier ice, faceted, with frozen bubbles and a cold inner glow, about
  a character's height.*
- `monticule` : *A rounded snowdrift with a few dark rocks and a broken frozen spear sticking out, about knee to waist
  high.*

### Prompt : planche de la Tempête des glaces (pic qui tombe et se brise)

Une rangée de 6 images (`devian/tempete-pic.png`), posées par le jeu sur les cases des deux zones frappées.

```text
Animation sheet for a fantasy tactics video game: ONE huge jagged ice spike falling from the sky onto a floor cell of a
frozen lake, seen from the isometric game camera, in 6 frames on one row on a plain flat magenta (#FF00FF) background,
every frame the same size, separated by wide magenta gutters, nothing touching: 1) the spike high above, falling
straight down, a thin trail of frost behind it, 2) lower, about to hit, 3) the impact: the spike plunges into the ice,
a burst of white frost and cracks spread on the ground, 4) the spike stuck in the cracked ice, shards flying outward,
5) the spike shatters into pieces, 6) only small ice shards and a frosty crack remain, fading. The impact point stays
at the same place in every frame. Ice blue, white and pale cyan, hand-painted fantasy game art, same style as the
game's heroes, large clean shapes. No ground beyond the cell, no shadow, no text, no frame.
```

## Désert aride (Kawap) : plateau à deux bras, vasque centrale et plaine du fond

> Remplacé par l'Arène du bison (section précédente) ; gardé pour mémoire.

Plan dessiné dans l'éditeur (9 décembre, `KAWAP_PLAN` dans `src/engine/maps.js`, grille de 25 × 25) : le carré de
15 × 15 et deux bras de 5 × 5 sur deux côtés opposés (en haut à gauche et en bas à droite à l'écran), où les joueurs
se déploient, bannière au bout (250 cases jouables). Au centre, un **trou de 5 × 5** : on n'y va pas, mais on voit et
on tire par-dessus ; il est peint à plat, c'est une vasque de grès gravée. Derrière le plateau, la plaine du fond.

**Les rochers ne sont pas peints sur le plateau.** Les deux rochers bloquants sont des images du jeu
(`src/assets/tiles/kawap/rocher.png`, voir « Le rocher » plus bas), posées sur leurs cases comme les tipis et les
totems : on peut les déplacer dans le plan sans repeindre le plateau. Sur la peinture, leurs cases restent du sable nu.

Parti pris pour l'imagerie amérindienne : des motifs **génériques** (pétroglyphes de soleil, spirales, mains, bandes
géométriques, peaux peintes, travois, tipis de toile), jamais un objet sacré précis (pas de coiffe à plumes, pas de
masque, pas de mât totémique copié d'un peuple réel) : le désert reste un décor de fantasy des Kawaps.

Historique : un premier plateau en croix (quatre bras) a été peint et installé le 9 décembre ; la carte a ensuite
perdu les deux bras à orbe (trop grande) et ses rochers ont bougé. Ce plateau-là est à repeindre avec le gabarit
ci-dessous.

1. Le gabarit (déjà généré) :

   ```bash
   node scripts/plateau-gabarit.mjs --extension kawap
   ```

   → `docs/gabarits/plateau-kawap-extension.png`. Couleurs : damier = sable jouable, **bleu = rochers (sable nu sur la
   peinture)**, vert = cercles de pierres des tipis, blanc = socles des totems, rose = cactus, marron = crânes de
   bison, orange = sable qui s'écoule (animé), brun foncé = la vasque centrale (5 × 5, non jouable), bleu ardoise = la
   plaine du fond. Les deux côtés sans bras sont des bords droits.
2. Joindre le gabarit en premier et le plateau actuel (`src/assets/tiles/kawap/plateau.webp`) en second, comme
   référence de style.
3. Me renvoyer l'image : je l'installe en ×2 au plus (redressée sur la grille si besoin, puis WebP) et je cale les
   animations de sable sur la peinture. Les tipis, les totems et les rochers restent des images du jeu.

### Prompt

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. Do NOT move, enlarge, shrink or re-frame the board. The output must have exactly the same size as the template,
   and the outline of the board's flat top must land on exactly the same pixels as in the template.
2. The board is a SQUARE with one square arm sticking out of the middle of two opposite sides: one arm towards the
   upper left, one arm towards the lower right. The two other sides (upper right and lower left) are plain straight
   edges with NO arm. Keep that exact outline: where the template shows no cells, there is no board.
3. The checkered cells are the playable sand: flat, evenly lit, clearly walkable from edge to edge. Do NOT paint any
   grid lines (the game draws its own grid on top).
4. NO BOULDERS, NO ROCKS, NO STONE BLOCKS anywhere on the playable top. The game places its own boulders: the blue
   cells must stay plain, empty sand.
5. The dark brown square in the center is a hole in the playing field (see THE BASIN below), not walkable ground.
6. The slate-blue area marks where the background landscape goes; it stays BEHIND the board and never covers it.
7. The colored cells keep their exact positions and count (see below).

Use the first attached image as an exact layout guide and the second attached image as the style reference (same
island, same palette, same basin, same background, but a different board outline and no boulders on the board).
Repaint the template as a finished game board for a fantasy tactics game: a floating island of red-orange sandstone
in a sunlit desert, same hand-painted style and warm palette as the second image, same isometric angle, same
thickness edge, same rock mass below.

The playable top: hard-packed ochre sand and sun-baked cracked clay, gentle wind ripples, scattered small pebbles
(no bigger than a fist), a few flat dry grass tufts. No tiles, no flagstones, no grid. Calm and readable.
Colored cells are instructions, not colors to keep:
- blue cells: plain empty sand, exactly like the checkered cells (the game adds a boulder there later);
- green cells: plain sand with a flat ring of small stones (a painted hide tent will be added on top by the game);
- white cells: plain sand with a small flat wooden base (a carved totem will be added on top by the game);
- pink cells: a small round cactus with a pink flower, ankle-high;
- brown cells: a small bleached bison skull half buried in the sand;
- orange cells: a patch of finer, paler sand slowly pouring into a small crack (the game animates it).

THE BASIN (dark brown square in the center, 5 x 5 cells): a shallow square basin cut into the sandstone, sunk a
little below the sand, with a low worn stone lip and two or three steps on its edges. Its flat floor is one large
slab of pale sandstone engraved with an ancient petroglyph: a big sun disc with radiating rays, a spiral at its
heart, a ring of small handprints and zigzag lines around it, the engravings filled with faded red ochre and turquoise
pigment. Fine sand drifted into the corners. It stays FLAT and low, with nothing standing in it, so the game can see
and shoot across it; it reads clearly as "not walkable" but never hides anything.

THE BACKGROUND (slate-blue area, behind the top edges of the board): a vast Native-American-inspired desert plain seen
in the distance, painted as one piece with the island and with the same quality: golden prairie grass and red earth
stretching to the horizon, flat-topped red mesas and buttes, a few tall rock spires, a small camp of three or four
painted hide tents with thin smoke rising, a wooden travois leaning nearby, a dry riverbed, a few cacti and
sagebrush, a sandstone cliff with faded red petroglyphs (spirals, suns, handprints, bison), a hawk circling in a warm
sky streaked with long clouds. Its silhouette follows the slate-blue area. Everything of the background stands BEHIND
the board: nothing covers, overlaps or casts a shadow on the board, and the board's top edges stay clearly visible as
a clean border.

The board edge is a thick band of layered sandstone that follows the outline exactly, including along the two
straight sides. Below it, the rock mass is a jagged inverted mountain of sandstone in bands of ochre, orange and
cream, thin streams of sand pouring from cracks, dry roots dangling, a few small cacti clinging to the rock.

Count check before finishing (exactly as in the template, no more, no less): 2 tent rings, 2 totem bases,
0 boulders on the board, 4 cacti, 2 small skulls, 4 pouring-sand patches, 1 engraved basin.

SHARPNESS: render at the highest resolution available, crisp and sharp everywhere, no blur, no haze, no depth of
field on the board. Lighting: bright warm sunlight from the upper left, soft warm shadows.
Keep the pure magenta (#FF00FF) background everywhere outside the island, its rock mass and the background landscape,
flat and untouched. No characters, no creatures on the board, no text, no letters, no frame, no watermark.
```

### Retouche : la vasque seule

Si le plateau est réussi mais que la vasque gêne (trop haute, trop sombre, objets dedans), renvoyer l'image avec :

```text
Keep the whole image exactly as it is, same size and framing, and change ONLY the square basin in the center of the
board: make it a shallow, flat sunken slab of pale sandstone, barely below the sand, with a low worn lip. Engrave on
it a large petroglyph sun disc with rays, a spiral at its heart and a ring of small handprints, filled with faded red
ochre and turquoise. Nothing stands in it: no fire, no pole, no statue, no water. It must not hide the cells around it.
```

### Retouche : un rocher peint malgré tout

```text
Keep the whole image exactly as it is, same size and framing, and change ONLY this: remove every boulder, rock or
stone block standing on the flat top of the board and paint plain cracked ochre sand in its place, matching the sand
around it. Do not change anything else.
```

### Le rocher (image du jeu)

Un seul rocher, posé par le jeu sur chaque case `R` du plan (thème : `img('rocher', 1, 1.5, 0.86)` dans
`src/ui/arenaThemes.js`, une case de large, une case et demie de haut au plus). Tant que l'image manque, le jeu
dessine un monticule de grès au trait. Joindre le plateau actuel comme référence de style, puis découper :

```bash
python3 scripts/slice-sheet.py <image> src/assets/tiles/kawap rocher
```

```text
A single isometric game asset for a fantasy tactics board game, in exactly the same hand-painted style, palette and
light as the attached reference image (a floating desert island of red-orange sandstone): hand-painted stylized
illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft warm light from the upper
left.

The asset: one large boulder of layered red sandstone, worn smooth and rounded by the wind, in horizontal bands of
ochre, orange and cream, with a few cracks, a small dry grass tuft and two or three pebbles at its foot. It stands on
an area the size of one isometric floor tile (a diamond twice as wide as it is tall, seen from the same 3/4 view from
above as the board) and is about one and a half tiles tall: clearly an obstacle you cannot walk through or see over.
Its base is flat and sits on the ground; it is fully visible, centered, nothing cut off.

Only the boulder: no floor tile under it, no ground plane around it, no cast shadow on the background. On a plain
flat solid magenta (#FF00FF) background, no text, no labels, no numbers, no signature, no watermark, no frame.
```

### Deuxième essai (9 décembre) : un bras de trop

Plateau réussi, sans rochers, et le bras bas-gauche a bien disparu ; mais le bras **haut-droit** est resté (avec une
tache violette), et il y a quatre socles de totem au lieu de deux (les deux en trop ne gênent pas : simples planches).
Renvoyer l'image avec :

```text
Keep the whole image exactly as it is — same size, same framing, same camera angle, same style, same background, same
board — and change ONLY this: remove completely the square arm of the board that sticks out towards the upper right
(the one with the purple patch on it). Where it was, the square central board simply ends with one long straight
edge, running from the top corner of the board (just above the upper stone ring) down to the right corner of the
board, exactly like the straight lower-left edge. Behind that new straight edge, paint the same desert ground with dry
grass and small stones as elsewhere behind the board, and continue the background landscape there. No purple, no pink,
no magenta may remain on the board. The upper-left arm, the lower-right arm, the central carved basin, the stone
rings, the cacti, the skulls and the cliff with the petroglyphs stay exactly the same.
```

### Troisième essai (9 décembre) : installé

Le bras haut-droit est retiré : plateau conforme à la carte (deux bras, aucun rocher peint). Installé comme le
premier : 14 points du contour relevés à la main (12 sommets et le milieu des deux longs bords), redressement en
plaque mince sur la grille, `plateau-sheet.py --coins=…`, puis WebP de 2200 px. Coulées de sable recalées dans
`src/data/plateaux.json`.

## Plateau peint : le sol seul, le jeu pose tout le reste (principe, appliqué d'abord au Désert aride)

Décision du 9 décembre : le générateur d'images ne peint plus **que le sol** (sable, roche, fissures, la vasque
centrale qui est un creux du sol) **et les effets de sol** (sable qui s'écoule, aux cases animées). Tout ce qui
dépasse du sol — rochers, cactus, plantes, touffes d'herbe, crânes, cailloux, cercles de pierres, socles — est une
image du jeu, posée case par case d'après le plan : c'est mieux placé, on peut le déplacer sans repeindre, et rien ne
déborde sur une case voisine.

1. Gabarit « sol seul » (aucune case de décor marquée : seulement le sable, la vasque, les coulées et le fond) :

   ```bash
   node scripts/plateau-gabarit.mjs --extension --sol kawap
   ```

   → `docs/gabarits/plateau-kawap-extension-sol.png`. Couleurs : damier = sable, orange = sable qui s'écoule (animé),
   brun foncé = la vasque, bleu ardoise = la plaine du fond.
2. Joindre le gabarit en premier et le plateau actuel (`src/assets/tiles/kawap/plateau.webp`) en second, comme
   référence de style (même île, même vasque, même fond — mais le dessus vidé).
3. Les objets viennent de la planche « Petits décors » ci-dessous, et le jeu les pose sur le plateau peint.

### Prompt du plateau (sol seul)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. Do NOT move, enlarge, shrink or re-frame the board. The output must have exactly the same size as the template,
   and the outline of the board's flat top must land on exactly the same pixels as in the template.
2. Keep the exact outline of the board: a square with one square arm sticking out towards the upper left and one
   towards the lower right; the two other sides are plain straight edges. Where the template shows no cells, there is
   no board.
3. THE TOP OF THE BOARD IS BARE GROUND ONLY. Paint NOTHING that stands on it or sticks out of it: no rocks, no
   boulders, no pebbles bigger than a fingernail, no cactus, no plant, no grass tuft, no bush, no flower, no skull, no
   bone, no stone ring, no wooden plank, no base, no prop of any kind. The game places all of those itself.
4. The checkered cells are walkable ground: flat, evenly lit, readable from edge to edge. Do NOT paint any grid lines.
5. The dark brown square in the center is a hole in the playing field (THE BASIN below), not walkable ground.
6. The slate-blue area marks where the background landscape goes; it stays BEHIND the board and never covers it.

Use the first attached image as an exact layout guide and the second attached image as the style reference: same
floating island of red-orange sandstone, same hand-painted style, warm palette, isometric angle, thickness edge, rock
mass and background — but with the top of the board emptied of every object.

THE GROUND (the whole playable top): hard-packed ochre sand and sun-baked cracked clay, flat and continuous. Variety
comes only from the ground itself: soft wind ripples, a few darker and paler patches of sand, fine cracks in the dry
clay, faint sand drifts against the basin's lip, a sprinkle of tiny grains. Everything stays flat on the ground, with
no height and no shadow of its own. Calm, readable, evenly lit.

GROUND EFFECTS (orange cells, exactly 4): on each, a patch of finer, paler sand slowly pouring into a small crack in
the ground, flat on the ground (the game animates it). Nothing else is drawn on those cells.

THE BASIN (dark brown square in the center, 5 x 5 cells): a shallow square basin cut into the sandstone, sunk a
little below the sand, with a low worn stone lip and two or three steps on its edges. Its flat floor is one large
slab of pale sandstone engraved with an ancient petroglyph: a big sun disc with radiating rays, a spiral at its
heart, a ring of small handprints and zigzag lines, the engravings filled with faded red ochre and turquoise pigment.
Nothing stands in it.

THE BACKGROUND (slate-blue area, behind the top edges of the board): the same distant desert plain as in the second
image — golden prairie grass, red mesas and buttes, rock spires, a small camp of painted hide tents with thin smoke,
a travois, a dry riverbed, the sandstone cliff with faded red petroglyphs, a warm sky. Plants, cacti and tents are
welcome THERE, in the background, never on the board. Nothing of the background covers or overlaps the board.

The board edge is a thick band of layered sandstone that follows the outline exactly. Below it, the rock mass is a
jagged inverted mountain of sandstone in bands of ochre, orange and cream, thin streams of sand pouring from cracks,
dry roots dangling (small cacti clinging to the cliff BELOW the board edge are fine).

Final check before finishing: the top of the board shows only ground, 4 pouring-sand patches and the engraved basin
— zero objects.

SHARPNESS: render at the highest resolution available, crisp and sharp everywhere, no blur, no haze, no depth of
field on the board. Lighting: bright warm sunlight from the upper left, soft warm shadows.
Keep the pure magenta (#FF00FF) background everywhere outside the island, its rock mass and the background landscape,
flat and untouched. No characters, no creatures, no text, no letters, no frame, no watermark.
```

### Vue opposée du Désert aride (sol seul)

Sans image dédiée, la vue opposée tourne seulement le dessus du plateau : le fond (falaise aux pétroglyphes, tipis) et
le socle restent ceux de la vue de face, la lumière vient de la droite et le décor ne correspond plus. Ce plateau-ci
montre l'île depuis le coin d'en face, avec ce qu'on voyait derrière la caméra.

1. Gabarit (déjà généré) : `docs/gabarits/plateau-kawap-180-extension-sol.png`. La croix est symétrique : son contour
   ne bouge pas, seules les 4 cases orange (sable qui s'écoule) changent de place.

   ```bash
   node scripts/plateau-gabarit.mjs --180 --extension --sol kawap
   ```

2. Joindre **le gabarit en premier** et **le plateau de face** (`src/assets/tiles/kawap/plateau.webp`) **en second**,
   format carré, résolution maximale.
3. Installer : le jeu prend `plateau-180` dès que les deux fichiers sont là.

   ```bash
   python3 scripts/plateau-sheet.py --180 --extension <image> kawap
   ```

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. Do NOT move, enlarge, shrink or re-frame the board. The output must have exactly the same size as the template,
   and the outline of the board's flat top must land on exactly the same pixels as in the template.
2. Keep the exact outline of the board: a square with one square arm sticking out towards the upper left and one
   towards the lower right; the two other sides are plain straight edges. Where the template shows no cells, there is
   no board.
3. THE TOP OF THE BOARD IS BARE GROUND ONLY. Paint NOTHING that stands on it or sticks out of it: no rocks, no
   boulders, no pebbles bigger than a fingernail, no cactus, no plant, no grass tuft, no bush, no flower, no skull, no
   bone, no stone ring, no wooden plank, no base, no prop of any kind. The game places all of those itself.
4. The checkered cells are walkable ground: flat, evenly lit, readable from edge to edge. Do NOT paint any grid lines.
5. The dark brown square in the center is a hole in the playing field (THE BASIN below), not walkable ground.
6. The slate-blue area marks where the background landscape goes; it stays BEHIND the board and never covers it.

This is the SAME floating island as the second attached image, now seen from the OPPOSITE corner: the camera walked
around the island to the other side. Use the first attached image as an exact layout guide for this new point of view,
and the second one as the reference for materials, colors, palette and style, so that both views clearly show the
same place. Light still comes from the upper left of the image.

THE GROUND (the whole playable top): the same hard-packed ochre sand and sun-baked cracked clay as the reference,
flat and continuous. Variety comes only from the ground itself: soft wind ripples, a few darker and paler patches of
sand, fine cracks in the dry clay, faint sand drifts against the basin's lip, a sprinkle of tiny grains. Everything
stays flat on the ground, with no height and no shadow of its own. Calm, readable, evenly lit.

GROUND EFFECTS (orange cells, exactly 4): on each, a patch of finer, paler sand slowly pouring into a small crack in
the ground, flat on the ground (the game animates it). Nothing else is drawn on those cells.

THE BASIN (dark brown square in the center, 5 x 5 cells): the same shallow square basin as in the reference, seen
from the other side: sunk a little below the sand, low worn stone lip, two or three steps on its edges, its flat
floor one large slab of pale sandstone engraved with the same petroglyph (a big sun disc with radiating rays, a
spiral at its heart, a ring of small handprints and zigzag lines, faded red ochre and turquoise pigment), now seen
rotated by half a turn. Nothing stands in it.

THE BACKGROUND (slate-blue area, behind the top edges of the board): the OTHER half of the same desert, the part that
was behind the camera in the reference. NOT the petroglyph cliff and NOT the tent camp, which are now behind the
viewer. Instead: a tall natural sandstone arch on the left, layered red mesas and a deep winding canyon going away
into the distance, a dry riverbed with pale sand, two weathered carved wooden totem poles standing on a rocky ledge,
golden prairie grass, a few saguaro cacti and dry bushes, a hawk circling in a warm hazy sky. Same palette, same
painted style and same level of detail as the reference background. Plants and cacti are welcome THERE, never on the
board. Nothing of the background covers or overlaps the board.

The board edge is a thick band of layered sandstone that follows the outline exactly. Below it, the rock mass is the
two OTHER sides of the same jagged inverted mountain, not visible in the reference: sandstone in the same bands of
ochre, orange and cream, with new but matching details: thin streams of sand pouring from cracks, dry roots dangling,
a small sandstone ledge with a nest of twigs, a few small cacti clinging to the cliff BELOW the board edge.

Final check before finishing: the top of the board shows only ground, 4 pouring-sand patches and the engraved basin
— zero objects; the background shows the arch, the canyon and the totem poles, not the cliff and not the tents.

SHARPNESS: render at the highest resolution available, crisp and sharp everywhere, no blur, no haze, no depth of
field on the board. Lighting: bright warm sunlight from the upper left, soft warm shadows.
Keep the pure magenta (#FF00FF) background everywhere outside the island, its rock mass and the background landscape,
flat and untouched. No characters, no creatures except the small hawk in the sky, no text, no letters, no frame, no
watermark.
```

### Petits décors du Désert aride (images du jeu)

Une planche de petits objets, posés par le jeu sur les cases du plan (`c` cactus, `k` crâne) et semés au hasard sur
le sable (touffes d'herbe, cailloux). Joindre le plateau actuel (`src/assets/tiles/kawap/plateau.webp`) puis un héros
de la faction (`src/assets/heroes/kawap/bawal-se.png`) comme références de style, puis découper :

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/kawap decor-cactus decor-squelette decor-herbe-1 decor-herbe-2 decor-cailloux
```

Le rocher (`rocher`), les tipis (`tipi`) et les totems (`totem`) ont déjà leur image.

```text
Isometric game asset sheet for a fantasy tactics board game. Style (very important): exactly the same graphic style
and rendering as the two attached images, the arena board (first image, a floating desert island of red-orange
sandstone) and a hero of the same game (second image), as if made by the same artist: the same stylised hand-painted
3D game art, the same soft painterly brushwork and shading, the same saturation and palette, the same soft outline,
the same warm light from the upper left; chunky, simple, readable shapes like the hero, never more realistic or more
detailed than the board and the hero. Same 3/4 view from above as the board, consistent scale.
Image format: landscape with a 3:2 aspect ratio. Five separate assets in one row, evenly spaced, with generous empty
space between them, nothing overlapping, each fully visible and centered in its slot.

Scale: one floor tile of the board is a diamond twice as wide as it is tall. Each asset stands on flat ground and fits
inside half a tile, unless stated otherwise:
1) a small round barrel cactus with a bright pink flower on top and a few spines, ankle-high, its base slightly
   sunk in a little ring of sand;
2) a bleached bison skull with curved horns, half buried in the sand, lying low on the ground;
3) a tuft of dry yellow desert grass, thin pointed blades, ankle-high;
4) a second, smaller and flatter tuft of dry grass with a few green blades;
5) a small cluster of three or four pale pebbles and one flat reddish stone, lying flat on the ground.

Only the objects: no floor tile under them, no ground plane around them, no cast shadow on the background. On a plain
flat solid magenta (#FF00FF) background, no text, no labels, no numbers, no signature, no watermark, no frame.
```

À faire côté jeu quand les images seront là : sur un plateau peint, le jeu ne dessine aujourd'hui que les
obstacles et les animations ; il faudra qu'il pose aussi les petits décors du plan (`c`, `k`) et sème les touffes
d'herbe et les cailloux sur le sable, sans jamais en mettre sur une case d'obstacle, de départ ou d'orbe.

### Sol seul : installé (9 décembre)

Plateau « sol seul » installé (même redressement que les précédents), coulées de sable recalées. Planche des petits
décors découpée (`decor-cactus`, `decor-squelette`, `decor-herbe-1`, `decor-herbe-2`, `decor-cailloux`). Le jeu pose
maintenant les petits décors sur un plateau peint : ceux du plan (`c`, `k`) au milieu de leur case, taille réglée par
`decor` dans le thème ; les touffes d'herbe et les cailloux semés au hasard (`scatter` dans le thème), seulement sur
le sable libre.

## Terres de lave (Drakko) : un champ de lave, une seule peinture pour les quatre vues (11 décembre)

La carte ne change pas (`DRAKKO_PLAN`) : cinq plateformes de 5 × 5 comme le 5 d'un dé, les quatre croix qui relient
chaque coin au centre, les deux longues passerelles, les portes, la couronne de pics du centre qui s'abaisse un tour
sur deux. Ce qui change : les plateformes flottent sur un **champ de lave en ébullition** dans un cratère rond, et une
seule peinture sert aux quatre vues. Tout ce qui y est peint est donc identique d'un quart de tour à l'autre (îles,
croix, lave, cratère) ; les **deux longues passerelles**, qui ne le sont pas, deviennent un décor posé par le jeu case
par case, comme les pics, les portes, la ferraille, les poteaux et les chaînes (images existantes).

Gabarit : `docs/gabarits/plateau-drakko-lave.png` (`python3 scripts/arene-lave-gabarit.py`), coins dans
`plateau-drakko-lave.json` (à remesurer sur l'image peinte).

### Prompt : plateau (champ de lave)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The attached image is the exact layout guide: same size and framing; the five square platforms, the four small
   cross-shaped decks, the lava and the round crater land on exactly the same pixels. Do not move, enlarge, shrink,
   re-frame or tilt anything. Color code of the guide (replace every color by the real painting): grey checker = the
   flat top of the five platforms; cyan = four small flat cross-shaped iron decks, level with the platforms; green,
   blue and violet cells = where the game will place scrap, posts, spikes and portal doors (paint plain platform
   there); orange = boiling lava, everywhere else inside the crater (also between the platforms where the guide shows
   no deck: the game adds the long walkways itself); brown ring = the low rim of the crater; grey below = the
   thickness of the crater and the rock mass under it.
2. Isometric game camera: the four corners of the square grid point straight UP, DOWN, LEFT and RIGHT.
3. The platforms are BARE GROUND ONLY: one perfectly flat plane like a tabletop, scorched black basalt with large
   rusty iron plates set flush into it, riveted, fine glowing red cracks, ash, soot, tiny embers. Nothing that rises
   from them: no spikes, no posts, no chains, no crates, no doors, no banners, no walkways between the platforms. Those
   are separate game pieces placed by the game.
4. NOTHING TALL IN THE FOREGROUND: the crater rim is LOW, so it never hides the platforms.

The volcanic forge-lands of a dragon clan, for a fantasy tactics game, seen from the isometric game camera: a round
crater filled with a BOILING LAVA FIELD, bright orange and yellow, with dark crusted plates drifting on it, bubbles
bursting, small jets of fire and wisps of smoke. Five square platforms of black basalt and riveted iron FLOAT above
the lava: each one is a thick slab whose sides we can see, dark rock glowing red at the bottom where the lava licks
it, a few chains and iron girders hanging under them into the lava. The four small cross-shaped decks are flat
riveted iron plates, level with the platforms, with a thin glowing seam where they meet them. The crater rim is a
low ring of jagged black volcanic rock with glowing cracks; nothing tall around it, no painted background.
Below the crater, a short mass of dark volcanic rock with glowing veins of lava and dripping magma.

Style: hand-painted fantasy game art, the same style and rendering as the game's heroes and boards: large clean
shapes, a hot palette (black basalt, rust, glowing orange and yellow lava, dusky purple shadows), soft shading, the
lava lighting everything from below, readable at a glance. The platform tops are evenly lit, flat and clearly
walkable, with no grid lines. Pure magenta (#FF00FF) background, flat and untouched around the crater: no shadow,
glow, smoke or embers on it. Output: the largest resolution available (at least 3072 px wide), crisp, no text, no frame.
```

**Installé (11 décembre) ✅** : le plateau (le gabarit tombait pile : `plateau-sheet.py
--coins=627,269,169,498,1085,498`, puis `plateau-garde-couleurs.py`), les passerelles (`passerelle-droite`,
`passerelle-gauche` : trois tronçons à la file par passerelle de 7 cases, voir IsoBoard), les pics levés et abaissés
(nouvelle dalle de basalte, `plate` recalculé dans arenaThemes.js) et la porte des portails
(`python3 scripts/portail-remplace.py <porte> drakko` : le tourbillon actuel est réincrusté dans la nouvelle ouverture).
L'ancienne peinture des îles est rangée dans `docs/archives/plateaux/`.

### Prompt : longue passerelle (posée par le jeu, une case à la fois)

Joindre 1) la peinture du plateau une fois faite, pour le style et les matériaux.

```text
Isometric game asset for a fantasy tactics game, in exactly the same hand-painted style and materials as the attached
lava board: ONE straight segment of a narrow iron walkway over lava, exactly one floor cell long and one cell wide
(a floor cell is a diamond twice as wide as it is tall), flat riveted black iron plates on two rusty girders, a thin
low railing of chains on both sides, glowing red underneath from the lava below. Two versions side by side in one
row, with wide empty space between them: 1) the segment running along the diagonal that goes DOWN TO THE RIGHT,
2) the same segment running along the diagonal that goes DOWN TO THE LEFT. Both ends are cut straight and open, so
that several segments placed end to end join seamlessly into one long walkway. The walkway deck is flat, at the same
height as the platforms of the board. No lava, no ground and no shadow under it. Plain flat magenta (#FF00FF)
background, no text, no frame.
```

## Terres de lave (Drakko) : cinq plateformes au-dessus de la lave

Tracé : `DRAKKO_PLAN` dans `src/engine/maps.js`, 17 × 17. Cinq plateformes de 5 × 5 disposées comme le 5 d'un dé,
au-dessus du vide, reliées par des **passerelles fixes** :
- chaque coin est relié au centre ;
- le camp du joueur 1 (en haut) est relié à la plateforme à orbes de droite ;
- le camp du joueur 2 (en bas) est relié à celle de gauche.

Les deux camps sont dans deux coins opposés : héros placés sur la diagonale, base de bannière dans l'angle. Deux
plateformes à orbes occupent les deux autres coins, et les deux bannières sont au centre, derrière une couronne de pics.
Les **portes** vont par paires et mènent chaque camp au coin que ses passerelles n'atteignent pas :
- porte 1 ↔ 2 : camp du joueur 1 ↔ orbes de gauche ;
- porte 3 ↔ 4 : camp du joueur 2 ↔ orbes de droite.

Une porte coûte 2 PE. Un héros n'en prend qu'une par tour, et une porte ne sert qu'une fois par tour : ensuite elle
est fermée. Un tour de jeu sur deux (les pairs), les pics du centre s'abaissent.

**Une seule peinture**, sol seul, avec toutes les passerelles : pics, ferraille, poteaux, chaînes, portes et
bannières sont des images du jeu (planche plus bas), posées case par case. Les pics abaissés aussi.

1. Gabarit :

   ```bash
   node scripts/plateau-gabarit.mjs --sol drakko
   ```

   → `docs/gabarits/plateau-drakko-sol.png`. Damier = sol jouable, cyan = passerelles, brun foncé = trou de lave dans
   la plateforme (animé par le jeu), magenta = le vide (fond, ne pas peindre), gris = roche sous chaque île.
2. Joindre le gabarit en premier et la peinture actuelle (`src/assets/tiles/drakko/plateau.webp`) en second, comme
   référence de style.
3. Installer (×2 max, ~2200 px) : `python3 scripts/plateau-sheet.py <image> drakko`. Si les îles ne tombent pas pile
   sur le gabarit, les recaler d'abord île par île (spline en plaque mince sur leurs coins, comme pour la version du
   9 décembre).

### Prompt : plateau (sol seul, plateformes plates, toutes les passerelles)

**Ce qui n'allait pas dans les versions du 9 décembre**
- **Première version** : îles trop écartées, environ cinq cases de vide entre chaque île et le centre.
- **Deuxième version** : le placement est bon, mais il reste trois défauts.
  - L'île du centre est plus petite que les autres (environ 4,3 cases au lieu de 5).
  - Les croix du haut et du bas sont presque deux fois trop longues : recalées, elles paraissent écrasées et tordues.
  - La passerelle longue du bas part du coin de l'île de gauche au lieu du milieu de son côté.

**Comment la générer**
- Joindre `docs/gabarits/plateau-drakko-cadre.png` comme **image à modifier** (mode retouche), pas comme simple
  référence.
- Joindre en second la peinture du 9 décembre (`Carte isométrique d’îles forge-volcanique.png`), pour le style.
- Avant d'envoyer, vérifier trois choses :
  - les cinq îles ont la même taille ;
  - les quatre croix sont aussi courtes l'une que l'autre ;
  - entre le coin d'une île et le coin du centre, il n'y a qu'une case.

```text
Repaint the FIRST image (the template) as finished game art. This is an EDIT of the template, not a new picture:
keep its framing, its size and every shape exactly where it is. Use the SECOND image only for the materials,
colors and mood (its islands are too far apart and its connectors too long: do NOT copy its layout).

GEOMETRY (most important, the template is the law):
- Five floating islands, ALL FIVE EXACTLY THE SAME SIZE: each a flat square of 5 x 5 cells (the checkered squares).
  The center island is as big as the four others, not smaller.
- Each corner island points at the center island corner to corner. Between the corner of a corner island and the
  corner of the center island there is only ONE cell of gap.
- That gap is filled by a SHORT CROSS: a small plus-shaped deck of exactly 5 cyan cells (one cell in the middle and
  one cell on each of its four sides), flat and level with the islands. The four crosses are IDENTICAL in size and
  shape: the top and bottom crosses are exactly as short as the left and right ones. No long ramps, no stairs, no
  stacked blocks, no extra steps between an island and the center.
- Two long straight walkways, one cell wide and seven cells long, exactly along the cyan cells: from the MIDDLE of
  the lower-right side of the top island to the right island, and from the MIDDLE of the lower-right side of the
  left island to the bottom island. They leave the middle of the island side, not its corner.
- Each painted shape covers exactly the same pixels as in the template: count the cells, five per island side.
- Everywhere that is magenta in the template stays pure flat magenta (#FF00FF).

THE TOPS (islands, crosses and walkways): one perfectly flat plane, like a tabletop. Scorched black basalt with
large rusty iron plates set flush into it, riveted, never raised; fine glowing red cracks, ash, rust stains, soot,
tiny embers. No raised blocks, no cubes sticking up, no crenellated or stepped border, no bevel, no rim. The center
island has a faint engraved circle in its middle and a slightly darker worn band along its border, both flat. Do
not paint the checker, the grid lines or the cyan color: they only show where the ground is.
Crosses and walkways: flat decks of black iron plates, riveted, level with the islands, with a thin glowing seam
where they meet an island; under them, rusty chains and iron girders hang down.

LAVA HOLES: the 4 dark brown cells, one per corner island, each a square hole of exactly ONE cell (not two), with
bright molten lava a little below the floor and a glowing crusted rim flush with the ground.

BELOW: under each island, where the template is grey, a thick edge of layered black rock and iron bands with
glowing orange seams, then a jagged spike of black volcanic rock hanging down to a point, with thin lava drips and
hanging chains. The rock of a back island passes BEHIND the island or cross in front of it; it never covers a top.

Paint NOTHING standing on the tops: no spikes, posts, chains, scrap, crates, bones, banners, portals or railings.
The game places them.

Style: high quality stylized hand-painted game art, crisp and sharp, deep blacks, rust reds and burning orange,
warm rim light from below. No smoke or glow on the magenta, no characters, no text, no frame, no watermark.
Final check: five islands of the same size, four identical short crosses of five cells, one cell between each
corner island and the center, two long walkways leaving the middle of an island side, four one-cell lava holes,
all tops flat.
```

Installation : je recale la peinture île par île sur la grille du jeu (les quatre coins du dessus de chaque île),
puis `python3 scripts/plateau-sheet.py --coins=... <image> drakko` et WebP à 2200 px.

### Animation : lave des trous (`anim-lave`, sans cailloux)

Joue dans les quatre trous de lave des plateformes. L'ancienne version avait une couronne de cailloux noirs autour
de la mare : elle n'a plus de sens au fond d'un trou. Joindre la peinture du plateau comme référence de style.

```bash
python3 scripts/fx-sheet.py --tuiles drakko <planche> 5 anim-lave
```

```text
Animation sprite sheet for a fantasy tactics board game: 1 small animated detail, five animation frames, in exactly
the same hand-painted style and palette as the reference image: stylized hand-painted game art, crisp edges, burning
orange and bright yellow lava, deep red shadows.

Layout: a strict grid of 1 row and 5 columns of equal cells. Image format: wide landscape. The five columns are the
five steps of the same animation, from left to right.

Camera: the same 3/4 view from above as an isometric game board. The detail is a flat surface of molten lava seen
from above, about as wide as a floor tile, drawn as a flat ellipse twice as wide as it is tall. It is drawn at
exactly the same place, the same size and the same angle in the five cells: only what is described changes.

ONLY THE LAVA ITSELF: no stones, no pebbles, no rocks, no rim, no ring, no crust border, no ground, no floor tile
around or under it. The edge of the lava simply fades into darker red molten lava at its border.

1) Calm molten lava, bright orange with slowly swirling yellow veins and a few dark cooling crusts floating on it.
2) The same lava, a bubble swelling at its centre, the veins drifting a little.
3) The same lava, a big bright yellow bubble, glowing.
4) The same lava, the bubble bursting into a few drops of lava thrown just above the surface.
5) The same lava settling, one ring-shaped ripple and a tiny spark.

Opaque shapes with clean edges: no soft glow, no halo, no blur, no transparency, no smoke. No character, no
scenery, no cast shadow. Wide empty gaps between the cells; nothing touches or crosses into another cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers,
no frame, no watermark.
```

### Pics du centre, levés et abaissés (`pics`, `pics-bas`), calés sur la case

**Version installée le 9 décembre**
- Deux dalles plates exactement de la forme de la case, comme le socle d'orbe, avec neuf pics en grille 3 × 3.
- Le calage est bon et reste le même pour la version suivante.

**Version installée le 9 décembre au soir : un seul gros pic par case**
- La même dalle plate bord à bord, avec un seul gros pic au centre.
- Abaissé, il ne reste que sa pointe au ras de la dalle.

**Comment la générer**
- Joindre `docs/gabarits/pics-drakko.png` comme **image à modifier** (mode retouche).
  - Le gabarit a deux losanges cyan : ce sont exactement deux cases du jeu.
- Joindre en second la planche des neuf pics du 9 décembre (`Pièges et débris enflammés fantastiques.png`), pour la
  dalle et le style.

```text
Edit the FIRST image (the template): repaint the two cyan diamonds as two game tiles, keeping each diamond exactly
where it is, same size, same angle, same outline. Use the SECOND image for the plate, the materials, the colors and
the light: paint the same flat riveted iron plate as in it, but with ONE single big spike instead of nine.

Each cyan diamond is one square floor cell of an isometric board seen from above (the diamond is exactly twice as
wide as it is tall). Paint on each diamond a FLAT square plate of scorched black iron that covers the whole diamond,
edge to edge and corner to corner, lying flat on the ground: as thin as a floor tile, no visible thickness, no
raised border, no bevel. Its four edges are the four edges of the diamond, perfectly straight. Fine rust, soot, a
thin glowing orange seam just inside its outline, a few flush rivets along the edges.

In the exact CENTER of the plate there is ONE square hole, about half as wide as the plate, its sides parallel to
the diamond edges.

LEFT tile, SPIKE RAISED: from the hole rises ONE single huge spike of black forged iron: a square pyramid with four
straight faces, its base filling the hole (about half the width of the plate), perfectly vertical, rusty, with a
glowing red-hot orange tip and thin glowing seams along its edges. It is tall: about one and a half times as tall
as the diamond is wide. The faces of the pyramid follow the diamond edges (seen from the same angle as the plate).
Only one spike: no small spikes around it.

RIGHT tile, SPIKE LOWERED: exactly the same plate, pixel for pixel, with the spike retracted into it: in the hole
only the very tip of the pyramid shows, barely above the plate, with an orange glow in the gap around it. Nothing
stands up.

Both tiles are seen from the same 3/4 view from above as the board, lit the same way: warm orange light from below
and from the lava, soft dark shadows. Nothing outside the two diamonds except the raised spike: no floor around,
no shadow on the background, no smoke, no sparks, no glow on the magenta.
Everything else stays pure flat magenta (#FF00FF). No text, no labels, no frame, no watermark.
Final check: two flat plates exactly on the two diamonds, straight edges matching the outlines, one huge centered
spike on the left, the same plate with only its tip showing on the right.
```

Installé le 9 décembre : `node pics-decoupe.cjs <planche> <dossier>` (scratchpad) redresse chaque dalle en 2:1 et donne
le centre de son dessus (`plate` dans src/ui/arenaThemes.js) ; le jeu pose la dalle par son
centre sur le centre de la case.

### Objets des Terres de lave (images du jeu)

Installés le 9 décembre (remplacent les caisses et les arbres). Pour les refaire, joindre la peinture comme référence de style, puis découper :

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/drakko pics pics-bas ferraille poteau chaines
```

`pics` : pics du centre levés (et les quelques pics fixes des coins) · `pics-bas` : les mêmes, abaissés dans le sol
(centre ouvert) · `ferraille` : tas de ferraille · `poteau` : poteau calciné · `chaines` : poteau à chaînes.

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same hand-painted style, palette and
light as the attached reference image (black volcanic islands above lava): crisp stylized painting, chunky readable
shapes, deep blacks, rust and burning orange, warm rim light from below; same 3/4 view from above as the board,
consistent scale (each asset stands on one square cell of the board).
Image format: landscape with a 3:2 aspect ratio. Five separate assets in one row, evenly spaced, with generous empty
space between them, nothing overlapping, each fully visible and centered in its slot, on a flat pure magenta
(#FF00FF) background, no shadow on the background.
1. A cluster of five or six sharp black iron spikes, rusty, rising from a small square iron plate, glowing hot tips,
   about knee to waist high.
2. The same plate with the same spikes retracted into it: only the sharp tips show, flush with the ground.
3. A heap of rusty black scrap metal: twisted plates, a broken cog, bent blades and chains, waist high.
4. A charred wooden post, burnt black and cracked with glowing embers inside, an iron band around it, man high.
5. A tall charred post with heavy rusty chains and a hanging shackle wrapped around it, a few chain links lying at
   its foot, taller than a man.
No characters, no text, no letters, no frame, no watermark.
```

## Clairière des saisons (Elfes) : clairière ronde, ruisseau en anneau (11 décembre)

> Remplace l'ancienne clairière (sections suivantes, gardées pour mémoire) : nouveau plan, nouveau plateau, nouveaux
> décors. Tant que les nouvelles peintures ne sont pas installées, le jeu dessine le sol lui-même (`unpainted`).

Nouveau plan (`ELFE_PLAN`, `src/engine/maps.js`), 18 × 18, centré : une clairière d'herbe au milieu d'un **bois
circulaire**. Au centre, un **îlot** où pousse le **chêne ancestral** (2 × 2), entouré d'un **ruisseau en anneau**
qu'on ne traverse qu'aux **quatre gués** de pierres plates (un par côté). On voit et on tire par-dessus le ruisseau.
Les camps, les bases et les bannières restent aux deux coins opposés. Pas de portail (retirés le 11 décembre).

**Une peinture par saison, et chacune sert aux quatre vues** : le ruisseau et ses gués sont identiques d'un quart de
tour à l'autre, le bois tout autour aussi. Tout ce qui se dresse est posé par le jeu, en 4 vues : le chêne ancestral,
les arbres, les rochers moussus, la statue, les buissons (et les bases). Les saisons ne changent pas :
une par tour de jeu, printemps, été, automne, hiver, avec leurs bonus actuels.

Gabarit : `docs/gabarits/plateau-elfe.png` (`node scripts/arene-clairiere-gabarit.mjs`, coins dans
`plateau-elfe.json`). Gabarits des décors : `decor-2x2-vues.png` (le chêne), `decor-1x1-vues.png` (les autres).

Ordre : 1) le printemps avec le gabarit ; 2) l'été, l'automne et l'hiver en retouche du printemps installé ; 3) les
décors, saison par saison.

### Prompt : plateau, printemps (joindre le gabarit)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The attached image is the exact layout guide: same size and framing; the square playing grid, the round clearing
   around it, the ring of woods and its edge land on exactly the same pixels. Do not move, enlarge, shrink, re-frame
   or tilt anything. Color code of the guide (replace every color by the real painting): grey-green checker = the
   grass of the clearing (the playing grid); cyan cells = a small brook; beige cells = fords of large flat stepping
   stones across the brook (walkable); bright green and blue cells = where the game will place trees, rocks, a statue,
   bushes and a huge ancient oak (paint plain grass there); pale green = more grass around the grid; dark green = the
   tall woods at the back; olive = low ferns, roots and stumps at the front; brown = the thickness of the ground and
   the clump of earth and roots under it.
2. Isometric game camera: the four corners of the square grid point straight UP, DOWN, LEFT and RIGHT.
3. The brook is a CLOSED RING around the centre of the grid, exactly on the cyan cells: clear shallow water over
   pebbles, gentle ripples, a few water lilies and reeds on its banks, interrupted only by the four beige fords (big
   flat mossy stones laid across the water). The ring is the same on all four sides.
4. The clearing is BARE GROUND ONLY: soft spring grass, clover, small flowers, a few flat moss patches and fallen
   petals. Nothing that rises from it: no trees, no rocks, no statue, no bushes inside the grid. Those are separate
   game pieces placed by the game.
5. NOTHING TALL IN THE FOREGROUND: at the front (bottom half of the image) the woods are only low ferns, roots,
   stumps and mushrooms, so they never hide the clearing. Only the back half (top of the image) has tall trees.

An enchanted elven clearing in spring, for a fantasy tactics game, seen from the isometric game camera: a round
meadow in the middle of an ancient circular forest, floating as a round clump of earth. Tall slender elven trees with
pale bark and soft green canopies close the clearing at the back, with shafts of light between them, glowing pale
blossoms and a few white marble ruins half hidden in the leaves; at the front, only a low fringe of ferns, roots and
moss. In the clearing, a little ring-shaped brook of clear water circles a small grassy islet at the centre (where
the game will place a huge ancient oak), crossed by four fords of flat stones. Under the clearing, a clump of dark
earth held by thick roots, a few hanging vines and small glowing mushrooms.

Style: hand-painted fantasy game art, the same style and rendering as the game's heroes and boards: large clean
shapes, a soft fresh palette (spring green, cream, pale gold, sky blue water, touches of pink blossom), gentle
shading, soft sunlight from the upper left, readable at a glance. The clearing is evenly lit, flat and clearly
walkable, with no grid lines. Pure magenta (#FF00FF) background, flat and untouched around the island: no shadow,
glow, leaves or mist on it. Output: the largest resolution available (at least 3072 px wide), crisp, no text, no frame.
```

### Retouches : été, automne, hiver (joindre le printemps installé)

Joindre `src/assets/tiles/elfe/plateau.webp` (le printemps installé) et coller ce bloc, puis la ligne de la saison.

```text
Repaint the attached board for another season. KEEP EVERYTHING ELSE IDENTICAL: same size and framing, same outline,
same grid, same ring-shaped brook on exactly the same pixels, same four fords, same woods and same clump of earth;
every shape stays where it is. Only the season changes: colors, leaves, light, snow. The clearing stays bare ground
only (no trees, rocks or bushes inside it), evenly lit and clearly walkable, with no grid lines. Pure magenta
(#FF00FF) background, untouched. Same resolution, no text, no frame.
```

- **Été** : *Summer: deep saturated greens, tall golden grass at the edges, the brook lower and sparkling in strong
  bright sunlight, dragonflies, wild poppies and daisies in the clearing, dense dark canopies at the back.*
- **Automne** : *Autumn: blazing orange, red and gold trees at the back, fallen leaves drifting on the grass and
  floating on the brook, warm low light and a light golden haze, mushrooms around the stumps at the front.*
- **Hiver** : *Winter: a thin even layer of snow on the clearing (still clearly walkable), the brook partly frozen
  with thin ice and dark open water at the fords, bare frosted trees at the back, pale blue and silver light, a few
  small glowing pale-blue elven lanterns hanging in the bare branches.*

Installation : `plateau.webp` (printemps), `plateau-ete.webp`, `plateau-automne.webp`, `plateau-hiver.webp` dans
`src/assets/tiles/elfe/`, en ×2 au plus. Une fois le printemps installé, le jeu retire `unpainted` et les vues
tournées de l'ancienne clairière (`plateau-90`, `-180`, `-270` et leurs versions de saison) sont rangées dans les
archives.

### Prompts : décors en quatre vues, saison par saison

Une planche = un objet, une saison, ses quatre vues (de face, quart de tour à droite, de dos, quart de tour à gauche).
Joindre 1) le gabarit (`decor-2x2-vues.png` pour le chêne, `decor-1x1-vues.png` pour les autres), 2) un héros Elfe
(`src/assets/heroes/elfe/elowen-se.png`), 3) le plateau peint de la même saison. Coller le bloc commun, puis la ligne
de l'objet et la ligne de la saison.

Le chêne, l'arbre et le buisson ont leurs quatre saisons ; le rocher et la statue n'ont que le printemps (image de
base) et l'hiver (sous la neige) : les autres saisons reprennent le printemps. Soit 16 planches.

```text
An isometric game asset for a fantasy tactics game, in the same hand-painted style, large clean shapes and palette
as the attached elven hero and clearing board. Shown in the four columns of the FIRST attached image, one view per
column (front, quarter turn right, back, quarter turn left), each standing exactly on its green footprint and filling
its green box. The four views are the same object seen from four sides: same size, same colors, same season.
Opaque shapes with clean edges, no cast shadow, no ground tile. Plain flat magenta (#FF00FF) background, no green
left anywhere. The object:
```

Objets :

- `chene` (gabarit 2 × 2) : *The ancestral oak of the elves: a huge ancient oak with a massive twisted trunk and wide
  roots gripping the ground, a broad rounded canopy, small elven carvings and a faint golden glow in the bark; about
  three times a character's height; it fills the two-by-two footprint.*
- `arbre` : *A tall slender elven tree with pale silver bark and a light rounded canopy, about twice a character's
  height.*
- `rocher` : *A large rounded boulder covered with thick moss and small ferns, a faint elven rune carved on one side,
  about waist to chest high.*
- `statue` : *A white marble statue of an elven archer-guardian on a round base, hood and long cloak, bow held
  upright, ivy climbing the base, about one and a half times a character's height.*
- `buisson` : *A low round flowering bush, about knee high (characters see and shoot over it).*

Saisons (ajouter la ligne au bout) :

- printemps : *Season: spring, fresh green leaves, pink and white blossoms.*
- été : *Season: summer, deep dark green leaves, a little golden and dry at the base.*
- automne : *Season: autumn, blazing orange, red and gold leaves, a few lying at the base.*
- hiver : *Season: winter, bare or frosted branches, a thin layer of snow on every upward surface, small icicles.*

Découpe (exemple pour l'arbre ; `--face` remplace l'image de face par la 1re colonne) :

```bash
python3 scripts/vues-sheet.py --face <planche> elfe arbre
```
```bash
python3 scripts/vues-sheet.py --face <planche> elfe arbre-ete
```

Noms : `chene`, `arbre`, `rocher`, `statue`, `buisson` (printemps) et `<nom>-ete`, `<nom>-automne`, `<nom>-hiver`. Le
jeu prend `<nom>-<saison>` s'il existe, sinon le printemps, et la vue `<nom>-<saison>-90/-180/-270`.

### Prompt : le nouveau portail elfique, une saison par image

Le portail de la nouvelle clairière : une arche de marbre blanc ruinée, comme les ruines peintes au fond du bois,
envahie par les racines et les branches d'un arbre vivant. **Une image par saison** (4 images), pour garder une bonne
résolution : la planche à quatre saisons côte à côte donne des décors trop petits. L'ouverture reste magenta : le jeu
y réincruste le tourbillon actuel (turquoise et rose), avec `scripts/portail-remplace.py`.

Joindre 1) `src/assets/tiles/elfe/plateau.webp` (le plateau du printemps, pour le style et les ruines), 2) le chêne
`src/assets/tiles/elfe/chene.png` (le style des racines et des runes dorées), 3) pour l'été, l'automne et l'hiver :
le portail de printemps une fois généré, pour garder exactement la même forme. Coller le bloc, puis la ligne de la
saison.

```text
Game asset for a fantasy tactics board game, in exactly the same hand-painted style, palette and light as the
attached elven clearing board and ancient oak: soft painterly brushwork, chunky readable shapes, soft light from the
upper left, same 3/4 view from above as the board.

ONE elven portal gate, alone, centered, fully visible, standing upright and facing the viewer squarely: a tall
pointed arch of weathered white marble, like the elven ruins at the back of the board, with slender carved columns
and a small leaf-shaped keystone, standing on a low round plinth of flat mossy stones. The living roots and branches
of an ancient tree wrap around both columns and climb over the arch, with a few small golden elven runes glowing
softly in the bark and the stone. About twice the height of a character; the plinth fits on one floor tile (a
diamond twice as wide as it is tall), the arch may rise above it.

The OPENING of the arch (everything inside the frame, from the plinth to the top of the arch) is filled with plain
flat solid magenta (#FF00FF), exactly like the background: nothing is drawn inside it, no glow, no mist, no light
spilling over its edge (the game puts the magic swirl there). The frame around it is solid and opaque, with clean
edges.

Square image, at least 2048 px, the gate filling about two thirds of its height. Only the gate: no floor around the
plinth, no cast shadow. Plain flat solid magenta (#FF00FF) background, no text, no labels, no numbers, no signature,
no frame, no watermark. The season:
```

Saisons (ajouter la ligne au bout) :

- printemps : *Season: spring, fresh green leaves and pink and white blossoms on the branches and roots.*
- été : *Season: summer, the SAME gate as the attached one, same shape and size: deep dark green leaves, sun-warmed
  stone, a few dry golden leaves on the plinth.*
- automne : *Season: autumn, the SAME gate as the attached one, same shape and size: blazing orange, red and gold
  leaves, a few lying on the plinth, small mushrooms between the roots.*
- hiver : *Season: winter, the SAME gate as the attached one, same shape and size: bare frosted branches, snow on top
  of the arch and on the plinth, small icicles hanging along the arch, outside the opening.*

Installation : `portail.png` (printemps), `portail-ete.png`, `portail-automne.png`, `portail-hiver.png` dans
`src/assets/tiles/elfe/`, le tourbillon réincrusté, et leurs entrées `elfe`, `elfe-ete`… dans
`src/assets/tiles/portails.json`. Les portails actuels sont rangés dans `docs/archives/portails/`.

## Clairière des saisons (Elfes) : quatre plateaux, un par saison

Plan du 9 décembre (éditeur, `ELFE_PLAN` dans src/engine/maps.js) : une clairière carrée de 18 × 18 cases, bordée de
forêt et de colonnes anciennes. Une saison par tour de jeu (printemps, été, automne, hiver, puis de nouveau le
printemps), chacune avec son effet (src/engine/core.js, `SEASONS`). Il faut donc **quatre peintures du même plateau**,
une par saison, exactement superposables : seul l'habillage change (herbe, feuillage, lumière, neige), jamais la forme.

Comme pour les Terres de lave, le générateur ne peint **que le sol** et le décor **autour** : arbres, colonnes,
statues, buissons, portails, bases et bannières du plateau sont des images du jeu, posées case par case.

1. Gabarit (déjà généré) : `docs/gabarits/plateau-elfe-extension-sol.png`

   ```bash
   node scripts/plateau-gabarit.mjs --sol --extension --bordure=0.6 elfe
   ```

   Damier gris-beige = l'herbe jouable (18 × 18 cases) ; bande brun-rouge = la bordure de la clairière (racines,
   pierres moussues, pieds de colonnes) ; zone bleu ardoise = la forêt et les colonnes, DERRIÈRE le plateau ; gris = la
   masse rocheuse sous l'île.
2. Peindre d'abord le **printemps** avec le gabarit. Puis, pour l'été, l'automne et l'hiver : joindre en premier le
   printemps réussi (et non le gabarit), et demander seulement le changement de saison (prompts « Retouche » plus bas) :
   c'est ce qui garantit les quatre images superposables.
3. Installation : `src/assets/tiles/elfe/plateau.webp` (printemps) puis `plateau-ete.webp`, `plateau-automne.webp`,
   `plateau-hiver.webp`, toutes découpées avec les mêmes coins (`plateau-sheet.py --bordure=0.6`), en ×2 au plus.

### Prompt : printemps (avec le gabarit)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. Do NOT move, enlarge, shrink or re-frame the board. The output must have exactly the same size as the template,
   and the outline of the board's flat top must land on exactly the same pixels as in the template.
2. The board is one big flat square seen in isometric view (a diamond), 18 x 18 cells. Keep its exact outline.
3. THE TOP OF THE BOARD IS BARE GROUND ONLY. Paint NOTHING that stands on it or sticks out of it: no tree, no
   column, no statue, no bush, no rock, no stump, no mushroom taller than a blade of grass, no prop of any kind.
   The game places all of those itself.
4. The checkered cells are walkable ground: flat, evenly lit, readable from edge to edge. Do NOT paint grid lines.
5. The brown-red band around the checkered area is the rim of the clearing (see THE RIM).
6. The slate-blue area marks where the forest and the columns go; it stays BEHIND the board and never covers it.

Use the attached image as an exact layout guide.

Style: hand-painted fantasy strategy game board, soft painterly brushwork, isometric angle, a floating island.
SEASON: SPRING. Peaceful, blooming, fresh morning light.

THE GROUND (the whole playable top): a soft lawn of fresh young grass, short and even, with very small flat details
only: scattered tiny wildflowers (pink, white, pale yellow) lying in the grass, clover patches, a few fallen pink
petals, a faint winding path of pale flat flagstones half hidden in the grass, slightly lighter and darker patches
of green. Everything stays flat on the ground, with no height and no shadow of its own. Calm, readable, evenly lit.

THE RIM (brown-red band): the edge of the clearing, low and flat: mossy stones, roots running along the edge,
ferns and flower clusters spilling over the border, the carved bases of broken white marble columns set into the rim
at regular intervals. Nothing on the rim rises higher than a knee, so it never hides a cell.

THE FOREST AND THE COLUMNS (slate-blue area, behind the two top edges of the board): a majestic elven forest of
tall ancient trees with silver bark and blossoming canopies (pink and white blossoms), and between them a colonnade
of tall slender white marble columns with gilded leaf capitals, some linked by elegant arches overgrown with
flowering vines; soft god rays through the leaves, floating petals. All of it stands BEHIND the board, never on it,
and nothing of it overlaps the board.

The board edge is a thick band of earth and pale stone that follows the outline exactly. Below it, the rock mass is
an inverted mountain of pale mossy stone wrapped in great tree roots, small waterfalls, hanging ivy and flowers.

Final check before finishing: the top of the board shows only grass and flat flowers — zero objects.

SHARPNESS: render at the highest resolution available, crisp and sharp everywhere, no blur, no depth of field on the
board. Lighting: soft spring sunlight from the upper left, gentle shadows.
Keep the pure magenta (#FF00FF) background everywhere outside the island, its rock mass and the forest, flat and
untouched. No characters, no creatures, no text, no letters, no frame, no watermark.
```

### Retouche : été (joindre le printemps installé)

```text
Edit the attached image: change ONLY the season, from spring to SUMMER. Keep exactly the same composition, the same
board outline, the same pixels for every edge, the same rim, the same forest and columns at the same places, the
same rock mass and the same magenta background. Do not add, move or remove anything; the top of the board stays
bare ground only, with zero objects.

Summer: a hot, dry, sunny day at noon. The grass turns golden and dry, shorter, with sun-bleached straw-colored
patches and a few small cracks of dry earth showing through; the wildflowers are gone, replaced by a few flat dry
seed heads. The forest canopies are deep dark green and dense, the columns glow warm under a strong high sun, heat
haze in the far background only (never on the board). Strong bright light, short crisp shadows, warm golden palette.
Crisp and sharp everywhere.
```

### Retouche : automne (joindre le printemps installé)

```text
Edit the attached image: change ONLY the season, from spring to AUTUMN (Indian summer). Keep exactly the same
composition, the same board outline, the same pixels for every edge, the same rim, the same forest and columns at
the same places, the same rock mass and the same magenta background. Do not add, move or remove anything; the top of
the board stays bare ground only, with zero objects.

Autumn: a glowing Indian-summer afternoon. The grass turns russet and olive, covered here and there by a flat carpet
of fallen leaves in orange, amber, crimson and gold lying on the ground (flat, no piles). The forest canopies blaze
in orange, red and gold, leaves drifting in the air in the background, the marble columns catch warm low sunlight,
vines on the arches turn crimson. Warm low golden light from the left, long soft shadows. Crisp and sharp everywhere.
```

### Retouche : hiver (joindre le printemps installé)

```text
Edit the attached image: change ONLY the season, from spring to WINTER. Keep exactly the same composition, the same
board outline, the same pixels for every edge, the same rim, the same forest and columns at the same places, the
same rock mass and the same magenta background. Do not add, move or remove anything; the top of the board stays
bare ground only, with zero objects (no snowdrifts high enough to hide anything).

Winter, but still an elven sanctuary: the ground is covered by a thin, even layer of fresh snow, flat and readable,
with frosted grass showing through in a few places and delicate frost patterns; the flagstone path stays faintly
visible. The trees are bare or frosted with silver-white branches and a few pale blue elven lanterns glowing among
them, the columns are rimed with frost and icicles hang from the arches, the waterfalls under the island are half
frozen. Cold clear light, pale blue and silver palette with soft warm highlights. Crisp and sharp everywhere.
```

### Plateaux installés (9 décembre)

Les quatre plateaux sont installés : `plateau.webp` (printemps), `plateau-ete.webp`, `plateau-automne.webp`,
`plateau-hiver.webp`, découpés avec les mêmes coins (`--coins=627,355,148,598,1108,588`). Le jeu passe de l'un à
l'autre en fondu au changement de saison.

## Clairière des saisons : les décors et l'animation, une version par saison

Tout ce que le jeu pose sur la clairière change avec la saison : arbres (`T`), colonnes (`C`), statues (`S`),
buissons (`h`), portails, et l'animation semée sur l'herbe. Le jeu prend `<nom>-<saison>` s'il existe (ex.
`arbre-hiver.png`), sinon l'image de base : **l'image de base est le printemps**.

Une planche par objet, avec **les quatre saisons côte à côte** (printemps, été, automne, hiver, de gauche à droite) :
le même objet, à la même taille et au même endroit, seul l'habillage change. C'est ce qui garantit qu'un arbre
garde la même silhouette (et la même place sur sa case) d'une saison à l'autre. Joindre à chaque fois, en
références : l'image actuelle de l'objet s'il en a une (`src/assets/tiles/elfe/arbre.png`…), puis les quatre plateaux
peints (pour les couleurs de chaque saison).

Découpe (une planche par objet) :

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/elfe arbre arbre-ete arbre-automne arbre-hiver
```
```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/elfe colonne colonne-ete colonne-automne colonne-hiver
```
```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/elfe statue statue-ete statue-automne statue-hiver
```
```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/elfe buisson buisson-ete buisson-automne buisson-hiver
```

### Début commun des quatre prompts d'objets

Coller ce bloc, puis le bloc de l'objet juste en dessous.

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same hand-painted style, palette and
light as the attached reference images (an elven clearing on a floating island, bordered by ancient trees and white
marble columns with gilded leaf capitals): hand-painted stylized illustration with soft painterly brushwork, chunky
readable shapes, gentle highlights, soft light from the upper left; same 3/4 view from above as the board.

Image format: landscape with a 2:1 aspect ratio. FOUR versions of the SAME object in one row, evenly spaced, with
generous empty space between them, nothing overlapping, each fully visible and centered in its slot, all standing on
the same baseline. The four versions have exactly the same silhouette, size, pose and proportions: only the season
changes, from left to right:
1) SPRING: fresh green, pink and white blossoms, a few flowers, soft morning light;
2) SUMMER: deep dark green, sun-warmed, a little dry and golden at the base, strong bright light;
3) AUTUMN: blazing orange, red and gold, a few leaves falling or lying at the base, warm low light;
4) WINTER: bare or frosted, a thin layer of snow on every upward surface, small icicles, pale blue and silver light,
   still elegant and elven (a small glowing pale-blue elven lantern is welcome).

Scale: one floor tile of the board is a diamond twice as wide as it is tall. The object stands on flat ground; its
footprint fits inside one tile.
Only the objects: no floor tile under them, no ground plane around them, no cast shadow on the background. On a plain
flat solid magenta (#FF00FF) background, no text, no labels, no numbers, no signature, no watermark, no frame.
```

### Arbre (`T`)

```text
THE OBJECT: an ancient elven tree, tall and majestic (about two and a half tiles tall), a thick twisted trunk of
pale silver bark with braided roots spreading on the ground around its foot, a broad rounded canopy. Same tree as
the first attached image. Winter: the canopy is bare, fine frosted silver branches with snow along them.
```

### Colonne (`C`)

```text
THE OBJECT: a tall slender white marble column (about two tiles tall) on a square stepped base, a gilded capital
of carved leaves on top, a flowering vine climbing around the shaft. Same column as the first attached image.
Spring: pink and white flowers on the vine. Summer: green vine, a few dry leaves. Autumn: the vine turns crimson
and orange. Winter: the vine is bare and frosted, snow on the capital and the base, small icicles under the capital.
```

### Statue (`S`)

```text
THE OBJECT: an elven guardian statue of pale weathered stone (about two tiles tall) on a square plinth: a slender
cloaked elf holding a long bow upright, serene face, carved leaf patterns on the plinth. Same statue as the first
attached image. Spring: moss and small flowers at its feet. Summer: sun-bleached stone, dry grass at its feet.
Autumn: fallen leaves on the plinth and in the folds of the cloak. Winter: snow on the shoulders, the hood and the
plinth, frost on the bow.
```

### Buisson (`h`, décor bas : on voit et on tire par-dessus)

```text
THE OBJECT: a low round elven shrub, knee-high only (about half a tile tall, never taller), dense small leaves,
wider than tall, sitting on the ground. Spring: fresh green with small pink and white flowers. Summer: dark green,
a few yellowed leaves. Autumn: red and orange leaves, a few fallen around it. Winter: bare twigs covered with snow,
a small snow cap on top. It must stay low and readable: a hero behind it remains visible.
```

### Animation au sol : une planche par saison (5 images chacune)

Le jeu joue cette animation sur quelques cases d'herbe libres (`src/data/plateaux.json`, `elfe`). Le printemps a
déjà la sienne (`anim-fleurs`, fleurs qui ondulent) ; il manque l'été, l'automne et l'hiver. Joindre le plateau peint
de la saison en référence, puis découper chaque planche :

```bash
python3 scripts/fx-sheet.py --tuiles elfe <planche> 5 anim-fleurs-ete
```

(puis `anim-fleurs-automne` et `anim-fleurs-hiver`.)

```text
Animation sprite sheet for a fantasy tactics board game, in exactly the same hand-painted style and palette as the
attached board: hand-painted stylized illustration, soft painterly brushwork, crisp readable shapes, soft light from
the upper left, same 3/4 view from above. FIVE frames of the same small animation in one row, evenly spaced, with
wide empty gaps, each frame centered in its slot; the animation loops, frame 5 leads back into frame 1. The effect
sits on one floor tile (a flat diamond twice as wide as it is tall) and stays small and low, about as tall as half a
tile: it decorates the grass, it never hides a hero. No floor tile, no ground under it, only the effect.

SEASON EFFECT (pick one per sheet):
- SUMMER: a small clump of dry golden grass and two dandelion seed heads swaying in a warm breeze, a few white seeds
  drifting away and fading, a faint shimmer of heat.
- AUTUMN: three or four orange, red and golden leaves spiralling down and settling on the ground, then lifted again
  by a small gust.
- WINTER: a few snowflakes drifting down onto a tiny frosted tuft of grass, a soft sparkle of frost on it.

Opaque shapes with clean edges, no blur, no soft glow, no transparency. On a plain flat solid magenta (#FF00FF)
background, no text, no labels, no numbers, no frame, no watermark.
```

### Portails : la porte elfique aux quatre saisons

Joindre le portail actuel (`src/assets/tiles/elfe/portail.png`, la première image de la bande) en référence. Je
découpe ensuite les quatre portes et j'y recompose le tourbillon actuel (turquoise et rose), comme pour la porte des
Drakko : `portail-ete.png`, `portail-automne.png`, `portail-hiver.png`, avec leurs entrées `elfe-ete`… dans
`src/assets/tiles/portails.json` (le printemps garde `portail.png`).

```text
Sprite sheet for a fantasy tactics board game: the SAME elven portal gate as the attached reference, four times, in
one row, evenly spaced with wide empty gaps, each fully visible and centered in its slot, all standing on the same
baseline. Same hand-painted style, same shape, same size, same plinth, same arch, same opening as the reference:
only the season changes, from left to right:
1) SPRING: flowering vines with pink and white blossoms around the arch;
2) SUMMER: deep green leaves, sun-warmed stone, a few dry golden leaves;
3) AUTUMN: crimson, orange and gold leaves on the vines, a few lying on the plinth;
4) WINTER: bare frosted vines, snow on the top of the arch and on the plinth, small icicles under the arch.
The opening of the arch is filled with plain flat solid magenta (#FF00FF), exactly like the background: nothing is
drawn inside it (the game puts the magic swirl there).
Camera: the same 3/4 view from above as the board, the gate facing the viewer squarely on its plinth.
On a plain flat solid magenta (#FF00FF) background, no ground, no cast shadow, no text, no labels, no numbers, no
frame, no watermark.
```

## Atelier à vapeur (Gnomes) : la tour de fer et son monte-charge

Tout est dans [prompts-atelier.md](prompts-atelier.md) (état, maquettes, prompts).

## Savane du grand acacia (Zamba) : arène 20 × 20, en préparation (13 décembre)

Tout est dans [prompts-savane-zamba.md](prompts-savane-zamba.md) (plan, gabarit, prompts du plateau, du fond et des décors, pistes d'événement).

---

## Ruche d'ambre : l'éveil de la ruche <a id="ruche-eveil"></a>

Dès le tour 2, au début de chaque tour de jeu, l'un des deux événements au hasard (le même peut revenir), annoncé par
une fenêtre (`HiveModal`) puis joué sur le plateau :

- **Coulée de miel** : deux nappes de 3 × 3 au hasard. Chaque héros pris est immobilisé jusqu'à la fin du tour, et son
  camp perd 1 PE par héros pris. Les nappes restent visibles ce tour-là.
- **Éclosion** : un des deux cocons, au hasard, libère une nuée de lucioles d'ambre qui éclate dans le carré de 5 × 5
  de son angle : −2 PV et Poison.

Les deux illustrations d'annonce s'affichent d'office dès que le fichier existe. Les effets du plateau (nappe, nuée)
sont dessinés par le code ; les deux planches plus bas sont à brancher quand elles seront là.

### Prompt : illustration de l'annonce, Coulée de miel

Installée : `src/assets/tiles/hexapoda/coulee-de-miel.webp` (fond retiré).

```text
A single illustration for a fantasy tactics video game: a broken slab of golden honeycomb at the top, its hexagonal
wax cells cracked open, and three thick ropes of glowing amber honey pouring down from it into a wide puddle that
spreads on the ground below, with a few fat drops falling beside the ropes and two small bubbles on the puddle. The
honey is warm amber, golden yellow where the light hits it and deep orange-brown in the thick parts, with long pale
highlights. Seen slightly from above, centered, the whole scene visible, nothing cropped. Hand-painted fantasy game
art, the same style as the game's heroes: large clean shapes, amber, gold and dark brown wax, readable at a small
size. Plain flat magenta (#FF00FF) background, no shadow, no text, no frame, no character, no insect.
```

### Prompt : illustration de l'annonce, Éclosion

Installée : `src/assets/tiles/hexapoda/eclosion.webp` (fond retiré).

```text
A single illustration for a fantasy tactics video game: one large pale silk cocoon, egg-shaped and standing upright,
wrapped in cream and straw-coloured threads, split open from top to bottom by a bright jagged crack of golden light.
Out of the crack bursts a swarm of about twenty small amber fireflies, each a tiny glowing yellow-gold dot with a
short trail, spreading upward and outward in a fan, the nearest ones bigger and brighter. A few torn silk threads
hang from the edges of the crack. Seen slightly from above, centered, the whole cocoon and the whole swarm visible,
nothing cropped. Hand-painted fantasy game art, the same style as the game's heroes: large clean shapes, cream silk,
warm amber and gold glows, readable at a small size. Plain flat magenta (#FF00FF) background, no shadow, no text, no
frame, no character.
```

### Prompt : planche de la nappe de miel (3 × 3 cases, sur le plateau)

Une seule grande flaque en forme libre, qui ne remplit pas la zone (jamais un losange plein).
Découpe : `python3 scripts/fx-sheet.py <planche> 4 nappe-miel`.

```text
Visual effects sprite sheet for a fantasy tactics video game: one large puddle of honey spreading on the ground, four
animation frames, 4 images in total. No character, no insect.

Layout: one single row of 4 equal cells. Image format: wide landscape with a 4:1 aspect ratio, highest resolution
available. The four cells are four steps of the same puddle spreading, from left to right; the puddle stays centred at
the same place in the four cells.

Camera and ground: the puddle is seen from the same 3/4 view from above as an isometric game board, lying flat on the
ground; never seen from the top, never from the side. Imagine an invisible large square patch of ground seen as a
flat diamond (rhombus) about twice as wide as it is tall: the honey lies INSIDE that diamond but does NOT fill it.
The diamond itself is never drawn: no diamond outline, no straight edges, no corners, no square shape. Everything
stays flat and low.

The puddle: one single thick blob of spilled honey with a free organic shape, wider than tall, made of five or six
big rounded lobes of different sizes with deep hollows between them. At its full size it covers only about two thirds
of the invisible diamond: the four points of the diamond and wide irregular parts of its edges stay empty, so that the
ground remains visible all around. Its outline is entirely curved and irregular. Warm amber honey, golden yellow on
the lit parts and deep orange-brown on the thick parts, long pale yellow highlights, a few round bubbles, and four or
five small separate drops around it.
1) A small round blob, a quarter of the final size, with two drops falling beside it.
2) The blob at half size, two lobes already pushing outward.
3) The puddle at nearly full size, all the lobes formed, the highlights stretched.
4) The puddle at full size and at rest, the separate drops lying around it.

Hand-painted fantasy game art, large clean shapes, readable at a small size. Plain flat magenta (#FF00FF) background
in every cell, no shadow outside the puddle, no text, no numbers, no frame, no lines between the cells.
```

### Prompt : planche de la nuée de lucioles (Éclosion, sur le plateau)

Découpe : `python3 scripts/fx-sheet.py <planche> 5 nuee-lucioles`.

```text
Visual effects sprite sheet for a fantasy tactics video game: a swarm of amber fireflies that gathers and bursts, five
animation frames, 5 images in total. No character, no cocoon, no ground.

Layout: one single row of 5 equal cells. Image format: wide landscape with a 5:1 aspect ratio, highest resolution
available. The effect stays centred at the same place in the five cells.

The effect, from left to right:
1) A tight knot of about twelve small glowing yellow-gold fireflies, each a bright dot with a tiny pair of wings.
2) The knot opens: about twenty fireflies spreading outward in every direction, each with a short golden trail.
3) The swarm at its widest: about thirty fireflies filling a loose round cloud, the brightest in the middle.
4) The burst: every firefly flares into a small star of white-gold light at the same time, with thin amber sparks
   flying outward and a faint ring of yellow-green dust.
5) The fade: only a few dim sparks and thin wisps of yellow-green dust drifting, almost gone.

Warm amber, gold and white light with a touch of sickly yellow-green in the dust (it is poisonous). Hand-painted
fantasy game art, large clean shapes, readable at a small size. Plain flat magenta (#FF00FF) background in every
cell, no shadow, no text, no numbers, no frame, no lines between the cells.
```
