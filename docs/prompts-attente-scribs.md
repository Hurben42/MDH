# Scribs : poses de repos et animations d'attente (17 décembre)

Suite de `docs/poses-attente.md`. Quatre planches de 2 héros × 5 images. Image 1 et image 5 de chaque ligne =
la pose de repos du plateau ; images 2 à 4 = la petite scène d'attente.

| Planche | Héros | Pose de repos | Joindre (dans l'ordre) |
|---|---|---|---|
| A | Sukel, Kujom | **nouvelle** | `scribs/sukel-se.png`, `scribs/kujom-se.png` |
| B | Oka, Maboa | **nouvelle** | `scribs/oka-se.png`, `scribs/maboa-se.png` |
| C | Koav, Blac | inchangée | `scribs/koav-se.png`, `scribs/poses/blac-idle.png` |
| D | Skara, Kuntur | inchangée | `scribs/poses/skara-idle.png`, `scribs/poses/kuntur-idle.png` |

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> scribs "sukel:attente" "kujom:attente"` (etc.), puis
l'image 1 de chaque ligne devient la pose de repos du plateau.

## Planche A : Sukel, Kujom (nouvelle pose de repos)

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Scribs, a people of undead bird shamans,
five frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Sukel, 2) Kujom. For both characters frame 1 is a NEW calm rest pose described below, not the pose of the reference:
only the pose changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Sukel, bottom row = Kujom. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Sukel, an undead bird shaman: a bird skull with two small horns and glowing yellow eyes, a huge white
feather headdress tied with red bands, a thin skeletal pale beige body, bone and red cloth ornaments, a sun-wheel
medallion, rolled scrolls hanging at his belt, a long twisted wooden staff with a dark spear point, and a parchment
scroll.

1) Rest pose: the staff planted upright beside him in one hand, the scroll rolled up and held low in the other hand, no floating runes and no flames around his head.
2) He lifts the rolled scroll in front of his chest.
3) He unrolls the scroll and reads it, his skull tilted down.
4) He rolls the scroll back up.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Kujom, an undead bird hunter: a bird skull with glowing yellow eyes and a brown and orange feather crest,
a thin skeletal body, a quiver of arrows on his back, a brown leather falconry glove on one arm, a pale bone bow, red
cloth, rolled scrolls at his belt, and his companion, a white-headed eagle.

1) Rest pose: his gloved arm lowered, the eagle perched calmly on his shoulder, the bow held low in the other hand, pointing down.
2) The eagle lifts its head and starts to open its wings.
3) The eagle spreads its wings wide on his shoulder, chest puffed out, beak open in a cry.
4) The eagle folding its wings back, Kujom glancing at it.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (a puff of dust), as solid opaque faceted shapes with sharp
edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the character, inside its cell. No
other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a bow, a sword, a wing, a feather or the
eagle. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible horizontal
ground line; each character as large as possible within its row. Every figure entirely visible with a margin, nothing
cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters, except Maboa's own pale pink head and legs, which stay clearly lighter and warmer than the background.
```

## Planche B : Oka, Maboa (nouvelle pose de repos)

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Scribs, a people of undead bird shamans,
five frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Oka, 2) Maboa. For both characters frame 1 is a NEW calm rest pose described below, not the pose of the reference:
only the pose changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Oka, bottom row = Maboa. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Oka, a tall undead bird swordsman: a cream bird skull with glowing green eyes and a cream feather crest, a
long cream feather cloak falling like folded wings, a small parchment hung on his chest, a sun-wheel medallion, red
cloth, scrolls at his belt, feathered legs with dark claws, and a long thin curved sword with a pale green edge.

1) Rest pose: the curved sword held point down along his side, his other hand lowered and resting on the hilt beside it, no raised hand.
2) He raises the sword in front of him, the blade upright.
3) He turns the blade to look at its pale green edge, the skull tilted.
4) He lowers the sword again.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Maboa, an undead vulture alchemist: a bare pink vulture head with a cream feather crest and glowing green
eyes, a ragged brown feather cloak, an olive-green patterned snake coiled around his neck and shoulders, a round
green potion flask, scrolls and a sun-wheel medallion at his belt, red cloth, long thin pink legs with talons.

