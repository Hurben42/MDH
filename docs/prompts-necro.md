# Faction Nécro : tous les prompts visuels

Nécromants et revenants : invocations d'esprits, contrôle des héros et du terrain, corps à corps rude et tranchant.
Couleur de faction : **sarcelle spectrale** (`#2dd4bf`), sur des tons d'os, d'ardoise et de violet sombre.
Slug des fichiers : `necro`.

Ce document rassemble **tout** ce qu'il faut générer pour la faction, dans l'ordre conseillé. Chaque bloc est complet :
le copier tel quel dans le générateur d'images (les prompts sont en anglais, la langue que ces outils comprennent le
mieux). Tant qu'une image manque, le jeu dessine l'élément à la main : on peut tout générer petit à petit.

| # | Image | Fichier(s) | Joindre comme référence |
|---|---|---|---|
| 1 | Planche des 3 héros | `src/assets/heroes/necro/{alfred,herni,slam}-se.png` | une planche de héros déjà validée (ex. `scribs`) pour le style |
| 2 | Planche de poses (3 × 5) | `src/assets/heroes/necro/poses/` | les 3 images de l'étape 1 |
| 3 | Les deux Sprits | `src/assets/fx/sprits/sprit-{feu,air}.png` | la planche de l'étape 1 |
| 4 | Explosions des Sprits | `src/assets/fx/sprit-{feu,air}.png` | une image de héros, style seulement |
| 5 | Emblème de faction | `src/assets/factions/emblems/necro.png` | un emblème existant (ex. `devian.png`) |
| 6 | Décor de faction (portrait) | `src/assets/factions/necro.webp` | un décor existant (ex. `devian.webp`) |
| 7 | Icônes des compétences | `src/assets/icons/necro/…` | la planche d'icônes des Scribs |
| 8 | Planche de tuiles de l'arène | `src/assets/tiles/necro/…` | le décor de l'étape 6 |
| 9 | Tuile animée de l'arène | `src/assets/tiles/necro/anim-ames.png` | la planche de l'étape 8 |
| 10 | Plateau peint (+ vue opposée) | `src/assets/tiles/necro/plateau.png` | le gabarit `docs/gabarits/plateau-necro.png` |

---

## 1. Planche des trois héros (style v4 « low-poly vectoriel »)

Les trois héros côte à côte, de gauche à droite : **Alfred** (capitaine nécromancien), **Herni** (le boucher),
**Slam** (le revenant à l'épée rouillée). Les descriptions reprennent les illustrations de référence fournies : on peut
les joindre en plus, en précisant « use the attached concept arts only for the design of each character, not for the
art style ».

Découpe :

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/necro alfred-se herni-se slam-se
```

```text
Character lineup sheet for a fantasy tactics video game: exactly three full-body characters of the Necro faction,
standing side by side in a single row, evenly spaced with wide empty gaps between them so that nothing touches or overlaps,
same scale and same ground line, each character entirely visible from head to feet, nothing cropped,
every character in a 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from large angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard straight edges;
no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left, planes facing left are lighter;
exaggerated chunky cartoon proportions: massive upper body, big hands and forearms, short sturdy legs, small heads sunk into the shoulders,
simple bold readable silhouettes with few large shapes; hair, fur and cloth drawn as jagged triangular shards,
spots, cracks and rust as small scattered triangular chips; eyes as tiny bright dots;
muted slightly desaturated palette with cold grey, slate and bone tones, plus one small saturated accent per character.

Faction look (Necro, necromancers and undead revenants): pale, sickly, cold skin tones (ashen blue-grey, pale teal,
bone white); dark charcoal iron and dark violet cloth, everything a bit rusty, tattered and old; ghostly spectral matter
drawn as solid flat shapes of pale cyan and spectral teal (#2dd4bf), never as a blurry glow; spectral teal is the faction
accent and the only saturated color shared by the three. No bright blue and no bright red dominating a costume.

From left to right:
1) Alfred, the captain, a necromancer sorcerer, tall and gaunt, floating above the ground: he has no legs, his lower body
   is a thick column of solid spectral teal ectoplasm pouring down from his waist to the ground like a frozen waterfall,
   splashing into a few jagged teal tongues at the bottom; four long thin bony arms of dark purple, jointed like dead
   branches, with big purple hands: the upper left hand raised open, palm out, in a calm blessing gesture; the upper right
   hand gripping a tall black staff with a jagged forked head that holds a small pale teal crystal, a small red diamond
   gem set in the shaft; one lower hand holding a short blade of red crystal pointing down; the other lower hand letting
   a small dark iron bell hang from a short chain, a dim red light inside the bell; a tall pointed hood of dark magenta
   with two large curved black horns; a pale blue-white skull-like face with tiny yellow fangs; behind his head, a thin
   pale teal double triangle sigil floating like a halo; one huge grey boulder-like stone pauldron on his left shoulder,
   dark violet angular chest armor, a short tattered dark crimson cloth hanging on one side (small accent only).
2) Herni, the butcher, the biggest and heaviest of the three, an enormous obese ogre: ashen teal-blue skin, a wild mane
   of curly rust-red hair, one curved horn on his head (the other broken off), a small worried face with two little
   tusks; dark red tribal stripe tattoos on one shoulder and arm; his huge belly is torn open and held by a thick rusty
   iron hoop bolted around it; inside the belly a hollow of solid spectral teal, from which two long ghostly arms of pale
   cyan reach out with long clawed fingers, like octopus limbs, and thick drips of cyan ectoplasm run down his legs to the
   ground; one hand holds a massive rusty serrated butcher's cleaver, dark grey blade stained with reddish-brown rust;
   the other wrist is locked in a heavy iron shackle with a long chain ending in a big iron hook lying on the ground;
   heavy iron cuffs on his forearms, a dark ragged loincloth, bare feet.
