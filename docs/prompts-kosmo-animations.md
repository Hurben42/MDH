# Kosmo : poses, sélection et animations de compétences

Les héros Kosmo ont leur image, leurs icônes et leur jeton d'étoile. Il leur manque, comme aux autres héros :
les **poses de combat** (5 poses), l'**animation de sélection** (5 images) et les **animations de compétences**
(5 compétences × 5 images). Trois planches par héros.

Pour chaque planche, joindre **l'image du héros** indiquée (`<héros>-se.png`), jamais une planche d'un autre héros.
Fond **magenta** partout : aucun Kosmo ne porte de rose ni de violet, les scripts tournent donc avec `--sans-rose`.

Les Kosmo n'ont pas d'attaque au corps à corps : les poses 2 et 3 sont le geste de leur tir ou de leur sort. Ils
flottent : dans toutes les planches, c'est la pointe la plus basse de leur corps qui reste sur la même ligne.

Les effets des compétences reprennent la couleur du héros (celle de son symbole et de son étoile), avec le blanc
cassé, l'or et le bleu nuit de la faction.

| Héros | Couleur | Poses | Sélection | Compétences |
|---|---|---|---|---|
| Vega | blanc | [poses](#vega-poses) | [sélection](#vega-selection) | [compétences](#vega-competences) |
| Altaïr | vert émeraude | [poses](#altair-poses) | [sélection](#altair-selection) | [compétences](#altair-competences) |
| Rigel | rouge | [poses](#rigel-poses) | [sélection](#rigel-selection) | [compétences](#rigel-competences) |
| Sirius | jaune vif | [poses](#sirius-poses) | [sélection](#sirius-selection) | [compétences](#sirius-competences) |
| Mira | cyan glacé | [poses](#mira-poses) | [sélection](#mira-selection) | [compétences](#mira-competences) |
| Deneb | orange | [poses](#deneb-poses) | [sélection](#deneb-selection) | [compétences](#deneb-competences) |
| Algol | bleu | [poses](#algol-poses) | [sélection](#algol-selection) | [compétences](#algol-competences) |
| Wezen | orange braise | [poses](#wezen-poses) | [sélection](#wezen-selection) | [compétences](#wezen-competences) |

## 1. Vega — la cartographe <a id="vega"></a>

Image à joindre aux trois planches : [vega-se.png](../src/assets/heroes/kosmo/vega-se.png).

### Poses de combat <a id="vega-poses"></a>

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> kosmo vega
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Vega, the sky cartographer, the one who places the stars: a
tall, thin, graceful floating figure. Her head is a
smooth dark pointed hood shape; in place of her face, one bright white four-pointed star. Her gold headpiece is a
thin angular tiara with two long straight spikes rising on each side, and behind her head a thin gold ring crossed by
a second tilted ring, like an armillary sphere. Her light color is white.
Her chest and arms are bare night, covered with the pale star-chart grid, with five bright white dots joined by thin
gold lines drawing a small lyre shape, the largest dot in the middle of her chest. From her shoulders hang six long
stiff bands of off-white square tiles, spread like the panels of a long robe, each band ending in a clean point; the
night shows between the bands. Below the robe her body dissolves into a tapering cluster of black shards and three
falling drops.
Her right arm is raised high: it is wrapped in a spiral of the same off-white tile band, and her pointed fingers hold
a long thin gold drawing compass, one point tipped with a small bright white four-pointed star she is about to set
down. Her left hand is open, palm up, and above it floats one small white four-pointed star inside a thin gold ring.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: She leans back, her right arm drawn far behind her head, the compass held like a dart, her left
hand stretched forward, palm open, her tile bands swinging back.
3) Attack release: She whips her right arm forward and down toward the bottom-right, the compass point thrust out at
the end of her straight arm, her body leaning into the throw, her tile bands thrown forward.
4) Hurt: Pushed backward toward the upper-left, her body bent, her head turned away, her left arm raised in front of
the star of her face, her tile bands flung to the side.
5) Knocked out: Fallen on the ground on her side like a folded fan, her tile bands spread flat around her, the compass
lying beside her open hand, the star of her face small and dim grey.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions, same outfit, same colors, same gold pieces and accessories as the reference, nothing added, nothing
removed. She always keeps her thin gold drawing compass in her right hand. Same art style as the reference: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a band or a shard. All five poses drawn at exactly the same scale. The character floats and has no feet: in the
four upright poses, the lowest tip of her body rests on the same invisible horizontal line; the knocked-out pose lies
on that same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a
margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no stars in the air, no glow, no light rays, no sparks, no magic, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols other than the ones the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet anywhere.
```

### Animation de sélection <a id="vega-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> kosmo vega --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Vega, the sky cartographer, the one who places the stars: a tall, thin, graceful floating figure. Her head is a
smooth dark pointed hood shape; in place of her face, one bright white four-pointed star. Her gold headpiece is a
thin angular tiara with two long straight spikes rising on each side, and behind her head a thin gold ring crossed by
a second tilted ring, like an armillary sphere. Her light color is white.
Her chest and arms are bare night, covered with the pale star-chart grid, with five bright white dots joined by thin
gold lines drawing a small lyre shape, the largest dot in the middle of her chest. From her shoulders hang six long
stiff bands of off-white square tiles, spread like the panels of a long robe, each band ending in a clean point; the
night shows between the bands. Below the robe her body dissolves into a tapering cluster of black shards and three
falling drops.
Her right arm is raised high: it is wrapped in a spiral of the same off-white tile band, and her pointed fingers hold
a long thin gold drawing compass, one point tipped with a small bright white four-pointed star she is about to set
down. Her left hand is open, palm up, and above it floats one small white four-pointed star inside a thin gold ring.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.

Draw this same character five times, as the five keyframes of a short "the cartographer draws her star" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She lowers her compass in front of her and looks down at it, her left hand closing around the small ringed star.
3) Climax: she rises taller, both arms spread wide, the compass pointing to the sky in her right hand and the small
ringed star held high in her left, her six tile bands fanned out all around her like an open star.
4) Her arms come halfway down, her tile bands settling.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference,
nothing added, nothing removed. She always keeps her thin gold drawing compass in her right hand. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left. Crisp sharp edges, no
blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character floats on the same spot: the
lowest tip of her body stays at the same place in all five (the character does not travel).

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a band or a shard; all five drawn at exactly the same scale and as
large as possible; the lowest tip of the body on the same invisible horizontal line in all five; every pose entirely
visible, nothing cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from
slightly above, the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes (effects are added
later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet anywhere. Image format 3:1, highest
resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="vega-competences"></a>

Ordre des lignes : Carte du ciel · Étoile de la Lyre · Compas · Trait de lumière · Constellation.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> kosmo "vega:Carte du ciel" "vega:Étoile de la Lyre" "vega:Compas" "vega:Trait de lumière" "vega:Constellation"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Vega, using her five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Vega, the sky cartographer, the one who places the stars: a tall, thin, graceful floating figure. Her head is a
smooth dark pointed hood shape; in place of her face, one bright white four-pointed star. Her gold headpiece is a
thin angular tiara with two long straight spikes rising on each side, and behind her head a thin gold ring crossed by
a second tilted ring, like an armillary sphere. Her light color is white.
Her chest and arms are bare night, covered with the pale star-chart grid, with five bright white dots joined by thin
gold lines drawing a small lyre shape, the largest dot in the middle of her chest. From her shoulders hang six long
stiff bands of off-white square tiles, spread like the panels of a long robe, each band ending in a clean point; the
night shows between the bands. Below the robe her body dissolves into a tapering cluster of black shards and three
falling drops.
Her right arm is raised high: it is wrapped in a spiral of the same off-white tile band, and her pointed fingers hold
a long thin gold drawing compass, one point tipped with a small bright white four-pointed star she is about to set
down. Her left hand is open, palm up, and above it floats one small white four-pointed star inside a thin gold ring.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.
She always keeps her thin gold drawing compass in her right hand.

ROW 1, skill "Sky map": she may keep two stars on the board.
1) Idle pose of the reference.
2) She raises both hands in front of her, palms up.
3) Peak: one flat white four-pointed star floats above each of her hands, and a thin straight gold line joins the two
stars in front of her chest.
4) The two stars drift apart to her sides, the gold line stretched thin.
5) Idle pose, two tiny white stars at the tips of her lowest shards.

ROW 2, skill "Star of the Lyre": she sets her star on the ground.
1) Idle pose of the reference.
2) She lifts the compass high, a small white four-pointed star at its point.
3) Peak: she plants the compass point straight down in front of her: where it touches the ground, a flat white
four-pointed star stands above a thin gold ring lying on the ground.
4) She pulls the compass back, the star and its gold ring staying in place in front of her.
5) Idle pose, the white star on its gold ring beside her.

ROW 3, skill "Compass": she moves a star to another place.
1) Idle pose of the reference.
2) She opens the two legs of her compass wide, holding it in front of her with both hands.
3) Peak: the compass spans a wide flat gold arc in front of her; at one end of the arc a white four-pointed star, at
the other end a faint pale grey copy of the same star.
4) The gold arc shrinks, only the white star left at its far end.
5) Idle pose, a short curved gold stroke fading in front of her.

ROW 4, skill "Line of light": a line between two stars becomes a wall.
1) Idle pose of the reference.
2) She draws her right arm across her body, the compass held flat like a ruler.
3) Peak: she sweeps the compass in a straight horizontal stroke: in front of her stands a tall flat wall of off-white
light, a long upright rectangle with a straight gold top edge and a white four-pointed star at each end.
4) The wall lower and thinner, broken into three upright slabs.
5) Idle pose, one thin white line on the ground in front of her.

ROW 5, skill "Constellation": every allied star shines.
1) Idle pose of the reference.
2) She crosses both arms over her chest, her head bowed.
3) Peak: her arms thrown open, her head thrown back: five flat white four-pointed stars stand around her, joined by
thin straight gold lines into the shape of a lyre, the largest star above her head with four long white rays.
4) The stars smaller, two of the gold lines broken.
5) Idle pose, three tiny white stars around her.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference image,
nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted
style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft
light from the upper left.

The skill effects ARE drawn, in the same faceted style: every star, ring, beam, arrow, disc, shard or wall is a solid
opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (her hands or blades, the ground right around
her, the air just in front of or above her) and never reach into another cell. Only white, off-white, gold, black and
midnight blue for the effects: never use pink, magenta, violet or purple.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. The character floats
and has no feet: within a row, the lowest tip of her body rests on the same invisible horizontal line in all five
frames. Size the character so that she fills most of the height of a row, leaving room above for the effects. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 2. Altaïr — l'archer <a id="altair"></a>

Image à joindre aux trois planches : [altair-se.png](../src/assets/heroes/kosmo/altair-se.png).

### Poses de combat <a id="altair-poses"></a>

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> kosmo altair
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Altair, the archer: a slim, upright, proud figure with two
wings of plates, like an eagle. His head is a smooth dark
shape with a sharp beak-like point at the front, under a gold helmet with two flat gold feathers swept back on each
side; in place of his face, one bright emerald green arrowhead pointing upward. His own color is emerald green.
On his back, two narrow wings held half open and raised: each is made of five long stiff bands of off-white square
tiles arranged like the flight feathers of a bird of prey, attached to a gold angular shoulder plate.
His torso is bare night with the star-chart grid, with three emerald green dots in a straight line across his chest
joined by a thin gold line, a wide gold V-shaped belt, and a short skirt of four off-white tile bands.
He holds, in his outstretched left hand, a very tall, thin gold bow, taller than himself, drawn as two long straight
gold blades meeting at a small ring; the string is a thin straight line of emerald green light, and his right hand
pulls it back with an arrow that is a long thin straight line of emerald green light with a small four-pointed star
at its tip.
Below the skirt his body narrows into one long midnight blue point and a few falling diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: He raises the bow and draws the string far back with his right hand, his elbow high, his body
turned sideways, his two wings raised and half open.
3) Attack release: The string released: his right hand open behind his ear, his left arm stretched out straight toward
the bottom-right with the bow, his body leaning forward, his wings swept back.
4) Hurt: Pushed backward toward the upper-left, his body bent, his head turned away, the bow lowered, his right arm
raised in front of his face symbol, his wings folded tight.
5) Knocked out: Fallen on the ground on his side, his wings spread flat on each side like fallen feathers, the bow
lying beside his open hand, the arrowhead of his face small and dim grey.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions, same outfit, same colors, same gold pieces and accessories as the reference, nothing added, nothing
removed. He always holds his tall gold bow in his left hand. Same art style as the reference: flat 2D vector
illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight
edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a band or a shard. All five poses drawn at exactly the same scale. The character floats and has no feet: in the
four upright poses, the lowest tip of his body rests on the same invisible horizontal line; the knocked-out pose lies
on that same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a
margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no stars in the air, no glow, no light rays, no sparks, no magic, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols other than the ones the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet anywhere.
```

### Animation de sélection <a id="altair-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> kosmo altair --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Altair, the archer: a slim, upright, proud figure with two wings of plates, like an eagle. His head is a smooth dark
shape with a sharp beak-like point at the front, under a gold helmet with two flat gold feathers swept back on each
side; in place of his face, one bright emerald green arrowhead pointing upward. His own color is emerald green.
On his back, two narrow wings held half open and raised: each is made of five long stiff bands of off-white square
tiles arranged like the flight feathers of a bird of prey, attached to a gold angular shoulder plate.
His torso is bare night with the star-chart grid, with three emerald green dots in a straight line across his chest
joined by a thin gold line, a wide gold V-shaped belt, and a short skirt of four off-white tile bands.
He holds, in his outstretched left hand, a very tall, thin gold bow, taller than himself, drawn as two long straight
gold blades meeting at a small ring; the string is a thin straight line of emerald green light, and his right hand
pulls it back with an arrow that is a long thin straight line of emerald green light with a small four-pointed star
at its tip.
Below the skirt his body narrows into one long midnight blue point and a few falling diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.

Draw this same character five times, as the five keyframes of a short "the archer spreads his wings" animation, from
left to right:
1) Exactly the pose of the reference image, unchanged.
2) He lowers the bow and folds both wings tight against his back, his head bowed.
3) Climax: both wings snap wide open and raised high, each tile band spread like a flight feather; he lifts the bow
above his head with both hands, his chest out.
4) His wings come halfway down, the bow back at his side.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference,
nothing added, nothing removed. He always holds his tall gold bow in his left hand. Same art style as the reference:
flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left. Crisp sharp edges, no blur, no motion blur,
no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character floats on the same spot: the
lowest tip of his body stays at the same place in all five (the character does not travel).

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a band or a shard; all five drawn at exactly the same scale and as
large as possible; the lowest tip of the body on the same invisible horizontal line in all five; every pose entirely
visible, nothing cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from
slightly above, the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes (effects are added
later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet anywhere. Image format 3:1, highest
resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="altair-competences"></a>

Ordre des lignes : Œil d'aigle · Étoile de l'Aigle · Flèche filante · Ricochet · Pluie d'étoiles.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> kosmo "altair:Œil d'aigle" "altair:Étoile de l'Aigle" "altair:Flèche filante" "altair:Ricochet" "altair:Pluie d'étoiles"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Altair, using his five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Altair, the archer: a slim, upright, proud figure with two wings of plates, like an eagle. His head is a smooth dark
shape with a sharp beak-like point at the front, under a gold helmet with two flat gold feathers swept back on each
side; in place of his face, one bright emerald green arrowhead pointing upward. His own color is emerald green.
On his back, two narrow wings held half open and raised: each is made of five long stiff bands of off-white square
tiles arranged like the flight feathers of a bird of prey, attached to a gold angular shoulder plate.
His torso is bare night with the star-chart grid, with three emerald green dots in a straight line across his chest
joined by a thin gold line, a wide gold V-shaped belt, and a short skirt of four off-white tile bands.
He holds, in his outstretched left hand, a very tall, thin gold bow, taller than himself, drawn as two long straight
gold blades meeting at a small ring; the string is a thin straight line of emerald green light, and his right hand
pulls it back with an arrow that is a long thin straight line of emerald green light with a small four-pointed star
at its tip.
Below the skirt his body narrows into one long midnight blue point and a few falling diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.
He always holds his tall gold bow in his left hand.

ROW 1, skill "Eagle eye": he shoots farther when he stands on a star.
1) Idle pose of the reference.
2) He raises his right hand to his brow like a visor, the bow lowered.
3) Peak: the arrowhead of his face doubled in size and bright; in front of it a flat emerald green ring with four
short straight marks, a sight, and far in front of him a tiny green dot.
4) The sight ring smaller, drifting forward.
5) Idle pose, one small green dot fading in front of him.

