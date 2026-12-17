# Hangar à vapeur (Gnomes) : tous les prompts (16 décembre)

Nouvelle arène des Gnomes, 18 × 18, qui remplacera l'Atelier à vapeur (`HANGAR_PLAN` dans `src/engine/maps.js`,
jouable en préparation par `?arene=hangar`). Un hangar de machinerie à vapeur, ambiance steampunk : chaudières,
machines, établis, piliers de fer, et la **chaîne de montage** suspendue au plafond qui largue des caisses de matériel
aux tours 2, 5, 8 et 11 (trois caisses, une par point de chute : près du joueur 1, au centre, près du joueur 2 ; chaque
point a trois trappes possibles, en haut, au milieu, en bas).

Principe habituel : la peinture du plateau ne montre **que le sol** (et ses trappes de largage) ; le jeu pose lui-même
chaque décor en quatre vues, les caisses et les animations.

À générer, dans l'ordre :

| # | Quoi | Fichiers | Gabarit à joindre |
|---|---|---|---|
| 1 | Le plateau (sol seul, 12 trappes) | `tiles/hangar/plateau.webp` | `docs/gabarits/plateau-hangar-sol-trappes.png` |
| 2 | Les six décors, en quatre vues | `tiles/hangar/<décor>[-90/-180/-270].png` | `decor-2x2-vues.png` (chaudière), `decor-1x1-vues.png` (les autres) |
| 3 | Trappe de largage animée (au sol) | `tiles/hangar/anim-trappe.png` | — |
| 4 | Caisse de matériel : largage, au sol, ouverture | `tiles/hangar/caisse-chute.png`, `caisse.png`, `caisse-ouverture.png` | — |
| 5 | Vapeur des chaudières (animation) | `tiles/hangar/anim-vapeur.png` | — |
| 6 | Planche d'icônes (14 icônes) | voir `docs/prompts-icones.md` | planche Scribs en référence |
| 7 | Illustrations des fenêtres (annonce du largage, caisse ouverte) | `tiles/hangar/annonce-largage.webp`, `caisse-revelation.webp` | — |

Joindre aussi, en référence de style, **un héros Gnome** (Berim, Ohma…) à chaque prompt d'objet.

## 1. Prompt : le plateau (sol seul)

Joindre 1) `docs/gabarits/plateau-hangar-sol-trappes.png`, 2) un héros Gnome en référence de style.

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The first attached image is the exact layout guide: same size and framing; the square playing grid, its edge and
   the mass below land on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt anything.
   Color code of the guide (replace every color by the real painting): grey checker = the hangar floor (walkable);
   ORANGE cells (exactly 12) = the drop hatches of the assembly line; dark band = the thickness of the platform edge;
   grey below = the mass under the platform.
2. Isometric game camera: the four corners of the square grid point straight UP, DOWN, LEFT and RIGHT.
3. THE TOP OF THE BOARD IS BARE FLOOR ONLY. Paint NOTHING that stands on it or sticks out of it: no machines, no
   boilers, no crates, no barrels, no pillars, no workbench, no pipes standing up, no tools lying around, no gnomes.
   The game places all of those itself. Flat things painted INTO the floor are fine.
4. The floor is evenly lit, flat and clearly walkable from edge to edge. Do NOT paint any grid lines.

The floor of a great steam-powered machinery hangar of a gnome clan of engineers, for a fantasy tactics game, seen
from the isometric game camera. A square deck of riveted steel plates and worn oak planks laid in a herringbone,
stained with oil and soot, brass inlays along the seams, a few flat floor grates, painted yellow-and-black safety
stripes along two walkways crossing the hangar, faded painted gnome workshop numbers and arrows on the floor,
a sprinkle of tiny bolts and copper shavings. Everything stays flat on the floor, with no height and no shadow of
its own. Warm, readable, evenly lit.

THE DROP HATCHES (orange cells, exactly 12): on each, a square riveted iron trapdoor set flush into the floor, with a
yellow-and-black hazard border, a big painted downward arrow and a small round red signal lamp at one corner (unlit).
Flat, set into the floor, nothing raised.

