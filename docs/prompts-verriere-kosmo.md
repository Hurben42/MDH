# Verrière des constellations (Kosmo) : nouvelle arène, en préparation (14 décembre)

L'arène des Kosmo : un **plateau de verre** posé sur le ciel nocturne, avec des constellations gravées dessous.
Le plateau reste **carré, 18 × 18** ; c'est le **décor peint autour** (la bordure et le socle) qui dessine une
**étoile**, symétrique autour du plateau centré.

Elle se joue déjà, sans peinture, par `?arene=kosmo` (arène en préparation, hors tirage au sort : `DRAFT_ARENAS`).

## La forme de l'étoile (à choisir)

| | Forme | Ce que ça donne |
|---|---|---|
| **A, proposée** | **Étoile à huit branches** : les quatre coins du plateau sont quatre pointes, et une pointe de verre et d'or sort du milieu de chaque côté | Tient dans la bordure de 2 cases du gabarit : même cadrage que les autres plateaux. C'est le prompt ci-dessous. |
| B | **Étoile à quatre branches** (celle de Vega) : une longue pointe au milieu de chaque côté, les coins du plateau en creux | Plus lisible comme étoile, mais les pointes sortent de 6 cases : le plateau est peint plus petit dans l'image, donc moins net. |
| C | Étoile à cinq branches | Déconseillée : elle n'a pas de symétrie par le centre, les deux camps ne verraient pas le même décor. |

## Plan

`KOSMO_PLAN` dans `src/engine/maps.js` (arène `verriereKosmo()`). Symétrique par le centre ((x, y) → (17 - x, 17 - y)) :
- les deux camps face à face, au milieu des côtés gauche et droit (3 × 6 cases), le bleu à gauche ;
- **une bannière par camp** (capture de bannière), pas de portail ;
- 8 **cristaux d'étoile** et 4 **lunettes d'or** (bloquants) ;
- 4 cases à orbes.

## Entre-tour : la Pluie de météorites (en jeu)

Dès le tour 2, **trois météorites** tombent chacune sur une zone de **3 × 3** tirée au hasard.
- Sous une météorite : **−1 PV et Aveuglement**.
- **Protection étoilée** : si l'une des trois frappe une étoile posée, **les Kosmo ne subissent rien** de la pluie
  de ce tour (ni PV, ni Aveuglement). Sans étoile touchée, ils perdent le PV comme les autres, sans l'Aveuglement (Yeux de nuit).
- Cela ne vaut que pour les Kosmo, et que sur cette arène.

## Prompt : plateau (joindre le gabarit)

Joindre, dans cet ordre : 1) le gabarit `docs/gabarits/plateau-kosmo.png` (avec sa bordure brun-rouge), 2) le plateau
des Dévians `src/assets/tiles/devian/plateau.webp` (référence pour les bords et le socle seulement).

