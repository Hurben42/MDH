# Prompts de Grim, le voyant des Dévian

Grim est le septième Dévian : un **sorcier colossal à la couronne de bois de cerf**, un œil rouge qui voit l'avenir,
un œil noir qui voit le passé, Mage. Sa fiche (Aveugle au présent, Œil d'Urd, Œil de Skuld, Déjà-vu, Cercle des Nornes)
et son image sont dans le jeu. Restent à générer : ses poses de combat, son animation de sélection, ses animations de
compétence et ses icônes.

Slug des fichiers : `devian/grim`. Taille voulue : **aussi large et massif que Hönur**, sans armure.

À joindre, dans cet ordre, en reprenant les phrases entre guillemets :

1. Ton dessin du sorcier aux bois de cerf : « main reference for the character: keep his design, face, beard, antler
   crown, robe, fur and patterns; redraw him full body in the art style described below, without the glowing circle
   behind him ».
2. [honur-se.png](../src/assets/heroes/devian/honur-se.png) et
   [frigg-se.png](../src/assets/heroes/devian/frigg-se.png) : « reference for the art style, the build and the
   faction look, not to copy these characters ».

Fond magenta, comme pour les autres héros : aucun Dévian ne porte de rose. Le cercle de runes du dessin n'est pas dans
l'image du héros : il servira à l'animation de sa compétence de rang III.

## 1. Grim — Dévian, Mage <a id="grim"></a>

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/devian grim-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached style references): flat 2D vector illustration in a low-poly
faceted style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no
line art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone,
a darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork,
no glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon
proportions, a simple bold readable silhouette with few large shapes; fur and hair drawn as jagged triangular shards;
eyes as bright flat shapes; muted slightly desaturated palette, plus one saturated accent.

Faction look (Devian, frozen north): big northern people, huge fur mantles drawn as big jagged shards, brown leather,
dark teal and slate blue cloth; pale blue ice shards and a little white snow; icy cyan runes as the saturated accent.

Grim, the seer who reads the past and the future but cannot see the present: follow the attached main reference
closely, feature for feature. A colossal old sorcerer, as wide and massive as the biggest warriors of his people:
enormous sloping shoulders, a huge barrel chest, a small head sunk between the shoulders, thick arms. He wears no
armor and carries no weapon and no staff. He stands still and upright, calm and solemn, arms hanging slightly away
from his body, hands open.
His head: pale grey-blue skin, a hood-like grey cap fitted tightly on the skull, a long narrow face almost hidden by
a very long, straight, pale grey beard that falls to the middle of his chest, and a very long white moustache
hanging in two thick strands on each side of the beard, down to his collar; big bushy white eyebrows swept outward
like wings. His eyes are the key feature: his right eye is a small, bright, glowing red eye (the future); his left
eye is completely black, a flat black disc with no light in it, like an empty socket (the past). A frowning, severe
look.
On his head, a crown of two large white stag antlers, tall and branching, bone white with pale grey shadows, rising
high above his head and attached to a narrow headband.
His clothes: a huge, heavy, floor-length sorcerer's robe in slate blue-grey and near-black, falling straight to the
ground and hiding his feet, covered with wide embroidered bands of Norse patterns: interlaced knotwork, braids,
triangles and rows of small angular runes in pale grey and icy cyan, running along the collar, down the front
opening, around the sleeves and along the hem. A wide yoke-shaped collar of dark embroidered cloth resting on his
shoulders, edged with a very thick ruff of white fur across his chest and shoulders. A row of long white and grey
feathers hanging from the collar on each side of his chest. A round dark medallion on his chest, hanging from the
collar, with a small symbol of three interlocked triangles in icy cyan. Thick bands of white fur around his upper
arms, and big dark gloves with long white fur showing at the cuffs.

