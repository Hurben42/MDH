# Citadelle du Soleil (Qomirs) : nouvelle arène, en préparation (19 décembre)

L'arène des Qomirs : l'esplanade de pierre blanche au sommet d'une cité inca, au-dessus de la forêt de nuages, au
lever du soleil. Référence de l'auteur : le **décor de faction** déjà installé
([qomirs.webp](../src/assets/factions/qomirs.webp)), dont il aime le style d'ensemble et surtout les **barrières** :
piliers de jade carrés à coiffe d'or en escalier, reliés par de grosses cordelettes tressées rouges, vertes, bleues
et blanches, à pompons.

Consignes de l'auteur :
- des **bloquants qui ne gênent pas la vue** : de **grosses perles de jade** et des **pavés avec un peu d'herbe**, en
  touffes ;
- **ni bannière, ni portail**, et **pas d'orbes** sur cette carte : la partie se joue aux points ;
- un **événement d'entre-tours** autour du sacrifice (plus bas).

## Plan (proposé le 19 décembre, à valider)

`QOMIRS_PLAN` dans `src/engine/maps.js` (arène `citadelleQomirs()`, hors tirage : `DRAFT_ARENAS`, jouable par
`?arene=qomirs`). Un plateau carré de **16 × 16**, en miroir parfait (reflet (x, y) → (15 - x, 15 - y)) :
- les deux camps face à face sur les côtés gauche et droit, le bleu à gauche ;
- **12 grosses perles de jade** et **12 pavés herbus**, tous **bas** : on ne passe pas, mais on voit et on tire
  par-dessus ;
- rien d'autre sur le quadrillage : ni bannière, ni portail, ni case à orbes.

Gabarit : [plateau-qomirs.png](gabarits/plateau-qomirs.png) (`node scripts/plateau-gabarit.mjs --bordure=2 qomirs`).
Damier = sol jouable, vert = perle de jade, bleu = pavé herbu, **brun-rouge = bordure de 2 cases, non jouable**.

## Prompt : plateau (joindre le gabarit)

Joindre, dans cet ordre : 1) le gabarit `docs/gabarits/plateau-qomirs.png`, 2) le plateau des Dévians
`src/assets/tiles/devian/plateau.webp` (référence pour les bords et le socle seulement), 3) le décor de faction
`src/assets/factions/qomirs.webp` (référence pour le style, la pierre, les piliers et les cordelettes).

```bash
python3 scripts/plateau-sheet.py --bordure=2 --coins=<haut>,<gauche>,<droite> <image> qomirs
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
   grid; green and blue cells = where the game will place a big jade bead and a grassy paving stone (paint plain
   ground there, exactly like the cells around); red-brown band = a NON-playable decorated rim, two cells wide, on the
   same flat level as the grid; dark band = the thickness of the ground; grey = the mass of stone below.
4. The playing grid is BARE GROUND ONLY. Paint the ground itself and its flat details, and nothing that rises from
   it: no pillars, no beads, no stones standing up, no statues, no altar, no props of any kind. Those are separate
   game pieces placed by the game on a cell. Do not paint any grid lines.
5. The rim is where the scenery goes, built like the snowy bank around the ice field in the SECOND attached image
   (use that image for the STRUCTURE of the edges and of the mass below only, never for its ice, snow or colors):
   an irregular, broken outline instead of straight cut edges, things sitting on the rim, and a thick, chunky,
   carved mass underneath. Tall things only on the two BACK edges and the back corner; the two FRONT edges and the
   front corner stay low (nothing taller than a third of a cell), so the front of the grid is never hidden.

The summit esplanade of a sacred Inca citadel for a fantasy tactics game, seen from the isometric game camera: one
large SQUARE terrace of pale stone floating high above the clouds. The playing ground is a wide paved esplanade of
large pale off-white and light grey limestone slabs of irregular polygonal shapes, fitted tightly without mortar in
the Inca way, worn smooth and slightly uneven in tone; thin lines of short fresh green grass and moss grow in some
of the joints; a few slabs are cracked; here and there a slab is inlaid with a flat jade green stepped-cross motif
(chakana) or a flat worn gold sun face, level with the stone. Exactly in the center, a large flat circular sun
pattern of gold and jade set into the paving, flush with the ground. A few flat details: scattered petals of white
orchids, small fallen green leaves, a faint path of footprints.
The rim (red-brown band of the guide), clearly different from the calm playing field so the player sees where the
grid ends: a low parapet of big fitted polygonal stones with grass and ferns growing over them, its outline
irregular and stepped like Inca terraces. On the two back edges and the back corner, use the THIRD attached image
for this: tall square carved jade pillars topped with small gold stepped finials, linked by thick sagging braided
cords in red, green, blue and white with tassels, two gold braziers with thin white smoke, and big tropical leaves.
On the two front edges and the front corner: only low stones, moss, small ferns and one or two white orchids.
FORBIDDEN: a ground of grass or earth (it is paved stone), sand, lava, snow, water on the grid; any tall wall on the
front edges; a round or oval board; grid lines.
Below the board, as thick and sculpted as in the second image: first a clear rim of moss and grass hanging over
the edge, then stepped ledges of pale fitted Inca stone blocks like the walls of a terraced citadel, bands of grey
mountain rock, hanging vines and roots, ferns and small orchids on the ledges, wisps of white cloud clinging to the
lower part, the whole mass narrowing downwards into the shape of the grey area of the guide.

Light: early morning. Warm golden sunlight coming from the upper left, soft cool blue shadows; the whole ground stays
bright, evenly lit and clearly walkable.

Style: hand-painted fantasy game art, the same rendering as the third attached image: large clean faceted shapes,
crisp edges, fresh palette (pale stone first, then jade green and gold as accents, a little red in the cords), soft
shading, readable at a glance. No tiles grid and no grid lines on the ground (the game draws its own grid).
Pure magenta (#FF00FF) background, flat and untouched around the floating board: no sky, no sun, no shadow, glow,
dust or clouds on it.
Output: the largest resolution available (at least 3072 px wide), crisp and fully detailed, no text, no frame.
```