ROW 2, skill "Star of the Eagle": he sets his star on the ground.
1) Idle pose of the reference.
2) He aims the bow steeply downward at the ground in front of him, the string drawn.
3) Peak: the arrow planted in the ground in front of him has become a flat emerald green arrowhead standing upright
above a thin gold ring lying on the ground.
4) He lowers the bow, the green arrowhead on its gold ring staying in place.
5) Idle pose, the green arrowhead on its gold ring beside him.

ROW 3, skill "Shooting arrow": an arrow that flies over everything.
1) Idle pose of the reference.
2) He aims the bow high toward the sky, the string drawn far back, his wings raised.
3) Peak: the string released: a long flat emerald green arrow climbs in a high curved arc above him and comes down
toward the bottom-right, a flat tapering green tail behind it and a small white four-pointed star at its tip.
4) Only the falling end of the arc left, the green tail broken into three short strokes.
5) Idle pose, one short green stroke fading above him.

ROW 4, skill "Ricochet": an arrow that bounces from star to star.
1) Idle pose of the reference.
2) He aims the bow level toward the bottom-right, three thin green arrows held on the string.
3) Peak: a flat emerald green zigzag of three straight segments leaves the bow; at each corner of the zigzag a small
flat white four-pointed star.
4) The zigzag reduced to its last segment, two small stars left.
5) Idle pose, one tiny white star fading in front of him.

ROW 5, skill "Rain of stars": a rain of stars falls on an area.
1) Idle pose of the reference.
2) He points the bow straight up, his head thrown back, both wings wide open.
3) Peak: above him a flat ring of seven small emerald green arrowheads pointing down, and in front of him five long
flat green streaks falling to the ground, each tipped with a small white four-pointed star.
4) Three streaks left, shorter, small flat green chips where they land.
5) Idle pose, two small green chips on the ground in front of him.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference image,
nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted
style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft
light from the upper left.

The skill effects ARE drawn, in the same faceted style: every star, ring, beam, arrow, disc, shard or wall is a solid
opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (his hands or blades, the ground right around
him, the air just in front of or above him) and never reach into another cell. Only emerald green, off-white, gold,
black and midnight blue for the effects: never use pink, magenta, violet or purple.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. The character floats
and has no feet: within a row, the lowest tip of his body rests on the same invisible horizontal line in all five
frames. Size the character so that he fills most of the height of a row, leaving room above for the effects. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 3. Rigel — le maître de la gravité <a id="rigel"></a>

Image à joindre aux trois planches : [rigel-se.png](../src/assets/heroes/kosmo/rigel-se.png).