Isolated on a plain flat solid magenta (#FF00FF) background: no glowing circle, no runes in the air, no aura behind
him, no floor, no ground line drawn, no cast shadow, no contact shadow, no scenery, no text, no labels, no names, no
logo, no signature, no watermark, no frame.
```

## 2. Poses de combat (5 poses) <a id="poses"></a>

Joindre à chaque planche de cette page : [grim-se.png](../src/assets/heroes/devian/grim-se.png), jamais une planche
de faction. Grim n'a pas d'arme : au corps à corps, il frappe **avec sa couronne de bois de cerf**.

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> devian grim
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Grim, a colossal old seer, as wide and massive as a bear, with no armor and no weapon: a small grey-skinned head
sunk between enormous shoulders, a very long straight pale grey beard and a long white moustache in two thick
strands, big bushy white eyebrows swept outward like wings; his right eye is a small bright glowing red eye, his left
eye is a flat black disc with no light in it. A crown of two tall branching bone-white stag antlers on a narrow
headband marked with small cyan triangles. A huge mantle of thick white fur over his shoulders and back, thick white
fur bands around his upper arms and white fur cuffs on big dark grey gloves. A heavy floor-length slate blue robe
that hides his feet, with wide pale grey bands of interlaced Norse knotwork and small icy cyan runes along the
collar, down the front opening, around the sleeves and along the hem, a teal panel down the middle. Long white
feathers hanging from the collar on each side of his chest, and a round dark medallion on his chest with three
interlocked triangles in icy cyan.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: he rears back, his chin raised and his head pulled back, the antlers tipped behind him, both fists
   clenched and drawn back at his sides, his fur mantle lifting.
3) Attack release: he lunges forward toward the bottom-right and butts with his head lowered, the antlers thrust
   forward like the charge of a stag, his beard and moustache swept back, his robe stretched by the step.
4) Hurt: pushed half a step backward toward the upper-left, his head turned away, his red eye squeezed shut, one big
   gloved hand raised in front of his face, his beard thrown to the side.
5) Knocked out: collapsed forward on the ground like a great heap of fur and cloth, face down and turned to the side,
   his arms spread, his antlers resting on the ground, his red eye dark and closed.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same antlers, fur and accessories as the reference, nothing added, nothing removed. He
never holds a weapon or a staff. Same art style as the reference: flat 2D vector illustration in a low-poly faceted
style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft
light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even an antler tip
or a tuft of fur. All five poses drawn at exactly the same scale, resting on the same invisible horizontal ground
line, the standing poses filling most of the height of the image. Every figure entirely visible, with a margin,
nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no runes in the air, no glow, no sparks, no magic, no snow, no blood splashes, no motion
lines, no speed streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
```

## 3. Animation de sélection (5 images) <a id="selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> devian grim --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Grim, a colossal old seer, as wide and massive as a bear, with no armor and no weapon: a small grey-skinned head
sunk between enormous shoulders, a very long straight pale grey beard and a long white moustache in two thick
strands, big bushy white eyebrows swept outward like wings; his right eye is a small bright glowing red eye, his left
eye is a flat black disc with no light in it. A crown of two tall branching bone-white stag antlers on a narrow
headband marked with small cyan triangles. A huge mantle of thick white fur over his shoulders and back, thick white
fur bands around his upper arms and white fur cuffs on big dark grey gloves. A heavy floor-length slate blue robe
that hides his feet, with wide pale grey bands of interlaced Norse knotwork and small icy cyan runes along the
collar, down the front opening, around the sleeves and along the hem, a teal panel down the middle. Long white
feathers hanging from the collar on each side of his chest, and a round dark medallion on his chest with three
interlocked triangles in icy cyan. Draw this same character five times, as the five keyframes of a short "the seer opens his eyes" animation, from
left to right:
1) Exactly the pose of the reference image, unchanged.
2) He bows his head, both eyes closed, and slowly raises his two open gloved hands in front of his chest, palms up.
3) Climax: his head snaps up, both eyes wide open, the red eye larger and brighter than ever and the black eye a deep
   empty disc; his arms spread wide, palms toward the sky, his beard and the feathers of his collar lifted, his fur
   mantle bristling.
4) His arms come halfway down, his head tilted, the red eye narrowing back to its normal size.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same antlers, fur and accessories as the attached reference, nothing added,
nothing removed. He never holds a weapon or a staff. Same art style as the reference: flat 2D vector illustration in
a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The robe stays planted on the same spot
(the character does not walk away).

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even an antler tip, a hand or a tuft of fur; all five drawn at exactly the same scale and as
large as possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible,
nothing cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from
slightly above, the character always turned toward the bottom-right of the image.

