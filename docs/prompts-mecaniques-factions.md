# Mécaniques de faction : prompts des icônes et des animations

Images à générer pour les mécaniques décrites dans [mecaniques-factions.md](mecaniques-factions.md) : le Cycle des
saisons (Elfes), l'Établi (Gnomes), la Forge (Nains), l'Harmonie élémentaire (Kawaps) et les trois compétences de
faction : Courant marin (Nalga), Plaque de givre (Dévian), Sprit gardien (Nécro).

Les prompts sont en anglais, dans des blocs `text`, prêts à coller. Tant qu'une image manque, le jeu garde son dessin
de secours : on peut tout générer petit à petit.

| # | Planche | Images | Dossier d'arrivée |
|---|---|---|---|
| 1 | Icônes des mécaniques de faction | 25 icônes (5 × 5) | `src/assets/icons/<faction>/` |
| 2 | Les deux nouveaux Sprits (pierre, boue) | 2 personnages | `src/assets/fx/sprits/` |
| 3 | Effets ponctuels : explosions des Sprits, Courant marin, Trempe, Réparation | 5 effets × 5 images | `src/assets/fx/` |
| 4 | Boucle au sol : Plaque de givre | 2 variantes × 4 images | `src/assets/fx/` |
| 5 | Animations des héros | aucune planche | (réemploi) |

---

## 1. Planche d'icônes des mécaniques de faction (25 icônes) <a id="icones"></a>

### 1.1 Règles reprises des planches existantes

- Même style que toutes les icônes de compétences ([prompts-icones.md](prompts-icones.md)) : **carré plein** de
  couleur riche, un seul symbole centré, aplats facettés, aucun texte, aucun emoji.
- **Gouttières noires pures** (`#000000`) entre les icônes : c'est la convention des planches d'icônes de compétences,
  découpées en mode `--opaque` (le fond magenta est réservé aux symboles sans fond et aux effets détourés).
- **Cadre doré fin réservé aux passifs** : seules les 4 icônes de passif d'armée l'ont (cases 1, 6, 11, 16). Les
  phases, paliers, éléments, ressources et compétences actives n'ont ni cadre ni bordure, comme les crans de
  l'Insecti-cycle (`hexapoda/cycle-*`) à côté de leur passif `hexapoda/insecti-cycle`.
- Le symbole tient dans le cercle central (70 %) : le bloc de phase en haut du plateau peut l'afficher rond, comme
  la lune des Kosmo.
- Ni rose, ni violet, ni magenta.

### 1.2 Pièces jointes

- [icones-style-scribs.png](references-icones/icones-style-scribs.png) : référence de style (rendu, épaisseur du
  symbole, cadre doré des passifs) ;
- [insecti-cycle.png](../src/assets/icons/hexapoda/insecti-cycle.png) et
  [cycle-mue.png](../src/assets/icons/hexapoda/cycle-mue.png) : un passif de cycle avec cadre, un cran sans cadre ;
- [pouvoir-lunaire.png](../src/assets/icons/kosmo/pouvoir-lunaire.png) : la roue de la lune, modèle des roues de
  saisons et d'éléments.

### 1.3 Grille et fichiers

5 colonnes × 5 rangées, une faction (ou un groupe) par rangée. Format **carré 1:1**.