3) Slam, the revenant swordsman, tall, lean and long-legged, the fastest-looking of the three: a grinning skull face with
   small glowing teal eyes under a deep black hood; a long tattered black cloak; pieces of dark iron plate armor
   (a big pauldron, gauntlets, knee guards and greaves) with thin cracks of spectral teal light seeping out; pale grey-teal
   bony arms, ribs and legs visible between the armor plates; a huge two-handed greatsword resting on his shoulder, its
   long wide blade dull grey and rusty, with jagged chips missing and thin teal glowing cracks along it, a simple
   cross-guard and a long hilt.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

Le fond magenta est indispensable ici : sans contours, les os blancs et l'ectoplasme pâle collés à un fond blanc
seraient effacés au détourage. La **pointe de magenta** de la capuche d'Alfred reste sombre : si le détourage la
mange, demander « dark plum hood » au lieu de « dark magenta hood ».

Tailles en jeu : Herni est un colosse, Slam est grand, Alfred flotte. Si la faction sort trop grande ou trop petite à
côté des autres, régler `FACTION_SCALE.necro` dans `src/components/sprites.js`.

---

## 2. Planche de poses d'animation (3 héros × 5 poses)

Joindre **les trois images** de l'étape 1 : `necro/alfred-se.png`, `necro/herni-se.png`, `necro/slam-se.png`.

```bash
python3 scripts/pose-sheet.py <planche> necro alfred herni slam
```