THE EDGE AND BELOW: the deck edge is a thick band of riveted iron girders and brass trim that follows the outline
exactly. Below it, instead of rock, the hangar's underworks hang in the air like an upside-down machine: a tapering
mass of iron trusses, big brass cogwheels, copper pipes and valves, pistons, hanging chains and hooks, a few glowing
furnace windows, thin wisps of white steam escaping from the pipes. Nothing tall around the deck: no walls, no roof,
no painted background above the deck.

Style: hand-painted fantasy game art, the same style and rendering as the attached gnome hero: large clean shapes,
a warm steampunk palette (brass, copper, oiled oak, dark iron, soot black, touches of furnace orange and pale steam
white), soft shading, warm light from the upper left, readable at a glance. Pure magenta (#FF00FF) background, flat
and untouched around the platform: no shadow, glow or steam on it. Output: the largest resolution available (at least
3072 px wide), crisp and sharp everywhere, no text, no letters, no frame, no watermark.
```

## 2. Prompts : les six décors, en quatre vues

Joindre 1) le gabarit (`decor-2x2-vues.png` pour la chaudière, `decor-1x1-vues.png` pour les autres), 2) un héros
Gnome, 3) le plateau une fois peint. Coller le bloc commun, puis la ligne de l'objet.

```text
An isometric game asset for a fantasy tactics game, in the same hand-painted style, large clean shapes and warm
steampunk palette (brass, copper, oiled oak, dark iron, soot, furnace orange) as the attached gnome hero and hangar
floor. Shown in the four columns of the FIRST attached image, one view per column (front, quarter turn right, back,
quarter turn left), each standing exactly on its green footprint and filling its green box. Opaque shapes with clean
edges, no cast shadow, no ground tile. Plain flat magenta (#FF00FF) background, no green left anywhere. The object:
```

- `chaudiere` (gabarit 2 × 2) : *A huge riveted steam boiler of dark iron and polished brass, round-bellied, standing on
  four clawed iron feet, a furnace door glowing orange with embers, pressure gauges with trembling needles, a tall
  chimney pipe, valve wheels and copper pipes looping around it; about twice a character's height; it fills the
  two-by-two footprint.*
- `machine` : *A gnome steam machine: a stamping press with a big flywheel, pistons, brass gears and leather belts, a
  small chimney puffing, levers with red knobs; about one and a half times a character's height.*
- `pilier` : *A tall riveted iron pillar of the hangar, a lattice girder column with brass bands and a hanging oil
  lamp, a coil of chain and a pulley hook on its side; it rises well above a character, cut flat at the top.*
- `pile` : *A stack of wooden gnome shipping crates of different sizes, iron corners, stencilled cogwheel marks, ropes
  and a tarpaulin half pulled over them; about a character's height.*
- `etabli` (décor BAS, on voit et on tire par-dessus) : *A gnome workbench of thick oak with an iron vice, scattered
  tools, a small brass contraption half assembled, a lamp; LOW, about knee to waist high.*
- `tuyaux` (décor BAS) : *A low bundle of copper and iron pipes running along the floor with valve wheels and a small
  pressure gauge, a little steam escaping from a joint; LOW, about knee high.*

## 3. Prompt : la trappe de largage animée (au sol)

Une rangée de 6 images, jouées en boucle sur une trappe quand une caisse va y tomber (son voyant clignote).

```text
Animation sheet for a fantasy tactics video game: a square riveted iron trapdoor set flush into a steampunk hangar
floor, seen from the isometric game camera (the square appears as a flat diamond), with a yellow-and-black hazard
border and a painted downward arrow, in 6 frames on ONE row, all the same size, separated by wide gaps, on a plain
flat magenta (#FF00FF) background. The frames show its small round signal lamp blinking: 1) lamp off, 2) lamp
glowing dim red, 3) lamp bright red with a red glow on the hazard border, 4) brightest, a faint red light spilling on
the trapdoor, 5) fading, 6) off again. Only the lamp and its glow change; the trapdoor itself stays identical and
flat. Hand-painted fantasy game art, warm steampunk palette, crisp. No text, no shadow outside the diamond.
```

## 4. Prompts : la caisse de matériel

### Largage (6 images)

```text
Animation sheet for a fantasy tactics video game: ONE gnome supply crate dropped by an overhead assembly line onto a
hangar floor cell, seen from the isometric game camera, in 6 frames on one row, all the same size, separated by wide
gaps, on a plain flat magenta (#FF00FF) background. The crate: a sturdy wooden box with brass corners, a riveted iron
band, a stencilled golden cogwheel emblem and a little red tag; it hangs from a heavy iron hook on a chain.
1) the crate high at the top of the frame, hanging from its hook, the chain coming down from above;
2) the hook opens, the crate starts falling, the chain swinging away;
3) the crate falling fast, motion streaks;
4) impact on the floor: the crate lands on the bottom center, a burst of dust and a puff of white steam all around;
5) the dust and steam settling, a few bolts bouncing;
6) the crate resting alone on the floor spot, still, clean.
The crate keeps exactly the same size and design in every frame, and lands on the same spot at the bottom center of
frames 4 to 6. Hand-painted fantasy game art, warm steampunk palette, crisp. No text, no character.
```

### Au sol (1 image) et ouverture (6 images)

```text
Game asset sheet for a fantasy tactics video game, on a plain flat magenta (#FF00FF) background, all images the same
size, separated by wide gaps, on ONE row of 7 images, seen from the isometric game camera. The same gnome supply crate
in every image: a sturdy wooden box with brass corners, a riveted iron band, a stencilled golden cogwheel emblem and a
little red tag, standing on the bottom center of each frame.
1) the closed crate, still (the crate as it stands on the board);
2) a gnome wrench pries the lid, a crack of golden light appears under it;
3) the lid jumps up, golden light and sparks burst out;
4) the lid flies off to the side, a fountain of golden light, small gears and sparks pouring up from the crate;
5) the light rises into a glowing column above the open crate;
6) the light fades, the open crate is empty, a few sparks falling;
7) the open empty crate alone, still.
Hand-painted fantasy game art, warm steampunk palette, crisp. No text, no character, no item shown inside (the game
shows the item itself).
```

Joindre `src/assets/tiles/hangar/caisse.png` (la caisse posée, pour qu'elle soit la même). Seules les images 2 à 7
servent à l'ouverture ; découpe : `python3 scripts/fx-sheet.py --tuiles hangar <planche> 7 caisse-ouverture`.

## 5. Prompt : la vapeur des chaudières (animation)

```text
Animation sheet for a fantasy tactics video game: a puff of white steam rising from the top of a boiler chimney, seen
from the isometric game camera, in 6 frames on one row, all the same size, separated by wide gaps, on a plain flat
magenta (#FF00FF) background: 1) a small wisp at the bottom center, 2) a growing round puff, 3) a big billowing cloud,
4) the cloud rising and spreading, 5) thinning, 6) a faint last wisp. Soft, semi-opaque white and pale grey steam
with warm orange light from below in the first frames. Hand-painted fantasy game art. No chimney, no text.
```

## 6. La planche d'icônes

Elle est dans `docs/prompts-icones.md` (section « Hangar à vapeur »), comme toutes les icônes du jeu : 14 icônes sur
une seule planche (la chaîne de montage, la caisse et les 12 objets).

## 7. Prompts : les illustrations des fenêtres

### Annonce du largage (fenêtre épique, comme le bison ou les mains)

```text
A wide illustration (16:9) for a fantasy tactics video game event announcement: inside a great steampunk gnome
hangar, under a high iron-and-glass roof crossed by beams of warm light, a long overhead assembly line of chains,
hooks and brass rails carries three wooden supply crates with golden cogwheel emblems; one crate has just been
released and falls towards a hazard-striped trapdoor glowing red, steam billowing from the boilers on the sides,
sparks, gears turning, a red warning lamp flashing. Dramatic, dynamic, warm palette of brass, copper, furnace orange
and pale steam, deep shadows. Hand-painted fantasy game art, the same style as the game's heroes. No characters in
the foreground, no text, no frame.
```

### Révélation du contenu (fond de la fenêtre « caisse ouverte »)

```text
A square illustration for a fantasy tactics video game: seen from slightly above, an open gnome supply crate of wood
and brass on a riveted steel floor, a column of golden light and sparks rising out of it towards the viewer, small
cogwheels floating in the light, the centre of the image left EMPTY and bright (the game shows the item there).
Warm steampunk palette, radiant, magical. Hand-painted fantasy game art. No item inside, no text, no frame.
```
