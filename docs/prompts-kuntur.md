# Kuntur, le condor des Scribs — fiche proposée et prompt d'illustration

Kuntur serait le huitième Scribs et leur **premier tank**. Les Scribs sont de petits oiseaux frêles : lui est un
**condor des Andes**, le géant de la tribu, qui protège les siens en ouvrant ses ailes. Son nom vient du mot quechua
pour « condor ».

Rien de cette page n'est dans le jeu : c'est une proposition à valider.

## 1. Fiche <a id="fiche"></a>

*Condor massif au cou nu et rose, masque d'os fendu sur les yeux. Il ne chante pas : il siffle et il souffle. Il se
place devant les siens, ailes ouvertes, et se nourrit de ce qui reste des combats.*

PV 20 · ARMURE 0 · DEF 4 · MOUV 7 · ATT 3 · CAC 2 · pas de tir, pas de portée. Rôle : Tank.

| Compétence | Coût | Effet |
|---|---|---|
| Grande envergure | 2 PE | Kuntur ouvre ses ailes vers un côté de son choix, jusqu'au début de sa prochaine activation. Les alliés dans la zone de **3 cases de large sur 2 de profondeur** derrière lui sont **couverts** : quand un tir ou une attaque de magie à distance vise l'un d'eux, lancez 1 dé. Sur **3+**, c'est Kuntur qui subit l'attaque à sa place, et elle est lancée avec **la moitié de ses dés**, arrondie au supérieur (5 dés → 3). Sur 1 ou 2, l'allié la subit normalement. La posture cesse si Kuntur se déplace ou est déplacé. |
| Rempart de plumes | Passif | Quand un ennemi attaque au corps à corps un allié situé à **3 cases** ou moins de Kuntur, avant le jet de dés, son joueur choisit si Kuntur **intercepte** (oui ou non, comme les Pattes collantes de Shinzu). S'il intercepte : Kuntur bondit sur la case de l'allié, l'envoie sur une case libre de son choix à **3 cases** ou moins de là, et **subit l'attaque** à sa place. **Une fois par tour** : refuser ne dépense pas le Rempart, on peut le garder pour une attaque suivante. |
| Curée | 2 PE | Kuntur picore un ennemi **au contact** (1 case). Lancez 3 dés : chaque **4 ou 5** lui rend **1 PV**, chaque **6** lui rend **2 PV** (6 PV au plus, sans dépasser ses PV de départ). L'ennemi ne perd pas de PV. |
| Sifflement du condor | Rang I · 3 PE | Tous les ennemis à **4 cases** ou moins de Kuntur, diagonales comprises, subissent **-3 ARMURE** jusqu'à la fin du tour de jeu. |
| Cycle de l'oiseau | Passif d'armée | Voir ci-dessous : commun à tous les Scribs. |

**Ce que tu as fixé** : PV 20, DEF 4, MOUV 7, ATT 3, allonge 2, ni tir ni portée ; la zone de 3 × 2, le 3+ et les dés
divisés par deux ; l'interception en passif, à 3 cases, avec l'allié renvoyé à 3 cases, une fois par tour et au choix du joueur ; le
Sifflement sur 4 cases, diagonales comprises ; les 3 dés de la Curée, 4+ et 6.

**Ce que j'ai fixé et que tu peux changer** :

- **ARMURE 0** : la Garde du nid lui en donne 1 un tour sur quatre.
- **Les coûts** : 2 PE pour Grande envergure et pour la Curée, 3 PE pour le Sifflement.
- **Le Sifflement** : en compétence de rang I (le -3 ARMURE pour 3 PE, le temps du tour, vient de toi). Le condor est presque muet,
  il siffle et souffle : d'où « Sifflement » plutôt que « Cri ».
- **Grande envergure est une posture** qu'on active, avec un côté choisi. Le jeu n'a pas de « dos » pour les héros :
  sans côté choisi, on ne saurait pas où est « derrière lui ». L'autre lecture possible serait un passif permanent où
  « derrière » veut dire « du côté opposé au tireur » ; c'est plus fort et plus difficile à lire sur le plateau.
