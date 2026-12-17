# Drakko : poses de repos et animations d'attente (17 décembre)

Suite de `docs/poses-attente.md`. Planches de 2 héros × 5 images. Image 1 et image 5 de chaque ligne = la pose de
repos du plateau ; images 2 à 4 = la petite scène d'attente. Chaque personnage a exactement deux bras.

| Planche | Héros | Pose de repos | Joindre (dans l'ordre) |
|---|---|---|---|
| A | Trakna, Jikh | **nouvelle** | `drakko/trakna-se.png`, `drakko/jikh-se.png` |
| B | Flink, Malkhor | **nouvelle** | `drakko/flink-se.png`, `drakko/malkhor-se.png` |
| C | Kalha, Mouza | inchangée | `drakko/kalha-se.png`, `drakko/mouza-se.png` |
| D | Azrok, Vivécorce (Elfes, à refaire) | inchangée | `drakko/azrok-se.png`, `elfe/vivecorce-se.png` |
| E | Vivécorce, Brakkar | fait (17 déc.) : ligne de Vivécorce rejetée (trois mains) | — |

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> drakko "trakna:attente" "jikh:attente"` (etc.) ;
planche D coupée en deux lignes (Azrok → drakko, Vivécorce → elfe).

## Planche A : Trakna, Jikh

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Drakko, a people of fire demons and
dragon-kin, five frames each, 10 figures in total. The two attached images are the exact character references, in
this order: 1) Trakna, 2) Jikh. For both characters frame 1 is a NEW calm rest pose described below, not the pose of
the reference: only the pose changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Trakna, bottom row = Jikh. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet (or, for flying
characters, the height at which they float) never move.

TOP ROW, Trakna, a Drakko fire sorceress: a dragon-woman with a horned dragon head crowned by a mane of yellow and
orange flames, big red and orange wings with burning tattered edges, a red dress with a ragged flaming skirt, purple
puffed sleeves, a leather belt and pouch, grey scaled legs with claws.

1) Rest pose: standing calmly on the ground, both arms lowered along her body, empty hands, no fire in her hands, no fire breath, her wings half folded behind her, the flames of her mane calm.
2) She lifts her wings.
3) One big beat of her wings, spread wide open, a few orange embers falling from their burning edges.
4) The wings folding back.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Jikh, a Drakko bomber: a lean grey dragon-kin with small horns and a sly grin, tattered olive-green bat
wings, a red hooded scarf, ragged green and khaki clothes with bandages, a belt hung with round black bombs with tiny
lit fuses.

1) Rest pose: standing calmly on the ground on both feet (no longer leaping), both arms lowered, no bomb in his hands, all the bombs hanging at his belt, wings folded.
2) He takes one bomb from his belt with his left hand.
3) He tosses the bomb up in the air and watches it with a sly grin, its fuse sparking, his left hand open below it.
4) He catches the bomb in his left hand and hangs it back on his belt.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size. Hands: each object stays in the same hand as in the reference unless a
frame says otherwise. 'Right hand' and 'left hand' always mean the character's own hands: in this 3/4 view turned
toward the bottom-right, the character's right hand is the one on the LEFT side of the image and the left hand is the
one on the RIGHT side of the image. Every character has exactly two arms and two hands (or paws), as in the
reference: never a third arm or hand, never a hand that disappears, never an object floating without a hand holding
it.

Effects: only the small effects named in a row are drawn (a small flame, embers, a puff of smoke, sparks), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a wing, a tail, a flame, a club, a sword, a gun
or a log. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche B : Flink, Malkhor

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Drakko, a people of fire demons and
dragon-kin, five frames each, 10 figures in total. The two attached images are the exact character references, in
this order: 1) Flink, 2) Malkhor. For both characters frame 1 is a NEW calm rest pose described below, not the pose
of the reference: only the pose changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Flink, bottom row = Malkhor. Each row is a short, quiet idle moment while the character waits
for its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and
ends on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet (or, for
flying characters, the height at which they float) never move.

TOP ROW, Flink, a Drakko knight: a dark red armored dragon warrior with spiky dark purple armor plates, a horned
helmet with a narrow visor, big red bat wings, a long dark red tail ending in an arrow tip, a long red sword with
dark runes in his right hand.

1) Rest pose: standing calmly, the sword held low in his right hand, point down to the ground, his left hand lowered, empty, no flame, wings folded.
2) He raises his left hand, palm up, in front of his chest.
3) A small orange faceted flame grows in his left palm; he looks at it.
4) He closes his left fist, the flame snuffed out in a tiny grey puff of smoke.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Malkhor, a Drakko demon alchemist: a tall red demon with long horns, glowing yellow eyes, big dark red
bat wings, spiked shoulder plates, a belt with three round potion flasks (red, green and orange), a long dark brown
robe burning with orange embers at its hem, a long thin tail.

1) Rest pose: standing calmly, both arms lowered, both hands resting on the potion flasks at his belt, no flames in his hands, wings folded.
2) He takes the orange flask from his belt with his right hand.
3) He holds the flask up to his eyes; the orange potion bubbles, a few small orange bubbles popping out of its neck.
4) He hangs the flask back on his belt.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size. Hands: each object stays in the same hand as in the reference unless a
frame says otherwise. 'Right hand' and 'left hand' always mean the character's own hands: in this 3/4 view turned
toward the bottom-right, the character's right hand is the one on the LEFT side of the image and the left hand is the
one on the RIGHT side of the image. Every character has exactly two arms and two hands (or paws), as in the
reference: never a third arm or hand, never a hand that disappears, never an object floating without a hand holding
it.

Effects: only the small effects named in a row are drawn (a small flame, embers, a puff of smoke, sparks), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a wing, a tail, a flame, a club, a sword, a gun
or a log. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche C : Kalha, Mouza

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Drakko, a people of fire demons and
dragon-kin, five frames each, 10 figures in total. The two attached images are the exact character references, in
this order: 1) Kalha, 2) Mouza. For both characters frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Kalha, bottom row = Mouza. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet (or, for flying
characters, the height at which they float) never move.

TOP ROW, Kalha, a Drakko brute: a fat red demon ogre with big curved horns, a wide grin with fangs and a long tongue,
small red bat wings, spiked bracers, a studded belt with a horned skull buckle, a ragged red skirt, and a big wooden
club carved with a dragon head and a glowing orange end, held in his left hand.

1) Rest pose: exactly the pose of his reference image, the club in his left hand.
2) He takes a deep breath, cheeks puffed.
3) He spits a short orange faceted flame toward the bottom-right, his tongue out.
4) A small puff of grey smoke from his mouth, he licks his lips.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Mouza, a little Drakko fire dragon: a small long red and yellow eastern dragon with flaming orange and
yellow wings and a mane of flames, long thin golden whiskers, a purple scarf with a golden bell, a pouch of red
firecrackers, a long tail ending in a flame, floating in the air.

1) Rest pose: exactly the pose of its reference image.
2) Its long whiskers wave and its body starts to curl.
3) It curls its long body into a loop in the air, chasing its own flaming tail, the bell ringing.
4) It uncurls, whiskers floating.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size. Hands: each object stays in the same hand as in the reference unless a
frame says otherwise. 'Right hand' and 'left hand' always mean the character's own hands: in this 3/4 view turned
toward the bottom-right, the character's right hand is the one on the LEFT side of the image and the left hand is the
one on the RIGHT side of the image. Every character has exactly two arms and two hands (or paws), as in the
reference: never a third arm or hand, never a hand that disappears, never an object floating without a hand holding
it.

Effects: only the small effects named in a row are drawn (a small flame, embers, a puff of smoke, sparks), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a wing, a tail, a flame, a club, a sword, a gun
or a log. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche D : Azrok, Vivécorce

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Drakko, a people of fire demons and
dragon-kin, five frames each, 10 figures in total. The two attached images are the exact character references, in
this order: 1) Azrok, 2) Vivécorce. Top row: frame 1 is exactly the pose of its reference image. Bottom row: frame 1
is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Azrok, bottom row = Vivécorce. Each row is a short, quiet idle moment while the character waits
for its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and
ends on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet (or, for
flying characters, the height at which they float) never move.

TOP ROW, Azrok, a Drakko gunslinger: a big red demon with tall horns and a cigar in his mouth, ragged black wings of
smoke and ink, a long dark leather coat burning with orange embers at its hem, a golden chain, a belt with a skull
buckle, spiked bracers, and a big double-barreled blunderbuss held across his body in both hands.

1) Rest pose: exactly the pose of his reference image, the blunderbuss held across his body in both hands.
2) He takes a long puff of his cigar, its tip glowing orange.
3) He blows a ring of grey smoke, a few orange embers dropping from the barrels of his gun.
4) The smoke ring drifting away.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Vivécorce, an elf of the forest turned into a walking tree: a tall thin body of twisted brown wood and
roots covered with green and red leaves, a bark face with glowing eyes, branches with red and green leaves on his
head, long root-like fingers. He has exactly TWO arms: his left arm is bent up and holds a big broken log on his left
shoulder, his right arm hangs down along his body.

1) Rest pose: exactly the pose of his reference image: the left arm bent up holding the log on his left shoulder, the right arm hanging down. In this whole row NEITHER arm moves: only the head, the branches and the leaves move.
2) The branches on his head start to sway in the wind.
3) The branches swaying wide, a few red and green leaves falling around him, he slowly closes his glowing eyes.
4) The branches settling, his eyes opening again, the last leaf falling.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size. Hands: each object stays in the same hand as in the reference unless a
frame says otherwise. 'Right hand' and 'left hand' always mean the character's own hands: in this 3/4 view turned
toward the bottom-right, the character's right hand is the one on the LEFT side of the image and the left hand is the
one on the RIGHT side of the image. Every character has exactly two arms and two hands (or paws), as in the
reference: never a third arm or hand, never a hand that disappears, never an object floating without a hand holding
it.

Effects: only the small effects named in a row are drawn (a small flame, embers, a puff of smoke, sparks), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a wing, a tail, a flame, a club, a sword, a gun
or a log. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche E : Vivécorce, Brakkar

```text
Idle animation sheet for a fantasy tactics video game: two characters from two different peoples (a walking tree of
the forest elves and a dragon-kin Drakko warrior), five frames each, 10 figures in total. The two attached images are
the exact character references, in this order: 1) Vivécorce, 2) Brakkar. For both characters frame 1 is exactly the
pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Vivécorce, bottom row = Brakkar. Each row is a short, quiet idle moment while the character
waits for its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation
starts and ends on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet
(or, for the hovering Brakkar, the height at which he floats) never move.

