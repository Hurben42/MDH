# Génération des arènes (décor, tuiles, tuiles animées)

Il y a **une arène par faction** (`src/engine/maps.js`), tirée au sort en début de partie parmi les huit, quelles que
soient les factions des deux joueurs. Pour essayer une arène précise : `http://localhost:5173/?arene=devian`.

Tant qu'une image manque, le jeu dessine l'élément à la main aux couleurs de l'arène : on peut donc générer les
arènes une par une. Chaque arène demande **deux images** :

1. **La planche de tuiles** : 3 sols, les obstacles, les petits décors.
2. **La planche de tuiles animées** : une ligne par tuile, 5 images par ligne. Joindre la planche de l'étape 1.

**Le décor peint n'est plus utilisé** : derrière le plateau, le jeu met un dégradé sobre aux couleurs de l'arène, pour
que le plateau ressorte. Les prompts « Décor » plus bas ne servent plus que de référence d'ambiance pour les planches.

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
| Terres de lave | Drakko | 7 | tracé de la bêta : caisses en L au centre, deux arbres calcinés, deux poteaux | bord |
| Marécage des profondeurs | Nalga | 6 | deux algues, deux coraux, deux souches au centre | postes |
| Grande bibliothèque | Scribs | 10 | deux rayonnages de trois armoires terminés en L, deux piles de livres (basses : infranchissables, mais elles ne coupent pas la ligne de vue) | équerre |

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

## Grande bibliothèque (Scribs) : `scribs`

**Intégrée** (sans décor peint, devenu inutile). Planches conformes, aucune retouche.
### 1. Décor

```text
Wide 16:9 landscape background illustration for a fantasy tactics video game, in exactly the same hand-painted style
as the reference image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left.
Scene: the inside of a great ancient library, floors of marble and paving stones, very tall bookshelves full of books, ladders, reading desks, scrolls and papyrus, candles, dust in shafts of golden light.
Palette: white and grey marble, dark warm wood, leather book covers in red, green and blue, parchment, golden candlelight.
Composition: a large empty flat area of ground fills the centre and the lower middle of the image, evenly lit and
free of objects (a game board will be placed on it); the scenery stands behind it and frames it on the left and
right; the bottom corners hold only small dark foreground details that do not cover the centre.
No characters, no creatures, no text, no signature, no watermark, no frame.
```

### 2. Planche de tuiles

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/scribs floor-1 floor-2 floor-3 armoire pile decor-livres decor-papyrus
```

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same hand-painted style, palette and mood
as the reference background image: hand-painted stylized illustration with soft painterly brushwork, chunky readable shapes, gentle highlights, soft light from the upper left; consistent scale and camera angle.
Palette: white and grey marble, dark warm wood, leather book covers in red, green and blue, parchment, golden candlelight.
Image format: landscape with a 3:2 aspect ratio. All assets are separate, evenly spaced in a clean grid with generous
empty space between them, nothing overlapping.

Row 1, three floor tiles, each a thin square slab in true 2:1 isometric projection (the top face is a diamond exactly
twice as wide as it is tall; the two front side faces show a thin edge, about one tenth of the tile width), all three
exactly the same size and orientation so they tile seamlessly together:
1) white marble slabs framed by a border of small grey paving stones,
2) small dark grey paving stones laid in a pattern, worn smooth,
3) plain polished white marble with soft grey veins.

Row 2, 2 obstacles, each standing on an area the size of one floor tile unless stated otherwise, same
isometric angle, with no floor tile under them:
4) a tall dark wooden bookshelf packed with leather-bound books and scrolls, about two tiles tall,
5) an untidy pile of big books with an open one on top and a candle, about one tile tall.

Row 3, 2 small ground decorations, each much smaller than a floor tile:
6) three small books lying on the floor, one of them open,
7) two rolled papyrus scrolls and a loose sheet.

On a plain flat solid magenta (#FF00FF) background, no ground plane around the assets, no cast shadows on the background,
no text, no labels, no numbers, no signature, no watermark, no frame.
```

### 3. Planche de tuiles animées

```bash
python3 scripts/fx-sheet.py --tuiles scribs <planche> 5 anim-pages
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

ROW 1, an open book whose pages flutter:
1) An open book lying flat on the floor.
2) The same book, one page lifting.
3) The same book, the page standing upright, a loose sheet rising above.
4) The same book, the page falling to the other side, the loose sheet higher.
5) The same book flat again, the loose sheet drifting down.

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

### Grande bibliothèque (Scribs) : `scribs`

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
Theme: the foundations of a grand library. A band of carved white marble masonry with a gilded frieze under the top
edge, then pale limestone, small arched niches holding old books and lit candles, scrolls and loose parchment
pages fluttering down, a crimson banner with a gold fleur-de-lis hanging from one spur, gold leaf inscriptions.
Palette: white and grey marble, warm limestone, gold, crimson, parchment cream, candlelight.

Image format: landscape with a 4:3 aspect ratio, the rock filling the whole width, its V edge touching the left and
right borders. On a plain flat solid magenta (#FF00FF) background, no ground, no sky, no cast shadow, no text, no
labels, no signature, no watermark, no frame.
```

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

