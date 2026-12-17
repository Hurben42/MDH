# Nalga : poses de repos et animations d'attente (17 décembre)

Suite de `docs/poses-attente.md`. Quatre planches de 2 héros × 5 images. Image 1 et image 5 de chaque ligne =
la pose de repos du plateau ; images 2 à 4 = la petite scène d'attente.

| Planche | Héros | Pose de repos | Joindre (dans l'ordre) |
|---|---|---|---|
| A | Hunapo, Kraama | **nouvelle** | `nalga/hunapo-se.png`, `nalga/kraama-se.png` |
| B | Tavaké, Onu | **nouvelle** | `nalga/tavake-se.png`, `nalga/onu-se.png` |
| C | Aata, Marama | inchangée | `nalga/aata-se.png`, `nalga/marama-se.png` |
| D | Vanatü, Toa | inchangée | `nalga/poses/vanatu-idle.png`, `nalga/poses/toa-idle.png` |

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> nalga "hunapo:attente" "kraama:attente"` (etc.).
Pour A et B, l'image 1 de chaque ligne devient aussi la pose de repos du plateau (`poses/<héros>-idle.png`).

## Planche A : Hunapo, Kraama (nouvelle pose de repos)

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Nalga, a people of the deep sea, five
frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Hunapo, 2) Kraama. For both characters frame 1 is a NEW calm rest pose described below, not the pose of the
reference: only the pose changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Hunapo, bottom row = Kraama. Each row is a short, quiet idle moment while the character waits
for its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and
ends on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The base of the body
(the tail coiled on the ground) never moves from its spot.

TOP ROW, Hunapo, a lean muscular hammerhead shark-man: grey-green faceted skin, a hammerhead shark head with small
jagged teeth and glowing yellow eyes at the tips of the head, dark iron spiked pauldrons and leather bracers, a
tattered dark red loincloth with bone teeth, a long dark grey shark tail ending in a forked fin instead of legs, a
long dark iron trident.

1) Rest pose: the trident held upright beside him, its butt resting on the ground, both hands on the shaft, the hammer head calm.
2) He lifts the trident off the ground with one hand, rolling his wrist.
3) He twirls the trident once in front of him, held horizontally across his chest.
4) He catches it upright again, the butt coming down toward the ground.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Kraama, a red sea-serpent warrior: a fish-dragon head with a green and red fin crest, a gold hoop earring
and a scar over one eye, red faceted skin with a cream belly, a large cream scallop-shell pauldron, two big curved
pale bone blades strapped to his forearms like scythes, a leather belt with spiked black sea-mine bombs, a tattered
purple sash, a long red and cream striped serpent tail instead of legs.

1) Rest pose: both arms lowered along his body, the two bone blades pointing down beside his tail, the head held high.
2) He raises both forearms in front of his chest, the blades opening.
3) He clacks the two blades together, crossed in front of him, with a fierce grin.
4) The blades apart again and lowering, his crest flattening.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (bubbles, sea foam), as solid opaque faceted shapes with
sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the character, inside its cell.
No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not the trident, the staff, the blades, the club, a
fin or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no water, no cast shadow, no
scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or
magenta on the characters, except Toa's own pale pink skin and gills, which stay clearly lighter and warmer than the
background.
```

## Planche B : Tavaké, Onu (nouvelle pose de repos)

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Nalga, a people of the deep sea, five
frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Tavaké, 2) Onu. For both characters frame 1 is a NEW calm rest pose described below, not the pose of the reference:
only the pose changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Tavaké, bottom row = Onu. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The base of the body (the
tail coiled on the ground) never moves from its spot.

TOP ROW, Tavaké, a graceful beluga-woman: a smooth rounded white beluga head, white faceted skin, a purple fan-shaped
scallop shell on her back, a pearl and shell necklace, iron bracers, a draped purple sash with a pearl belt and small
shells, a white whale tail instead of legs, a twisted pale driftwood staff holding a large white pearl.

1) Rest pose: both hands resting on her driftwood staff held upright in front of her, the pearl at the height of her head, a serene face, no floating symbols.
2) She lifts the staff a little and looks at the pearl.
3) She turns the pearl with her fingertips; three small round white and pale blue faceted bubbles rise from it.
4) The bubbles drifting up and away, she lowers the staff.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Onu, a massive sea-turtle warrior: black and red faceted skin with red geometric markings, a huge dark
spiked turtle shell with glowing cyan cracks and cyan spirals, a cream plastron chest carved with swirls and a red
hexagonal gem, a rope necklace of shark teeth with a pearl, a fringe of green leaves as a loincloth, a heavy war club
made of bright red coral.