TOP ROW, Vivécorce, an elf of the forest turned into a walking tree: a tall thin body of twisted brown wood and roots
covered with green and red leaves, a bark face with glowing eyes, branches with red and green leaves on his head,
long root-like fingers, and a big broken log carried on his left shoulder, held by his left hand.

1) Rest pose: exactly the pose of his reference image, the log on his left shoulder held by his left hand, his right arm hanging at his side.
2) A small blue bird flies down toward the log.
3) The bird lands on the end of the log; Vivécorce slowly turns his head to look at it, a gentle face.
4) The bird takes off again, a leaf falling from the log.
5) Rest pose, exactly as frame 1, no bird.

BOTTOM ROW, Brakkar, a Drakko warrior: a hulking dragon-kin brute hovering just above the ground on big tattered
olive-green bat wings with bone claws, a horned dragon head with glowing yellow eyes and sharp teeth, a mane of dull
purple feathers, wisps of pale green smoke from his shoulders, heavy studded brown leather and bronze armor, a red
ragged scarf, clawed feet, and a big curved bone blade held in his right hand.

1) Rest pose: exactly the pose of his reference image, the curved bone blade in his right hand, hovering on his wings.
2) He lifts the blade in front of his chest and looks at its edge.
3) He scrapes the claws of his left hand along the edge of the blade to sharpen it, a few small orange faceted sparks flying, a grim grin.
4) He tests the edge with his thumb, satisfied.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size. Hands: each object stays in the same hand as in the reference unless a
frame says otherwise. 'Right hand' and 'left hand' always mean the character's own hands: in this 3/4 view turned
toward the bottom-right, the character's right hand is the one on the LEFT side of the image and the left hand is the
one on the RIGHT side of the image. Hands and claws keep the number of fingers of the reference; never an extra hand
or arm, never a hand that disappears, never an object floating without a hand holding it.

Effects: only the small effects named in a row are drawn (a small bird, a few falling leaves, a few small sparks), as
solid opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close
to the character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not the log, a branch, a wing or the blade. Within a
row, all five figures are drawn at exactly the same scale and rest on the same invisible horizontal ground line; each
character as large as possible within its row. Every figure entirely visible with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters: the patches on Brakkar's wings and his feathers are a dull muted purple and olive, never pink or magenta.
```