- **Le 3+ se lance une fois par attaque**, et l'attaque n'est réduite que si Kuntur la prend. S'il rate, l'allié subit
  l'attaque entière.
- **Rempart de plumes** : l'allié renvoyé part sans subir l'engagement, et Kuntur aussi.
- **La Curée ne blesse pas** l'ennemi : tu n'as parlé que du soin.
- **Les noms.** « Charognard » est déjà le passif de Maboa, d'où « Curée ».

**À coder** (rien de tout cela n'existe dans le moteur) :

- une posture orientée, avec sa zone affichée au sol, et le détournement d'un tir vers un autre héros ;
- la question « Kuntur intercepte ? » avant le jet de dés, sur le modèle des Pattes collantes de Shinzu, puis le
  choix de la case où envoyer l'allié ; et la décision de l'IA ;
- la Curée (un jet de dés qui soigne), le Sifflement et le cycle d'armée.

## 2. Cycle de l'oiseau, passif d'armée des Scribs <a id="cycle"></a>

Comme la lune des Kosmo : une phase par tour de jeu, toujours dans le même ordre, pour tous les Scribs en vie.

| Tour | Phase | Effet |
|---|---|---|
| 1, 5, 9… | Grande envolée | **+1 MOUV** pour chaque Scribs. |
| 2, 6, 10… | Ponte | Au début du tour, chaque Scribs récupère **1 PV**. |
| 3, 7, 11… | Garde du nid | **+1 ARMURE** pour chaque Scribs. |
| 4, 8, 12… | Naissance | **+1 dé** à la première attaque de chaque Scribs ce tour (corps à corps, tir ou magie). |

Pourquoi cet ordre : l'envolée du premier tour aide une armée frêle à prendre ses positions ; la ponte et la garde du
nid tombent au moment où les combats commencent ; la naissance est le tour où les Scribs frappent.

Deux noms changés par rapport à ton idée, pour éviter des doublons : « Migration » est déjà une compétence de Kujom
(et la « grande migration » est l'événement de la Savane), « Éclosion » est maintenant un événement de la Ruche
d'ambre. D'où « Grande envolée » et « Naissance ».

## 3. Image du héros <a id="image"></a>

Joindre, dans cet ordre :

1. [oka-se.png](../src/assets/heroes/scribs/oka-se.png) : « use this image only as a reference for the art style and
   the faction look, not for the character ».
2. Ta photo du condor ailes ouvertes : « reference for the wings: black with a wide white band, long separated
   finger-like feathers at the tips ».
3. Ta photo de la tête du condor : « reference for the head: the bare skin, its pink and yellow colors, the white
   ruff, the pale hooked beak and the comb ».

Taille voulue : **le plus grand des Scribs**, une tête de plus qu'Oka et deux fois plus large.

Fond magenta comme les autres héros. Le cou de Kuntur est rose : la planche se découpe **sans** `--sans-rose`, comme
celle de Maboa, et le prompt demande un rose saumon terne, loin du magenta du fond.

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/scribs kuntur-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the first attached reference): flat 2D vector illustration in a low-poly
faceted style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no
line art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone,
a darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork,
no glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon
proportions, a simple bold readable silhouette with few large shapes; feathers drawn as jagged triangular shards;
eyes as bright flat shapes; muted slightly desaturated palette for the body and the cloth.

Faction look (Scribs, voodoo tribe of bird scribes): clawed bird hands and feet, tattered charcoal and faded burgundy
cloth, round bone medallion belts, two or three old yellowed parchment scrolls covered with tiny dark scribbled
glyphs tied to the belt. The other Scribs are small and frail; this one is the giant of the tribe.

Kuntur, the Andean condor, guardian of the tribe: a huge, heavy, humanoid Andean condor standing upright on his two
legs like a man, much taller and twice as wide as the attached style reference. Aggressive, powerful stance: legs
wide apart and bent, chest pushed forward, head lowered between the shoulders, glaring at the viewer, ready to
charge. A thick barrel chest and broad shoulders covered with jet black feathers.
His arms are his wings: two enormous wings held half open and low on both sides of his body, like a living wall,
black with a wide band of white feathers along the middle of each wing, ending in long separated black feathers
spread like fingers (as in the attached wing reference). The wings are much wider than his body but stay entirely
inside the image.
Head and neck completely bare, with no feathers (as in the attached head reference): wrinkled skin in dull salmon
pink on the neck, turning ochre yellow on the cheeks and throat; a dark grey fleshy comb on top of the head; a big
hooked beak, pale ivory at the tip and dark at the base; small fierce eyes with a red-brown iris, each surrounded by
a ring of bare skin in deep crimson rose. At the base of the neck, a thick collar of fluffy pure white down, like a
ruff, very visible.
He wears a broken bone mask, like a bandit mask: a cracked piece of pale bone across the eyes and the forehead only,
with two rough eye holes, a large piece broken off on one side and a long crack running through it, tied behind the
head with a dark cord. The mask is small: it leaves the beak, the comb, the pink and yellow neck, the crimson skin
around the eyes and the white ruff fully visible.
A tattered charcoal and faded burgundy loincloth with a long torn front panel, a wide belt with a large round bone
medallion, two yellowed parchment scrolls and a few small bones tied to it; strips of burgundy cloth wrapped around
the upper legs. Thick scaly grey bird legs with very large feet and long dark talons planted on the ground.
The salmon pink and ochre yellow of the neck and the pure white of the ruff and wing bands are his accents;
everything else stays black, charcoal and muted. The pink is a dull salmon skin tone, never magenta.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no logo, no signature, no watermark, no frame.
```

L'image est installée : [kuntur-se.png](../src/assets/heroes/scribs/kuntur-se.png).

## 4. Poses de combat (5 poses) <a id="poses"></a>

Joindre à chaque planche de cette page : [kuntur-se.png](../src/assets/heroes/scribs/kuntur-se.png), jamais une
planche de faction. Son cou est rose : toutes ses planches se découpent **sans** `--sans-rose`.

```bash
python3 scripts/pose-sheet.py <planche> scribs kuntur
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Kuntur, a huge, heavy humanoid Andean condor standing upright on two legs, legs wide apart and bent, chest pushed
forward, head lowered between the shoulders. Jet black and charcoal feathers all over the body. His arms are his
wings: two enormous wings, black with a wide jagged band of white feathers across the middle of each wing, ending in
long separated black feathers like fingers. Head and neck completely bare: wrinkled dull salmon pink skin, an ochre
yellow throat, a dark grey two-lobed fleshy comb on top of the head, small red eyes, a grey hooked beak with a pale
ivory tip. A cracked pale bone mask over the eyes and forehead only, tied behind the head with a dark cord. A very
thick collar of pure white down around the base of the neck. A brown rope belt with a large round bone medallion
shaped like a spoked wheel, two yellowed parchment scrolls and a few small bones hanging from it; a torn burgundy
loincloth with a long front panel; burgundy cloth wraps around the upper legs; thick grey scaly bird legs with very
large feet and long dark talons. He carries no weapon.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: he rears up, chest high, his right wing drawn far back and raised like an arm about to slap, his
   head pulled back, beak half open, one foot lifted with the talons spread.
3) Attack release: he lunges toward the bottom-right, the right wing swung forward in a wide heavy sweep, its long
   finger feathers leading like a blade, his head thrust forward and his beak stabbing down, his weight on the front
   foot.