### Poses de combat <a id="rigel-poses"></a>

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> kosmo rigel
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Rigel, the master of gravity wells: a tall, narrow figure
with two enormous wings. His head is a smooth dark wedge
under a tall gold helmet with a flat top and two long straight gold blades rising on each side like antennas; in
place of his face, one bright red symbol: a ring with a dot in its center, like a target. His own color is red.
His torso is very thin, bare night with the star-chart grid, a gold angular collar and a gold V-shaped belt, and a
small red dot in the middle of his chest.
His arms are replaced by two huge curved wings that hang from his shoulders down to below his body and curve inward
like a pair of giant pincers: each wing is a wide panel of midnight blue square tiles separated by thin red grid
lines, with four bright red dots where lines cross, the outer edge of the wing stepped like a staircase of squares,
and a few small loose square tiles floating off the edge. Each wing ends in a great hand of five long, curved,
off-white claws, like the blades of an orrery.
Between the two sets of claws, in front of him, floats a small black sphere with a thin red ring around it and three
tiny off-white shards being pulled toward it: a gravity well.
Below the belt his body narrows into a long midnight blue point, then into falling diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: He pulls both great wings back and apart, the claws spread wide open, the black sphere drawn in
close against his chest, his body leaning back.
3) Attack release: He throws both wings forward toward the bottom-right, the ten claws closing like a trap in front of
him, the black sphere pushed out ahead of the claws, his body leaning forward.
4) Hurt: Pushed backward toward the upper-left, his body bent, his head turned away, both wings crossed in front of
him like a shield, a few loose square tiles knocked off the edge of a wing.
5) Knocked out: Fallen on the ground, his two wings spread flat on each side like two fallen sails, the claws open and
limp, the black sphere resting on the ground without its ring, the target of his face small and dim grey.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions, same outfit, same colors, same gold pieces and accessories as the reference, nothing added, nothing
removed. The small black sphere with its thin red ring always floats between his two sets of claws. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a band or a shard. All five poses drawn at exactly the same scale. The character floats and has no feet: in the
four upright poses, the lowest tip of his body rests on the same invisible horizontal line; the knocked-out pose lies
on that same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a
margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no stars in the air, no glow, no light rays, no sparks, no magic, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols other than the ones the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet anywhere.
```

### Animation de sélection <a id="rigel-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> kosmo rigel --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Rigel, the master of gravity wells: a tall, narrow figure with two enormous wings. His head is a smooth dark wedge
under a tall gold helmet with a flat top and two long straight gold blades rising on each side like antennas; in
place of his face, one bright red symbol: a ring with a dot in its center, like a target. His own color is red.
His torso is very thin, bare night with the star-chart grid, a gold angular collar and a gold V-shaped belt, and a
small red dot in the middle of his chest.
His arms are replaced by two huge curved wings that hang from his shoulders down to below his body and curve inward
like a pair of giant pincers: each wing is a wide panel of midnight blue square tiles separated by thin red grid
lines, with four bright red dots where lines cross, the outer edge of the wing stepped like a staircase of squares,
and a few small loose square tiles floating off the edge. Each wing ends in a great hand of five long, curved,
off-white claws, like the blades of an orrery.
Between the two sets of claws, in front of him, floats a small black sphere with a thin red ring around it and three
tiny off-white shards being pulled toward it: a gravity well.
Below the belt his body narrows into a long midnight blue point, then into falling diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.

Draw this same character five times, as the five keyframes of a short "the gravity master opens his wings" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He folds both wings in front of his body like closed doors, hiding his torso, the claws interlocked, his head
bowed.
3) Climax: both wings flung wide open and raised, the claws spread like the blades of an orrery, the black sphere held
high above his head between the two top claws, its red ring tilted.
4) The wings come halfway down, the sphere sinking back between the claws.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference,
nothing added, nothing removed. The small black sphere with its thin red ring always floats between his two sets of
claws. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character floats on the same spot: the
lowest tip of his body stays at the same place in all five (the character does not travel).

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a band or a shard; all five drawn at exactly the same scale and as
large as possible; the lowest tip of the body on the same invisible horizontal line in all five; every pose entirely
visible, nothing cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from
slightly above, the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes (effects are added
later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet anywhere. Image format 3:1, highest
resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="rigel-competences"></a>

Ordre des lignes : Pesanteur · Étoile d'Orion · Attraction · Répulsion · Effondrement.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> kosmo "rigel:Pesanteur" "rigel:Étoile d'Orion" "rigel:Attraction" "rigel:Répulsion" "rigel:Effondrement"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Rigel, using his five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Rigel, the master of gravity wells: a tall, narrow figure with two enormous wings. His head is a smooth dark wedge
under a tall gold helmet with a flat top and two long straight gold blades rising on each side like antennas; in
place of his face, one bright red symbol: a ring with a dot in its center, like a target. His own color is red.
His torso is very thin, bare night with the star-chart grid, a gold angular collar and a gold V-shaped belt, and a
small red dot in the middle of his chest.
His arms are replaced by two huge curved wings that hang from his shoulders down to below his body and curve inward
like a pair of giant pincers: each wing is a wide panel of midnight blue square tiles separated by thin red grid
lines, with four bright red dots where lines cross, the outer edge of the wing stepped like a staircase of squares,
and a few small loose square tiles floating off the edge. Each wing ends in a great hand of five long, curved,
off-white claws, like the blades of an orrery.
Between the two sets of claws, in front of him, floats a small black sphere with a thin red ring around it and three
tiny off-white shards being pulled toward it: a gravity well.
Below the belt his body narrows into a long midnight blue point, then into falling diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.
The small black sphere with its thin red ring always floats between his two sets of claws.

ROW 1, skill "Heaviness": enemies near his star are slowed down.
1) Idle pose of the reference.
2) He lowers both wings, the claws pointing at the ground.
3) Peak: the black sphere pressed down near the ground under his claws; around it three flat concentric red rings lie
on the ground, and four small off-white shards are pinned flat against them.
4) Two red rings left, thinner.
5) Idle pose, one thin red ring on the ground under him.

ROW 2, skill "Star of Orion": he sets his star on the ground.
1) Idle pose of the reference.
2) He reaches one set of claws down toward the ground in front of him.
3) Peak: under his open claws a flat red ring with a red dot in its center stands upright above a thin gold ring lying
on the ground.
4) He draws the claws back, the red target on its gold ring staying in place.
5) Idle pose, the red target on its gold ring beside him.

ROW 3, skill "Pull": a star pulls the enemies toward it.
1) Idle pose of the reference.
2) He spreads both wings wide, the claws open toward the bottom-right.
3) Peak: he closes the claws toward himself: in front of him five flat red arrow shapes, arranged in a circle, all
point inward to the black sphere, with small off-white shards between them flying toward it.
4) Three red arrows left, shorter, close to the sphere.
5) Idle pose, two small off-white shards circling the sphere.

ROW 4, skill "Push": a star throws the enemies away.
1) Idle pose of the reference.
2) He closes both sets of claws tight around the black sphere against his chest.
3) Peak: he flings the claws wide open: around the sphere a flat red ring bursts outward, and five flat red arrow
shapes, arranged in a circle, all point away from it, small off-white shards thrown outward.
4) The red ring wider and thinner, broken in four arcs.
5) Idle pose, one short red arc fading in front of him.

ROW 5, skill "Collapse": the ground around a star caves in.
1) Idle pose of the reference.
2) He raises the black sphere high above his head between his top claws, the sphere twice as large.
3) Peak: he slams both wings down: in front of him a flat black disc lies on the ground, ringed with red, its edge
broken into sharp triangular slabs of midnight blue tipping inward, and four heavy off-white shards falling into it.
4) The black disc smaller, the slabs sunk, a thin red ring around it.
5) Idle pose, a small black dot with a thin red ring on the ground in front of him.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference image,
nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted
style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft
light from the upper left.

The skill effects ARE drawn, in the same faceted style: every star, ring, beam, arrow, disc, shard or wall is a solid
opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (his hands or blades, the ground right around
him, the air just in front of or above him) and never reach into another cell. Only red, off-white, gold, black and
midnight blue for the effects: never use pink, magenta, violet or purple.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. The character floats
and has no feet: within a row, the lowest tip of his body rests on the same invisible horizontal line in all five
frames. Size the character so that he fills most of the height of a row, leaving room above for the effects. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 4. Sirius — le passeur <a id="sirius"></a>

Image à joindre aux trois planches : [sirius-se.png](../src/assets/heroes/kosmo/sirius-se.png).

### Poses de combat <a id="sirius-poses"></a>

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> kosmo sirius
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Sirius, the ferryman who opens the portals: a very tall,
thread-thin figure. He has no head: on a long thin neck, in
place of a head and a face, one large bright yellow diamond with four long thin straight rays, up, down, left and
right, the vertical ones much longer, like a guiding star; a small thin gold ring floats around it. His own color is
bright yellow.
His shoulders are wide and sharp, covered by a mantle of off-white tiles cut in two long points that fall on each
side of his chest like an open coat, edged with a thin gold line. In the middle of his chest, where the coat opens,
a round hole in the night: a flat spiral of small bright yellow and off-white dots turning around a dark center,
a tiny galaxy, the door he opens.
His arms are very long and thin, bare night with the star-chart grid; the right one is held out to the side, its
hand a fan of five long pointed fingers, and above its palm floats a thin gold ring with a small yellow diamond in
its center, a portal; the left one hangs down, fingers trailing.
From his waist and from the hem of the coat hang seven long, thin, off-white strips, like roots or ribbons of light,
of different lengths, the longest reaching far below his body; between them his body ends in one long midnight blue
spike and a few falling diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: He draws his right arm far back behind him, the gold ring held above his palm, his left arm
stretched forward, fingers spread, his long strips swinging back.
3) Attack release: He thrusts his right arm forward toward the bottom-right, palm open, the gold ring pushed out in
front of his fingers, his thin body leaning into the gesture, his strips thrown forward.
4) Hurt: Pushed backward toward the upper-left, his thin body bent like a bow, both arms raised in front of the
diamond of his head, his strips flung to the side.
5) Knocked out: Fallen on the ground, lying stretched out on his side like a dropped rope, his long arms and strips
sprawled flat, the gold ring lying flat beside his hand, the diamond of his head small and dim grey with no rays.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions, same outfit, same colors, same gold pieces and accessories as the reference, nothing added, nothing
removed. A thin gold ring with a small yellow diamond in its center always floats above his right palm. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a band or a shard. All five poses drawn at exactly the same scale. The character floats and has no feet: in the
four upright poses, the lowest tip of his body rests on the same invisible horizontal line; the knocked-out pose lies
on that same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a
margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no stars in the air, no glow, no light rays, no sparks, no magic, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols other than the ones the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet anywhere.
```

