# Savane du grand acacia (Zamba) : nouvelle arène, en préparation (13 décembre)

L'arène des Zamba : une grande plaine de savane au soleil couchant, **classique et ouverte**, plus grande que les
autres : **20 × 20**. Références de l'auteur (quatre photos) : le grand acacia parasol devant le soleil couchant, la
terre rouge avec ses **touffes d'herbe irrégulières**, les grandes étendues vertes et dorées, la piste de terre.

À retenir des références :
- l'**herbe est vivante**, verte et dorée, en touffes séparées par de la terre nue : jamais de paille sèche ;
- la **lumière du couchant** : chaude, rasante, ciel orange et rose pommelé de petits nuages ;
- les **grandes étendues** : un horizon très lointain, plat, presque vide.

## Plan (proposé le 13 décembre, à valider)

`ZAMBA_PLAN` dans `src/engine/maps.js` du worktree Zamba (arène `savaneZamba()`, encore hors tirage : `DRAFT_ARENAS`).
Un plateau carré de **20 × 20**, flottant, en miroir parfait (reflet (x, y) → (19 - x, 19 - y)) :
- les deux camps face à face, au milieu des côtés gauche et droit (3 × 6 cases chacun), le bleu à gauche ;
- **pas de portail** ; **une bannière par camp** (capture de bannière), près de son camp, hors de l'axe du milieu ;
- au centre, le **grand acacia parasol** (décor de 2 × 2 cases, bloquant) ;
- 4 **rochers de granit** (kopjes, bloquants) et 4 **termitières** (bloquantes) ;
- 8 **touffes de hautes herbes** (basses : on ne passe pas, on voit et on tire par-dessus), dont deux doubles ;
- 4 cases à orbes ;
- peints à plat sur le sol : une **piste de terre** qui traverse le plateau, des touffes d'herbe, des empreintes.

Gabarit : `docs/gabarits/plateau-zamba.png` du worktree Zamba (`node scripts/plateau-gabarit.mjs zamba`). Bleu =
hautes herbes, vert = rocher, blanc = termitière, violet = acacia.

## Prompt : plateau (joindre le gabarit)

Joindre 1) le gabarit `docs/gabarits/plateau-zamba.png`, 2) un plateau déjà fait pour le style, par exemple
`src/assets/tiles/kawap/plateau.webp`, 3) si le générateur les accepte, les photos de référence de la savane.

```bash
python3 scripts/plateau-sheet.py --coins=<haut>,<gauche>,<droite> <image> zamba
```

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: same size and framing; the square playing grid, its thickness
   and the mass of earth below land on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt
   anything. Color code of the guide (replace every color by the real painting): grey checker = the ground of the
   grid; blue, green, white and violet cells = where the game will place a clump of tall grass, a granite rock, a
   termite mound and a big tree (paint plain ground there, exactly like the cells around); dark band = the thickness
   of the ground; grey = the mass of earth and rock below.
2. Isometric game camera: the four corners of the square grid point straight UP, DOWN, LEFT and RIGHT.
3. The playing grid is BARE GROUND ONLY. Paint the ground itself and its flat details, and nothing that rises from
   it: no trees, no bushes, no rocks, no termite mounds, no animals, no bones, no huts, no props of any kind. Those
   are separate game pieces placed by the game on a cell.
4. NOTHING TALL IN THE FOREGROUND: the two front edges and the front corner of the board stay low and open, so that
   the front edge of the grid is never hidden.

An African savanna plain at sunset, for a fantasy tactics game, seen from the isometric game camera: one large
square piece of savanna floating on a short mass of red earth. The ground is warm red-orange laterite earth, bare
between the plants, covered with many IRREGULAR TUFTS OF LIVING GRASS, each tuft a small separate clump seen from
above, green at the base and golden at the tips, of different sizes, scattered unevenly: denser in some places, almost
absent in others, never a uniform lawn and never dry straw or hay. The grass is short and flat enough to walk on
everywhere. One worn dirt track of paler beaten earth, two faint wheel-wide ruts, crosses the whole board in a
gentle curve from the left corner to the right corner, passing beside the center. A few flat details painted on the
ground: animal hoof and paw prints along the track, small flat pebbles, a few tiny yellow and white flowers, a round
patch of bare trampled earth in the very center where the big tree will stand.
The thickness of the board shows a layer of red earth with hanging grass roots; below it, a short mass of layered red
and ochre earth and rounded granite boulders, with a few roots and grass tufts on its sides.

Light: late golden hour. Warm, low orange-gold sunlight coming from the upper left, the lit side of every tuft
glowing gold, soft and short violet-brown shadows; the whole ground stays bright, evenly lit and clearly walkable.