```bash
python3 scripts/plateau-sheet.py --bordure=2 --coins=<haut>,<gauche>,<droite> <image> kosmo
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
3. Color code of the guide (replace every color by the real painting): grey checker = the floor of the playing
   grid; blue and green cells = where the game will place a gold telescope and a star crystal (paint plain floor
   there, exactly like the cells around); red-brown band = a NON-playable decorated rim, two cells wide, on the same
   flat level as the grid; dark band = the thickness of the floor; grey = the mass below.
4. The playing grid is BARE FLOOR ONLY. Paint the floor itself and its flat details, and nothing that rises from
   it: no crystals, no telescopes, no pillars, no statues, no props of any kind. Those are separate game pieces
   placed by the game on a cell. Do not paint any grid lines.
5. The rim and the mass below are built like the bank around the ice field in the SECOND attached image (use that
   image for the STRUCTURE of the edges and of the mass below only, never for its ice, snow or colors). Tall things
   only on the two BACK edges and the back corner; the two FRONT edges and the front corner stay low (nothing taller
   than a third of a cell), so the front of the grid is never hidden.

An observatory floor of glass floating in the night sky, for a fantasy tactics game, seen from the isometric game
camera: one large SQUARE slab of thick dark glass, perfectly flat and smooth. The glass is deep midnight blue,
almost black, slightly translucent: under its surface, as if seen through a window, lies a calm night sky with
scattered small white and pale gold stars of different sizes and a faint band of paler blue star dust crossing the
board from the left corner to the right corner. Engraved flat in the glass, in thin pale gold lines: four large
constellations, one in each quarter of the board, each made of five to seven small off-white four-pointed stars
joined by straight lines; one thin gold circle around the exact center of the board with a small off-white
four-pointed star in its middle; a few thin pale arcs like the lines of a star chart. Everything on the floor is
flat, painted in the glass: nothing rises from it. The floor stays dark, calm and evenly readable, so that
characters and colored markers stand out on it.

The rim (red-brown band of the guide) turns the square into a STAR, perfectly symmetrical around the centered
board: the rim is a frame of polished gold and off-white square tiles, two cells wide, and in the middle of each of
the four sides it juts outward into one sharp triangular point of dark glass edged with gold, like the point of a
compass rose; the four corners of the board are four more points, each capped with a gold angular tip. Seen from
above, the whole outline is an eight-pointed star with the square board exactly in its center, the four side
points identical to one another and the four corner points identical to one another. Along the rim: a thin gold
line with small off-white dots like a graduated ruler, and at each of the eight points one small off-white
four-pointed star set flat in a gold ring. On the two back edges and the back corner only: two thin gold armillary
rings standing upright and two short off-white tiled pylons. On the two front edges and the front corner: nothing
taller than the gold edge.
FORBIDDEN: grass, earth, rock, snow, ice, water, clouds on the floor; a round board; a board that is not centered
in the star; any pink, magenta, purple or violet.
Below the board, as thick and sculpted as in the second image: first the clean thick edge of the glass slab with a
gold band, then a faceted mass of dark midnight blue crystal cut into big angular blocks, with thin pale star-chart
lines on some facets and a few small off-white stars caught in it, narrowing downwards into a long point, with a
few loose dark shards floating below it; the whole mass in the shape of the grey area of the guide.

Light: night. A soft cold light from the upper left; gold edges catch a warm highlight; the floor stays readable.

Style: the same rendering as the game's Kosmo heroes: flat low-poly facets, large clean shapes, 2 or 3 flat tones
per material, palette limited to midnight blue, near-black, off-white and gold. No tiles, no flagstones and no grid
lines on the floor (the game draws its own grid).
Pure magenta (#FF00FF) background, flat and untouched around the floating board: no sky, no stars, no shadow, no
glow, no clouds on it.
Output: the largest resolution available (at least 3072 px wide), crisp and fully detailed, no text, no frame.
```

## Plateau installé (14 décembre)

Le plateau de face est peint et installé (`src/assets/tiles/kosmo/plateau.webp`, forme A, étoile à huit branches) :

```bash
python3 scripts/plateau-sheet.py --bordure=2 --coins=627,140,170,388,1085,388 <image> kosmo
```

## Prompts : le plateau vu des trois autres côtés (vues 90°, 180° et 270°)

Un prompt par vue : seul le gabarit joint change. Joindre **dans cet ordre** : le gabarit de la vue
(`docs/gabarits/plateau-kosmo-90.png`, `-180.png` ou `-270.png`), puis le plateau de face déjà installé
(`src/assets/tiles/kosmo/plateau.webp`) comme référence de style.

Installation : `python3 scripts/plateau-sheet.py --vue=<90|180|270> --bordure=2 --coins=<haut>,<gauche>,<droite> <image> kosmo`.