| Case | Icône | Fichier | Cadre |
|---|---|---|---|
| 1 | Elfes – Cycle des saisons (passif) | `elfe/cycle-des-saisons` | oui |
| 2 | Printemps – Éclosion | `elfe/saison-eclosion` | non |
| 3 | Été – Sève vive | `elfe/saison-seve-vive` | non |
| 4 | Automne – Feuilles mortes | `elfe/saison-feuilles-mortes` | non |
| 5 | Hiver – Dormance | `elfe/saison-dormance` | non |
| 6 | Gnomes – Établi (passif) | `gnome/etabli` | oui |
| 7 | Rouage (la ressource, compteur à côté des PE) | `gnome/rouage` | non |
| 8 | Réparation (1 rouage) | `gnome/reparation` | non |
| 9 | Surrégime (2 rouages) | `gnome/surregime` | non |
| 10 | Remise à neuf (3 rouages) | `gnome/remise-a-neuf` | non |
| 11 | Nains – Forge (passif) | `nain/forge` | oui |
| 12 | Chaleur (un cran de la jauge) | `nain/chaleur` | non |
| 13 | Métal chaud (palier 2) | `nain/metal-chaud` | non |
| 14 | Métal rougi (palier 3) | `nain/metal-rougi` | non |
| 15 | Coulée (palier 5, la trempe) | `nain/coulee` | non |
| 16 | Kawaps – Harmonie élémentaire (passif) | `kawap/harmonie-elementaire` | oui |
| 17 | Vent | `kawap/element-vent` | non |
| 18 | Sable | `kawap/element-sable` | non |
| 19 | Orage | `kawap/element-orage` | non |
| 20 | Soleil | `kawap/element-soleil` | non |
| 21 | Nalga – Courant marin | `nalga/courant-marin` | non |
| 22 | Dévian – Plaque de givre | `devian/plaque-de-givre` | non |
| 23 | Nécro – Sprit gardien (la compétence) | `necro/sprit-gardien` | non |
| 24 | Sprit de pierre (choix de la nature) | `necro/sprit-pierre` | non |
| 25 | Sprit de boue (choix de la nature) | `necro/sprit-boue` | non |

Les cases 12 (chaleur) et 7 (rouage) servent de pictogramme de compteur ; si on les veut un jour en « petite icône »
sans fond (style des états, fond magenta), ce sera une autre planche.

### 1.4 Prompt