1) Rest pose: the green flask hanging from his belt, both hands joined in front of him, the snake resting on his shoulders.
2) He takes the flask from his belt.
3) He uncorks the flask and sniffs it, a tiny green faceted wisp, the snake flicking its tongue beside his face.
4) He corks the flask and hangs it back on his belt.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (a puff of dust), as solid opaque faceted shapes with sharp
edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the character, inside its cell. No
other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a bow, a sword, a wing, a feather or the
eagle. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible horizontal
ground line; each character as large as possible within its row. Every figure entirely visible with a margin, nothing
cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters, except Maboa's own pale pink head and legs, which stay clearly lighter and warmer than the background.
```

## Planche C : Koav, Blac (pose inchangée)

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Scribs, a people of undead bird shamans,
five frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Koav, 2) Blac. For both characters frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Koav, bottom row = Blac. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Koav, a crouched undead bird assassin: a toothy bird skull with glowing yellow eyes and a dark grey feather
crest, thin skeletal limbs with long claws, a black snake coiled on one arm, green poison vials, scrolls and a
sun-wheel medallion at his belt, a bone dagger, red cloth.

1) Rest pose: exactly the pose of his reference.
2) The black snake slides up his arm toward his shoulder.
3) The snake coiled around his neck, its head raised and hissing beside his skull.
4) The snake sliding back down onto his arm.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Blac, a hunched crow scribe: dark grey-blue feathers and a hooded feather cloak, a beaked face with
glowing green eyes, a huge wooden backpack stacked with rolled scrolls and hanging parchments, a brown leather
satchel with quills and arrows, green vials at his belt, an open book in one hand and a black quill pen in the other.

1) Rest pose: exactly the pose of his reference.
2) He turns a page of his book with the tip of the quill.
3) He dips the quill into a small inkwell at his satchel.
4) He writes a line in the book, beak close to the page.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (a puff of dust), as solid opaque faceted shapes with sharp
edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the character, inside its cell. No
other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a bow, a sword, a wing, a feather or the
eagle. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible horizontal
ground line; each character as large as possible within its row. Every figure entirely visible with a margin, nothing
cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters, except Maboa's own pale pink head and legs, which stay clearly lighter and warmer than the background.
```

## Planche D : Skara, Kuntur (pose inchangée)

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Scribs, a people of undead bird shamans,
five frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Skara, 2) Kuntur. For both characters frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Skara, bottom row = Kuntur. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Skara, an undead bird chieftain: a bone bird mask with gold ornaments and glowing green eyes, a huge
headdress of red, yellow and blue macaw feathers, a long red feather cape, a red patterned tabard, scrolls and a red
gem medallion at the belt, a tall wooden staff topped with a spiral stone and macaw feathers.

1) Rest pose: exactly the pose of his reference.
2) He lifts his staff a little off the ground.
3) He strikes the ground with the staff, a small puff of pale dust at its foot, the macaw feathers of his headdress quivering.
4) The feathers settling.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Kuntur, a big undead condor warrior: huge black and white wings folded at his sides, a white feather ruff
around the neck, a bare red condor head under a bone skull mask, dark red and purple cloth, a sun-wheel medallion
belt with scrolls, strong grey legs with long talons.

1) Rest pose: exactly the pose of his reference.
2) He opens his wings halfway.
3) He shakes his half-open wings, the feathers ruffled, his ruff puffed up.
4) He folds the wings back against his body.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (a puff of dust), as solid opaque faceted shapes with sharp
edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the character, inside its cell. No
other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a bow, a sword, a wing, a feather or the
eagle. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible horizontal
ground line; each character as large as possible within its row. Every figure entirely visible with a margin, nothing
cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters, except Maboa's own pale pink head and legs, which stay clearly lighter and warmer than the background.
```