### Animation de sélection <a id="sirius-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> kosmo sirius --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Sirius, the ferryman who opens the portals: a very tall, thread-thin figure. He has no head: on a long thin neck, in
place of a head and a face, one large bright yellow diamond with four long thin straight rays, up, down, left and
right, the vertical ones much longer, like a guiding star; a small thin gold ring floats around it. His own color is
bright yellow.
His shoulders are wide and sharp, covered by a mantle of off-white tiles cut in two long points that fall on each
side of his chest like an open coat, edged with a thin gold line. In the middle of his chest, where the coat opens,
a round hole in the night: a flat spiral of small bright yellow and off-white dots turning around a dark center,
a tiny galaxy, the door he opens.
His arms are very long and thin, bare night with the star-chart grid; the right one is held out to the side, its
hand a fan of five long pointed fingers, and above its palm floats a thin gold ring with a small yellow diamond in
its center, a portal; the left one hangs down, fingers trailing.
From his waist and from the hem of the coat hang seven long, thin, off-white strips, like roots or ribbons of light,
of different lengths, the longest reaching far below his body; between them his body ends in one long midnight blue
spike and a few falling diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.

Draw this same character five times, as the five keyframes of a short "the ferryman opens his door" animation, from
left to right:
1) Exactly the pose of the reference image, unchanged.
2) He brings both hands together in front of the spiral of his chest, his head bowed, the gold ring held between his
palms.
3) Climax: he pulls his hands far apart and the gold ring, stretched between them, is now as wide as his shoulders, a
flat dark disc inside it scattered with small yellow dots; the rays of his head twice as long.
4) His hands come closer, the ring shrinking back to its small size.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference,
nothing added, nothing removed. A thin gold ring with a small yellow diamond in its center always floats above his
right palm. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2
or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper
left. Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character floats on the same spot: the
lowest tip of his body stays at the same place in all five (the character does not travel).

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a band or a shard; all five drawn at exactly the same scale and as
large as possible; the lowest tip of the body on the same invisible horizontal line in all five; every pose entirely
visible, nothing cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from
slightly above, the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes (effects are added
later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet anywhere. Image format 3:1, highest
resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="sirius-competences"></a>

Ordre des lignes : Passeur · Étoile du Grand Chien · Portail · Conjonction · Grand passage.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> kosmo "sirius:Passeur" "sirius:Étoile du Grand Chien" "sirius:Portail" "sirius:Conjonction" "sirius:Grand passage"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Sirius, using his five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Sirius, the ferryman who opens the portals: a very tall, thread-thin figure. He has no head: on a long thin neck, in
place of a head and a face, one large bright yellow diamond with four long thin straight rays, up, down, left and
right, the vertical ones much longer, like a guiding star; a small thin gold ring floats around it. His own color is
bright yellow.
His shoulders are wide and sharp, covered by a mantle of off-white tiles cut in two long points that fall on each
side of his chest like an open coat, edged with a thin gold line. In the middle of his chest, where the coat opens,
a round hole in the night: a flat spiral of small bright yellow and off-white dots turning around a dark center,
a tiny galaxy, the door he opens.
His arms are very long and thin, bare night with the star-chart grid; the right one is held out to the side, its
hand a fan of five long pointed fingers, and above its palm floats a thin gold ring with a small yellow diamond in
its center, a portal; the left one hangs down, fingers trailing.
From his waist and from the hem of the coat hang seven long, thin, off-white strips, like roots or ribbons of light,
of different lengths, the longest reaching far below his body; between them his body ends in one long midnight blue
spike and a few falling diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.
A thin gold ring with a small yellow diamond in its center always floats above his right palm.

ROW 1, skill "Ferryman": the allies he carries are harder to hit.
1) Idle pose of the reference.
2) He holds both hands out, palms up, at shoulder height.
3) Peak: above his hands a flat gold ring lies level like a halo, and under it a tall flat shield shape of pale yellow
light, a pointed diamond, stands upright in front of him.
4) The shield smaller, the ring tilted.
5) Idle pose, a tiny yellow diamond fading in front of him.

ROW 2, skill "Star of the Great Dog": he sets his star on the ground.
1) Idle pose of the reference.
2) He bends and lowers his right hand toward the ground in front of him.
3) Peak: under his open hand a flat bright yellow diamond with four thin straight rays stands upright above a thin
gold ring lying on the ground.
4) He straightens up, the yellow diamond on its gold ring staying in place.
5) Idle pose, the yellow diamond on its gold ring beside him.

ROW 3, skill "Portal": he sends an ally from one star to another.
1) Idle pose of the reference.
2) He traces a circle in the air in front of him with his right hand.
3) Peak: in front of him stands a tall upright flat gold ring, as tall as his torso; inside it a flat dark disc with a
spiral of small yellow dots, and four small yellow diamonds flying out of it.
4) The ring narrower, turning edge-on, almost a vertical gold line.
5) Idle pose, one thin vertical gold line fading in front of him.

ROW 4, skill "Conjunction": two heroes swap places.
1) Idle pose of the reference.
2) He raises both hands, one to each side, a small gold ring above each palm.
3) Peak: he crosses his arms: in front of him two flat curved arrows, one yellow and one off-white, chase each other
in a full circle, each arrow ending at a small gold ring.
4) The two arrows shorter, the circle half open.
5) Idle pose, two small gold rings fading on each side of him.

ROW 5, skill "Great crossing": he brings all his allies to one star.
1) Idle pose of the reference.
2) He raises both arms straight above his head, fingers joined, his whole body stretched tall.
3) Peak: above his head a very large flat gold ring lies level, wider than his shoulders, a flat dark disc with a
yellow spiral inside it; three flat pale yellow streaks fall from it to the ground around him, each ending in a small
yellow diamond.
4) The large ring smaller, one streak left.
5) Idle pose, three tiny yellow diamonds on the ground around him.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference image,
nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted
style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft
light from the upper left.

The skill effects ARE drawn, in the same faceted style: every star, ring, beam, arrow, disc, shard or wall is a solid
opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (his hands or blades, the ground right around
him, the air just in front of or above him) and never reach into another cell. Only bright yellow, off-white, gold,
black and midnight blue for the effects: never use pink, magenta, violet or purple.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. The character floats
and has no feet: within a row, the lowest tip of his body rests on the same invisible horizontal line in all five
frames. Size the character so that he fills most of the height of a row, leaving room above for the effects. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 5. Mira — la lune <a id="mira"></a>

Image à joindre aux trois planches : [mira-se.png](../src/assets/heroes/kosmo/mira-se.png).