Alfred lance ses sorts avec son bâton, Herni frappe de son hachoir, Slam abat sa grande épée. Ne sont pas redessinés :
les Sprits, les explosions, la chaîne qui vole (c'est le jeu qui les affiche). L'ectoplasme d'Alfred et le ventre
spectral d'Herni font partie des personnages et restent.

```text
Animation pose sheet for a fantasy tactics video game: three characters, five poses each, 15 figures in total.
Use the three attached images as the exact character references: Alfred (floating four-armed horned necromancer with a
black staff and a column of teal ectoplasm instead of legs), Herni (huge ogre butcher with a cleaver, a chain and a
spectral belly) and Slam (hooded skeleton swordsman with a huge rusty greatsword).

Layout: a strict grid of 3 rows and 5 columns. Image format: landscape with a 3:2 aspect ratio, not a wide banner.
Top row = Alfred, middle row = Herni, bottom row = Slam. Each row shows the same character five times. The five
columns are the same five poses for every row, from left to right: 1) idle, 2) attack wind-up, 3) attack release,
4) hurt, 5) knocked out.

TOP ROW, Alfred: he always floats, his lower body is the solid teal ectoplasm column touching the ground; four thin
purple arms, the black forked staff with its small teal crystal, the red crystal blade, the small iron bell on its
chain, the dark hood with two curved black horns, the pale skull-like face, the stone boulder pauldron, the thin teal
double triangle sigil behind his head.
1) Idle: the pose of his reference image, one upper hand raised palm open, the staff held upright.
2) Spell wind-up: the body leaning back away from the bottom-right, the staff raised high above his head with both
   upper hands, the two lower arms spread wide, the ectoplasm column bending backward.
3) Spell release: leaning far forward toward the bottom-right, the staff thrust out at arm's length with the crystal
   pointing toward the bottom-right, the raised open hand pushed forward, the lower arms swept back, the sigil tilted.
4) Hurt: thrown backward toward the upper-left, head snapped to the side, the four arms flung outward, the staff held
   loosely, the ectoplasm column twisted.
5) Knocked out: collapsed on the ground, body lying on its side, the four arms limp, the staff and the bell fallen flat
   beside him, the ectoplasm spread flat on the ground like a puddle, the sigil gone.

MIDDLE ROW, Herni: enormous obese ogre, ashen teal-blue skin, curly rust-red hair, one horn, the rusty iron hoop around
his torn belly with the two pale cyan ghost arms reaching out of it, the cleaver in one hand, the iron shackle and chain
with its hook on the other wrist. The ghost arms and the chain are in every pose.
1) Idle: exactly the pose of his reference image, the cleaver held low, the chain hanging to the ground.
2) Chop wind-up: the cleaver lifted high above his head with the blade pointing backward, the belly thrust forward, the
   ghost arms reaching toward the bottom-right, the chain swinging behind him.
3) Chop release: a heavy step forward, the cleaver brought down in front of him toward the bottom-right, almost touching
   the ground, body bent forward, mouth open in a roar.
4) Hurt: rocking backward toward the upper-left, his belly wobbling, the free hand raised to his face, the cleaver held
   low, one foot lifting.
5) Knocked out: sitting slumped on the ground then fallen on his back, belly up, arms spread, the cleaver and the chain
   lying flat on the ground beside him, the ghost arms limp on his belly.

BOTTOM ROW, Slam: tall lean hooded skeleton, small teal eyes, long tattered black cloak, dark iron armor plates with
thin teal cracks, the huge rusty two-handed greatsword.
1) Idle: exactly the pose of his reference image, the greatsword resting on his shoulder.
2) Swing wind-up: feet wide apart, body twisted away from the bottom-right, the greatsword held in both hands and raised
   back over his shoulder, the cloak flaring.
3) Swing release: a long lunge toward the bottom-right, the greatsword swung down and across at full arm's length, the
   blade pointing toward the bottom-right, the cloak swept behind.
4) Hurt: knocked backward toward the upper-left, skull snapped to the side, the greatsword held in one hand and dragging
   on the ground, the other arm flung up.
5) Knocked out: a collapsed heap of bones, armor plates and black cloak lying flat on the ground, the skull on top, the
   greatsword lying flat beside it, the teal eyes dark.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing removed,
and no item borrowed from another row. Same art style as the references: flat 2D vector illustration in a low-poly
faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture,
soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure touches
or overlaps another figure, and nothing crosses into another row or column: not a horn, the staff, the cleaver, the
chain, the greatsword or the cloak. Within a row, all five poses are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. The three characters do not need to share the same scale: size each one so that
its standing poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing cropped
by the edges of the image.

Same camera for all 15 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no spells, no spirits flying, no sparks, no magic bolts, no smoke, no blood splashes, no
motion lines, no speed streaks, no impact stars, no dust, no floating symbols (effects are added later by the game
engine). Keep only what is part of the characters: the teal ectoplasm of Alfred, the ghost arms and drips of Herni's
belly, the small teal eyes and cracks of Slam, the teal crystal and the red gem of the staff.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

---

## 3. Les deux Sprits (invocations d'Alfred)

Les Sprits sont les petits esprits qu'Alfred pose sur le plateau avant qu'ils n'explosent (Sprit errant, Pluie
nécrotique) : un **Sprit de feu** (blesse les ennemis) et un **Sprit d'air** (soigne les alliés). Petits personnages
ronds et mignons, dans le style de la planche des héros. Joindre la planche de l'étape 1.

```bash
python3 scripts/slice-sheet.py <planche> src/assets/fx/sprits sprit-feu sprit-air
```

```text
Character sheet for a fantasy tactics video game: exactly two tiny spirit creatures standing side by side, evenly spaced
with a wide empty gap between them, same scale and same ground line, both entirely visible, nothing cropped, both in a
3/4 view seen from slightly above, turned toward the bottom-right of the image.
Same art style as the attached reference: flat 2D vector illustration in a low-poly faceted style, no outlines, each
material painted with 2 or 3 flat tones separated by hard straight edges, no gradients, no texture, no blur, no glow
halo, soft light from the upper left.

Both spirits share the same body: a small chubby blob-shaped body like a living flame, wider at the bottom, two short
round stubby legs, no arms, two big round dark eyes, no mouth, a few small loose droplets floating around the head;
cute and simple, readable when shrunk to 30 pixels.

Left: the fire Sprit, made of solid flat flame shards in deep red at the bottom, orange in the middle and pale yellow at
the top, its head ending in two or three tall curling flame tongues, small orange droplets around it.
Right: the air Sprit, exactly the same body and pose, made of solid flat shards of pale cyan, white and spectral teal,
its head ending in two or three curling wisps of wind like smoke curls, a few small pale cyan droplets around it.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no frame, no watermark.
```

---

## 4. Explosions des Sprits (effets au sol)

Une planche de **2 effets × 5 images**, comme les planches d'effets de `docs/prompts-personnages.md` (section 7).
Chaque Sprit explose sur 3 × 3 cases. Joindre une image de héros comme référence de style uniquement.

```bash
python3 scripts/fx-sheet.py <planche> 5 sprit-feu sprit-air
```

```text
Visual effects sprite sheet for a fantasy tactics video game: two ground effects, five animation frames each, 10
images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 2:1 aspect ratio. Each row
is one effect. In every row the five columns are the five steps of the same animation, from left to right: 1) the very
start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect
happens on flat ground: its footprint on the ground is always a flat ellipse about twice as wide as it is tall, never
a full round circle seen from the top. Everything that rises goes straight up from that ellipse. In each cell the
ellipse is centred, and its centre is at the same place in the five cells of a row. At its peak the effect fills about
80% of the width of its cell. Same scale in all 10 cells.

