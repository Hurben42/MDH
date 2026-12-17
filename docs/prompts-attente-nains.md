# Nains : poses de repos et animations d'attente (17 décembre)

Suite de `docs/poses-attente.md`. Quatre planches de 2 héros × 5 images. Image 1 et image 5 de chaque ligne =
la pose de repos du plateau ; images 2 à 4 = la petite scène d'attente. Les planches C et D remplacent la planche
d'attente 3 × 5 de `docs/prompts-refonte-nains.md` § 5.1 (Faria, Baldur, Thorak, avec leur nouveau dessin).

| Planche | Héros | Pose de repos | Joindre (dans l'ordre) |
|---|---|---|---|
| A | Bromm, Korso | **nouvelle** | `nain/bromm-se.png`, `nain/korso-se.png` |
| B | Brenna, Frym | **nouvelle** / inchangée | `nain/brenna-se.png`, `nain/poses/frym-idle.png` |
| C | Merlo, Faria | inchangée / **nouvelle** | `nain/poses/merlo-idle.png`, `nain/faria-se.png` |
| D | Baldur, Thorak | **nouvelle** | `nain/baldur-se.png`, `nain/thorak-se.png` |

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> nain "bromm:attente" "korso:attente"` (etc.), puis
l'image 1 de chaque ligne devient la pose de repos du plateau.

## Planche A : Bromm, Korso

```text
Idle animation sheet for a fantasy tactics video game: two characters of the dwarf clans, five frames each, 10
figures in total. The two attached images are the exact character references, in this order: 1) Bromm, 2) Korso. For
both characters frame 1 is a NEW calm rest pose described below, not the pose of the reference: only the pose
changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Bromm, bottom row = Korso. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Bromm, a dwarf paladin: a broad stocky dwarf in heavy shining golden plate armor with sun emblems, a golden
winged helmet with a sun crest, a long braided auburn beard, a white cloak, a blue and gold tabard with a sun, a
heavy golden spiked mace, and a thick golden holy book with a sun on its cover.

1) Rest pose: the holy book closed and held under his arm against his side, the golden mace held low in the other hand, its head resting on the ground.
2) He takes the book from under his arm and opens it in front of him.
3) He reads the open book; a soft gold light shines from one page, drawn as a few solid golden faceted shards.
4) He closes the book.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Korso, a dwarf pirate captain: a stout dwarf with a big white beard and moustache braided with gold
beads, an eye patch, a black tricorn hat with a dark feather and a gold coin badge, skull tattoos on his bare
forearms, an olive green long coat, a cream shirt with a skull, a broad belt with a silver buckle and pouches, a
flintlock pistol, a curved cutlass, and a small blue and yellow parrot on his shoulder.

1) Rest pose: the pistol held low in one hand, barrel pointing down at the ground, the cutlass held low in the other hand, the parrot calm on his shoulder.
2) He raises the pistol to his face, barrel up.
3) He blows on the end of the barrel with a crooked grin, a tiny grey faceted puff; the parrot bobs its head.
4) He lowers the pistol, the parrot flapping one wing.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Chunky dwarf proportions, the same as the reference (about three heads tall, built like a boulder): never
taller, slimmer or more cartoony. The gesture stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (a drop of water, a puff of steam, a few sparks), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not an axe, a staff, a hammer, a cannon, a barrel, a
cloak or a braid. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche B : Brenna, Frym

```text
Idle animation sheet for a fantasy tactics video game: two characters of the dwarf clans, five frames each, 10
figures in total. The two attached images are the exact character references, in this order: 1) Brenna, 2) Frym. Top
row: frame 1 is a NEW calm rest pose described below, not the pose of the reference (only the pose changes, never the
character). Bottom row: frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Brenna, bottom row = Frym. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Brenna, a cheerful dwarf sorceress: a round smiling face with freckles, a huge mane of curly orange-red hair
with thick braids tied with gold, a purple robe with a red and gold patterned dress, gold bracers, potion vials at
her belt, sandals, a gnarled wooden staff crowned with a flame and a small blue water orb, and a swirl of blue water
that she can hold in her hand.

1) NEW rest pose: the staff held upright in one hand, its foot on the ground, the other hand lowered at her waist with a small swirl of blue water floating just above her palm.
2) She lifts her hand and the water swirl rises.
3) A single round drop of blue water dances between her fingers, a big happy smile.
4) The drop falls back into the swirl, her hand lowering.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Frym, a dwarf fire warrior: a grey-skinned stocky dwarf with a flaming orange crest of hair, glowing
orange eyes, a long white beard braided with gold, huge curved horns burning at the tips, spiked grey iron pauldrons
and gauntlets, a fiery eye gem on his belt, a teal and red tabard, and a huge steel double-bladed axe with orange
runes and a red wrapped haft.

1) Rest pose: exactly the pose of his reference image.
2) The flames at the tips of his horns grow taller.
3) He snorts: two small grey faceted puffs of smoke from his nose, the horn flames at their biggest.
4) The horn flames shrinking back.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Chunky dwarf proportions, the same as the reference (about three heads tall, built like a boulder): never
taller, slimmer or more cartoony. The gesture stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (a drop of water, a puff of steam, a few sparks), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not an axe, a staff, a hammer, a cannon, a barrel, a
cloak or a braid. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche C : Merlo, Faria

```text
Idle animation sheet for a fantasy tactics video game: two characters of the dwarf clans, five frames each, 10
figures in total. The two attached images are the exact character references, in this order: 1) Merlo, 2) Faria. Top
row: frame 1 is exactly the pose of its reference image. Bottom row: frame 1 is a NEW calm rest pose described below,
not the pose of the reference (only the pose changes, never the character).

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Merlo, bottom row = Faria. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Merlo, a burly dwarf brewer: a bare tattooed chest and belly with teal swirl tattoos, a long teal-green
beard and moustache in braids with gold rings, a teal topknot, a fur collar, a big iron hook in place of one hand, a
red wine bottle in a belt pouch, a grape emblem buckle, a teal cloth skirt, heavy boots, and big wooden barrels
strapped on his back.

