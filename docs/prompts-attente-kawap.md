# Kawap : poses de repos et animations d'attente (17 décembre)

Suite de `docs/poses-attente.md`. Quatre planches de 2 héros × 5 images. Image 1 et image 5 de chaque ligne =
la pose de repos du plateau ; images 2 à 4 = la petite scène d'attente.

| Planche | Héros | Pose de repos | Joindre (dans l'ordre) |
|---|---|---|---|
| A | Kaliana, Bawal | **nouvelle** | `kawap/kaliana-se.png`, `kawap/bawal-se.png` |
| B | Komoh, Wakinya | **nouvelle** | `kawap/komoh-se.png`, `kawap/wakinya-se.png` |
| C | Gramdah, Krimah | inchangée | `kawap/gramdah-se.png`, `kawap/poses/krimah-idle.png` |
| D | Séí, Nahuk | inchangée | `kawap/poses/sei-idle.png`, `kawap/poses/nahuk-idle.png` |

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> kawap "kaliana:attente" "bawal:attente"` (etc.), puis
l'image 1 de chaque ligne devient la pose de repos du plateau.

## Planche A : Kaliana, Bawal

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Kawap, a people of desert lizard and
snake folk, five frames each, 10 figures in total. The two attached images are the exact character references, in
this order: 1) Kaliana, 2) Bawal. For both characters frame 1 is a NEW calm rest pose described below, not the pose
of the reference: only the pose changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Kaliana, bottom row = Bawal. Each row is a short, quiet idle moment while the character waits
for its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and
ends on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet, or the cloud
or whirlwind that carries them, never move from their spot.

TOP ROW, Kaliana, a cobra-woman sorceress: a golden cobra head with a wide hood marked with turquoise chevrons and a
red forked tongue, golden scaled skin, a brown feather collar set with turquoise gems, gold bracelets, a purple
layered skirt with feathers, a golden tail with turquoise bands ending in a brown tuft.

1) Rest pose: both hands joined calmly in front of her waist, the hood half folded, no magic wisps.
2) She lifts her head, the hood starting to open.
3) Her cobra hood flares wide open, her forked tongue flicking out in a soft hiss.
4) The hood folding back down.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Bawal, a lean golden lizard duelist: a turquoise and white feather crest, a toothy grin, a leather chest
armor with a teal scarf, a red sash, baggy purple trousers with leather plates, a golden tail with turquoise bands,
and two curved silver crescent blades, one in each hand.

1) Rest pose: standing upright, both crescent blades lowered at his sides, pointing down, no lightning.
2) He lifts one blade in front of him.
3) He spins the crescent blade around one finger with a cocky grin.
4) He catches the blade by its handle.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (a small spark, a puff of sand, a small sound ring), as
solid opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close
to the character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a sword, a blade, a spear, the drum, a
cloud, a feather or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same
invisible horizontal ground line; each character as large as possible within its row. Every figure entirely visible
with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche B : Komoh, Wakinya

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Kawap, a people of desert lizard and
snake folk, five frames each, 10 figures in total. The two attached images are the exact character references, in
this order: 1) Komoh, 2) Wakinya. For both characters frame 1 is a NEW calm rest pose described below, not the pose
of the reference: only the pose changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Komoh, bottom row = Wakinya. Each row is a short, quiet idle moment while the character waits
for its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and
ends on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet, or the cloud
or whirlwind that carries them, never move from their spot.

TOP ROW, Komoh, a big monitor-lizard drummer: dark grey scales with orange spots, an orange belly, turquoise and
white feathers on his head, a necklace of beads and teeth, a big painted drum with feathers strapped at his belly, a
round wooden drum mallet, a blue fringed loincloth, a thick dark tail.

1) Rest pose: the mallet resting calmly on top of the drum, held loosely in his hand.
2) He lifts the mallet.
3) He taps the drum, a small turquoise faceted sound ring around the drum skin.
4) A second, lighter tap, his head nodding to the beat.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Wakinya, a slender golden lizard mystic: a huge white cloud-like hair bun tied with red and turquoise
feathers, a turquoise necklace, a patterned loincloth, sitting cross-legged in meditation on a floating grey and
white storm cloud.

1) Rest pose: sitting cross-legged on his cloud, both hands resting on his knees, eyes closed, no lightning around him.
2) The cloud under him swells a little.
3) A small white and turquoise faceted lightning bolt crackles inside the cloud under him, his feathers lifting.
4) The cloud settling, the bolt gone.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (a small spark, a puff of sand, a small sound ring), as
solid opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close
to the character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a sword, a blade, a spear, the drum, a
cloud, a feather or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same
invisible horizontal ground line; each character as large as possible within its row. Every figure entirely visible
with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche C : Gramdah, Krimah

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Kawap, a people of desert lizard and
snake folk, five frames each, 10 figures in total. The two attached images are the exact character references, in
this order: 1) Gramdah, 2) Krimah. For both characters frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Gramdah, bottom row = Krimah. Each row is a short, quiet idle moment while the character waits
for its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and
ends on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet, or the cloud
or whirlwind that carries them, never move from their spot.

TOP ROW, Gramdah, a hunched old cobra shaman: a green hood over a golden cobra head, ragged purple and brown rags, a
big red sack of skulls and bones with horns on his back, a leather pouch, gold coins, a long gnarled wooden staff
hung with bells and a curved tooth.

1) Rest pose: exactly the pose of his reference image.
2) He lifts his staff a little.
3) He shakes the staff: the bells swing, the skulls on his back rattle.
4) He lowers the staff.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Krimah, a tall lizard warrior: a mane of red feathers under an animal skull helmet, skull pauldrons, a
patterned tabard with zigzags in red, turquoise and purple, a golden tail, both hands resting on the pommel of a huge
serrated sword planted point down.

1) Rest pose: exactly the pose of his reference image.
2) He lifts his head proudly.
3) He shakes his head, the red feathers of his mane flying out.
4) The feathers settling back.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (a small spark, a puff of sand, a small sound ring), as
solid opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close
to the character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a sword, a blade, a spear, the drum, a
cloud, a feather or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same
invisible horizontal ground line; each character as large as possible within its row. Every figure entirely visible
with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche D : Séí, Nahuk

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Kawap, a people of desert lizard and
snake folk, five frames each, 10 figures in total. The two attached images are the exact character references, in
this order: 1) Séí, 2) Nahuk. For both characters frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Séí, bottom row = Nahuk. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet, or the cloud or
whirlwind that carries them, never move from their spot.

TOP ROW, Séí, a sand genie: a massive golden body made of faceted sand, curved horns, glowing turquoise eyes, leather
straps and a big round medallion with a purple pennant, turquoise armbands, no legs: the lower body is a swirling
whirlwind of sand with turquoise wind streams.

1) Rest pose: exactly the pose of his reference image.
2) The sand whirlwind of his lower body spins faster.
3) The whirlwind widened, a few turquoise wind streams and small faceted sand grains spinning around it.
4) The whirlwind calming down.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Nahuk, a lizard hunter: white skin with yellow spots, a large feather war bonnet, a brown fur cloak, a
quiver of arrows on his back, a beaded leather outfit, a long spear with a bone point and feathers, swirling
turquoise wind around his feet.

1) Rest pose: exactly the pose of his reference image.
2) He reaches back over his shoulder to the quiver.
3) He settles the arrows in the quiver, head turned back.
4) He scratches the ground with one clawed foot, a small puff of sand.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size.

Effects: only the small effects named in a row are drawn (a small spark, a puff of sand, a small sound ring), as
solid opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close
to the character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a sword, a blade, a spear, the drum, a
cloud, a feather or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same
invisible horizontal ground line; each character as large as possible within its row. Every figure entirely visible
with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```