Art style: flat faceted shapes with hard clean edges, 2 or 3 tones per color, no transparency, no soft glow, no halo,
no blur: smoke and wisps are solid flat shapes.

ROW 1, fire spirit bursting: colors deep red, orange and pale yellow only.
1) A small chubby flame creature with two big dark eyes, standing at the centre of the ellipse, swelling up.
2) The creature puffed up and cracking, bright yellow flame shards bursting out of the cracks.
3) Peak: a round burst of jagged orange and yellow flame shards as wide as the ellipse, a ring of flame tongues running
   along the rim of the ellipse, small burning droplets flung outward.
4) The burst breaking into separate shreds of flame, a few solid dark grey smoke puffs rising.
5) A scorched ring on the ground with a few orange embers and one small smoke puff.

ROW 2, air spirit bursting into a healing gust: colors pale cyan, white and spectral teal only.
1) A small chubby wisp creature with two big dark eyes, standing at the centre of the ellipse, swelling up.
2) The creature spinning and stretching into a spiral of pale cyan wisps.
3) Peak: a whirlwind of curling white and pale cyan wind ribbons as wide as the ellipse, rising in a spiral, small teal
   droplets and tiny leaf-shaped sparks lifted upward.
4) The ribbons unwinding and rising higher, thinner and fewer.
5) A few small curling wisps and two or three teal droplets left above the ground.

No pink and no violet anywhere in the effects (they would be erased with the background). No character, no floor tile,
no cast shadow.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

---

## 5. Emblème de faction

Même style que les huit emblèmes existants (objet-symbole en cristal facetté, sans cadre). Joindre un emblème existant
(par ex. `src/assets/factions/emblems/devian.png`) comme référence de style.

```bash
python3 scripts/slice-sheet.py <image> src/assets/factions/emblems necro
```

```text
A single faction emblem for a fantasy tactics video game, centered, with a wide empty margin all around.
The emblem is one stylized symbol object made of glossy faceted crystal and bone, hand-painted game art style:
bold readable silhouette, large clean facets with soft painted shading inside each facet, bright light edges and a soft
inner glow, subtle white highlights on the upper facets, light coming from the upper left; vivid saturated colors.

Necro: a bone-white skull carved from faceted crystal, slightly tilted, its eye sockets and a few cracks glowing with
spectral teal light; from the top of the skull rises a curling flame of spectral teal and pale cyan crystal, twisting
like a ghost wisp; two small dark iron chain links hang below the jaw.

No frame, no border, no circle behind it, no base, no text, no letters, no labels, no signature, no watermark.
Readable even when shrunk to 32 pixels.
Background: plain flat solid magenta (#FF00FF), no gradient, no shadow on the background.
```