```text
Repaint this isometric game board seen from another side. You are given two images:
IMAGE 1 is the LAYOUT GUIDE for this new view. It is the law: same canvas size, same position, same diamond, same
grid. Trace it. True isometric 2:1 projection, no perspective at all: the playing diamond is exactly TWICE as wide
as it is tall, the far half is exactly as big as the near half, parallel lines stay parallel.
IMAGE 2 is the SAME board painted from the front. It is the reference for style, colors, light and for WHAT the
board is: a square slab of dark midnight-blue glass with a night sky under its surface and four constellations
engraved in thin pale gold lines, framed by a rim of off-white and gold tiles that juts into eight gold-edged
points, floating on a faceted mass of dark blue crystal.

THE BOARD DOES NOT CHANGE, ONLY THE POINT OF VIEW. It has been turned like a turntable: the four constellations,
the gold circle with its star in the exact center, the band of paler star dust and the thin star-chart arcs of
image 2 are all still there, turned with the board. Do not invent new constellations, do not move them.

COLOR CODE OF THE GUIDE (paint none of these flat colors, they only say what stands where):
- the grey checkered diamond = the playing field: the dark glass floor, flat, calm and evenly readable, with NO grid
  lines and NO tiles (the game draws its own grid);
- red-brown rim, 2 cells wide, all around = the non-playable frame of off-white and gold tiles, on the same flat
  level, with one sharp gold-edged point in the middle of each side and one at each corner, each holding a small
  off-white four-pointed star in a gold ring;
- blue and green cells = places kept EMPTY for game pieces added later (gold telescopes, star crystals): paint
  only the plain glass floor there, no object, no shadow.

WHAT STANDS UP IS REDRAWN FOR THIS VIEW: the two gold armillary spheres and the two short off-white pylons stand
upright on the two BACK edges of THIS view (the two upper edges of the diamond), one sphere and one pylon on each,
as in image 2. The two FRONT edges and the front corner carry nothing taller than the gold edge.

EDGES AND BASE: same construction as image 2: the clean thick edge of the glass slab with a gold band, then the
faceted mass of dark midnight-blue crystal with thin pale star-chart lines and a few small off-white stars,
narrowing downwards into a long point with a few loose shards below. The two front faces are the ones visible in
THIS view; paint them new, do not mirror image 2.

LIGHT: night, a soft cold light from the upper left of the screen, warm highlights on the gold edges.
STYLE: same flat low-poly faceted rendering as image 2, same palette (midnight blue, near-black, off-white, gold).
No characters, no text, no grid numbers, no frame, no pink or violet on the board.
Background: plain flat magenta (#FF00FF), untouched around the board.
```

## Prompt : fond de l'écran (le ciel nocturne)

Derrière le plateau flottant. Fichier : `src/assets/tiles/kosmo/fond.webp` (le jeu le prend tout seul ; sans lui, le
dégradé de nuit actuel). Rien à joindre.

```text
Background painting for a fantasy tactics video game screen, landscape 16:9, no characters: a vast night sky seen
from very high above a sea of clouds. Upper third: a deep midnight-blue sky, almost black at the top, with a broad
soft band of paler blue star dust crossing it diagonally, many small off-white and pale gold stars of different
sizes, a few of them four-pointed, and a large thin crescent moon, pale and calm, in the upper right. Far away on
the horizon: the tiny dark silhouettes of two or three floating observatory towers with gold domes, and thin gold
armillary rings. Lower two thirds: a calm, dark sea of flat faceted clouds in deep blue and blue-grey, low in
contrast, with no strong shapes and no bright spots: the game board is drawn over this area.
Style: flat low-poly faceted illustration, large clean shapes, palette limited to midnight blue, near-black,
blue-grey, off-white and a little gold. No pink, purple or violet. No shooting stars, no text, no frame, no
watermark.
```

## Prompts : décors en quatre vues

Une planche de 4 vues par décor (face, quart de tour à droite, dos, quart de tour à gauche). Joindre le gabarit
`docs/gabarits/decor-1x1-vues.png` puis un héros Kosmo (`src/assets/heroes/kosmo/poses/vega-idle.png`) pour le style.
Fichiers attendus dans `src/assets/tiles/kosmo/` : `cristal` et `lunette` (et leurs vues `-90`, `-180`, `-270`).

### Cristal d'étoile (1 case, bloquant)

```text
A star crystal, an obstacle for a fantasy tactics game: one tall, slender shard of dark midnight-blue glass, about
as tall as a character and a half, cut into a few long flat facets like a rough obelisk with a slanted pointed
top, standing in a low ring-shaped base of polished gold. Two smaller shards lean against its foot. Inside the
glass, as if caught in it, a few small off-white four-pointed stars joined by one thin pale gold line, like a
piece of a constellation; the edges of the facets catch a thin off-white highlight. Solid and opaque: it clearly
blocks the way. Same style as the attached hero: flat low-poly faceted shapes, no outlines, 2 or 3 flat tones per material, light from the upper left, palette limited to midnight blue, near-black, off-white and gold.
Shown in the four columns of the FIRST attached image, one view per column (front, quarter turn right, back, quarter turn left), each standing exactly on its green footprint (one cell) and filling its green box.
Opaque shapes with clean edges, no cast shadow, no glow, no ground tile. Plain flat magenta (#FF00FF) background, no green left anywhere. No pink, purple or violet in the object.
```

### Lunette d'or (1 case, bloquant)