1) Rest pose: the coral club set down upright in front of him, its heavy head on the ground, both hands resting on top of the handle, his empty hands no longer holding any bubbles.
2) A few small round blue faceted bubbles slip out of the glowing cracks of his shell.
3) More bubbles rising from the shell around his shoulders, he rolls his shoulders with a calm grin.
4) The last bubbles floating up above his head.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (bubbles, sea foam), as solid opaque faceted shapes with
sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the character, inside its cell.
No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not the trident, the staff, the blades, the club, a
fin or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no water, no cast shadow, no
scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or
magenta on the characters, except Toa's own pale pink skin and gills, which stay clearly lighter and warmer than the
background.
```

## Planche C : Aata, Marama (pose inchangée)

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Nalga, a people of the deep sea, five
frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1) Aata,
2) Marama. For both characters frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Aata, bottom row = Marama. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The base of the body (the
tail coiled on the ground) never moves from its spot.

TOP ROW, Aata, the old captain: a massive heavy merman with a huge barrel chest and enormous arms, aged grey-green
skin with pale spots and small barnacles, bone spikes on his shoulders, his face hidden by a long dark seaweed beard
with two glowing orange eyes, a jagged dark iron crown from which white sea-foam streams upward like flowing hair, a
muted violet loincloth on a leather strap, a thick fish tail coiled beneath him instead of legs, a massive dark iron
trident held upright.

1) Rest pose: exactly the pose of his reference, the trident upright.
2) He lifts the trident a little off the ground.
3) He strikes the ground with the butt of the trident; a small splash of white faceted sea foam at its base, the foam of his crown streaming higher.
4) The foam settling, his seaweed beard swaying.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Marama, a slender naga sorceress: grey faceted skin, a mane of dark tentacle-like locks bound with gold
rings, glowing yellow eyes, gold jewelry, a dark purple wrapped top and tattered skirt, a long deep green spotted
serpent tail instead of legs, a curved pale coral blade in one hand and a tall gold staff topped with a blue orb in
the other.

1) Rest pose: exactly the pose of her reference.
2) Her tentacle locks begin to lift and sway to the left.
3) The locks curling and floating around her head like seaweed in a current, her eyes half closed.
4) The locks swaying back to the right and settling down.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (bubbles, sea foam), as solid opaque faceted shapes with
sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the character, inside its cell.
No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not the trident, the staff, the blades, the club, a
fin or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no water, no cast shadow, no
scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or
magenta on the characters, except Toa's own pale pink skin and gills, which stay clearly lighter and warmer than the
background.
```

## Planche D : Vanatü, Toa (pose inchangée)

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Nalga, a people of the deep sea, five
frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Vanatü, 2) Toa. For both characters frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Vanatü, bottom row = Toa. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The base of the body (the
tail coiled on the ground) never moves from its spot.

TOP ROW, Vanatü, a huge coral reef giant: a massive hunched grey stone body overgrown with orange and pink coral,
green seaweed and shells like a living reef, coral antlers, small glowing eyes under a mossy brow, enormous stone
fists resting on the ground, and a grey whale tail.

1) Rest pose: exactly the pose of his reference.
2) Like a sumo wrestler, he lifts his left fist high, leaning his weight onto his right side.
3) He slams his left fist down onto the ground, a small puff of pale sand faceted shards at the impact, and lifts his right fist.
4) He slams his right fist down onto the ground, another small puff of sand.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Toa, a cheerful axolotl girl: pale pink faceted skin, large frilly pink, orange and blue gills fanning
around her head, a big smiling face with round dark eyes, a small shell top, a net bag at her hip, a long pink
axolotl tail instead of legs, a large spiral conch shell in one hand and a branching red coral staff in the other.

1) Rest pose: exactly the pose of her reference.
2) She lifts the conch shell toward her head.
3) She holds the conch to her ear, eyes closed, a happy smile, her gills fanned wide.
4) She lowers the conch with a little giggle, her gills fluttering.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (bubbles, sea foam), as solid opaque faceted shapes with
sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the character, inside its cell.
No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not the trident, the staff, the blades, the club, a
fin or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no water, no cast shadow, no
scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or
magenta on the characters, except Toa's own pale pink skin and gills, which stay clearly lighter and warmer than the
background.
```