Style: hand-painted fantasy game art, the same style and rendering as the attached board and the game's heroes:
large clean shapes, warm savanna palette (red laterite, ochre, gold, fresh green, touches of acacia green), soft
shading, readable at a glance. No tiles, no flagstones and no grid lines on the ground (the game draws its own grid).
Pure magenta (#FF00FF) background, flat and untouched around the floating board: no sky, no sun, no shadow, glow,
dust or clouds on it.
Output: the largest resolution available (at least 3072 px wide), crisp and fully detailed, no text, no frame.
```

## Prompt : fond de l'écran (le ciel du couchant et la plaine)

Le ciel et les grandes étendues ne sont pas sur le plateau : c'est le **fond peint de l'écran**, derrière le plateau
flottant. Fichier : `src/assets/tiles/zamba/fond.webp` (le jeu le prend tout seul ; sans lui, un dégradé). Joindre la
photo du grand acacia au couchant et celle de la plaine aux montagnes.

```text
Background painting for a fantasy tactics video game screen, landscape 16:9, no characters: a vast African savanna
at sunset seen from high above, as if from a hilltop. The horizon is very far and sits in the upper third of the
picture. Sky: a huge sunset sky, deep blue at the top turning to orange and gold near the horizon, covered with a
wide field of small fluffy clouds lit pink and orange from below, the sun a small bright disc just above the horizon.
Land: endless flat plains fading into warm haze, patches of green and golden grass, bare red earth, a long pale dirt
track winding away, a few tiny flat-topped umbrella acacia trees in dark silhouette, a far line of low blue-violet
hills, a small distant herd of wildebeest as tiny dots. The lower two thirds of the picture stay calm, darker and
low in contrast, with no strong shapes: the game board is drawn over this area.
Style: hand-painted fantasy game art, large clean shapes, soft gradients in the sky only, same warm palette as the
game's savanna board. No text, no frame, no watermark, no animals or trees in the foreground.
```

## Prompts : décors en quatre vues

Une planche de 4 vues par décor (face, quart de tour à droite, dos, quart de tour à gauche). Joindre le gabarit de
vues indiqué et un héros Zamba (`src/assets/heroes/zamba/bogo-se.png`) pour le style. Fichiers attendus dans
`src/assets/tiles/zamba/` : `acacia`, `kopje`, `termitiere`, `herbes` (et leurs vues `-90`, `-180`, `-270`).

### Grand acacia du centre (2 × 2 cases) — gabarit `docs/gabarits/decor-2x2-vues.png`

```text
A great umbrella acacia tree of the African savanna, for a fantasy tactics game: one thick, twisted dark brown trunk
that splits into a few strong bare branches spreading outward, carrying a very wide, FLAT-TOPPED canopy, thin like a
parasol, made of many small layered clumps of dark green leaves, lit gold and orange on top by the setting sun. The
canopy is much wider than the trunk. At the foot of the trunk: a few big roots, tufts of green and golden grass, and
a small Maasai offering: a red checked cloth tied around the trunk and three strings of red, white and blue beads
hanging from the lowest branch. Same style as the attached hero: flat low-poly faceted shapes, no outlines, 2 or 3
flat tones per material, light from the upper left. Shown in the four columns of the FIRST attached image, one view
per column (front, quarter turn right, back, quarter turn left), the trunk and roots standing exactly on the green
footprint (two cells by two), the canopy filling the green box above it.
Opaque shapes with clean edges, no cast shadow, no glow, no ground tile. Plain flat magenta (#FF00FF) background, no
green left anywhere.
```

### Rocher de granit, « kopje » (1 case) — gabarit `docs/gabarits/decor-1x1-vues.png`

```text
A granite kopje of the African savanna, for a fantasy tactics game: a pile of three or four big rounded grey-pink
granite boulders stacked on each other, taller than a character, warm orange light on the sunset side and
violet-brown shade on the other, a small aloe plant and tufts of green and golden grass growing in the cracks, old
white and red ochre hand prints and a row of dots painted on the biggest boulder. Same style as the attached hero:
flat low-poly faceted shapes, no outlines, 2 or 3 flat tones per material, light from the upper left. Shown in the
four columns of the FIRST attached image, one view per column (front, quarter turn right, back, quarter turn left),
each standing exactly on its green footprint (one cell) and filling its green box.
Opaque shapes with clean edges, no cast shadow, no glow, no ground tile. Plain flat magenta (#FF00FF) background, no
green left anywhere.
```

### Termitière (1 case) — gabarit `docs/gabarits/decor-1x1-vues.png`

```text
A termite mound of the African savanna, for a fantasy tactics game: a tall, narrow tower of hard red-orange earth,
taller than a character, with two or three pointed chimneys of different heights, rough vertical ridges, a few dark
holes, tufts of green and golden grass at its foot and one small bare thorn branch leaning against it. Same style as
the attached hero: flat low-poly faceted shapes, no outlines, 2 or 3 flat tones per material, light from the upper
left. Shown in the four columns of the FIRST attached image, one view per column (front, quarter turn right, back,
quarter turn left), each standing exactly on its green footprint (one cell) and filling its green box.
Opaque shapes with clean edges, no cast shadow, no glow, no ground tile. Plain flat magenta (#FF00FF) background, no
green left anywhere.
```

### Touffe de hautes herbes (1 case, décor bas) — gabarit `docs/gabarits/decor-1x1-vues.png`

```text
A dense clump of tall savanna grass, for a fantasy tactics game: one thick round tuft of long living grass blades,
green at the base and bright gold at the tips, a few feathery pale seed heads, growing from a small patch of red
earth. It is LOW: about half a character's height, so characters can see and shoot over it. Same style as the
attached hero: flat low-poly faceted shapes, blades drawn as jagged triangular shards, no outlines, 2 or 3 flat tones
per material, light from the upper left. Shown in the four columns of the FIRST attached image, one view per column
(front, quarter turn right, back, quarter turn left), each standing exactly on its green footprint (one cell) and
filling only the lower half of its green box.
Opaque shapes with clean edges, no cast shadow, no glow, no ground tile. Plain flat magenta (#FF00FF) background, no
green left anywhere.
```

## Événement d'entre-tour : la grande migration (choisi le 13 décembre)

Pas encore codé : à brancher avec l'arène, quand le plateau sera peint.

**La règle.** Au **début de chaque tour, à partir du tour 2**, un **troupeau de zébus** traverse toute la savane au
galop, d'un bord à l'autre, sur une **bande de 4 cases de large**.
- **Toujours dans le même sens** : le troupeau court de gauche à droite sur la carte, du camp bleu vers le camp
  rouge, le long des rangées. Jamais dans l'autre axe : pas de croix au centre comme le bison des Kawap.
- **La bande est tirée au hasard** à chaque tour : ses 4 rangées peuvent commencer à la première rangée de la carte
  comme au milieu ou tout en bas (17 positions possibles sur 20 rangées).
- **Impact** (décidé le 13 décembre) : chaque héros dans la bande perd **1 PV** et **2 de MOUV pendant 1 tour**.
  Pas de jet de dés, pas de recul.
- Le troupeau **contourne les décors** (acacia, rochers, termitières) sans les abîmer ; un décor ne protège pas le
  héros qui se tient derrière.

**Pas d'annonce à l'avance** (décidé le 13 décembre) : comme le bison, la bande se découvre au moment de la charge.

### Prompt : le troupeau de zébus (planche d'animation)

Une planche de 8 images de galop en boucle, puis 4 images de poussière. Le jeu répète le groupe sur les 4 rangées de
la bande et le fait traverser le plateau. Joindre un héros Zamba (`src/assets/heroes/zamba/bogo-se.png`) pour le style.

```text
Animation sheet for a fantasy tactics video game: a small group of ZEBU cattle stampeding. Two rows on a plain flat
magenta (#FF00FF) background, every frame the same size, separated by wide magenta gutters, nothing touching.
Row 1, 8 frames: a looping full gallop of a tight group of three zebus seen in three-quarter view from the isometric
game camera, running towards the lower right of the picture, straight across the board. Zebus: African humped
cattle, a big fatty hump on the shoulders, a loose dewlap under the neck, long drooping ears, long lyre-shaped
horns; one pale grey, one red-brown, one cream with dark patches. Each has a few white clay rings and dots painted
on its flank and a string of red and blue beads around one horn. Heads lowered, tails flying. Same size and position
of the group in every frame, only the legs, heads and tails move.
Row 2, 4 frames: the dust of the stampede alone, without animals: a low cloud of red-orange savanna dust and a few
torn grass blades, growing, then thinning, then fading into a few specks.
Style: the same as the attached hero: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, light from the upper left, readable at a small size. The
dust is made of solid opaque faceted shapes, no blur, no transparency. No ground, no shadow, no text, no frame.
```

### Prompt : illustration de l'annonce (fenêtre « La grande migration »)

```text
Illustration for a fantasy tactics video game event card, landscape 16:9: a great herd of zebu cattle stampeding
across an African savanna at sunset, coming towards the viewer and slightly to the right. In front, three big humped
zebus at full gallop, long lyre-shaped horns lowered, white clay rings and dots painted on their flanks, strings of
red and blue beads on their horns; behind them, dozens more as simpler shapes fading into a huge cloud of red-orange
dust. Low golden sunlight from the left, long shadows, a wide orange and pink sky with small clouds, one flat-topped
umbrella acacia tree in silhouette on the horizon, tufts of green and golden grass torn up under the hooves.
Style: flat 2D vector illustration in a low-poly faceted style, no outlines, large clean shapes, warm savanna
palette, same style as the game's heroes. No characters other than the cattle, no text, no frame, no watermark.
```