```text
An astronomer's gold telescope, an obstacle for a fantasy tactics game: a short thick brass-gold refracting
telescope on a sturdy three-legged stand of gold and off-white, about as tall as a character, the tube tilted
upwards at 45 degrees towards the sky, with a wide dark-blue glass lens at the upper end, a small eyepiece at the
lower end, two thin gold rings around the tube and a small gold graduated half-circle at the pivot. A folded
off-white star chart hangs from one leg. Heavy and planted: it clearly blocks the way. As the view turns, the
telescope turns with it: the tube points up-right in the front view, away from the viewer in the next, up-left
from behind, then towards the viewer. Same style as the attached hero: flat low-poly faceted shapes, no outlines, 2 or 3 flat tones per material, light from the upper left, palette limited to midnight blue, near-black, off-white and gold.
Shown in the four columns of the FIRST attached image, one view per column (front, quarter turn right, back, quarter turn left), each standing exactly on its green footprint (one cell) and filling its green box.
Opaque shapes with clean edges, no cast shadow, no glow, no ground tile. Plain flat magenta (#FF00FF) background, no green left anywhere. No pink, purple or violet in the object.
```

## Événement d'entre-tour : la Pluie de météorites

### Prompt : la météorite (planche d'animation)

Aujourd'hui la météorite est dessinée par le jeu. Cette planche la remplace : 4 images de chute en boucle, puis
6 images d'impact. Joindre un héros Kosmo (`src/assets/heroes/kosmo/poses/vega-idle.png`) pour le style.

```text
Animation sheet for a fantasy tactics video game: one big falling METEORITE and its impact. Two rows on a plain
flat green (#00FF00) background, every frame the same size, separated by wide green gutters, nothing touching.

Row 1, 4 frames: the meteorite falling, a short loop. It falls from the UPPER RIGHT towards the LOWER LEFT, at
about 60 degrees, in every frame: the rock is at the lower left of the frame and its trail streams behind it to
the upper right. The rock: a big angular chunk of near-black and dark blue stone cut into flat facets, its
leading (lower left) faces glowing white-hot then gold. The trail: a long tapering flame made of solid faceted
shapes, off-white at the rock, then gold, then orange, ending in a few loose sparks and small dark shards. Same
rock, same size and same position in the four frames; only the flame and the sparks change shape, so that frame 4
leads back into frame 1.
Row 2, 6 frames: the impact on a flat floor, seen from the isometric game camera (from above, at an angle), the
impact point in the same place in every frame, low in the frame: 1) the rock touching the floor, a first flat
white flash; 2) a wide flat burst: an off-white and gold star-shaped flash lying on the floor, the rock breaking
into dark shards; 3) the burst at its widest, a flat gold shock ring on the floor twice as wide as the rock,
shards and sparks flying up and outwards; 4) the ring thinner and wider, shards falling back, a low cloud of dark
blue dust; 5) only thin dust and a few fading gold sparks, a small dark scorch mark on the floor; 6) the scorch
mark alone with two last sparks.
Style: the same as the attached hero: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, readable at a small size. Fire, flash, ring and dust are
solid opaque faceted shapes: no blur, no transparency, no soft glow, no motion blur. No green anywhere in the
drawing. No ground tile, no shadow, no text, no frame.
```

### Prompt : illustration de l'annonce (fenêtre « Pluie de météorites »)

Fichier attendu : `src/assets/tiles/kosmo/meteorites-annonce.webp`.

```text
Illustration for a fantasy tactics video game event card, landscape 16:9: a meteor shower falling on a floating
observatory at night. Three big meteorites fall from the upper right towards the lower left, each an angular chunk
of near-black stone with a white-hot front and a long tapering trail of gold and orange flame; the nearest one is
large in the foreground, the two others smaller behind it. Below them, seen from above at an angle, a square floor
of dark midnight-blue glass engraved with thin gold constellations and framed with off-white and gold tiles, with
one tall dark glass crystal and one gold telescope standing on it. On the floor, one small off-white four-pointed
star shines in a soft gold ring, and a thin pale dome of light rises from it like a shield. Behind: a deep night
sky full of small stars and a thin crescent moon.
Style: flat 2D vector illustration in a low-poly faceted style, no outlines, large clean shapes, palette of
midnight blue, near-black, off-white, gold and orange, same style as the game's heroes. No characters, no text, no
frame, no watermark, no pink or violet.
```

## À faire ensuite

- Installer chaque visuel à réception (décors, vues du plateau, fond, météorite, annonce) et retirer les blocs
  provisoires du thème `kosmo` (`src/ui/arenaThemes.js`).
- Sortir l'arène de `DRAFT_ARENAS` une fois peinte, pour qu'elle entre dans le tirage au sort.