```text
Game ability icon sheet: exactly 25 square icons arranged in a grid of 5 columns and 5 rows, read left to right and
top to bottom, all the same size, perfectly aligned, separated by wide pure black (#000000) gutters, nothing touching
or overlapping. Image format: square 1:1, pure black around the grid. Match the attached reference sheet exactly
(same rendering, same symbol thickness, same thin gold frame for passives).

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette
at the edges; one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the
ability does, kept inside the central circle (70 % of the width), nothing important in the corners; flat shapes with
2 or 3 tones and crisp edges, a soft glow only on magical, burning or glowing parts; light, bright symbol on a darker
background; readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where
a thin gold frame is asked. Icon backgrounds are rich mid-tone colors, never pure black.

ROW 1, the elves (refined elven style: living wood, leaves, silver, soft green light). Their army passive: one season
per round, from spring to winter, then spring again.
1) Elves – Cycle of seasons (army passive: the season changes every round and changes their powers): a round wreath
   of living wood split into four quarters, a pink-white blossom at the top, a bright green sprout on the right, an
   amber maple leaf at the bottom, a small white snowflake on the left, a short golden arrow curving along the rim;
   deep forest green background with a thin gold frame.
2) Blossoming, spring (their healing restores one more health point): an open pale flower whose heart holds a
   glowing drop of spring water, a small bright green leaf shaped like a plus sign rising from it; emerald background.
3) Living sap, summer (they leave melee freely, no enemy can strike them as they go): a supple green vine slipping
   out between two crossed blades that close on nothing, a curved motion streak behind it, a few golden sap drops;
   teal background.
4) Dead leaves, autumn (enemies shooting from far away roll one die less): a swirl of amber and crimson falling
   leaves hiding a small elf silhouette, a long arrow coming from afar bent and deflected by the leaves; burnt amber
   background.
5) Dormancy, winter (a single blow cannot bring them below one health point): a small green bud sleeping inside a
   closed shell of pale frosted bark, a cracked frost line stopping at its edge, one last tiny red heart glowing
   inside; deep frost blue background.

ROW 2, the gnomes (steampunk tinkerers: brass, copper, riveted iron, blue sparks). Their army passive: a workbench
that stores up to three cogs, spent to repair, overdrive or overhaul.
6) Gnomes – Workbench (army passive: they gather cogs every round and spend them on repairs): a sturdy wooden
   workbench seen in 3/4 view with a brass vise, a wrench and three brass cogs lying on it, the cogs gleaming;
   dark copper brown background with a thin gold frame.
7) Cog (the resource): one single large brass cog with eight teeth, a riveted copper hub, a bright glint on its top
   edge; dark slate blue background.
8) Repair (spend 1 cog: a gnome regains armor and breaks free of immobilization): a brass wrench tightening a bolt
   on a dented round copper shield, the dent popping back out, a broken iron shackle falling away beside it, small
   blue sparks; emerald background.
9) Overdrive (spend 2 cogs: the next ability gets one more die or one more tile of range): two brass cogs meshed
   together spinning fast with motion streaks, a pressure gauge needle pushed into the red, a jet of white steam
   bursting from a valve; mustard ochre background.
10) Overhaul (spend 3 cogs: the gnome army regains action points this round): three brass cogs locked into a small
   engine core, a bright blue electric spark of energy bursting upward from it, a curved arrow turning around the
   whole machine like a restart; deep cobalt blue background.

ROW 3, the dwarves (mountain clans: dark iron, stone, molten orange metal, runes). Their army passive: a forge whose
heat rises when they strike in melee; hot metal makes them tougher and harder-hitting, then they quench it into
armor.
11) Dwarves – Forge (army passive: the heat of their forge rises with every melee hit): a squat stone forge hearth
   with a heavy anvil in front of it, glowing embers inside the hearth, a hammer resting on the anvil; dark ember red
   background with a thin gold frame.
12) Heat (one notch of the forge gauge): one single glowing coal shaped like a faceted gem, orange at its core, dark
   red at its edges, two tiny sparks above it; very dark iron grey background.
13) Hot metal (heat 2: each dwarf may reroll one defense die): a thick iron shield glowing dull orange along its rim,
   a small round die bouncing off it with a curved reroll arrow around the die (the die shows dots only); deep
   burnt orange background.
14) Red-hot metal (heat 3: one more damage on a successful melee hit): a war hammer head glowing bright red-orange,
   striking an anvil in a burst of yellow sparks; deep crimson background.
15) Quench (heat 5: all the heat is spent and every dwarf gains armor): a red-hot iron breastplate plunged into a
   barrel of dark water, a great burst of white steam rising, the metal turning from glowing orange at the bottom to
   cold blue-grey steel at the top; steel blue background.

ROW 4, the Kawaps (tribal shamans of wind, sand, storm and sun: feathers, totems, cyan light). Their army passive:
one element per round, always in the same order: wind, sand, storm, sun.
16) Kawaps – Elemental harmony (army passive: the element changes every round and strengthens their spells): a carved
   wooden totem ring holding four small symbols at its four points, a cyan wind swirl at the top, a golden sand dune
   on the right, a lightning bolt at the bottom, a small sun on the left, a feather hanging in the center; deep cyan
   blue background with a thin gold frame.
17) Wind (wind spells are stronger, the whole army moves one tile further): three curling cyan and white wind
   streaks sweeping to the right, two feathers carried by them; sky blue background.
18) Sand (sand spells are stronger, enemies next to a Kawap move less): a golden sand whirl rising from a dune,
   grains wrapping around a small boot that sinks into it; sandy ochre background.
19) Storm (storm spells are stronger, spells reach one tile further): a dark thundercloud with one bright cyan-white
   lightning bolt striking down far to the right, a short dotted line stretching its reach; deep slate blue
   background.
20) Sun (sun spells are stronger, the army's first spell of the round costs less): a blazing golden sun with short
   faceted rays, a small glowing energy crystal shining in its center; warm amber gold background.

ROW 5, three army abilities, one per faction, any hero of the faction can cast them once per round.
21) Nalga – Sea current (a current four tiles long carries the caster and every Nalga standing in it three tiles
   forward): a long curved ribbon of deep teal sea water with white foam crests rushing diagonally across the icon
   toward the upper right, three small dark finned shapes riding it like a wave; deep sea teal background.
22) Devians – Frost plate (a 2 × 2 patch of frost that slows every enemy who steps on it): a square patch of ground
   seen from above at an angle, covered in sharp pale blue ice crystals and frost cracks, a small boot slipping at its
   edge with a short slide streak; deep steel blue background.
23) Necro – Guardian Sprit (the hero summons a small spirit that bursts at once around it): a small chubby blob-shaped
   spirit with two big dark eyes and two stubby legs, half made of grey stone, half made of brown mud, with a ring of
   spectral teal burst lines around it; dark slate grey background.
24) Stone Sprit (allies around gain armor, enemies around lose armor): the same small spirit made of faceted grey
   stone shards with spectral teal cracks, holding up a small round stone shield in front of it; dark stone grey
   background.
25) Mud Sprit (allies around move further, enemies around are bogged down): the same small spirit made of dripping
   dark brown and ochre mud, its body splashing, mud drops flying around it and a small boot stuck in a mud puddle
   below; deep olive brown background.

Frames: ONLY icons 1, 6, 11 and 16 have a thin gold frame (they are army passives). All the other icons have NO
frame, NO border and NO gold outline at all: their colored background runs straight to the edge of the square.

No pink, no magenta, no purple, no violet anywhere.
```