4) Hurt: pushed half a step backward toward the upper-left, his head turned away and one eye shut, both wings pulled
   in tight against his chest like a shield, a few loose black feathers detached from the body.
5) Knocked out: collapsed on his chest and side, his wings spread flat on the ground on both sides, his bare neck
   stretched out, his eyes closed behind the mask, his talons limp.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same mask, same body
proportions, same outfit, same colors, same wings and accessories as the reference, nothing added, nothing removed;
same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even a wing feather.
The wings are very wide: keep them closer to the body in poses 1, 2 and 4 so that each figure stays inside its own
space. All five poses drawn at exactly the same scale, resting on the same invisible horizontal ground line, the
standing poses filling most of the height of the image. Every figure entirely visible, with a margin, nothing cropped
by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no blood splashes, no motion lines, no speed streaks, no impact stars, no dust, no floating
symbols (effects are added later by the game engine).

The pink of the neck is a dull salmon skin tone, never magenta. On a plain flat solid magenta (#FF00FF) background:
no floor, no ground line drawn, no cast shadow, no contact shadow, no scenery, no text, no labels, no numbers, no
frame, no watermark.
```

## 5. Animation de sélection (5 images) <a id="selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> scribs kuntur --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Kuntur, a huge, heavy humanoid Andean condor standing upright on two legs, legs wide apart and bent, chest pushed
forward, head lowered between the shoulders. Jet black and charcoal feathers all over the body. His arms are his
wings: two enormous wings, black with a wide jagged band of white feathers across the middle of each wing, ending in
long separated black feathers like fingers. Head and neck completely bare: wrinkled dull salmon pink skin, an ochre
yellow throat, a dark grey two-lobed fleshy comb on top of the head, small red eyes, a grey hooked beak with a pale
ivory tip. A cracked pale bone mask over the eyes and forehead only, tied behind the head with a dark cord. A very
thick collar of pure white down around the base of the neck. A brown rope belt with a large round bone medallion
shaped like a spoked wheel, two yellowed parchment scrolls and a few small bones hanging from it; a torn burgundy
loincloth with a long front panel; burgundy cloth wraps around the upper legs; thick grey scaly bird legs with very
large feet and long dark talons. He carries no weapon. Draw this same character five times, as the five keyframes of a short "wings wide open" animation, from left
to right:
1) Exactly the pose of the reference image, unchanged.
2) He crouches lower and folds both wings tight in front of his chest, his head tucked down into the white ruff.
3) Climax: he rises to his full height and throws both wings wide open and upward, at their full span, the white
   bands fully visible, his neck stretched up, his beak wide open toward the sky in a silent hiss.
4) The wings come halfway down, still open, his head lowering again, his eyes fixed on the viewer.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same mask, same body
proportions and size, same outfit, same colors, same wings and accessories as the attached reference, nothing added,
nothing removed; same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left. Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot.

Layout: the five poses in a single horizontal row, evenly spaced, with very wide empty gaps between them so that
nothing touches or overlaps, not even a wing feather at full span; all five drawn at exactly the same scale; all of
them resting on the same invisible horizontal ground line; every pose entirely visible, nothing cropped by the edges
of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above, the character always
turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no dust, no floating symbols (effects are
added later by the game engine).

The pink of the neck is a dull salmon skin tone, never magenta. On a plain flat solid magenta (#FF00FF) background:
no floor, no ground line drawn, no cast shadow, no scenery, no text, no labels, no numbers, no frame, no watermark.
Image format 3:1, highest resolution available.
```

## 6. Compétences (4 lignes × 5 colonnes) <a id="competences"></a>

Ordre des lignes : Rempart de plumes · Grande envergure · Curée · Sifflement du condor. Le Cycle de l'oiseau, commun
aux Scribs, n'a pas d'animation.

```bash
python3 scripts/skill-sheet.py <planche> scribs "kuntur:Rempart de plumes" "kuntur:Grande envergure" "kuntur:Curée" "kuntur:Sifflement du condor"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Kuntur, using his four skills, one
skill per row, five frames per skill, 20 figures in total. The attached image is the exact reference for the
character in every frame.

Kuntur, a huge, heavy humanoid Andean condor standing upright on two legs, legs wide apart and bent, chest pushed
forward, head lowered between the shoulders. Jet black and charcoal feathers all over the body. His arms are his
wings: two enormous wings, black with a wide jagged band of white feathers across the middle of each wing, ending in
long separated black feathers like fingers. Head and neck completely bare: wrinkled dull salmon pink skin, an ochre
yellow throat, a dark grey two-lobed fleshy comb on top of the head, small red eyes, a grey hooked beak with a pale
ivory tip. A cracked pale bone mask over the eyes and forehead only, tied behind the head with a dark cord. A very
thick collar of pure white down around the base of the neck. A brown rope belt with a large round bone medallion
shaped like a spoked wheel, two yellowed parchment scrolls and a few small bones hanging from it; a torn burgundy
loincloth with a long front panel; burgundy cloth wraps around the upper legs; thick grey scaly bird legs with very
large feet and long dark talons. He carries no weapon. He is massive, silent and protective in every frame.

ROW 1, skill "Rampart of feathers": he leaps onto an ally's square and takes the blow in its place.
1) Idle pose of the reference.
2) He crouches very low, wings half open behind him, talons gripping the ground, eyes fixed toward the bottom-right.
3) Peak: he is in the air in a long low leap toward the bottom-right, both feet off the ground, wings stretched
   backward, talons forward, a few loose black feathers behind him.
4) He lands heavily, knees bent, and slams both wings shut in front of his body like two overlapping shields, his
   head hidden behind them, the white bands forming a wall.
5) He stands firm behind his crossed wings, one eye glaring over the top of them, two black feathers on the ground.

ROW 2, skill "Great wingspan": he opens his wings to shelter the allies behind him from arrows and spells.
1) Idle pose of the reference.
2) He plants both feet wide and raises both wings halfway, his head lowered.
3) Peak: both wings fully open at their widest span, held like a wall on each side of his body, every finger feather
   spread, the white bands fully visible, his chest pushed forward.
4) Same open stance; three small pale arrow shards and two pale spark shards bounce off the outer edge of one wing.
5) He holds the open stance, calm, the wings slightly lowered but still open.

ROW 3, skill "Feeding": he pecks at an enemy next to him and heals himself.
1) Idle pose of the reference.
2) He leans forward toward the bottom-right, neck stretched out, beak open, one wing raised for balance.
3) Peak: his head snaps down and forward, the beak stabbing and tearing; a few small dark red faceted shards fly
   from the tip of the beak.
4) He throws his head back and swallows, neck stretched upward, a red shard in his beak; three small bright green
   faceted cross shapes rise along his chest.
5) Idle pose, his chest swollen, one small green cross shape fading above his shoulder.

ROW 4, skill "Hiss of the condor": a harsh hiss that strips the armor of every enemy around him.
1) Idle pose of the reference.
2) He pulls his head back and swells his chest and his white ruff, wings pressed against his sides.
3) Peak: he thrusts his head forward, beak wide open, wings snapped half open; three large concentric arcs of pale
   grey faceted shards spread from his beak, with small broken pieces of grey armor plate flying off at their edge.
4) The arcs have widened and thinned into scattered grey shards, his beak still open, his neck stretched.
5) Idle pose, his beak closing, two small grey shards falling in front of him.

Rules for the whole sheet. It must be exactly the same character in all 20 frames: same head, same mask, same body
proportions and size, same outfit, same colors, same wings and accessories as the attached reference image, nothing
added, nothing removed; same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left.

The skill effects ARE drawn, in the same faceted style: every feather, shard, arc or cross is a solid opaque faceted
shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no transparency, no
gradient. The effects stay attached to the character and never reach into another cell. Never use pink, magenta,
violet or purple in the effects; the only pink in the image is the dull salmon skin of his neck.

Layout: a strict grid of 4 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio,
highest resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the
five moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm.

Spacing: very wide empty magenta gaps between the columns and a wide empty magenta band between the rows. The wings
are very wide: size the character so that even with both wings fully open (row 2) no feather touches another cell.
The character is drawn at exactly the same scale in all 20 frames, and within a row the five frames rest on the same
invisible horizontal ground line (except the airborne frame of row 1). Every figure entirely visible with a margin,
nothing cropped by the edges of the image.

Same camera for all 20 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 7. Icônes des compétences (4 icônes) <a id="icones"></a>

Joindre deux icônes Scribs existantes comme référence de style (par exemple
[oka-2.png](../src/assets/icons/scribs/oka-2.png) et [maboa-3.png](../src/assets/icons/scribs/maboa-3.png)).
Les quatre icônes sont ses compétences, dans l'ordre du jeu.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/scribs kuntur-1 kuntur-2 kuntur-3 kuntur-4
```

```bash
sips -Z 160 src/assets/icons/scribs/kuntur-*.png
```

```text
Game ability icon sheet: exactly 4 square icons arranged in a grid of 2 columns and 2 rows, read left to right and
top to bottom, all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.
Image format: square 1:1.

Icon style, identical for every icon (same as the attached icons): modern flat vector game UI icon, a square with a
solid rich colored background (the color given for each icon) with a very subtle radial lighter glow behind the
symbol and a slight darker vignette at the edges; one single bold, simple, centered symbol with a strong readable
silhouette that clearly shows what the ability does; flat shapes with 2 or 3 tones and crisp edges; light, bright
symbol on a darker background; readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no
border except where a thin gold frame is asked. Icon backgrounds are rich mid-tone colors, never pure black.

Shared palette for this sheet (a giant Andean condor, guardian of a tribe of bird scribes): jet black feathers with
a wide white band, a pure white down ruff, a bare salmon pink neck with an ochre yellow throat, a pale cracked bone
mask, faded burgundy cloth.

1) Kuntur – Rempart de plumes (passive: he leaps in front of an ally attacked in melee and takes the blow instead):
   two large black and white condor wings crossed like two overlapping shields, a notched sword blade stopped against
   them, and a small pale silhouette of a little bird sheltered behind; charcoal slate background with a thin gold
   frame.
2) Kuntur – Grande envergure (he opens his wings; arrows and spells aimed at the allies behind him hit him instead,
   with half their strength): a condor seen from the front with both wings fully spread wide, black with white bands,
   and three pale arrows breaking against the wings; deep teal background.
3) Kuntur – Curée (he pecks an enemy next to him and heals himself): the bare salmon pink head of a condor in
   profile with its white ruff and bone mask, the hooked beak tearing a dark red strip, and a bright green cross
   beside it; dark olive green background.
4) Kuntur – Sifflement du condor (a harsh hiss that strips the armor of all enemies around him): the head of a
   condor seen in profile, beak wide open, three bold pale arcs spreading from the beak and a grey armor plate
   cracking in two in front of them; dark burgundy background.
```

## 8. Icônes du Cycle de l'oiseau (5 icônes) <a id="cycle-icones"></a>

Le passif d'armée et ses quatre phases. Joindre les mêmes icônes Scribs comme référence de style.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/scribs cycle-de-l-oiseau cycle-envolee cycle-ponte cycle-nid cycle-naissance
```

```bash
sips -Z 160 src/assets/icons/scribs/cycle-*.png
```

```text
Game ability icon sheet: exactly 5 square icons in one single horizontal row, read left to right, all the same size,
separated by wide pure black (#000000) gutters, nothing touching or overlapping. Image format: wide landscape 5:1.

Icon style, identical for every icon (same as the attached icons): modern flat vector game UI icon, a square with a
solid rich colored background with a very subtle radial lighter glow behind the symbol and a slight darker vignette
at the edges; one single bold, simple, centered symbol with a strong readable silhouette; flat shapes with 2 or 3
tones and crisp edges; light, bright symbol on a darker background; readable even when shrunk to 48 pixels; no text,
no letters, no numbers, no words. Every icon has a charcoal slate background and a thin gold frame: they are the
four phases of one same passive ability, the life cycle of a bird, and they must look like one family. Symbols in
pale bone, parchment yellow and faded burgundy, with one small bright accent each.

1) Cycle de l'oiseau (the passive itself: the cycle turns, one phase per game turn): a ring made of four curved
   feathers chasing each other in a circle, with a small pale egg in the middle.
2) Grande envolée (phase 1: every bird moves faster): three small bird silhouettes flying in a V formation toward
   the upper right, with two speed lines behind them; accent: pale sky blue.
3) Ponte (phase 2: every bird recovers 1 health): one large pale egg lying in a small nest of twigs, with a small
   bright green cross above it; accent: bright green.
4) Garde du nid (phase 3: every bird gains 1 armor): a nest with two eggs sheltered under a wide open bird wing
   curved over it like a shield; accent: steel grey.
5) Naissance (phase 4: one more die on each bird's first attack): a cracked egg with a small sharp beak bursting out
   of it, and pieces of shell flying; accent: ember orange.
```