No visual effects at all: no runes in the air, no glowing circle, no light rays, no motion lines, no speed streaks,
no sparks, no magic, no snow, no smoke, no floating symbols (effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

## 4. Compétences (5 lignes × 5 colonnes) <a id="competences"></a>

Ordre des lignes : Aveugle au présent · Œil d'Urd · Œil de Skuld · Déjà-vu · Cercle des Nornes. Code couleur : le
**noir** et le gris pâle pour le passé (œil d'Urd), le **rouge** pour l'avenir (œil de Skuld), le **cyan glacé** pour
les runes.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> devian "grim:Aveugle au présent" "grim:Œil d'Urd" "grim:Œil de Skuld" "grim:Déjà-vu" "grim:Cercle des Nornes"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Grim, using his five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Grim, a colossal old seer, as wide and massive as a bear, with no armor and no weapon: a small grey-skinned head
sunk between enormous shoulders, a very long straight pale grey beard and a long white moustache in two thick
strands, big bushy white eyebrows swept outward like wings; his right eye is a small bright glowing red eye, his left
eye is a flat black disc with no light in it. A crown of two tall branching bone-white stag antlers on a narrow
headband marked with small cyan triangles. A huge mantle of thick white fur over his shoulders and back, thick white
fur bands around his upper arms and white fur cuffs on big dark grey gloves. A heavy floor-length slate blue robe
that hides his feet, with wide pale grey bands of interlaced Norse knotwork and small icy cyan runes along the
collar, down the front opening, around the sleeves and along the hem, a teal panel down the middle. Long white
feathers hanging from the collar on each side of his chest, and a round dark medallion on his chest with three
interlocked triangles in icy cyan. He is slow, solemn and motionless below the shoulders in every frame: all his magic comes from his eyes, he
never holds a weapon or a staff.

ROW 1, skill "Blind to the present": he sees only the past and the future, so nothing can blind him or hold him.
1) Idle pose of the reference.
2) He lowers his head and closes both eyes, his hands open at his sides.
3) Peak: his head raised, both eyes open: a small flat red flame shape flares from his red eye and a small flat
   black flame shape from his black eye; around his robe, a ring of broken pale blue ice shackles and chain links
   flies apart.
4) The two eye flames shrink, the broken ice links falling to the ground around him.
5) Idle pose, two or three small ice fragments at the foot of his robe.

ROW 2, skill "Eye of Urd" (the past, the black eye): he sends a hero back to where it stood at the start of the turn.
1) Idle pose of the reference.
2) He turns his head so that his black eye faces the bottom-right, and raises his left hand, fingers spread.
3) Peak: a wide flat black beam, a hard-edged wedge, shoots from his black eye toward the bottom-right; around the
   beam, three pale grey rune-marked hourglass shapes tumble backward, and a row of pale grey footprints leads back
   toward him.
4) The black beam narrows to a thin line, a single pale grey hourglass left, turned upside down.
5) Idle pose, one pale grey footprint fading on the ground in front of him.

ROW 3, skill "Eye of Skuld" (the future, the red eye): he foresees the blow that will strike an enemy.
1) Idle pose of the reference.
2) He turns his head so that his red eye faces the bottom-right, and raises his right hand, one finger pointing.
3) Peak: a wide flat red beam, a hard-edged wedge, shoots from his red eye toward the bottom-right; at the end of
   the beam, a large red eye-shaped mark with a small rune in its pupil hangs in the air.
4) The red beam narrows to a thin line, the red eye mark smaller, three small red rune shards around it.
5) Idle pose, a single small red rune fading in front of him.

ROW 4, skill "Deja vu": an enemy relives the last blow it received.
1) Idle pose of the reference.
2) He raises both hands to the level of his temples, both eyes wide open.
3) Peak: a black beam from his black eye and a red beam from his red eye cross each other in front of him; where
   they cross, two identical pale jagged slash marks, one above the other, the second one a faded grey copy of the
   first.
