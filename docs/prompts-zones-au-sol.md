# Zones qui restent au sol — planches d'animation à générer

Toutes les compétences qui **laissent quelque chose sur le plateau** (pièges, sceaux, auras, tapis de plumes), réunies
ici pour être peintes en deux planches. Cette page remplace la section 8 de `prompts-personnages.md`, dont la planche
n'a jamais été générée et qui demandait un losange plein.

## 1. État des lieux <a id="etat"></a>

**Les deux planches ont été générées et découpées le 2026-12-15** : les dix bandes sont dans `src/assets/fx/`. Le
tableau ci-dessous garde, dans sa dernière colonne, ce que le jeu dessinait avant.

| Zone | Fichier attendu | Qui la pose | Emprise | Aujourd'hui |
| --- | --- | --- | --- | --- |
| Piège de feu | `piege-feu` | Trakna, Brakkar (Drakko) | 2 × 2 | dessin de secours (petites flammes) |
| Traquenard | `piege-traquenard` | Faria (Nain) | 3 × 3 | dessin de secours (flaque verte, bulles) |
| Sceau du châtiment | `piege-sceau` | Bromm (Nain) | 1 case | dessin de secours |
| Collet du vent | `piege-vent` | Nahuk (Kawap) | 1 case | dessin de secours |
| Sceau de lumière | `sceau-lumiere` | Bromm (Nain) | zone du sceau | dessin de secours |
| Bombardement | `cible-bombe` | Zefyn (Gnome) | 3 × 3 | dessin de secours |
| Aura de caisse d'assaut | `aura-melee` | Zefyn (Gnome) | autour de la caisse | dessin de secours |
| Aura de caisse de visée | `aura-tir` | Zefyn (Gnome) | autour de la caisse | dessin de secours |
| Aura de caisse de munitions | `aura-degats` | Zefyn (Gnome) | autour de la caisse | dessin de secours |
| Tapis de plumes | `tapis-plumes` | Kuntur (Scribs), Grande envergure | 3 × 2 | plumes dessinées à la main |

Déjà peintes, à ne pas refaire : la fumée de Fenka (`fumee`), la bulle d'air d'Onu (`bulle-air`), le point d'eau de
Sobek (`mare`), la nappe de miel (`nappe-miel`), la flaque gluante de Groum (`flaque-gluante`).

## 2. Règles communes <a id="regles"></a>

- **Forme libre, jamais un losange plein.** La zone est faite d'éléments **épars** (braises, pointes, plumes, runes)
  qui laissent voir le plateau entre eux ; le bord est irrégulier. Les hachures de la couleur de l'équipe restent
  dessous, dessinées par le jeu : c'est elles qui disent à qui est la zone.
- **Boucle de 4 images** : la 4ᵉ enchaîne sur la 1ʳᵉ, toutes au même niveau d'intensité ; seules les formes bougent.
  Exception : le tapis de plumes, dont les 3 premières images sont la chute et la 4ᵉ le tapis posé, qui reste.
- **Bas et discret** : rien ne monte plus haut qu'un quart de la largeur de la zone, pour ne pas cacher les héros.
- **Vue du plateau** : sol vu de trois quarts, deux fois plus large que haut.
- **Même style que les héros** : aplats facettés, bords nets, aucune transparence, aucun halo, aucun flou. **Ni rose
  ni violet** (effacés avec le fond). Ni personnage, ni dalle, ni ombre portée.
- Format **3:2**, résolution maximale, fond magenta uni. Joindre une illustration de héros (par ex.
  `nalga/aata-se.png`) comme référence de style uniquement.

## 3. Planche A : les six pièges et sceaux <a id="planche-a"></a>

6 lignes × 4 images.

