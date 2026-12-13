# Savane du grand acacia (Zamba) : nouvelle arène, en préparation (13 décembre)

L'arène des Zamba : une grande plaine de savane au soleil couchant, **classique et ouverte**, plus grande que les
autres : **20 × 20**. Références de l'auteur (quatre photos) : le grand acacia parasol devant le soleil couchant, la
terre rouge avec ses **touffes d'herbe irrégulières**, les grandes étendues vertes et dorées, la piste de terre.

À retenir des références (corrigé le 13 décembre, après un premier plateau raté : une cuvette de terre rouge aux
touffes jaunes, ronde et murée comme l'arène des Kawap) :
- c'est une **savane verte du Kenya** (Maasai Mara, Tsavo), pas une zone de terre : l'**herbe verte domine**, courte et
  **parsemée**, en nappes et en touffes irrégulières ; jamais de paille sèche ni d'herbe jaune ;
- la **terre rouge** n'apparaît que par endroits : quelques plaques nues, la piste, le pied des touffes ;
- des **petits buissons vert sombre** et bas, posés çà et là ;
- un plateau **carré et ouvert** : ni mur, ni palissade, ni peintures, ni rebord ;
- les **grandes étendues** : un horizon très lointain, plat, presque vide ; la lumière chaude de fin de journée.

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

Gabarit : `docs/gabarits/plateau-zamba.png` (`node scripts/plateau-gabarit.mjs --bordure=2 zamba`). Damier = sol
jouable, bleu = hautes herbes, vert = rocher, blanc = termitière, violet = acacia, **brun-rouge = bordure de 2 cases,
non jouable**, comme la berge enneigée du Lac givré des Dévians.

## Prompt : plateau (joindre le gabarit)

Version du 13 décembre (2e reprise) : **bords à la manière du Lac givré des Dévians** (une bordure décorée, non
jouable, autour du quadrillage, et un socle épais et taillé en dessous) et **respect strict de la grille**. Le
premier plateau vert avait le bon sol mais pas le bon angle : la caméra était trop plongeante, il a fallu le
redresser à la main.

Joindre, dans cet ordre : 1) le gabarit `docs/gabarits/plateau-zamba.png` (avec sa bordure brun-rouge), 2) le plateau
des Dévians `src/assets/tiles/devian/plateau.webp` (référence pour les bords et le socle seulement), 3) le plateau
vert déjà obtenu (référence pour le sol), 4) si possible les photos de savane verte.

```bash
python3 scripts/plateau-sheet.py --bordure=2 --coins=<haut>,<gauche>,<droite> <image> zamba
```

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide. The output has exactly the same size and framing. The inner
   grey checkered diamond (the playing grid) and the red-brown band around it must land on exactly the same pixels
   as in the guide: same four corners, same edges, same angles. Trace over the guide; do not redraw the board from
   imagination. Do not move, enlarge, shrink, rotate, tilt or re-frame anything.
2. Camera: true isometric game view, with NO perspective. The playing diamond is exactly TWICE as wide as it is tall;
   its four corners point straight UP, DOWN, LEFT and RIGHT; opposite edges are perfectly parallel; a cell at the
   back is exactly the same size as a cell at the front. A steeper, top-down or perspective view is wrong.
3. Color code of the guide (replace every color by the real painting): grey checker = the ground of the playing
   grid; blue, green, white and violet cells = where the game will place a clump of tall grass, a granite rock, a
   termite mound and a big tree (paint plain ground there, exactly like the cells around); red-brown band = a
   NON-playable decorated rim, two cells wide, on the same flat level as the grid; dark band = the thickness of the
   ground; grey = the mass of earth and rock below.
4. The playing grid is BARE GROUND ONLY. Paint the ground itself and its flat details, and nothing that rises from
   it: no trees, no bushes, no rocks, no termite mounds, no animals, no bones, no huts, no props of any kind. Those
   are separate game pieces placed by the game on a cell. Do not paint any grid lines.