### Poses de combat <a id="mira-poses"></a>

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> kosmo mira
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Mira, the moon priestess: a slender, solemn figure wrapped in
a long robe. Her head is hidden under a tall pointed
hood made of off-white square tiles, shaped like a pyramid, topped by a small gold crown of five thin spikes; inside
the dark opening of the hood, in place of her face, one bright icy cyan crescent moon lying on its back, horns up.
Her own color is icy cyan.
From her shoulders falls a long robe made of eight long stiff bands of off-white square tiles, overlapping like the
slats of a fan, longer at the back, each band ending in a straight cut edge; the midnight blue night of her body
shows between the bands, with the star-chart grid and three icy cyan dots. A gold crescent-shaped brooch on her
chest and a gold angular shoulder plate on her left shoulder.
Her right arm is raised straight up toward the sky: it is bare night, wrapped in a spiral of off-white tile band from
the shoulder to the wrist, and its pointed fingers are spread open under a flat icy cyan crescent moon that floats
just above her hand. Her left hand, lowered, holds a thin gold chain from which hangs a small flat gold disc engraved
with the four phases of the moon.
Below the robe her body dissolves into long ragged midnight blue points and falling diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: She lowers her right arm behind her, the crescent held low like a sickle, her left hand raised
forward with the gold disc swinging, her hood tilted back.
3) Attack release: She sweeps her right arm forward and up toward the bottom-right, the crescent thrown out in front
of her hand like a blade, her robe bands swung forward by the turn.
4) Hurt: Pushed backward toward the upper-left, her body bent, her hood turned away, both arms folded in front of her
chest, the gold disc swinging wide on its chain, her robe bands flung to the side.
5) Knocked out: Fallen on the ground on her side, her robe bands spread flat around her like a closed fan, her hood
resting on the ground, the gold disc and chain lying beside her hand, the crescent of her face small and dim grey.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions, same outfit, same colors, same gold pieces and accessories as the reference, nothing added, nothing
removed. A flat icy cyan crescent moon always floats just above her right hand, and her left hand always holds the
thin gold chain with its small gold disc. Same art style as the reference: flat 2D vector illustration in a low-poly
faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture,
soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a band or a shard. All five poses drawn at exactly the same scale. The character floats and has no feet: in the
four upright poses, the lowest tip of her body rests on the same invisible horizontal line; the knocked-out pose lies
on that same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a
margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no stars in the air, no glow, no light rays, no sparks, no magic, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols other than the ones the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet anywhere.
```

### Animation de sélection <a id="mira-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> kosmo mira --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Mira, the moon priestess: a slender, solemn figure wrapped in a long robe. Her head is hidden under a tall pointed
hood made of off-white square tiles, shaped like a pyramid, topped by a small gold crown of five thin spikes; inside
the dark opening of the hood, in place of her face, one bright icy cyan crescent moon lying on its back, horns up.
Her own color is icy cyan.
From her shoulders falls a long robe made of eight long stiff bands of off-white square tiles, overlapping like the
slats of a fan, longer at the back, each band ending in a straight cut edge; the midnight blue night of her body
shows between the bands, with the star-chart grid and three icy cyan dots. A gold crescent-shaped brooch on her
chest and a gold angular shoulder plate on her left shoulder.
Her right arm is raised straight up toward the sky: it is bare night, wrapped in a spiral of off-white tile band from
the shoulder to the wrist, and its pointed fingers are spread open under a flat icy cyan crescent moon that floats
just above her hand. Her left hand, lowered, holds a thin gold chain from which hangs a small flat gold disc engraved
with the four phases of the moon.
Below the robe her body dissolves into long ragged midnight blue points and falling diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.

Draw this same character five times, as the five keyframes of a short "the priestess raises the moon" animation, from
left to right:
1) Exactly the pose of the reference image, unchanged.
2) She brings the crescent down in front of her chest with both hands, her hood bowed over it.
3) Climax: she lifts both arms straight above her hood and the crescent, held high between her hands, is three times
larger, a wide flat icy cyan arc; her robe bands lifted and fanned out around her.
4) Her arms come halfway down, the crescent back to its small size.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference,
nothing added, nothing removed. A flat icy cyan crescent moon always floats just above her right hand, and her left
hand always holds the thin gold chain with its small gold disc. Same art style as the reference: flat 2D vector
illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight
edges, no gradients, no texture, soft light from the upper left. Crisp sharp edges, no blur, no motion blur, no
painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character floats on the same spot: the
lowest tip of her body stays at the same place in all five (the character does not travel).

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a band or a shard; all five drawn at exactly the same scale and as
large as possible; the lowest tip of the body on the same invisible horizontal line in all five; every pose entirely
visible, nothing cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from
slightly above, the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes (effects are added
later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet anywhere. Image format 3:1, highest
resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="mira-competences"></a>

Ordre des lignes : Marée · Étoile de la Baleine · Clair de lune · Voile de nuit · Pleine lune.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> kosmo "mira:Marée" "mira:Étoile de la Baleine" "mira:Clair de lune" "mira:Voile de nuit" "mira:Pleine lune"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Mira, using her five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Mira, the moon priestess: a slender, solemn figure wrapped in a long robe. Her head is hidden under a tall pointed
hood made of off-white square tiles, shaped like a pyramid, topped by a small gold crown of five thin spikes; inside
the dark opening of the hood, in place of her face, one bright icy cyan crescent moon lying on its back, horns up.
Her own color is icy cyan.
From her shoulders falls a long robe made of eight long stiff bands of off-white square tiles, overlapping like the
slats of a fan, longer at the back, each band ending in a straight cut edge; the midnight blue night of her body
shows between the bands, with the star-chart grid and three icy cyan dots. A gold crescent-shaped brooch on her
chest and a gold angular shoulder plate on her left shoulder.
Her right arm is raised straight up toward the sky: it is bare night, wrapped in a spiral of off-white tile band from
the shoulder to the wrist, and its pointed fingers are spread open under a flat icy cyan crescent moon that floats
just above her hand. Her left hand, lowered, holds a thin gold chain from which hangs a small flat gold disc engraved
with the four phases of the moon.
Below the robe her body dissolves into long ragged midnight blue points and falling diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.
A flat icy cyan crescent moon always floats just above her right hand, and her left hand always holds the thin gold
chain with its small gold disc.

ROW 1, skill "Tide": her power follows the phases of the moon.
1) Idle pose of the reference.
2) She lifts the gold disc on its chain in front of her hood.
3) Peak: above the disc, in a flat arc from left to right, four flat moon shapes in a row: a dark disc with a thin
cyan edge, a cyan crescent, a full off-white disc, a cyan crescent turned the other way.
4) Two of the four moons left, smaller.
5) Idle pose, one tiny cyan crescent above the gold disc.

ROW 2, skill "Star of the Whale": she sets her star on the ground.
1) Idle pose of the reference.
2) She lowers her right hand toward the ground in front of her, the crescent under her palm.
3) Peak: under her open hand a flat icy cyan crescent moon lying on its back, horns up, stands above a thin gold ring
lying on the ground.
4) She raises her hand, the cyan crescent on its gold ring staying in place.
5) Idle pose, the cyan crescent on its gold ring beside her.

ROW 3, skill "Moonlight": she heals an ally.
1) Idle pose of the reference.
2) She holds her right hand out toward the bottom-right, palm down.
3) Peak: from her palm falls a flat wedge of off-white light, wide at the bottom, like a ray through a window; inside
the wedge three small flat icy cyan crosses rising.
4) The wedge narrower, one cyan cross left.
5) Idle pose, one small cyan cross fading in front of her.

ROW 4, skill "Veil of night": she makes an ally invisible.
1) Idle pose of the reference.
2) She gathers her robe bands in both hands and pulls them toward her.
3) Peak: she throws her arms open toward the bottom-right: in front of her hangs a flat midnight blue veil, a tall
angular sheet with a zigzag lower edge, scattered with small off-white dots and one cyan crescent.
4) The veil folded to half its width, its dots fewer.
5) Idle pose, a small midnight blue triangle of veil fading in front of her.

ROW 5, skill "Full moon": the moon turns full and burns the enemies near the stars.
1) Idle pose of the reference.
2) She raises both arms above her hood, the crescent between her hands.
3) Peak: above her, as wide as her whole body, a great flat full moon: an off-white disc with pale grey facets and a
thin icy cyan ring around it; eight short flat off-white rays leave it downward.
4) The disc smaller, half of it turned midnight blue, four rays left.
5) Idle pose, a small off-white disc above her hand in place of the crescent.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference image,
nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted
style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft
light from the upper left.

The skill effects ARE drawn, in the same faceted style: every star, ring, beam, arrow, disc, shard or wall is a solid
opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (her hands or blades, the ground right around
her, the air just in front of or above her) and never reach into another cell. Only icy cyan, off-white, gold, black
and midnight blue for the effects: never use pink, magenta, violet or purple.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. The character floats
and has no feet: within a row, the lowest tip of her body rests on the same invisible horizontal line in all five
frames. Size the character so that she fills most of the height of a row, leaving room above for the effects. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 6. Deneb — la comète <a id="deneb"></a>

Image à joindre aux trois planches : [deneb-se.png](../src/assets/heroes/kosmo/deneb-se.png).

### Poses de combat <a id="deneb-poses"></a>

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> kosmo deneb
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Deneb, the comet: a tall, slender, elegant figure built
entirely from long blades, standing upright in the air, the
body slightly twisted, the head turned toward the bottom-right. Nothing on her is round: every shape is a long,
narrow, pointed blade, like a feather cut from sheet metal. Her own color is orange.
Head: a small narrow helmet shaped like a visor, off-white on top and midnight blue below, with a flat blank front.
In place of her face, on the visor, one small bright orange symbol: a disc with three short tapering strokes behind
it, a comet. From the back of the helmet rises a tall crest of four very long, flat, curved blades, fanned out like
the tail feathers of a bird and swept upward and backward: off-white blades edged with midnight blue, the tallest
one, standing almost straight up, turning bright orange at its tip.
Neck and chest: a very long, thin neck. Down the front of the neck and the middle of the chest runs one single
narrow vertical band of bright flat orange, like a seam of light, ending in a point at the waist. Around it, the
chest is a narrow armor of overlapping off-white plates with midnight blue undersides, with sharp angular shoulders
made of short upright blades, and a thin gold edge on the collar.
Arms: she has no hands. Each arm is a wing of five long, flat, off-white blades with midnight blue shadow sides,
overlapping like the feathers of a folded wing. Her right arm-wing hangs down along her body, its blades reaching
below her waist. Her left arm-wing is stretched out to the side, toward the right of the image, its longest blade
very long and straight like a sword.
Waist and lower body: a very thin waist of midnight blue night with the pale star-chart grid and two small orange
dots, and a thin gold belt. From the waist falls a long skirt of eight to ten narrow off-white blades with midnight
blue undersides, of different lengths, hanging straight down and slightly spread, like a bundle of icicles; the two
longest, in the middle, end in very fine points whose tips turn orange. She has no legs and no feet: the blades are
her lower body, and she floats above the ground. Three small midnight blue diamond shards fall below the longest
blade.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: She twists her body back, her left arm-wing drawn far behind her, all its blades closed together
into one long sword shape, her right arm-wing raised in front of her chest, her crest swept back.
3) Attack release: She untwists and slashes her left arm-wing forward and across toward the bottom-right, its longest
blade stretched out straight like a sword at the end of the cut, her skirt of blades swung out by the turn.
4) Hurt: Pushed backward toward the upper-left, her body bent, her head turned away, both arm-wings crossed in front
of her chest like a shield of blades, her crest thrown forward.
5) Knocked out: Fallen on the ground on her side, her blades scattered flat around her like a dropped bundle of
feathers, her crest lying flat, the orange seam of her chest dark, the comet of her face small and dim grey.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions, same outfit, same colors, same gold pieces and accessories as the reference, nothing added, nothing
removed. She has no hands: her arms are wings of blades, and she never holds anything. Same art style as the
reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a band or a shard. All five poses drawn at exactly the same scale. The character floats and has no feet: in the
four upright poses, the lowest tip of her body rests on the same invisible horizontal line; the knocked-out pose lies
on that same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a
margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no stars in the air, no glow, no light rays, no sparks, no magic, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols other than the ones the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet anywhere.
```