4) The two beams fade to thin lines, only the grey copy of the slash mark left, breaking into shards.
5) Idle pose, two small grey shards on the ground in front of him.

ROW 5, skill "Circle of the Norns": a circle of runes grows around him, wounds his enemies and shields his allies.
1) Idle pose of the reference.
2) He spreads both arms wide, palms down, and a small ring of icy cyan runes, flat angular shapes, appears on the
   ground right around the hem of his robe.
3) Peak: his arms raised, his head thrown back, both eyes blazing: three concentric rings of icy cyan Norse runes
   lie on the ground around him, the largest one as wide as his whole cell, and a tall flat disc of pale blue light
   covered with cyan runes stands upright behind his head and antlers like a halo.
4) His arms coming down, the outer ring broken into separate runes, the halo behind his head smaller and thinner.
5) Idle pose, one thin ring of cyan runes left on the ground around his robe.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same face, same body proportions
and size, same outfit, same colors, same antlers, fur and accessories as the attached reference image, nothing
added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left.

The skill effects ARE drawn, in the same faceted style: every beam, rune, ring, hourglass, mark or ice shard is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (his eyes, his hands, the ground
right around his robe, the air just in front of him) and never reach into another cell. Only black, pale grey, red
and icy cyan for the effects: never use pink, magenta, violet or purple.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio,
highest resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the
five moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames, and within a row the
five frames rest on the same invisible horizontal ground line, the hem of the robe at the same height in all five.
Size the character so that he fills most of the height of a row. Every figure entirely visible with a margin, nothing
cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 5. Icônes des compétences (5 icônes) <a id="icones"></a>

Joindre quelques icônes Dévian existantes comme référence de style (par exemple
[ymir-3.png](../src/assets/icons/devian/ymir-3.png) et [frigg-2.png](../src/assets/icons/devian/frigg-2.png)).
Les cinq icônes sont ses compétences, dans l'ordre du jeu. La sixième case de la planche reste noire.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/devian grim-1 grim-2 grim-3 grim-4 grim-5
```

```bash
sips -Z 160 src/assets/icons/devian/grim-*.png
```

```text
Game ability icon sheet: exactly 5 square icons arranged in a grid of 3 columns and 2 rows, read left to right and
top to bottom (three icons on the first row, two on the second, the last cell left empty and pure black), all the
same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping. Image format: landscape
3:2.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

Shared palette for this sheet (an old northern seer with a crown of white stag antlers): bone white antlers and fur,
slate blue cloth, pale grey Norse knotwork, icy cyan runes, with one red eye (the future) and one black eye (the
past). No pink, no purple.

1) Grim – Aveugle au présent (passive: he ignores blindness and immobilisation): the face of the old seer seen from the front, white eyebrows and long white moustache, one glowing red eye and one flat black eye, with a broken pale blue ice shackle falling open below his beard; charcoal slate background with a thin gold frame.
2) Grim – Œil de Skuld (the red eye of the future: every attack against the marked enemy rerolls a missed die): a large glowing red eye in the center, a small icy cyan rune in its pupil, and below it a six-sided die with a curved arrow around it; dark crimson background.
3) Grim – Œil d'Urd (the black eye of the past: a hero goes back to where it stood at the start of the turn): a large flat black eye in the center, a pale grey hourglass turned upside down inside its pupil, and a bold curved pale arrow looping backward around the eye toward a row of footprints; deep slate blue background.
4) Grim – Déjà-vu (an enemy suffers again the damage of the last attack it received): two identical jagged slash marks side by side, the first bright white, the second a faded grey copy, with a small black eye and a small red eye above them; dark teal background.
5) Grim – Cercle des Nornes (a circle of runes around him: enemies inside are wounded, allies inside are shielded): a pair of white stag antlers seen from the front in the center of three concentric rings of icy cyan Norse runes, the outer ring the brightest; deep midnight blue background.
```

## À faire ensuite

L'animation de marche et de course se fait par faction, voir
[prompts-animations-course.md](prompts-animations-course.md) : Grim est à ajouter à la planche des Dévian.