---

## 6. Décor de faction (écran de sélection, initiative, fiche)

Une illustration **en portrait (9:16)**, comme les décors des autres factions : un paysage sans personnage, au
premier plan sombre, avec une grande lumière au centre. Joindre un décor existant (par ex.
`src/assets/factions/devian.webp`) comme référence de style. Enregistrer en `src/assets/factions/necro.webp`
(ou `.jpg` / `.png`) : le jeu le prend tout seul.

```text
Vertical 9:16 background illustration for a fantasy tactics video game, in exactly the same style as the reference
image: digital painting built from large angular faceted shapes, crisp edges, strong light and shadow, atmospheric
depth, cinematic composition.
Scene: a vast underground necropolis. Towering cavern walls made of stacked skulls and bones, carved gothic burial
niches and broken stone arches; in the distance a huge mausoleum gate guarded by two hooded statues; a beam of pale
spectral teal light falls from a crack high above, lighting thin waterfalls of ghostly teal ectoplasm pouring down the
walls; small ghostly wisps drifting in the air; rusty chains and iron cages hanging from the ceiling; at the bottom, a
path of cracked flagstones leads toward the light, with a tiny lone silhouette for scale.
Palette: deep slate and charcoal, dark violet shadows, bone white, spectral teal and pale cyan light, a few touches of
dull rust.
No characters in the foreground, no creatures, no text, no signature, no watermark, no frame.
```

---

## 7. Icônes des compétences (16 icônes)

Même gabarit que `docs/prompts-icones.md` : joindre la planche d'icônes des Scribs comme **référence de style**.
Les passifs (dont le passif d'armée et le défaut de Slam) ont le fond ardoise et le fin cadre doré.

Fichiers : `alfred-1 … alfred-5`, `herni-1 … herni-5`, `slam-1 … slam-4`, puis les deux traits innés :
`alfred-voileNecrotique` (à copier en `herni-voileNecrotique` et `slam-voileNecrotique`) et `slam-fardeauMaudit`.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/necro alfred-1 alfred-2 alfred-3 alfred-4 alfred-5 herni-1 herni-2 herni-3 herni-4 herni-5 slam-1 slam-2 slam-3 slam-4 alfred-voileNecrotique slam-fardeauMaudit
cp src/assets/icons/necro/alfred-voileNecrotique.png src/assets/icons/necro/herni-voileNecrotique.png
cp src/assets/icons/necro/alfred-voileNecrotique.png src/assets/icons/necro/slam-voileNecrotique.png
```

```text
Game ability icon sheet: exactly 16 square icons arranged in a grid of 5 columns, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Alfred – Pas spectral (passive: teleports instead of walking): a hooded ghostly silhouette vanishing in teal wisps on one side and reappearing on the other; charcoal slate background with a thin gold frame.
2) Alfred – Sprit errant (summons one exploding spirit, fire or air): a small cute flame spirit with two big eyes, half orange fire and half pale cyan wind; dark violet background.
3) Alfred – Téléportation majeure (teleports anywhere, then is stuck): a swirling teal portal ring with a small chain and padlock below it; teal background.
4) Alfred – Marionnette (moves an enemy like a puppet): a skeletal purple hand pulling glowing teal strings tied to a small puppet silhouette; deep indigo background.
5) Alfred – Pluie nécrotique (three spirits fall and explode): three small spirit flames with eyes falling from a dark cloud, two orange and one pale cyan; deep crimson background.
6) Herni – Grognement (passive: tougher after attacking): a roaring ogre face with tusks in front of a cracked iron shield; charcoal slate background with a thin gold frame.
7) Herni – Croc de chaîne (pulls an enemy into contact): a heavy iron chain ending in a big hook, curling back with motion arcs; deep indigo background.
8) Herni – Ventre spectral (pulls all nearby enemies closer and slows them): a round iron hoop with two ghostly cyan clawed arms reaching out of it; deep indigo background.
9) Herni – Hachoir (heavy chop, bonus damage on criticals): a huge rusty serrated butcher cleaver chopping down; deep crimson background.
10) Herni – Festin d'âmes (ignores armor, heals on a kill): a cleaver splitting a helmet in two, a small teal soul wisp rising from it; deep crimson background.
11) Slam – Fracas (passive: a critical hit immobilizes enemies around the target): a greatsword planted in the ground with a square shockwave of cracks and small chains around it; charcoal slate background with a thin gold frame.
12) Slam – Ruée (dashes to an enemy and strikes): a hooded skull rushing forward with a greatsword, long speed streaks behind; teal background.
13) Slam – Tourbillon rouillé (strikes every adjacent enemy): a rusty greatsword spinning in a full circle; deep crimson background.
14) Slam – Exécution (huge blow, criticals on 5+): a greatsword falling like an executioner's blade above a cracked skull, a small glowing six-sided die face; deep crimson background.
15) Necro faction passive – Voile nécrotique (may ignore enemy magic on a 5+): a pale teal spectral veil shielding a skull from a violet magic bolt that breaks against it; charcoal slate background with a thin gold frame.
16) Slam – Fardeau maudit (drawback: a critical hit against him makes his team lose an orb): a glowing orb cracking and falling apart, a broken chain around it; charcoal slate background with a thin gold frame.
```

---

## 8. Arène : l'Ossuaire des âmes (`necro`)

Tracé (`src/engine/maps.js`) : déploiement **bord**, un **mausolée** au centre (2 × 2 cases), deux paires de
**pierres tombales**, deux **gibets** à cage, soit 10 cases bloquantes. Tuile animée : **âmes** qui s'échappent de
dalles fissurées (4 cases). Ambiance dessinée par le jeu : particules sarcelle qui montent et nappe de brume spectrale.

Pour essayer l'arène : `http://localhost:5173/?arene=necro`.