### Animation de sélection <a id="deneb-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> kosmo deneb --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Deneb, the comet: a tall, slender, elegant figure built entirely from long blades, standing upright in the air, the
body slightly twisted, the head turned toward the bottom-right. Nothing on her is round: every shape is a long,
narrow, pointed blade, like a feather cut from sheet metal. Her own color is orange.
Head: a small narrow helmet shaped like a visor, off-white on top and midnight blue below, with a flat blank front.
In place of her face, on the visor, one small bright orange symbol: a disc with three short tapering strokes behind
it, a comet. From the back of the helmet rises a tall crest of four very long, flat, curved blades, fanned out like
the tail feathers of a bird and swept upward and backward: off-white blades edged with midnight blue, the tallest
one, standing almost straight up, turning bright orange at its tip.
Neck and chest: a very long, thin neck. Down the front of the neck and the middle of the chest runs one single
narrow vertical band of bright flat orange, like a seam of light, ending in a point at the waist. Around it, the
chest is a narrow armor of overlapping off-white plates with midnight blue undersides, with sharp angular shoulders
made of short upright blades, and a thin gold edge on the collar.
Arms: she has no hands. Each arm is a wing of five long, flat, off-white blades with midnight blue shadow sides,
overlapping like the feathers of a folded wing. Her right arm-wing hangs down along her body, its blades reaching
below her waist. Her left arm-wing is stretched out to the side, toward the right of the image, its longest blade
very long and straight like a sword.
Waist and lower body: a very thin waist of midnight blue night with the pale star-chart grid and two small orange
dots, and a thin gold belt. From the waist falls a long skirt of eight to ten narrow off-white blades with midnight
blue undersides, of different lengths, hanging straight down and slightly spread, like a bundle of icicles; the two
longest, in the middle, end in very fine points whose tips turn orange. She has no legs and no feet: the blades are
her lower body, and she floats above the ground. Three small midnight blue diamond shards fall below the longest
blade.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.

Draw this same character five times, as the five keyframes of a short "the comet unfolds" animation, from left to
right:
1) Exactly the pose of the reference image, unchanged.
2) She folds both arm-wings tight against her body and lowers her crest, as narrow as a single blade.
3) Climax: she opens everything at once: both arm-wings stretched wide on each side, every blade spread, her crest
fanned out to its full height, her skirt of blades flared like a bell, the tips of the longest blades bright orange.
4) Her arm-wings come halfway down, her crest and skirt closing.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference,
nothing added, nothing removed. She has no hands: her arms are wings of blades, and she never holds anything. Same art
style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per
material separated by hard straight edges, no gradients, no texture, soft light from the upper left. Crisp sharp
edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character floats on the same spot: the
lowest tip of her body stays at the same place in all five (the character does not travel).

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a band or a shard; all five drawn at exactly the same scale and as
large as possible; the lowest tip of the body on the same invisible horizontal line in all five; every pose entirely
visible, nothing cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from
slightly above, the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes (effects are added
later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet anywhere. Image format 3:1, highest
resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="deneb-competences"></a>

Ordre des lignes : Sillage · Étoile du Cygne · Filante · Lame de comète · Impact.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> kosmo "deneb:Sillage" "deneb:Étoile du Cygne" "deneb:Filante" "deneb:Lame de comète" "deneb:Impact"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Deneb, using her five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Deneb, the comet: a tall, slender, elegant figure built entirely from long blades, standing upright in the air, the
body slightly twisted, the head turned toward the bottom-right. Nothing on her is round: every shape is a long,
narrow, pointed blade, like a feather cut from sheet metal. Her own color is orange.
Head: a small narrow helmet shaped like a visor, off-white on top and midnight blue below, with a flat blank front.
In place of her face, on the visor, one small bright orange symbol: a disc with three short tapering strokes behind
it, a comet. From the back of the helmet rises a tall crest of four very long, flat, curved blades, fanned out like
the tail feathers of a bird and swept upward and backward: off-white blades edged with midnight blue, the tallest
one, standing almost straight up, turning bright orange at its tip.
Neck and chest: a very long, thin neck. Down the front of the neck and the middle of the chest runs one single
narrow vertical band of bright flat orange, like a seam of light, ending in a point at the waist. Around it, the
chest is a narrow armor of overlapping off-white plates with midnight blue undersides, with sharp angular shoulders
made of short upright blades, and a thin gold edge on the collar.
Arms: she has no hands. Each arm is a wing of five long, flat, off-white blades with midnight blue shadow sides,
overlapping like the feathers of a folded wing. Her right arm-wing hangs down along her body, its blades reaching
below her waist. Her left arm-wing is stretched out to the side, toward the right of the image, its longest blade
very long and straight like a sword.
Waist and lower body: a very thin waist of midnight blue night with the pale star-chart grid and two small orange
dots, and a thin gold belt. From the waist falls a long skirt of eight to ten narrow off-white blades with midnight
blue undersides, of different lengths, hanging straight down and slightly spread, like a bundle of icicles; the two
longest, in the middle, end in very fine points whose tips turn orange. She has no legs and no feet: the blades are
her lower body, and she floats above the ground. Three small midnight blue diamond shards fall below the longest
blade.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.
She has no hands: her arms are wings of blades, and she never holds anything.

ROW 1, skill "Wake": after a dash, her next shot burns.
1) Idle pose of the reference.
2) She brings her left arm-wing in front of her, its blades closed.
3) Peak: the edges of her left arm-wing blades turned bright orange, and behind her a flat tapering orange trail of
four long pointed strokes, like the tail of a comet.
4) The orange trail shorter, two strokes left.
5) Idle pose, one short orange stroke fading behind her.

ROW 2, skill "Star of the Swan": she sets her star on the ground.
1) Idle pose of the reference.
2) She points the long blade of her left arm-wing down at the ground in front of her.
3) Peak: at the tip of the blade a flat bright orange disc with three short tapering strokes behind it, a small comet,
stands above a thin gold ring lying on the ground.
4) She raises the blade, the orange comet on its gold ring staying in place.
5) Idle pose, the orange comet on its gold ring beside her.

ROW 3, skill "Shooting star": she dashes along a line from one star to the next.
1) Idle pose of the reference.
2) She leans far forward toward the bottom-right, both arm-wings swept straight back, her crest flat against her back.
3) Peak: her whole body stretched into one long diagonal dart; behind her a long flat orange tail of five tapering
strokes, with three small off-white blade shards along it.
4) She straightens up, the orange tail broken into three short strokes behind her.
5) Idle pose, two small orange strokes fading behind her.

ROW 4, skill "Comet blade": a blade of light flies in a straight line.
1) Idle pose of the reference.
2) She draws her left arm-wing far back across her body, its blades closed.
3) Peak: she slashes forward: from the tip of her blade flies a long flat orange crescent, a hard-edged curved blade
of light with an off-white inner edge, pointing toward the bottom-right, two short orange strokes behind it.
4) The orange crescent thinner and farther out, one stroke behind it.
5) Idle pose, one thin orange line fading in front of her.

ROW 5, skill "Impact": she crashes down on the ground.
1) Idle pose of the reference.
2) She folds all her blades tight and rises a little higher, pointing straight down like a spear.
3) Peak: she is planted point-first on the ground, both arm-wings thrown wide; around her point of impact a flat
orange ring on the ground, eight flat triangular slabs of midnight blue tipped up around it, and four short orange
strokes above her.
4) She floats upright again, the orange ring wider and thinner, the slabs fallen flat.
5) Idle pose, a thin orange ring on the ground under her.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference image,
nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted
style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft
light from the upper left.

The skill effects ARE drawn, in the same faceted style: every star, ring, beam, arrow, disc, shard or wall is a solid
opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (her hands or blades, the ground right around
her, the air just in front of or above her) and never reach into another cell. Only orange, off-white, gold, black and
midnight blue for the effects: never use pink, magenta, violet or purple.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. The character floats
and has no feet: within a row, the lowest tip of her body rests on the same invisible horizontal line in all five
frames. Size the character so that she fills most of the height of a row, leaving room above for the effects. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 7. Algol — l'éclipse <a id="algol"></a>

Image à joindre aux trois planches : [algol-se.png](../src/assets/heroes/kosmo/algol-se.png).