## Prompt : fond de l'écran (les cimes et la mer de nuages)

Le ciel n'est pas sur le plateau : c'est le **fond peint de l'écran**, derrière le plateau flottant. Fichier :
`src/assets/tiles/qomirs/fond.webp` (le jeu le prend tout seul ; sans lui, un dégradé). Joindre le décor de faction
`src/assets/factions/qomirs.webp` pour le style.

```text
Background painting for a fantasy tactics video game screen, landscape 16:9, no characters: the high Andes at
sunrise seen from above a sea of clouds. The horizon sits in the upper third of the picture: a long chain of snowy
peaks lit pink and gold by the rising sun, two steep green sugarloaf mountains wrapped in bands of mist on the left
and right, far terraced ruins on a ridge. The sun rises in the center behind the peaks with long soft rays. The lower
two thirds of the picture are a calm, soft sea of white and pale blue clouds, darker and low in contrast, with no
strong shapes: the game board is drawn over this area.
Style: same as the attached image, large clean faceted shapes, soft gradients in the sky only, palette of pale gold,
jade green, white mist and cool blue. No text, no frame, no watermark, no birds, no animals.
```

## Prompts : décors en quatre vues

Une planche de 4 vues par décor (face, quart de tour à droite, dos, quart de tour à gauche). Joindre le gabarit de
vues `docs/gabarits/decor-1x1-vues.png` et un Qomir (`src/assets/heroes/qomirs/rumi-se.png`) pour le style. Fichiers
attendus dans `src/assets/tiles/qomirs/` : `perle` et `pave` (et leurs vues `-90`, `-180`, `-270`). Les deux sont
**bas** : ils ne doivent pas monter plus haut qu'une demi-case, pour qu'on voie par-dessus.

### Grosse perle de jade (1 case, décor bas)

```text
One huge round bead of polished jade green stone, like a pearl from a giant's necklace, resting on the ground: a
smooth slightly flattened sphere with a few large flat facets, lighter green on top, darker green below, one bright
white highlight on the upper left, a round hole through its middle seen from the side with a short piece of thick
braided red cord still passing through it, and a small ring of gold around the hole. It sits in a shallow nest of
short fresh grass and moss. LOW object: no taller than half a cell, so heroes behind it stay visible. Same style as
the attached hero: flat low-poly faceted shapes, no outlines, 2 or 3 flat tones per material, light from the upper
left. Shown in the four columns of the FIRST attached image, one view per column (front, quarter turn right, back,
quarter turn left), standing exactly on the green footprint (one cell).
Opaque shapes with clean edges, no cast shadow, no glow, no ground tile. Plain flat magenta (#FF00FF) background.
```

### Pavé herbu (1 case, décor bas)

```text
A low block of pale fitted Inca stone, a few large polygonal stones stacked into a small square plinth no higher
than a step, one corner slightly broken, its top carved with a faint jade green stepped motif; thick tufts of fresh
green grass and a little moss grow from its joints and around its base, with one small white orchid. LOW object: no
taller than half a cell, so heroes behind it stay visible. Same style as the attached hero: flat low-poly faceted
shapes, no outlines, 2 or 3 flat tones per material, light from the upper left. Shown in the four columns of the
FIRST attached image, one view per column (front, quarter turn right, back, quarter turn left), standing exactly on
the green footprint (one cell).
Opaque shapes with clean edges, no cast shadow, no glow, no ground tile. Plain flat magenta (#FF00FF) background.
```

## Événement d'entre-tours : l'offrande au Soleil (codé le 19 décembre)

À chaque fin de tour (sauf la dernière), **chaque joueur choisit son sacrifice** :
- **le sang** : il désigne ensuite le héros qui le verse ; ce héros perd **2 PV** tout de suite (impossible à 2 PV ou
  moins : l'offrande ne met jamais K.O.) et il est **béni par Inti** : **+1D à sa prochaine attaque** ;
- **l'énergie** : l'équipe aura **1 PE de moins** au tour suivant (pas de cible, pas de bénédiction).

L'offrande est **obligatoire**. L'annonce (l'illustration de l'autel) s'affiche et passe toute seule, puis la fenêtre
de fin de tour montre les deux camps côte à côte : chacun fait son choix et voit celui de l'adversaire ; le bouton
« Je suis prêt » d'un camp ne s'active qu'après son offrande. L'IA fait verser son sang à son meilleur attaquant s'il a
8 PV ou plus, sinon elle donne l'énergie. Code : `OFFER` dans `src/engine/game.js` (carte `offrande: true`), annonce et
bloc des deux camps dans `src/components/OfferingModal.jsx`.

### Prompt : illustration de l'annonce (fenêtre « L'offrande au Soleil »)

Fichier : `src/assets/tiles/qomirs/offrande-annonce.webp` (installé). Joindre le décor de faction pour le style.

```text
Illustration for an in-game announcement window of a fantasy tactics video game, landscape 16:9, in the same style
as the attached image: at the top of a pale stone stairway, a great golden sun disc with a calm face glows above a
low altar of white stone and jade; on the altar, a carved wooden kero goblet with a thin red trickle running down
its side, a small gold tumi knife and a few green coca leaves; knotted cords of red, green and blue hang from two jade
pillars on each side; golden rays and morning mist. No characters, no animals, no text, no frame, no watermark.
```