### 1.5 Découpe et installation

Les dossiers de faction existent déjà ; `slice-sheet.py` accepte un nom avec son sous-dossier, la planche se découpe
donc en une seule commande, puis on ramène les icônes à 160 px comme les dernières planches :

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons \
  elfe/cycle-des-saisons elfe/saison-eclosion elfe/saison-seve-vive elfe/saison-feuilles-mortes elfe/saison-dormance \
  gnome/etabli gnome/rouage gnome/reparation gnome/surregime gnome/remise-a-neuf \
  nain/forge nain/chaleur nain/metal-chaud nain/metal-rougi nain/coulee \
  kawap/harmonie-elementaire kawap/element-vent kawap/element-sable kawap/element-orage kawap/element-soleil \
  nalga/courant-marin devian/plaque-de-givre necro/sprit-gardien necro/sprit-pierre necro/sprit-boue
sips -Z 160 src/assets/icons/elfe/cycle-des-saisons.png src/assets/icons/elfe/saison-*.png \
  src/assets/icons/gnome/{etabli,rouage,reparation,surregime,remise-a-neuf}.png \
  src/assets/icons/nain/{forge,chaleur,metal-chaud,metal-rougi,coulee}.png \
  src/assets/icons/kawap/{harmonie-elementaire,element-*}.png \
  src/assets/icons/nalga/courant-marin.png src/assets/icons/devian/plaque-de-givre.png \
  src/assets/icons/necro/sprit-{gardien,pierre,boue}.png
```

Vérifier que la planche est bien lue en **25** éléments : si une icône se découpe en deux (une étincelle détachée),
c'est que la gouttière noire touche le symbole ; régénérer en insistant sur les gouttières.

---

## 2. Les deux nouveaux Sprits : pierre et boue (2 personnages) <a id="sprits"></a>

Le Sprit gardien des Nécro reprend les Sprits d'Alfred (prompt d'origine :
[prompts-necro.md § 3](prompts-necro.md#3-les-deux-sprits-invocations-dalfred)) avec deux natures de plus. Même corps,
même pose, même taille : seule la matière change. Ce sont les petits personnages posés une fraction de seconde sur
le plateau avant d'exploser.

Pièces jointes (référence de forme et de style, à imiter exactement) :
[sprit-feu.png](../src/assets/fx/sprits/sprit-feu.png) et [sprit-air.png](../src/assets/fx/sprits/sprit-air.png).

```text
Character sheet for a fantasy tactics video game: exactly two tiny spirit creatures standing side by side, evenly spaced
with a wide empty gap between them, same scale and same ground line, both entirely visible, nothing cropped, both in a
3/4 view seen from slightly above, turned toward the bottom-right of the image.
They must match the two attached spirits exactly: same body, same size, same pose, same big round dark eyes, same art
style; only the material changes.
Art style: flat 2D vector illustration in a low-poly faceted style, no outlines, each material painted with 2 or 3 flat
tones separated by hard straight edges, no gradients, no texture, no blur, no glow halo, soft light from the upper left.

Both spirits share the same body: a small chubby blob-shaped body, wider at the bottom, two short round stubby legs,
no arms, two big round dark eyes, no mouth, a few small loose bits floating around the head; cute and simple,
readable when shrunk to 30 pixels.