### Poses de combat <a id="algol-poses"></a>

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> kosmo algol
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Algol, the eclipse, the giant of the faction: a huge, heavy,
rounded floating figure, shaped like a tall smooth egg
or a great bell, much wider at the bottom than at the top, with no neck: the head and the body are one single
smooth mass. It is covered by a thick, seamless, off-white shell, like a cloak of polished stone, with a few thin
gold angular lines engraved on it. Its light color is deep blue.
In place of the face, high on the rounded top, one single large diamond-shaped eye: a gold diamond frame, a deep blue
diamond inside it, and a bright ring of pale blue light in the center. Two smaller identical diamond eyes are set on
its right shoulder and its right flank.
On its chest and belly the shell opens in a large diamond-shaped window, crossed by a lattice of thin gold bars:
behind the lattice, the night of its body shows, black and deep blue, scattered with small white stars. Two gold
bands cross on its chest above the window.
Its arms are short and thick, hanging at its sides, covered by the white shell down to the wrists; its hands are
big blunt mittens of night, black and deep blue with the pale star-chart grid.
It has no legs: under the wide rim of the shell, its body ends in a ring of heavy black shards pointing downward and
a few falling drops of night, and it floats just above the ground.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: It leans its whole mass backward, its two short arms raised and spread, mittens open, the diamond
eye at its top tilted up.
3) Attack release: It tips its whole mass forward toward the bottom-right like a falling bell, both mittens pushed out
in front of it side by side, the diamond eye wide and aimed straight ahead.
4) Hurt: Rocked backward toward the upper-left, its mass tilted on its rim, both mittens raised in front of the
diamond eye, the eye a thin half-closed slit.
5) Knocked out: Toppled over on its side like a fallen bell, lying on the ground, its mittens limp, its ring of black
shards scattered, the three diamond eyes closed to thin dark lines.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions, same outfit, same colors, same gold pieces and accessories as the reference, nothing added, nothing
removed. It never holds anything, and its great shell never opens wider than its diamond-shaped window. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a band or a shard. All five poses drawn at exactly the same scale. The character floats and has no feet: in the
four upright poses, the lowest tip of its body rests on the same invisible horizontal line; the knocked-out pose lies
on that same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a
margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no stars in the air, no glow, no light rays, no sparks, no magic, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols other than the ones the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet anywhere.
```

### Animation de sélection <a id="algol-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> kosmo algol --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Algol, the eclipse, the giant of the faction: a huge, heavy, rounded floating figure, shaped like a tall smooth egg
or a great bell, much wider at the bottom than at the top, with no neck: the head and the body are one single
smooth mass. It is covered by a thick, seamless, off-white shell, like a cloak of polished stone, with a few thin
gold angular lines engraved on it. Its light color is deep blue.
In place of the face, high on the rounded top, one single large diamond-shaped eye: a gold diamond frame, a deep blue
diamond inside it, and a bright ring of pale blue light in the center. Two smaller identical diamond eyes are set on
its right shoulder and its right flank.
On its chest and belly the shell opens in a large diamond-shaped window, crossed by a lattice of thin gold bars:
behind the lattice, the night of its body shows, black and deep blue, scattered with small white stars. Two gold
bands cross on its chest above the window.
Its arms are short and thick, hanging at its sides, covered by the white shell down to the wrists; its hands are
big blunt mittens of night, black and deep blue with the pale star-chart grid.
It has no legs: under the wide rim of the shell, its body ends in a ring of heavy black shards pointing downward and
a few falling drops of night, and it floats just above the ground.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.

Draw this same character five times, as the five keyframes of a short "the eclipse opens its eye" animation, from left
to right:
1) Exactly the pose of the reference image, unchanged.
2) It sinks a little and closes its three diamond eyes to thin lines, its mittens joined in front of its window.
3) Climax: it rises and spreads its mittens wide: the diamond eye at its top is twice as large, its pale blue ring
bright; the two smaller eyes wide open; behind the gold lattice of its window, one large off-white disc half covered
by a black disc.
4) Its mittens come halfway down, the eyes back to their normal size.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference,
nothing added, nothing removed. It never holds anything, and its great shell never opens wider than its diamond-shaped
window. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character floats on the same spot: the
lowest tip of its body stays at the same place in all five (the character does not travel).

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a band or a shard; all five drawn at exactly the same scale and as
large as possible; the lowest tip of the body on the same invisible horizontal line in all five; every pose entirely
visible, nothing cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from
slightly above, the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes (effects are added
later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet anywhere. Image format 3:1, highest
resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="algol-competences"></a>

Ordre des lignes : Coque · Étoile de Méduse · Regard fixe · Éclipse · Implosion.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> kosmo "algol:Coque" "algol:Étoile de Méduse" "algol:Regard fixe" "algol:Éclipse" "algol:Implosion"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Algol, using its five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Algol, the eclipse, the giant of the faction: a huge, heavy, rounded floating figure, shaped like a tall smooth egg
or a great bell, much wider at the bottom than at the top, with no neck: the head and the body are one single
smooth mass. It is covered by a thick, seamless, off-white shell, like a cloak of polished stone, with a few thin
gold angular lines engraved on it. Its light color is deep blue.
In place of the face, high on the rounded top, one single large diamond-shaped eye: a gold diamond frame, a deep blue
diamond inside it, and a bright ring of pale blue light in the center. Two smaller identical diamond eyes are set on
its right shoulder and its right flank.
On its chest and belly the shell opens in a large diamond-shaped window, crossed by a lattice of thin gold bars:
behind the lattice, the night of its body shows, black and deep blue, scattered with small white stars. Two gold
bands cross on its chest above the window.
Its arms are short and thick, hanging at its sides, covered by the white shell down to the wrists; its hands are
big blunt mittens of night, black and deep blue with the pale star-chart grid.
It has no legs: under the wide rim of the shell, its body ends in a ring of heavy black shards pointing downward and
a few falling drops of night, and it floats just above the ground.

Faction look (the Kosmo, a people made of starry night): a body of living night, smooth midnight blue and
near-black, covered with a thin regular grid of pale straight lines like a star chart; no face, only one flat glowing
symbol in its place; angular pieces of polished gold; clothes made of stiff bands of off-white square tiles; no legs
and no feet, the lower body breaks up into sharp midnight blue shards and the character floats above the ground.
It never holds anything, and its great shell never opens wider than its diamond-shaped window.

ROW 1, skill "Shell": its shell softens the first wound of each turn.
1) Idle pose of the reference.
2) It draws its mittens in against its sides.
3) Peak: in front of it stands a second shell: a flat off-white shield shaped like half a bell, with thin gold angular
lines and one deep blue diamond in its center, three small off-white chips flying off its edge.
4) The shield thinner, cracked by one straight line.
5) Idle pose, two small off-white chips on the ground in front of it.

ROW 2, skill "Star of Medusa": it sets its star on the ground.
1) Idle pose of the reference.
2) It lowers one mitten toward the ground in front of it.
3) Peak: under its mitten a flat gold diamond frame holding a deep blue diamond with a pale blue ring in its center,
an eye, stands upright above a thin gold ring lying on the ground.
4) It raises its mitten, the blue eye on its gold ring staying in place.
5) Idle pose, the blue eye on its gold ring beside it.

ROW 3, skill "Fixed gaze": its stare roots an enemy to the spot.
1) Idle pose of the reference.
2) It turns its top so that the diamond eye faces the bottom-right, the eye narrowing.
3) Peak: the eye wide open: from it leaves a flat deep blue beam, a hard-edged wedge, toward the bottom-right; at the
end of the beam a flat pale blue diamond ringed by four short straight blue bars, like a lock.
4) The beam a thin line, the blue lock smaller.
5) Idle pose, one small pale blue diamond fading in front of it.

ROW 4, skill "Eclipse": it blinds every enemy around it.
1) Idle pose of the reference.
2) It raises both mittens above its top, on each side of the diamond eye.
3) Peak: above it a large flat off-white disc almost fully covered by a flat black disc, a thin bright off-white
crescent left on one side; around its rim on the ground a wide flat ring of midnight blue shadow with a jagged edge.
4) The black disc sliding off, half of the off-white disc showing, the shadow ring thinner.
5) Idle pose, a small black disc fading above it.

ROW 5, skill "Black hole": it collapses a star and swallows what is near.
1) Idle pose of the reference.
2) It opens both mittens wide toward the bottom-right, its window lattice bright gold.
3) Peak: in front of it a flat black disc ringed by a thin deep blue ring and a wider tilted off-white ring; six small
off-white and gold shards and one small gold ring are stretched into thin strokes pointing into the disc.
4) The black disc half its size, the off-white ring broken in three arcs.
5) Idle pose, a tiny black dot with a thin blue ring fading in front of it.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference image,
nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted
style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft
light from the upper left.

The skill effects ARE drawn, in the same faceted style: every star, ring, beam, arrow, disc, shard or wall is a solid
opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (its hands or blades, the ground right around
it, the air just in front of or above it) and never reach into another cell. Only deep blue, off-white, gold, black
and midnight blue for the effects: never use pink, magenta, violet or purple.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. The character floats
and has no feet: within a row, the lowest tip of its body rests on the same invisible horizontal line in all five
frames. Size the character so that it fills most of the height of a row, leaving room above for the effects. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

---

## 8. Wezen — l'étoile effondrée <a id="wezen"></a>

Image à joindre aux trois planches : [wezen-se.png](../src/assets/heroes/kosmo/wezen-se.png).

Sa cape porte une bande violet sombre : les scripts tournent **sans** `--sans-rose`, contrairement aux sept autres.

### Poses de combat <a id="wezen-poses"></a>

```bash
python3 scripts/pose-sheet.py <planche> kosmo wezen
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Wezen, the collapsed star, a living black hole: a tall, slender figure, the dark one of his people. His head is a
smooth pure black wedge between two very long straight gold horns that rise high on each side; in place of his face,
one ember orange symbol: a ring crossed by a thin horizontal line that sticks out on both sides. His own color is
ember orange. Three small black spheres float around his head, the one above it wearing a thin orange ring.
His body is pure black, covered with a thin gold star-chart grid with small gold dots where the lines cross. He has a
tall angular gold collar open in a V, a gold knot in the middle of his chest and a gold V-shaped belt.
A great stiff faceted cloak hangs from his shoulders and spreads wide behind him, its top edge cut in sharp black
points, a gold constellation drawn on its upper left; the cloak is black and charcoal at the top, then one band of
dark dusky violet, then crimson, and it ends in long ragged tongues of bright orange, like embers.
His two arms are long and thin, black with the gold grid, ending in long hands with sharp slender fingers. His left
hand is raised, fingers curled downward like a puppeteer's; just under it floats a small black sphere with a thin
orange ring, and three small gold square shards fall from his fingers toward it: his black hole. His right hand is
held low and open, palm up, fingers spread.
Below the belt his body narrows into a long black point, then into falling black and orange diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night covered with a thin regular grid of
straight lines like a star chart; no face, only one flat symbol in its place; angular pieces of polished gold; no legs
and no feet, the lower body breaks up into sharp shards and the character floats above the ground. Wezen is the
exception of his people: everything that is white on the others is black or ember orange on him. No white anywhere.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: He draws both hands together in front of his chest, the long fingers curled like a cage around the
black sphere, his shoulders raised, his body leaning back, the cloak gathered close.
3) Attack release: He thrusts his left arm straight out toward the bottom-right, fingers spread wide, the black sphere
pushed out ahead of his palm, his right hand pulled back behind him, his body leaning forward, the cloak thrown back.
4) Hurt: Pushed backward toward the upper-left, his body bent, his head turned away, one long forearm raised across
his face, the cloak whipped forward around him, the black sphere knocked a little away from his hand.
5) Knocked out: Fallen on the ground on his side, the cloak spread flat under him like a dying fire, his long arms
limp, his fingers open, the black sphere resting on the ground without its ring, the symbol of his face small and
dim grey, the three little spheres fallen beside his head.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions, same outfit, same colors, same gold pieces and accessories as the reference, nothing added, nothing
removed. The small black sphere with its thin orange ring always floats near his hands. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat
tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
horn, a finger or a shard. All five poses drawn at exactly the same scale. The character floats and has no feet: in
the four upright poses, the lowest tip of his body rests on the same invisible horizontal line; the knocked-out pose
lies on that same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a
margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no stars in the air, no glow, no light rays, no sparks, no magic, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols other than the ones the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No bright pink and no magenta anywhere in the character: the only violet is the dark dusky band of his cloak, exactly as in the reference.
```

### Animation de sélection <a id="wezen-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> kosmo wezen --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Wezen, the collapsed star, a living black hole: a tall, slender figure, the dark one of his people. His head is a
smooth pure black wedge between two very long straight gold horns that rise high on each side; in place of his face,
one ember orange symbol: a ring crossed by a thin horizontal line that sticks out on both sides. His own color is
ember orange. Three small black spheres float around his head, the one above it wearing a thin orange ring.
His body is pure black, covered with a thin gold star-chart grid with small gold dots where the lines cross. He has a
tall angular gold collar open in a V, a gold knot in the middle of his chest and a gold V-shaped belt.
A great stiff faceted cloak hangs from his shoulders and spreads wide behind him, its top edge cut in sharp black
points, a gold constellation drawn on its upper left; the cloak is black and charcoal at the top, then one band of
dark dusky violet, then crimson, and it ends in long ragged tongues of bright orange, like embers.
His two arms are long and thin, black with the gold grid, ending in long hands with sharp slender fingers. His left
hand is raised, fingers curled downward like a puppeteer's; just under it floats a small black sphere with a thin
orange ring, and three small gold square shards fall from his fingers toward it: his black hole. His right hand is
held low and open, palm up, fingers spread.
Below the belt his body narrows into a long black point, then into falling black and orange diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night covered with a thin regular grid of
straight lines like a star chart; no face, only one flat symbol in its place; angular pieces of polished gold; no legs
and no feet, the lower body breaks up into sharp shards and the character floats above the ground. Wezen is the
exception of his people: everything that is white on the others is black or ember orange on him. No white anywhere.

Draw this same character five times, as the five keyframes of a short "the collapsed star swallows the light"
animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He bows his head and closes the cloak around himself with both arms, a narrow dark spindle, only the two gold
horns and the orange hem showing; the black sphere hidden inside.
3) Climax: he throws both arms wide and high, the cloak flung open like two wings of embers, his head raised; the
black sphere, twice as large, floats above his head between the tips of his horns, its orange ring tilted, and the
three little spheres and six gold square shards are caught in a tight circle around it.
4) His arms come halfway down, the sphere sinking back toward his left hand and shrinking, the cloak settling.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference,
nothing added, nothing removed. The small black sphere with its thin orange ring always floats near his hands. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat
tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character floats on the same spot: the
lowest tip of his body stays at the same place in all five (the character does not travel).

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a horn, a finger or a shard; all five drawn at exactly the same scale and as
large as possible; the lowest tip of the body on the same invisible horizontal line in all five; every pose entirely
visible, nothing cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from
slightly above, the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes (effects are added
later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. No bright pink and no magenta anywhere in the character: the only violet is the dark dusky band of his cloak, exactly as in the reference. Image format 3:1, highest resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="wezen-competences"></a>

Ordre des lignes : Horizon · Singularité · Absorption · Lentille · Point de non-retour.

```bash
python3 scripts/skill-sheet.py <planche> kosmo "wezen:Horizon" "wezen:Singularité" "wezen:Absorption" "wezen:Lentille" "wezen:Point de non-retour"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Wezen, using his five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Wezen, the collapsed star, a living black hole: a tall, slender figure, the dark one of his people. His head is a
smooth pure black wedge between two very long straight gold horns that rise high on each side; in place of his face,
one ember orange symbol: a ring crossed by a thin horizontal line that sticks out on both sides. His own color is
ember orange. Three small black spheres float around his head, the one above it wearing a thin orange ring.
His body is pure black, covered with a thin gold star-chart grid with small gold dots where the lines cross. He has a
tall angular gold collar open in a V, a gold knot in the middle of his chest and a gold V-shaped belt.
A great stiff faceted cloak hangs from his shoulders and spreads wide behind him, its top edge cut in sharp black
points, a gold constellation drawn on its upper left; the cloak is black and charcoal at the top, then one band of
dark dusky violet, then crimson, and it ends in long ragged tongues of bright orange, like embers.
His two arms are long and thin, black with the gold grid, ending in long hands with sharp slender fingers. His left
hand is raised, fingers curled downward like a puppeteer's; just under it floats a small black sphere with a thin
orange ring, and three small gold square shards fall from his fingers toward it: his black hole. His right hand is
held low and open, palm up, fingers spread.
Below the belt his body narrows into a long black point, then into falling black and orange diamond shards.