### 8.1 Planche de tuiles

Joindre le décor de faction (étape 6) comme référence de style et de couleurs.

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/necro floor-1 floor-2 floor-3 tombe gibet mausolee decor-ossements decor-bougies
```

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same style, palette and mood as the
reference background image: stylized illustration built from faceted shapes with crisp edges, chunky readable shapes,
gentle highlights, soft light from the upper left; consistent scale and camera angle.
Palette: dark slate and charcoal stone, bone white, dull rusty iron, dark violet shadows, spectral teal glow.
Image format: landscape with a 3:2 aspect ratio. All assets are separate, evenly spaced in a clean grid with generous
empty space between them, nothing overlapping.

Row 1, three floor tiles, each a thin square slab in true 2:1 isometric projection (the top face is a diamond exactly
twice as wide as it is tall; the two front side faces show a thin edge, about one tenth of the tile width), all three
exactly the same size and orientation so they tile seamlessly together:
1) cracked dark grey flagstones with small bone fragments wedged in the joints,
2) dark earth with patches of dead grey moss and a faint teal glow seeping from a crack,
3) plain dusty dark slate ground, worn smooth.

Row 2, 3 obstacles, each standing on an area the size of one floor tile unless stated otherwise, same
isometric angle, with no floor tile under them:
4) a weathered leaning stone tombstone with a carved skull and moss at its foot, about one and a half tiles tall,
5) a wooden gibbet post with a hanging iron cage holding an old skeleton, a rusty chain, about two tiles tall,
6) a small gothic stone mausoleum with pillars, a pointed roof topped by a hooded statue and a sealed iron door leaking
   a thin spectral teal light; this one is drawn twice as wide as the others (its base covers a square of 2 by 2 tiles)
   and about three tiles tall.

Row 3, 2 small ground decorations, each much smaller than a floor tile:
7) a few scattered bones and a small skull lying on the ground,
8) a cluster of three melted candles with tiny teal flames.

On a plain flat solid magenta (#FF00FF) background, no ground plane around the assets, no cast shadows on the background,
no text, no labels, no numbers, no signature, no watermark, no frame.
```

### 8.2 Tuile animée : les âmes

Joindre la planche de l'étape 8.1.

```bash
python3 scripts/fx-sheet.py --tuiles necro <planche> 5 anim-ames
```