Left: the stone Sprit, made of solid flat faceted shards of grey stone in three tones (light warm grey on the upper
facets, mid grey, dark slate grey at the bottom), a few thin spectral teal (#2dd4bf) cracks running across the body,
its head ending in two or three short jagged rock crests instead of flames, a few small grey pebbles floating around it.
Right: the mud Sprit, exactly the same body and pose, made of solid flat shards of wet mud in dark brown, warm brown
and ochre, a small glossy light-brown highlight on its upper facets, its head ending in two or three thick drooping mud
drips instead of flames, a few small round mud drops floating around it.

No pink, no magenta, no purple, no violet in the spirits (they would be erased with the background).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no frame, no watermark.
```

```bash
python3 scripts/slice-sheet.py <planche> src/assets/fx/sprits sprit-pierre sprit-boue
```

Contrôle : les deux nouveaux Sprits doivent avoir à peu près la hauteur de `sprit-feu.png` (585 px de haut à la
découpe) ; sinon les mettre à l'échelle avant de les installer, puisque le jeu les affiche à côté des Sprits d'Alfred.

---

## 3. Effets ponctuels : explosions des Sprits, Courant marin, Trempe, Réparation (5 × 5 images) <a id="effets"></a>

Une seule planche pour tous les effets **joués une fois** (départ, montée, apogée, retombée, traces), au format des
planches d'effets de [prompts-personnages.md § 7](prompts-personnages.md#7-planches-deffets-de-compétences-animations-au-sol)
et des explosions d'Alfred ([prompts-necro.md § 4](prompts-necro.md#4-explosions-des-sprits-effets-au-sol)).

| Rangée | Fichier | Utilisé par | Où le jeu le joue |
|---|---|---|---|
| 1 | `sprit-pierre` | Sprit gardien, nature pierre | explosion 3 × 3 autour du Sprit |
| 2 | `sprit-boue` | Sprit gardien, nature boue | explosion 3 × 3 autour du Sprit |
| 3 | `courant-marin` | Courant marin (Nalga) | **case par case** sur les 4 cases du courant (voir plus bas) |
| 4 | `trempe` | Coulée de la Forge (Nains) | aux pieds de chaque Nain qui gagne l'armure |
| 5 | `reparation` | Réparation de l'Établi (Gnomes) | aux pieds du Gnome réparé |

Le nom `courant` est déjà pris (Ressac et Maelström d'Onu) et `givre` aussi (Brise glaciale) : d'où `courant-marin`
et, plus bas, `plaque-givre`.

**Courant marin** : la zone est une ligne de 4 cases dans l'une des quatre directions du plateau. La rangée est peinte
**pour une seule case**, l'eau entrant par le bord haut-gauche du losange et sortant par le bord bas-droit, les deux
bouts ouverts pour que les cases s'enchaînent. Le jeu la joue sur les 4 cases l'une après l'autre (un léger décalage
d'une case à la suivante donne la vague qui avance), retournée à l'horizontale ou à la verticale selon la direction :
tout reste plat au sol pour que le retournement vertical ne se voie pas. **Forme libre** : un ruban et des filets
d'eau, jamais la case remplie ; on voit le plateau entre eux.

Pièces jointes : [sprit-feu.png](../src/assets/fx/sprit-feu.png) (une explosion de Sprit déjà découpée : cadrage,
style, taille) et [aata-se.png](../src/assets/heroes/nalga/aata-se.png) (style seulement, « do not draw that
character »).

```text
Visual effects sprite sheet for a fantasy tactics video game: five effects, five animation frames each, 25 images in
total. Use the attached images only as a reference for the art style and the framing; do not draw any character.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio. Each
row is one effect. In every row the five columns are the five steps of the same animation, from left to right: 1) the
very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect
happens on flat ground: its footprint on the ground is always a flat ellipse about twice as wide as it is tall, never
a full round circle seen from the top. Everything that rises goes straight up from that ellipse. In each cell the
ellipse is centred, and its centre is at the same place in the five cells of a row. At its peak the effect fills
about 80% of the width of its cell. Same scale in all 25 cells.
IMPORTANT for every row: the effect is NEVER a filled disc, a filled ellipse or a filled diamond on the ground. What
lies on the ground is made of separate pieces (shards, splashes, ribbons, drops) with wide gaps of background between
them and a ragged outline.