Faction look (the Kosmo, a people made of starry night): a body of living night covered with a thin regular grid of
straight lines like a star chart; no face, only one flat symbol in its place; angular pieces of polished gold; no legs
and no feet, the lower body breaks up into sharp shards and the character floats above the ground. Wezen is the
exception of his people: everything that is white on the others is black or ember orange on him. No white anywhere.
The small black sphere with its thin orange ring always floats near his hands.

ROW 1, skill "Horizon": shots and spells that pass near his black hole lose strength.
1) Idle pose of the reference.
2) He lifts the black sphere in his left hand up to the height of his face.
3) Peak: the sphere, larger, in front of him; a flat pale yellow arrow coming from the right bends sharply downward
around it and breaks into three short pieces, a wide flat orange ring standing around the sphere.
4) Only two small yellow pieces left, falling; the orange ring thinner.
5) Idle pose, one short yellow shard dropping beside the sphere.

ROW 2, skill "Singularity": he opens his black hole on the ground.
1) Idle pose of the reference.
2) He lowers his left hand toward the ground in front of him, fingers pointing down, the sphere under his fingertips.
3) Peak: under his open hand a black sphere with its orange ring, crossed by a thin orange line, stands above a thin
gold ring lying on the ground; four gold square shards fall into it from his fingers.
4) He draws his hand back, the black hole on its gold ring staying in place.
5) Idle pose, the black hole on its gold ring beside him.

ROW 3, skill "Absorption": he swallows an enemy's bonuses and feeds on them.
1) Idle pose of the reference.
2) He stretches his right arm out toward the bottom-right, palm up, fingers hooked, the black sphere above his palm.
3) Peak: five bright gold arrowheads, stretched thin, fly from the right into the sphere above his palm; his left
hand is pressed against the gold knot of his chest, which shines brighter gold.
4) Two thin gold arrowheads left, almost inside the sphere; the sphere a little larger.
5) Idle pose, one small gold spark above the sphere.

ROW 4, skill "Lens": allies shoot through the black hole as if they stood there.
1) Idle pose of the reference.
2) He raises both hands in front of him, the black sphere floating between his two palms.
3) Peak: he pulls his hands apart; between them the sphere wears a wide flat orange ring like a lens, and two flat
gold rays coming from the left curve around it, one above and one below, and cross again on the right in one gold
four-pointed star.
4) The two rays thinner, the gold star smaller.
5) Idle pose, a thin orange ring left around the sphere.

ROW 5, skill "Point of no return": enemies near the black hole cannot leave it.
1) Idle pose of the reference.
2) He raises both arms above his head, fingers spread, the cloak lifting behind him.
3) Peak: he closes both hands into fists and pulls them down: on the ground in front of him lies a wide flat closed
orange ring with the black sphere in its center, and four flat orange arrow shapes standing on the ring all point
inward to the sphere.
4) The orange ring smaller and tighter, two arrows left.
5) Idle pose, a thin orange ring on the ground around the sphere.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head and face symbol, same
body proportions and size, same outfit, same colors, same gold pieces and accessories as the attached reference image,
nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat
tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every sphere, ring, ray, arrow, star or shard is a solid
opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (his hands, the ground right around him, the air
just in front of or above him) and never reach into another cell. Only ember orange, gold, pale yellow and black for
the effects: never use white, pink, magenta, violet or purple in an effect.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. The character floats
and has no feet: within a row, the lowest tip of his body rests on the same invisible horizontal line in all five
frames. Size the character so that he fills most of the height of a row, leaving room above for the effects. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. No bright pink and no magenta anywhere in the character: the only violet is the dark dusky band of his cloak, exactly as in the reference.
```