5. The rim is where the scenery goes, built like the snowy bank around the ice field in the SECOND attached image
   (use that image for the STRUCTURE of the edges and of the mass below only, never for its ice, snow or colors):
   an irregular, broken outline instead of straight cut edges, small things sitting on the rim, and a thick,
   chunky, carved mass underneath. Tall things only on the two BACK edges and the back corner; the two FRONT edges
   and the front corner stay low (nothing taller than a third of a cell), so the front of the grid is never hidden.

A piece of GREEN East African savanna (Kenya, Maasai Mara) for a fantasy tactics game, seen from the isometric game
camera: one large SQUARE piece of open grassland floating on a thick mass of earth and rock. It is a grassland, NOT a dirt
arena: about three quarters of the ground is covered with short, fresh GREEN grass, from bright spring green to deep
olive green, growing in soft irregular sheets and scattered tufts of different sizes, thicker in some places and
thinner in others, like grazed pasture after the rains. Between the sheets of grass, here and there, a few irregular
patches of bare red-orange laterite earth show through, small and uneven, never more than a quarter of the ground.
A few very low, flat, dark green cushions of scrub are painted flat on the ground. One narrow worn track of red
earth, two faint ruts with a strip of grass between them, crosses the whole board in a gentle curve from the left
corner to the right corner, passing beside the center. A few flat details: animal hoof and paw prints along the
track, small flat pebbles, a few tiny white and yellow flowers, a round patch of trampled red earth exactly on the
four violet cells of the guide, where the big tree will stand. Use the THIRD attached image for the look of this
ground.
The rim (red-brown band of the guide): the same savanna, wilder and uneven, clearly different from the calm playing
field so the player sees where the grid ends: a low bank of red laterite earth and rounded pink-grey granite boulders
with thick green grass and dark green bushes growing over them, its outer outline irregular, bulging and notched
like a natural cliff edge. On the two back edges and the back corner: bigger boulders, clumps of tall green grass,
two or three small flat-topped acacia trees, an aloe in flower, a little termite mound, and one or two granite
boulders painted with white and red ochre Maasai hand prints and rows of dots (the equivalent of the rune stones of
the second image). On the two front edges and the front corner: only low stones, short grass and bare red earth.
FORBIDDEN: yellow, golden, orange or dry grass, straw, hay; a ground that is mostly bare earth or sand; any wall,
fence, palisade, gate, painted frieze or bricks; a round or oval board.
Below the board, as thick and sculpted as in the second image: first a clear rim of green turf hanging over the
edge with grass roots, then stepped ledges of red and ochre laterite cut into big faceted blocks, bands of harder
pink-grey granite, large boulders caught in the earth, hanging roots, tufts of green grass and a few small bushes
on the ledges, the whole mass narrowing downwards into the shape of the grey area of the guide.

Light: late afternoon. Warm, clear sunlight coming from the upper left, the lit side of the grass a luminous
yellow-green (still clearly green), soft short blue-violet shadows; the whole ground stays bright, evenly lit and
clearly walkable.