Art style: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque facets with hard
straight edges, 2 or 3 tones per color, no outlines. No gradients, no soft glow, no halo, no blur, no transparency:
water, steam, dust and sparks are solid opaque faceted shapes with sharp edges. Light from the upper left.

ROW 1, stone spirit bursting into a ring of stone (it hardens allies and cracks the armor of enemies): colors light
warm grey, mid grey, dark slate grey, with thin spectral teal (#2dd4bf) cracks only.
1) A small chubby spirit made of grey stone shards with two big dark eyes, standing at the centre of the ellipse,
   swelling up, thin teal cracks spreading over its body.
2) The spirit bursting apart, its stone shards flying outward, teal light in the cracks.
3) Peak: a loose ring of about eight short pointed stone slabs bursting up from the ground along the rim of the
   ellipse, like a broken shield wall, with flying grey shards and small dust chunks between them; the centre empty.
4) The slabs crumbling into pebbles and falling back, a few solid grey dust puffs.
5) A few scattered pebbles and two small cracks on the ground.

ROW 2, mud spirit bursting into a splash of mud (it lightens allies and bogs enemies down): colors dark brown, warm
brown and ochre only, small light-brown glossy highlights.
1) A small chubby spirit made of wet mud with two big dark eyes, standing at the centre of the ellipse, swelling up,
   drips running down its body.
2) The spirit bursting, thick mud splashes thrown out in every direction.
3) Peak: a wide crown of thick mud splashes rising around the rim of the ellipse, big round mud drops flung outward
   and upward.
4) The splashes falling back as separate drops, small mud puddles forming on the ground.
5) A dozen small separate mud spots and puddles scattered on the ground, the background visible between them.

ROW 3, sea current rushing across ONE floor tile (painted for one tile only; the game repeats it on four tiles in a
line): the footprint here is one floor tile seen as a flat diamond twice as wide as it is tall, but do NOT draw the
tile. The water enters through the upper-left edge of the diamond and leaves through its lower-right edge, flowing
toward the lower right; both ends of the ribbon are open, as if it continues on the next tiles. Colors: deep sea
teal, mid teal, pale aqua and white foam only. Everything stays flat and low on the ground: no tall wave.
1) Two or three thin streaks of water appearing at the upper-left edge, pointing toward the lower right.
2) A narrow ribbon of teal water rushing across, with separate thinner streaks beside it, small white foam chips at
   its front.
3) Peak: a wide winding ribbon of water crossing the whole diamond from the upper-left edge to the lower-right edge,
   split into three or four parallel streams with gaps of background between them, white foam crests and small flat
   drops along them; the ribbon covers less than half of the diamond.
4) The streams thinning and breaking into separate pieces, drifting on toward the lower right.
5) A few small flat puddles and foam chips left near the lower-right edge.

ROW 4, quench: red-hot metal cooled in a great burst of steam at the feet of a warrior (the forge heat turns into
armor): colors white and pale grey steam, bright orange and yellow sparks, cold steel blue-grey only.
1) A loose ring of small bright orange glowing metal flakes and sparks on the ground along the rim of the ellipse.
2) The flakes hissing: the first white steam puffs bursting up from them.
3) Peak: tall columns of solid white steam rising straight up all around the rim of the ellipse, the centre left
   empty for the hero, a few orange sparks flung outward, the metal flakes on the ground turning steel blue-grey.
4) The steam columns thinning and rising higher, broken into separate puffs.
5) Two or three small steam puffs high up and a few cold steel-grey flakes on the ground.

ROW 5, repair: small brass cogs and blue sparks whirling around the feet of a gnome as his armor is fixed: colors
brass yellow, copper orange, dark iron grey and bright electric blue sparks only.
1) Three small brass cogs and a tiny wrench appearing on the rim of the ellipse.
2) The cogs and the wrench lifting off the ground and starting to circle around the empty centre, a few blue sparks.
3) Peak: a loose spinning ring of six brass cogs, two bolts and a wrench circling at knee height around the empty
   centre, short curved motion streaks behind them, bright blue sparks jumping between them.