3. Caler l'image et l'installer (écrit `src/assets/tiles/drakko/plateau.png` et `plateau.json`) :

   ```bash
   python3 scripts/plateau-sheet.py <image> drakko
   ```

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

### Prompt : Marécage des profondeurs (Nalga)

Gabarit : `docs/gabarits/plateau-nalga.png` · légende : bleu = algues, vert = coraux, blanc = souches, orange = flaque d'eau animée, rouge = vase qui bouillonne, animée.

```text
Use the attached template image as an exact layout guide: repaint it as a finished game board, keeping its geometry
exactly — same image size, same position and outline of the board, same isometric angle (the template grid only shows
where things go: do not paint it), same thickness edge and the same overall shape of the rock mass below. Keep the pure
yellow (#FFE600) background everywhere outside the board and the rock, flat and untouched, with no shadow, glow, smoke
or sparks on it.

Subject: a floating island arena, in a sunken deep-sea swamp, seen from above at the template's isometric angle.
The flat top surface is one continuous natural ground: NO tiles, NO flagstones, NO bricks, NO square pattern and NO grid
lines at all (the game draws its own grid on top). It is a shallow swamp bed: dark wet mud and slate, patches of green algae and moss, small shells and pebbles. The whole top must stay flat and clearly walkable, evenly
lit, with no tall objects, nothing standing up, no characters on it.

Colored cells of the template are instructions, not colors to keep:
- blue cells: plain mud with the base of some seaweed at ground level (tall seaweed will be added on top later);
- green cells: plain ground with a small flat ring of coral rubble (a coral will be added later);
- white cells: a dark ring of rotten wood at ground level (a drowned stump will be added later);
- orange cells: a small round puddle of clear shallow teal water, centered in the cell, filling about half of it;
- red cells: a small round patch of dark green mud with bubbles, centered in the cell;
- grey checker cells: plain ground (the checker only shows where the cells are; do not paint it).
No color of the template must remain visible.

The board edge is a thick slab of dark wet slate covered in algae. Below it, the rock mass is a jagged inverted
mountain of dark wet slate covered in thick green algae and slime, long strands of seaweed hanging down, purple tube
corals and branching corals on the ledges, glowing green mushrooms, barnacles and shells, murky water dripping from
the point, a few small floating rock shards around it.

Style: high quality stylized 3D game art like a polished tactics game, low-poly sculpted look with crisp edges,
dim teal underwater light with glowing lime green accents, deep shadows, readable at small size, no text, no letters, no grid overlay, no frame, no characters.
```

```bash
python3 scripts/plateau-sheet.py <image> nalga
```

### Prompt : Grande bibliothèque (Scribs)

Gabarit : `docs/gabarits/plateau-scribs.png` · légende : bleu = armoires, vert = piles de livres, orange = pages qui volettent, animées.

```text
Use the attached template image as an exact layout guide: repaint it as a finished game board, keeping its geometry
exactly — same image size, same position and outline of the board, same isometric angle (the template grid only shows
where things go: do not paint it), same thickness edge and the same overall shape of the rock mass below. Keep the pure
magenta (#FF00FF) background everywhere outside the board and the rock, flat and untouched, with no shadow, glow, smoke
or sparks on it.

Subject: a floating island arena, built as the floor of a grand library, seen from above at the template's isometric angle.
The flat top surface is one continuous natural ground: NO tiles, NO flagstones, NO bricks, NO square pattern and NO grid
lines at all (the game draws its own grid on top). It is a polished floor of veined white and grey marble, like one single huge slab with no joints, worn and softly reflective, a few loose parchment pages and a little dust. The whole top must stay flat and clearly walkable, evenly
lit, with no tall objects, nothing standing up, no characters on it.

Colored cells of the template are instructions, not colors to keep:
- blue cells: plain floor (a bookcase will be added on top later);
- green cells: plain floor with a few scattered loose pages (a pile of books will be added later);
- orange cells: a small scatter of three or four parchment pages lying flat, centered in the cell (pages will flutter there);
- grey checker cells: plain ground (the checker only shows where the cells are; do not paint it).
No color of the template must remain visible.

The board edge is a thick band of carved white marble with a gilded frieze. Below it, the rock mass is a jagged
inverted mountain of pale limestone, small arched niches holding old books and lit candles, scrolls and loose
parchment pages fluttering down, a crimson banner with a gold fleur-de-lis hanging from one spur, a few small floating
stone shards around it.

Style: high quality stylized 3D game art like a polished tactics game, low-poly sculpted look with crisp edges,
warm candlelight and soft daylight from the upper left, gentle shadows, readable at small size, no text, no letters, no grid overlay, no frame, no characters.
```