Style: hand-painted fantasy game art, the same rendering as the game's heroes: large clean shapes, fresh savanna
palette (many greens first, then red laterite as an accent, a little ochre), soft shading, readable at a glance. No
tiles, no flagstones and no grid lines on the ground (the game draws its own grid).
Pure magenta (#FF00FF) background, flat and untouched around the floating board: no sky, no sun, no shadow, glow,
dust or clouds on it.
Output: the largest resolution available (at least 3072 px wide), crisp and fully detailed, no text, no frame.
```

## Prompts : le plateau vu des trois autres côtés (vues 90°, 180° et 270°)

Quand on tourne la vue, le jeu n'a qu'une seule peinture : il la déforme, et les touffes d'herbe peintes debout se
couchent. Il faut donc **une peinture par vue**. Le terrain est le même (mêmes chemins de terre rouge, même herbe
verte, mêmes emplacements) ; ce qui change, c'est le côté d'où on le regarde, donc le socle et la bordure visibles.

Un prompt par vue : seul le gabarit joint change. Joindre **dans cet ordre** : le gabarit de la vue
(`docs/gabarits/plateau-zamba-90.png`, `-180.png` ou `-270.png`), puis le plateau de face déjà installé
(`src/assets/tiles/zamba/plateau.webp`) comme référence de style et de terrain.

Installation : `python3 scripts/plateau-sheet.py --vue=<90|180|270> --bordure=2 <image> zamba`.

```text
Repaint this isometric game board seen from another side. You are given two images:
IMAGE 1 is the LAYOUT GUIDE for this new view. It is the law: same canvas size, same position, same diamond, same
grid. Trace it. True isometric 2:1 projection, no perspective at all: the far half of the diamond is exactly as big
as the near half, parallel lines stay parallel.
IMAGE 2 is the SAME board painted from the front. It is the reference for style, colors, light and for WHAT the
terrain is: the same green Kenyan savanna, the same red earth paths, the same patches of bare earth, the same grass.

THE TERRAIN DOES NOT CHANGE, ONLY THE POINT OF VIEW. The board has been turned like a turntable: every path, every
earth patch and every grass area of image 2 is still there, at the place the guide gives it in this new view. Do not
invent new paths, do not move them, do not add or remove anything on the playing field.

GRASS AND EVERYTHING THAT STANDS UP IS REDRAWN UPRIGHT. This is the whole point of this image: blades and tufts of
grass, small stones and flowers are painted standing vertically on the screen, as seen from this new side, never
leaning, never squashed, never lying flat, never rotated with the ground. Keep the tufts small and low so that they
never hide a tile.

COLOR CODE OF THE GUIDE (paint none of these flat colors, they only say what stands where):
- the diamond grid = the playing field, flat, readable, tile lines faintly visible;
- red-brown rim, 2 tiles wide, all around = non-playable border of the same savanna, where the taller grass, rocks
  and bushes go; tall things only on the two BACK edges, low things on the two front edges;
- blue, green, white and violet marks = places kept EMPTY for sprites added later by the game (tall grass, granite
  rocks, termite mounds, the big acacia): paint only ground there, no object, no shadow.

EDGES AND BASE: same construction as image 2. The board is a thick floating slab: grass overhanging the edge, then a
cliff of red earth and granite blocks, cut straight down on the two front sides, with a few hanging roots. The two
front faces of the slab are the ones visible in THIS view; paint them new, do not mirror image 2.

LIGHT: same late-afternoon warm light as image 2, coming from the same side of the screen (upper left).
STYLE: same hand-painted stylized game art as image 2, same palette, same level of detail.
No characters, no animals, no trees, no text, no grid numbers, no frame. Background: plain flat magenta (#FF00FF).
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
Land: endless flat GREEN plains fading into warm haze, short fresh green grass with scattered dark green bushes, a
few small patches of bare red earth, a long narrow red dirt track winding away, a few tiny flat-topped umbrella acacia trees in dark silhouette, a far line of low blue-violet
hills, a small distant herd of wildebeest as tiny dots. The lower two thirds of the picture stay calm, darker and
low in contrast, with no strong shapes: the game board is drawn over this area.
Style: hand-painted fantasy game art, large clean shapes, soft gradients in the sky only, same warm palette as the
game's savanna board. No yellow or dry grass. No text, no frame, no watermark, no animals or trees in the foreground.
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
canopy is much wider than the trunk. At the foot of the trunk: a few big roots, tufts of fresh green grass, and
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
violet-brown shade on the other, a small aloe plant and tufts of fresh green grass growing in the cracks, old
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
holes, tufts of fresh green grass at its foot and one small bare thorn branch leaning against it. Same style as
the attached hero: flat low-poly faceted shapes, no outlines, 2 or 3 flat tones per material, light from the upper
left. Shown in the four columns of the FIRST attached image, one view per column (front, quarter turn right, back,
quarter turn left), each standing exactly on its green footprint (one cell) and filling its green box.
Opaque shapes with clean edges, no cast shadow, no glow, no ground tile. Plain flat magenta (#FF00FF) background, no
green left anywhere.
```

### Touffe de hautes herbes (1 case, décor bas) — gabarit `docs/gabarits/decor-1x1-vues.png`

```text
A dense clump of tall savanna grass, for a fantasy tactics game: one thick round tuft of long living grass blades,
deep green at the base and bright fresh green at the tips, a few feathery pale seed heads, growing from a small patch of red
earth. It is LOW: about half a character's height, so characters can see and shoot over it. Same style as the
attached hero: flat low-poly faceted shapes, blades drawn as jagged triangular shards, no outlines, 2 or 3 flat tones
per material, light from the upper left. Shown in the four columns of the FIRST attached image, one view per column
(front, quarter turn right, back, quarter turn left), each standing exactly on its green footprint (one cell) and
filling only the lower half of its green box.
Opaque shapes with clean edges, no cast shadow, no glow, no ground tile. Plain flat magenta (#FF00FF) background, no
green left anywhere.
```

## Événement d'entre-tour : la grande migration (choisi le 13 décembre)

Codé le 13 décembre (worktree Zamba) : règle `herdRun` dans `src/engine/game.js`, annonce `HerdModal`, troupeau dessiné
par `IsoBoard` (planches `zebus-galop.webp` et `zebus-poussiere.webp`), illustration `migration-annonce.webp`.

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

Reprise du 13 décembre : sur la première planche, les trois zébus étaient empilés et **ne regardaient pas tous du
même côté**. Le prompt impose maintenant une seule direction, et les range en file.

```text
Animation sheet for a fantasy tactics video game: three ZEBU cattle stampeding together. Two rows on a plain flat
magenta (#FF00FF) background, every frame the same size, separated by wide magenta gutters, nothing touching.

DIRECTION (the most important rule): the three zebus are a herd running TOGETHER, ALL IN THE SAME DIRECTION, towards
the RIGHT of the picture (slightly down-right, the isometric game camera). In every frame, each of the three animals
has its head, its nose and its horns on the RIGHT side and its tail on the LEFT side. All three bodies are parallel,
like three arrows pointing the same way. No animal faces left, no animal faces the viewer, no animal is turned
towards another one, none is mirrored. If one zebu looks to the left, the picture is wrong.

Row 1, 8 frames: a looping full gallop seen from the side, slightly from above (three-quarter side view). The three
zebus run in a staggered line: the leader in front on the right, the second half a body behind it and a little
higher in the picture, the third half a body behind again and a little higher still. They overlap only slightly:
each animal's whole head and at least three of its legs stay visible. Zebus: African humped cattle, a big fatty hump
on the shoulders, a loose dewlap under the neck, long drooping ears, long lyre-shaped horns; the leader cream with
dark brown patches, the second red-brown, the third pale grey. Each has a few white clay rings and dots painted on
its flank and a string of red and blue beads around one horn. Heads lowered and stretched forward to the right,
tails streaming behind to the left. Same size and same position of the group in every frame; only the legs, heads
and tails move, through one complete gallop cycle (legs gathered under the body, then fully stretched front and
back), so that frame 8 leads back into frame 1.
Row 2, 4 frames: the dust of the stampede alone, without animals: a low cloud of red-orange savanna dust and a few
torn green grass blades, trailing towards the LEFT (behind the herd): growing, at its biggest, thinning, then only
a few specks.
Style: the same as the attached hero: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, light from the upper left, readable at a small size. The
dust is made of solid opaque faceted shapes, no blur, no transparency, no motion blur on the legs. No ground, no
shadow, no text, no frame.
```

### Prompt : illustration de l'annonce (fenêtre « La grande migration »)

```text
Illustration for a fantasy tactics video game event card, landscape 16:9: a great herd of zebu cattle stampeding
across an African savanna at sunset, coming towards the viewer and slightly to the right. In front, three big humped
zebus at full gallop, long lyre-shaped horns lowered, white clay rings and dots painted on their flanks, strings of
red and blue beads on their horns; behind them, dozens more as simpler shapes fading into a huge cloud of red-orange
dust. Low golden sunlight from the left, long shadows, a wide orange and pink sky with small clouds, one flat-topped
umbrella acacia tree in silhouette on the horizon, tufts of fresh green grass torn up under the hooves.
Style: flat 2D vector illustration in a low-poly faceted style, no outlines, large clean shapes, warm savanna
palette, same style as the game's heroes. No characters other than the cattle, no text, no frame, no watermark.
```