4) The ring rising and shrinking, the pieces spinning inward and fading out of sight one by one.
5) A few tiny blue sparks and one small bolt falling back to the ground.

Do not use any pink, magenta or purple color in the effects. No character, no creature except the two small spirits
of rows 1 and 2 at frame 1, no floor tile, no floor texture, no scenery, no cast shadow.

Spacing: wide empty magenta gaps between the columns and between the rows; nothing touches or crosses into another
cell, not even a spark or a drop; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

```bash
python3 scripts/fx-sheet.py <planche> 5 sprit-pierre sprit-boue courant-marin trempe reparation
```

Après la découpe, vérifier le calage dans `src/assets/fx/fx.json` (`ax`, `ay`, `rx`) et ajouter `"manual": true` aux
lignes corrigées à la main ; pour `courant-marin`, `rx` doit correspondre à une demi-case.

---

## 4. Boucle au sol : Plaque de givre (2 variantes × 4 images) <a id="givre"></a>

La plaque reste jusqu'à la fin du tour de jeu suivant : c'est une **boucle de 4 images**, comme les pièges
([prompts-zones-au-sol.md § 2](prompts-zones-au-sol.md#regles)). Elle est peinte **pour une seule case**, que le jeu
répète sur les 4 cases du carré 2 × 2 (comme le Péage). Deux variantes, à alterner d'une case à l'autre (et à
retourner une fois sur deux), pour que les quatre cases ne soient pas identiques.

Règles des zones au sol : **forme libre, jamais un losange plein** ; des cristaux et des plaques de givre épars, le
plateau visible entre eux, un bord irrégulier ; tout reste bas ; les hachures de l'équipe restent dessous, dessinées
par le jeu.

Pièces jointes : [piege-peage.png](../src/assets/fx/piege-peage.png) et [piege-feu.png](../src/assets/fx/piege-feu.png)
(cadrage et style d'une boucle de case), [ymir-se.png](../src/assets/heroes/devian/ymir-se.png) (couleurs de la glace
des Dévian, « only for the look of the ice »).

```text
Visual effects sprite sheet for a fantasy tactics video game: two looping ground zones, four animation frames each,
8 images in total. Use the attached images only as a reference for the art style and the framing; do not draw any
character.

Layout: a strict grid of 2 rows and 4 columns of equal cells. Image format: landscape with a 2:1 aspect ratio. Each
row is one variant of the same frost patch. In every row the four columns are four frames of a seamless loop that
plays forever: frame 4 must lead smoothly back into frame 1. There is no start and no end: all four frames have the
same size and the same intensity, only small glints move from one frame to the next.

Camera and ground: every zone is seen from the same 3/4 view from above as an isometric game board. It lies on one
square floor tile, seen as a flat diamond (rhombus) about twice as wide as it is tall, with its four points left,
right, top and bottom. In each cell the diamond is centred, at exactly the same place and size in the four cells of a
row. But do NOT draw the floor tile itself: no ground, no stone, no grass, no snow layer. IMPORTANT: the frost is NOT a
filled diamond and NOT a filled shape. It is made of separate pieces scattered loosely over the diamond: thin flat
patches of frost with jagged edges, small clusters of sharp ice crystals, a few frost cracks, with wide empty gaps of
background between them and an irregular ragged outline; the pieces may touch the edges of the diamond so that four
tiles side by side read as one patch. The whole scatter is about 80% of the width of its cell. Everything stays very
low: the tallest crystal is no higher than a fifth of the width of the diamond.

ROW 1, frost patch, variant A: three flat frost patches (one large in the middle, two small near the left and right
points), four small clusters of three or four sharp crystals, two thin frost cracks between them.
1) A tiny white four-pointed glint on the left crystal cluster.
2) The glint on the middle patch, a thin frost line growing a little along one crack.
3) The glint on the right cluster, two tiny ice flakes lifting just above it.
4) The flakes settled, the glint fading, back toward frame 1.

ROW 2, frost patch, variant B: the same kind of pieces arranged differently: two medium flat frost patches near the
top and bottom points, five small crystal clusters spread around them, one longer frost crack crossing from left to
right.
1) A glint on the top patch.
2) The glint on a crystal cluster on the right.
3) The glint on the bottom patch, one tiny flake lifting.
4) The flake settled, back toward frame 1.

Colors, for every cell: pale icy blue, white and deeper steel blue on the shaded facets only. Art style: flat 2D
vector illustration in a low-poly faceted style, every shape made of flat opaque facets with hard straight edges,
2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no blur, no transparency, no haze:
frost and glints are solid opaque faceted shapes with sharp edges. Light from the upper left.

Do not use any pink, magenta, purple or violet color. No character, no creature, no ground tiles, no floor texture,
no scenery and no cast shadow: only the frost pieces, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; nothing touches or crosses into another
cell; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

```bash
python3 scripts/fx-sheet.py <planche> 4 plaque-givre plaque-givre-b
```

---

## 5. Animations des héros : on réemploie celles qui existent <a id="heros"></a>

Les trois compétences de faction (Courant marin, Plaque de givre, Sprit gardien) et les actions de l'Établi ou la
Coulée de la Forge sont lancées par **n'importe quel héros de la faction**. Une planche par héros ferait des dizaines
d'images pour des gestes très proches : on n'en génère pas.

À la place, le héros qui lance joue une animation qu'il a déjà :

| Mécanique | Geste du héros | Ce que le jeu ajoute |
|---|---|---|
| Courant marin | son animation de sort, ou à défaut sa pose d'attaque | `courant-marin` sur les 4 cases, puis le glissement des Nalga emportés (déplacement ordinaire, sans animation de course) |
| Plaque de givre | son animation de sort ou de tir | la boucle `plaque-givre` / `plaque-givre-b` sur les 4 cases |
| Sprit gardien | son animation de sort (pour Alfred : celle de Sprit errant) | le Sprit (`sprits/sprit-pierre` ou `sprit-boue`) posé un instant, puis son explosion |
| Réparation, Surrégime, Remise à neuf | aucun geste particulier (pose de repos) | `reparation` aux pieds du Gnome réparé ; rien pour les deux autres, l'icône suffit |
| Coulée | aucun geste particulier | `trempe` aux pieds de chaque Nain |

Les animations de compétence existantes sont rangées par héros et par compétence dans
`src/assets/heroes/<faction>/skills/skills.json` (voir `heroSkillSprite` dans `src/components/sprites.js`) : il faudra,
côté code, une table d'emprunt « compétence de faction → compétence du héros dont on rejoue l'animation », avec la
pose de sort ou d'attaque ordinaire quand le héros n'a aucune animation dessinée.

Les cycles (saisons, éléments) et les paliers de la Forge n'ont pas d'animation de héros : ils s'annoncent comme la
lune des Kosmo, par leur icône dans le bloc de phase en haut du plateau et la fenêtre de début de tour.

---

## 6. Icône de Rancune (Nains), à la place de la Forge <a id="rancune"></a>

La Forge est en pause (ses icônes, cases 11 à 15 de la planche, sont découpées et gardées pour plus tard). Rancune
demande une seule icône : le passif d'armée, qui sert aussi d'état sur l'ennemi marqué. Joindre la planche des
mécaniques (pour le style) et découper avec `python3 scripts/slice-sheet.py --opaque <image> src/assets/icons nain/rancune`,
puis `sips -Z 160 src/assets/icons/nain/rancune.png`.

```text
One single square game icon, same style as the attached icon sheet: hand-painted low-poly fantasy, bold readable
shapes, soft lighting, thin black gutter around the square. Subject: a dwarf grudge. A heavy iron-bound book of
grudges lying open, a dwarven war axe planted upright through its pages, a single glowing red rune burning on the
open page like a mark of vengeance, a few red embers rising. Deep blood red background, thin gold frame (it is an
army passive). No text, no letters, no numbers, no character face.
```