```bash
python3 scripts/plateau-sheet.py <image> scribs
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

## Grande bibliothèque : plateau en croix (15 × 15, bras de 5)

Tracé (x,y) : armoires (5,0) (5,1) (1,5) (2,5) et leur reflet ; piles de livres (7,4) (8,4) (9,4) et leur reflet ; pages
animées (8,2) (11,6) (3,8) (6,12) ; cases à orbes (9,0) (5,14) ; bases bleue (0,5) et rouge (14,9) ; pas de portail.
Les 4 angles de 5 × 5 sont vides (cases `void` : infranchissables, on voit et on tire par-dessus).

Gabarit : `docs/gabarits/plateau-scribs.png` (`node scripts/plateau-gabarit.mjs --bordure=0.5 scribs`) · légende :
**bleu** = armoires, **vert** = piles, **orange** = pages animées, **brun-rouge** = muret autour de la croix.
Joindre **le gabarit seul**. Le jeu dessine lui-même armoires, piles, pages animées, orbes et bases.
L'ancien plateau carré est rangé dans `docs/archives/plateau-scribs-12.*`.

```text
One image is attached: a template. Use it as an exact layout guide and repaint it as a finished game board, keeping its
geometry exactly: same image size, same position and outline of the board, same isometric angle, same thickness edge
and the same overall shape of the mass below. Keep the pure magenta (#FF00FF) background everywhere outside the board
and the mass below, flat and untouched, with no shadow, glow, dust or sparks on it.

SHAPE, the most important rule: the board is a CROSS with four equal arms, exactly like the template, seen in isometric
view (so on screen it looks like an X). Its four corners are cut away: those corner areas are EMPTY magenta background,
nothing is painted there, no floor, no wall, no rock. Do not fill the corners, do not turn the board into a square or a
diamond, and keep every inner corner of the cross sharp and exactly where the template puts it.

Subject: a floating island arena, a cross-shaped reading hall cut out of a great ancient library, seen from above at
the template's isometric angle. Materials: white and grey marble, dark warm polished wood, gilded brass, leather book
covers in red, green and blue, parchment, warm golden candlelight.
The flat top surface inside the brown-red rim (the grid area) is one continuous natural floor: polished white and grey
marble with soft veins, worn smooth, with a few loose parchment sheets lying flat, a little dust and faint golden light
reflections. NO tiles, NO flagstones, NO square pattern and NO grid lines at all (the game draws its own grid on top).
The whole top must stay flat and clearly walkable, evenly lit, with nothing standing on it and no characters.

Colored cells of the template are instructions, not colors to keep. Paint nothing standing up on them; the game adds
its own furniture on top later. Only mark their footprint lightly:
- blue cells: plain marble with a faint dark rectangular wear mark, where a tall bookcase will stand;
- green cells: plain marble with a small scattering of loose pages, where a stack of books will lie;
- orange cells: plain marble with two or three loose parchment pages lying flat, centered in the cell;
- grey checker cells: plain floor (the checker only shows where the cells are; do not paint it).
No color of the template must remain visible.

The brown-red band that outlines the whole cross is the rim: paint it as a low balustrade of carved white marble and
dark wood, capped with a thin gilded brass rail, with small gilded book-shaped ornaments and a short candle holder with
a lit candle at each outer corner of the cross. The rim follows every edge of the cross exactly, including the inner
corners, and never covers the grid.
Below it, the mass is shaped as an inverted wedge that tapers to a point, following the template's grey shape: carved
white marble and dark wood shelves seen from outside, packed with leather-bound books, scrolls and rolled maps, little
arched niches lit by candles, gilded brass brackets, a few loose pages and two or three books floating away from it.

Style: high quality stylized 3D game art like a polished tactics game, low-poly sculpted look with crisp edges, warm
golden candlelight from the upper left, soft shadows, readable at small size, no text, no letters, no grid overlay,
no frame, no characters.
```

Plateau retenu (1254 × 1254) : le générateur a peint des bras un peu plus courts que larges. L'image a été redressée
pour que le sol tombe exactement sur la croix 15 × 15 : `scripts/croix-coins.py` trouve les 12 coins du sol (bord du
garde-corps doré), `scripts/croix-redresse.py <image> 0 <sortie>` déforme l'image (spline) pour les poser sur une croix
exacte et écrit ses coins de grille ; puis `plateau-sheet.py --coins=626,25,22,327,1229,327 <sortie> scribs`.

Recalage (2e passe) : le premier redressement laissait le bras gauche penché (bout du bras et bord arrière jusqu'à
0,6 case hors du sol, cases et zone bleue sur le garde-corps). `scripts/croix-recale.py` repart de l'image en place :
pour chacun des 12 bords, le sol VISIBLE (pied de la plinthe sur un bord arrière, bord intérieur de la main courante
dorée sur un bord avant) a été mesuré sur une bande « dépliée » du bord, et l'image est déformée (spline) pour le
poser exactement sur la croix 15 × 15 ; `plateau.json` ne change pas. Limite connue : le générateur a peint des dalles
(≈ 1,25 case, irrégulières) malgré la consigne « NO tiles » ; leurs joints ne tombent pas sur les cases. Pour des
dalles sur la grille, repeindre le sol (sans dalles) ou peindre directement un dallage 15 × 15 sur le gabarit.