```text
Visual effects sprite sheet for a fantasy tactics video game: six looping ground zones, four animation frames each,
24 images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 6 rows and 4 columns of equal cells. Image format: landscape with a 3:2 aspect ratio. Each
row is one zone. In every row the four columns are four frames of a seamless loop that plays forever: frame 4 must
lead smoothly back into frame 1. There is no start and no end: the four frames have the same size and the same
intensity, only the shapes move a little from one frame to the next.

Camera and ground: every zone is seen from the same 3/4 view from above as an isometric game board. Each zone lies
on a patch of flat ground about twice as wide as it is tall. IMPORTANT: the zone is NOT a filled diamond and NOT a
filled shape. It is made of separate small elements scattered loosely over that patch, with wide empty gaps of
background between them, and an irregular ragged outline. In each row the elements are at exactly the same place and
the same size in the four cells, so that the frames line up. The whole scatter is about 80% of the width of its cell.
Everything stays low: nothing rises higher than a quarter of the width of the scatter.

ROW 1, fire trap: about a dozen separate small clumps of glowing embers with low flames, scattered. Fire is bright
yellow, orange and deep red; embers dark red; a few charcoal grey cinders.
1) Low jagged flames on each clump, yellow at the base, red at the tips.
2) Each flame leaning and changing shape slightly, a few sparks hopping up.
3) Some flames slightly taller, others shorter, sparks a little higher.
4) Flames shifting back toward frame 1, sparks fading.

ROW 2, dwarven ambush trap: about fifteen small forged iron caltrops (four-pointed spikes) scattered, a few small
separate acid green poison puddles between them. Iron is dark steel grey with bronze marks; poison is acid green and
yellow-green.
1) Caltrops and puddles, two bubbles swelling on the puddles.
2) Green drops running down some spikes, one bubble bursting, a small pale green puff.
3) Other bubbles swelling, the puff higher and smaller, a drop falling.
4) Puddles calm again, a new bubble starting.

ROW 3, punishment seal: one small dwarven rune circle carved in the ground, made of broken segments and four angular
runes, not a full disc. Runes are molten gold and orange; the carved grooves are dark brown.
1) Runes glowing evenly, two tiny gold sparks above.
2) The glow running clockwise along the segments, sparks drifting up.
3) The glow a quarter turn further, new sparks.
4) The glow completing the turn, back toward frame 1.

ROW 4, wind snare: a small loop of braided rope lying on the ground with three feathers and two bone charms tied to
it, and thin curling wind streaks around it. Rope is tan; feathers white and teal; wind streaks pale cyan and white.
1) Rope loop flat, wind streaks curling on the left side.
2) Streaks moved a quarter turn around the loop, one feather lifting.
3) Streaks on the right side, feathers fluttering.
4) Streaks nearly back to the left, feathers settling.

ROW 5, seal of light: a small dwarven rune ring of separate carved glyphs with a few short rays of light rising from
them, soothing, not aggressive. Glyphs are pale gold and warm white; rays light yellow.
1) Glyphs lit softly, three short rays.
2) Rays slightly taller, small light motes rising.
3) Rays leaning, motes higher, other glyphs brighter.
4) Rays short again, motes fading, back toward frame 1.

ROW 6, bombardment target: a target painted roughly on the ground by gnomes, made of four separate curved red
brush strokes and a cross in the middle, with small chalk arrows pointing inward, not a full disc. Paint is bright
red and white; chalk is pale yellow.
1) Target strokes, cross bright.
2) Cross dimmer, the four strokes brighter.
3) Small chalk arrows a little closer to the centre.
4) Arrows back out, cross bright again.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze: fire, light rays, wind and fumes are drawn as solid opaque faceted shapes with sharp
edges. Light from the upper left.

Do not use any pink, magenta or purple color in the effects. No character, no creature, no ground tiles, no floor
texture, no scenery and no cast shadow: only the scattered elements, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; nothing touches or crosses into another
cell, not even a spark or a drop; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

Intégration :

```bash
python3 scripts/fx-sheet.py <planche> 4 piege-feu piege-traquenard piege-sceau piege-vent sceau-lumiere cible-bombe
```

## 4. Planche B : auras des caisses et tapis de plumes <a id="planche-b"></a>

4 lignes × 4 images. Les trois premières lignes sont des boucles ; la quatrième est **la chute des plumes** de Kuntur.
Le tapis de plumes est peint **pour une seule case** : le jeu le répète sur les six cases de la zone, retourné une
fois sur deux, en décalant la chute d'une case à l'autre.

```text
Visual effects sprite sheet for a fantasy tactics video game: four ground zones, four animation frames each, 16 images
in total. Use the attached image only as a reference for the art style; do not draw that character or any character.

Layout: a strict grid of 4 rows and 4 columns of equal cells. Image format: landscape with a 3:2 aspect ratio. Each
row is one zone, its four columns are four animation frames, left to right.

Camera and ground: every zone is seen from the same 3/4 view from above as an isometric game board, on a patch of
flat ground about twice as wide as it is tall. IMPORTANT: a zone is NOT a filled diamond and NOT a filled shape. It is
made of separate small elements scattered loosely, with wide empty gaps of background between them, and an irregular
outline. In each row the elements that lie on the ground are at exactly the same place and the same size in the four
cells, so that the frames line up. The whole scatter is about 80% of the width of its cell. Everything stays low.

ROWS 1 to 3 are seamless loops: frame 4 leads back into frame 1, same intensity in the four frames.

ROW 1, assault aura: a loose ring of about ten small steel sword blades and axe heads stuck in the ground, points up,
around an empty centre. Steel is grey-blue with a red cloth strip tied to each.
1) Blades still, red strips hanging.
2) Strips blown to the right, one glint on a blade.
3) Strips flapping higher, the glint on another blade.
4) Strips falling back.

ROW 2, aiming aura: a loose ring of about ten small brass sighting stakes with a tiny round lens on top, around an
empty centre. Brass is yellow-gold, lenses teal.
1) Stakes still, one lens glinting white.
2) The glint on the next lens around the ring.
3) The glint a third of the way round.
4) The glint two thirds of the way round.

ROW 3, ammunition aura: a loose ring of about twelve small brass cartridges and iron cannonballs lying on the ground
around an empty centre, a few standing upright. Brass is yellow-gold, iron dark grey, small orange primer dots.
1) Cartridges still, one orange dot bright.
2) Another dot bright, a tiny spark above it.
3) Another dot bright, spark fading.
4) Another dot bright.

ROW 4, condor feather carpet, NOT a loop: large black condor feathers and white condor feathers falling and settling
on the ground. Feathers are long flight feathers, charcoal black with a white tip, and a few pure off-white down
feathers; quills are pale bone.
1) Five feathers high in the air, tumbling, nothing on the ground yet.
2) The five feathers lower, two already lying on the ground, four new feathers appearing above.
3) Seven feathers lying on the ground, crossing each other loosely, two last feathers about to land.
4) Final carpet: nine feathers lying flat on the ground, scattered and crossing like a loose nest, with gaps of
   background between them. This last frame must look calm and complete.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency. Light from the upper left.

Do not use any pink, magenta or purple color in the effects. No character, no creature, no bird, no crate, no ground
tiles, no floor texture, no scenery and no cast shadow: only the scattered elements, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; nothing touches or crosses into another
cell; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

Intégration :

```bash
python3 scripts/fx-sheet.py <planche> 4 aura-melee aura-tir aura-degats tapis-plumes
```

Le jeu prend chaque bande dès que son fichier existe (`src/ui/zoneLoops.js` pour les boucles, le tapis de plumes dans
`IsoBoard.jsx`) ; rien d'autre à brancher. Vérifier ensuite le calage (`ax`, `ay`, `rx` dans `src/assets/fx/fx.json`).