```text
Animation sprite sheet for a fantasy tactics board game: 1 small animated ground detail, five animation frames each, in
exactly the same style and palette as the reference asset sheet: faceted shapes with crisp edges, chunky readable
shapes, gentle highlights, soft light from the upper left.

Layout: a strict grid of 1 row and 5 columns of equal cells. Image format: landscape. The five columns are the five
steps of the same animation, from left to right; it plays in a loop, so frame 5 leads back into frame 1.

Camera: the same 3/4 view from above as an isometric game board. The detail lies on flat ground and is small, about
half as wide as a floor tile; a round shape on the ground is drawn as a flat ellipse twice as wide as it is tall. The
detail is drawn at exactly the same place, the same size and the same angle in the five cells: only what is described
changes from one frame to the next. Do not draw any floor tile under it.

A small cracked grave slab lying flat on the ground, with a pale spectral teal soul escaping from the crack:
1) The slab, a small teal wisp just peeking out of the crack.
2) The wisp rising, curling like a small flame with two tiny dark eyes.
3) The wisp at its highest, tall and thin, a few small teal droplets around it.
4) The wisp thinning and bending, breaking into two small curls.
5) Only a tiny teal curl above the crack.

Opaque shapes with clean edges: no soft glow, no halo, no blur, no transparency. No character, no scenery, no cast
shadow. Wide empty gaps between the cells; nothing touches or crosses into another cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

### 8.3 Plateau peint d'un seul tenant

Gabarit : `docs/gabarits/plateau-necro.png` (déjà généré) · légende : **bleu** = pierres tombales, **vert** = gibets,
**blanc** = mausolée (2 × 2), **orange** = âmes animées. Joindre le gabarit (et la planche de tuiles en référence).

```bash
python3 scripts/plateau-sheet.py <image> necro
```

```text
Use the attached template image as an exact layout guide: repaint it as a finished game board, keeping its geometry
exactly — same image size, same position and outline of the board, same isometric angle (the template grid only shows
where things go: do not paint it), same thickness edge and the same overall shape of the rock mass below. Keep the pure
magenta (#FF00FF) background everywhere outside the board and the rock, flat and untouched, with no shadow, glow, smoke
or sparks on it.

Subject: a floating island arena, an ancient haunted ossuary graveyard, seen from above at the template's isometric angle.
The flat top surface is one continuous natural ground: NO tiles, NO flagstones, NO bricks, NO square pattern and NO grid
lines at all (the game draws its own grid on top). It is dark packed earth and grey dust, cracked in places, with dead
grey moss, small bone fragments half buried, a few fallen leaves, and a faint spectral teal glow seeping from some cracks.
The whole top must stay flat and clearly walkable, evenly lit, with no tall objects, nothing standing up, no characters on it.

Colored cells of the template are instructions, not colors to keep:
- blue cells: plain ground with a low flat stone base and a little moss (a tombstone will be added on top later);
- green cells: plain ground with a square of trampled earth and a broken bone (a gibbet will be added later);
- the four white cells together: one single low, flat square stone plinth covering all four, with worn steps, flush with the ground (a mausoleum will stand on it);
- orange cells: a small cracked grave slab set flat in the ground, a thin teal light in the crack, centered in the cell;
- grey checker cells: plain ground (the checker only shows where the cells are; do not paint it).
No color of the template must remain visible.

The board edge is a thick band of dark slate rock with a row of half-buried skulls. Below it, the rock mass is a jagged
inverted mountain of dark slate and charcoal rock, carved with catacomb niches full of skulls and bones, dead tree roots
dangling, rusty chains with an iron lantern holding a teal flame, a thin waterfall of solid spectral teal ectoplasm
pouring from a crack, a few small floating rock shards around it.

Style: high quality stylized 3D game art like a polished tactics game, low-poly sculpted look with crisp edges,
cold moonlight from the upper left and a spectral teal glow from below, soft shadows, readable at small size, no text,
no letters, no grid overlay, no frame, no characters.
```

### 8.4 Vue opposée (facultatif)

Gabarit : `docs/gabarits/plateau-necro-180.png` (déjà généré). Joindre **ce gabarit** et **le plateau de face**
(`src/assets/tiles/necro/plateau.png`), puis coller le bloc ci-dessous **suivi du prompt 8.3** :

```bash
python3 scripts/plateau-sheet.py --180 <image> necro
```

```text
This is the SAME floating island arena as the second attached image, now seen from the opposite corner (the camera
walked around to the other side): repaint it on the attached template, which gives the exact geometry and where each
marked cell is from this new point of view. Keep exactly the same materials, colors, ground texture and style as the
reference image, so both views clearly show the same place; light still comes from the upper left of the image.
The two side faces of the thickness and the rock mass below are the two OTHER sides of the island (not visible on the
reference): paint them in the same style, with new but matching details (roots, cracks, waterfalls, crystals…).
```