1) Rest pose: exactly the pose of his reference image.
2) He pulls the red wine bottle out of his belt pouch.
3) He drinks a swig from the bottle, head tilted back, eyes closed.
4) He lowers the bottle with a hiccup, cheeks puffed, and puts it back in the pouch.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Faria, the dwarf captain: a stout broad-shouldered dwarf woman with no beard, a stern face with heavy
blond eyebrows and glowing pale turquoise eyes, platinum-blond braids tied with gold rings, a huge brown bear pelt
worn as a hooded cloak with the bear's open-jawed head over her head, bulky ivory-white plate armor with gold trim
and engraved knot patterns, a diamond-shaped gold chest plate with a turquoise gem, a round gold belt medallion, a
massive square grey stone warhammer with gold corner plates and a glowing turquoise knot rune, and a short golden
clan sceptre crowned with turquoise crystals.

1) NEW rest pose: a calm standing pose, feet planted, the warhammer standing head-down on the ground beside her with one gauntlet resting on its handle, the sceptre held low at her side (not raised).
2) She lifts the sceptre a little and looks at its turquoise crystals.
3) She rubs a crystal of the sceptre with her thumb, the bear head of her hood tilting, a proud half-smile.
4) She lowers the sceptre again, rolling her shoulders under the pelt.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Chunky dwarf proportions, the same as the reference (about three heads tall, built like a boulder): never
taller, slimmer or more cartoony. The gesture stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (a drop of water, a puff of steam, a few sparks), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not an axe, a staff, a hammer, a cannon, a barrel, a
cloak or a braid. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche D : Baldur, Thorak

```text
Idle animation sheet for a fantasy tactics video game: two characters of the dwarf clans, five frames each, 10
figures in total. The two attached images are the exact character references, in this order: 1) Baldur, 2) Thorak.
For both characters frame 1 is a NEW calm rest pose described below, not the pose of the reference: only the pose
changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Baldur, bottom row = Thorak. Each row is a short, quiet idle moment while the character waits
for its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and
ends on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move
from their spot.

TOP ROW, Baldur, the dwarf gunner: short, round and stocky, bushy brows and bright turquoise eyes, a long ash-brown
beard in braids tied with iron and brass rings, a curled moustache, a round riveted iron helmet with brass goggles
pushed up (turquoise lenses), riveted iron pauldrons over a pale fur collar, a teal-blue padded tunic, a leather
apron, a broad belt with a brass buckle, a short wide-mouthed dark iron hand cannon with brass bands and turquoise
runes, a bandolier of round black bombs with tiny lit orange fuses, and a rolled leather pack on his back.

1) Rest pose: a calm standing pose, feet planted wide, the hand cannon held across his body with both hands, muzzle pointing down toward the bottom-right, no smoke.
2) He lifts one hand off the cannon and pulls the brass goggles down onto his nose.
3) He peers into the muzzle of the cannon through the goggles, one eye squinting.
4) He pushes the goggles back up onto the helmet with a satisfied nod.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Thorak, the dwarf berserker: the widest of all, a huge bare muscular chest and arms with old scars and
turquoise rune tattoos, a bald head with a tall spiky crest of fiery orange hair, glowing turquoise eyes under heavy
orange brows, an enormous rusty orange beard to his belt in braids tied with iron rings, a pale white fur collar over
one shoulder, spiked iron bracers, a studded leather belt with iron plates, a jagged teal loincloth, and a gigantic
long-hafted double-bladed axe taller than himself with jagged pale ice-blue edges and a round turquoise rune disc.

1) Rest pose: a calm heavy standing pose, chest out, the giant axe resting on his shoulder held by one fist, the other fist at his side.
2) He rolls his neck, his free fist rubbing the back of his head.
3) He cracks his knuckles in front of his chest, a fierce grin, the beard braids swinging.
4) He shifts the axe higher on his shoulder with a little bounce.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Chunky dwarf proportions, the same as the reference (about three heads tall, built like a boulder): never
taller, slimmer or more cartoony. The gesture stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (a drop of water, a puff of steam, a few sparks), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not an axe, a staff, a hammer, a cannon, a barrel, a
cloak or a braid. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```
