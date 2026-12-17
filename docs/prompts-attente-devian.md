# Dévian : poses de repos et animations d'attente (17 décembre)

Suite de `docs/poses-attente.md`. Quatre planches de 2 héros × 5 images. Image 1 et image 5 de chaque ligne =
la pose de repos du plateau ; images 2 à 4 = la petite scène d'attente. Chaque personnage a exactement deux bras.

| Planche | Héros | Pose de repos | Joindre (dans l'ordre) |
|---|---|---|---|
| A | Frigg, Ulf | **nouvelle** | `devian/frigg-se.png`, `devian/ulf-se.png` |
| B | Snaer, Hönur | **nouvelle** / inchangée | `devian/snaer-se.png`, `devian/honur-se.png` |
| C | Virgil, Stig | inchangée | `devian/virgil-se.png`, `devian/stig-se.png` |
| D | Ymir, Grim | inchangée | `devian/ymir-se.png`, `devian/grim-se.png` |

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> devian "frigg:attente" "ulf:attente"` (etc.), puis
l'image 1 de chaque ligne devient la pose de repos du plateau.

## Planche A : Frigg, Ulf

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Dévian, a people of the frozen north,
five frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Frigg, 2) Ulf. For both characters frame 1 is a NEW calm rest pose described below, not the pose of the reference:
only the pose changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Frigg, bottom row = Ulf. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Frigg, a Dévian frost seeress: a sturdy woman with long blond braids, a blue war-paint band across the eyes,
a dark grey feather cloak, a scale mail top, a broad leather belt with bronze studs, a teal and orange skirt,
fur-trimmed boots, and a twisted wooden staff topped with a bird skull and icicles, held in her right hand.

1) Rest pose: standing calmly, mouth closed, the staff planted upright in her right hand, her left hand lowered at her side, empty, no floating runes.
2) She raises her left hand to her mouth, fingers cupped.
3) She blows on her fingers; a small puff of pale blue frost mist and a few tiny ice shards drift from her hand.
4) She lowers her hand, a few snowflakes falling.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Ulf, a Dévian wolf-man: a grey wolf head with a monocle and braids, a bull skull worn on one shoulder, a
dark grey fur mane, bandaged forearms with icy spiked knuckles, a teal vest, a studded belt with a bronze pocket
watch hanging on a chain at his left hip, baggy teal trousers, a big grey tail.

1) Rest pose: standing upright, both arms lowered along his body, fists relaxed, no longer in a fighting guard, the pocket watch hanging at his left hip.
2) He takes the pocket watch from his belt with his left hand.
3) He holds the open watch in front of his monocle and checks the time, one ear raised.
4) He snaps the watch shut and hangs it back at his hip.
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

Effects: only the small effects named in a row are drawn (frost mist, a few ice shards, snowflakes), as solid opaque
faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a hammer, a scythe, an antler, the
banner or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche B : Snaer, Hönur

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Dévian, a people of the frozen north,
five frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Snaer, 2) Hönur. Top row: frame 1 is a NEW calm rest pose described below, not the pose of the reference (only the
pose changes, never the character). Bottom row: frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Snaer, bottom row = Hönur. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Snaer, a Dévian snow-leopard warrior: a white spotted snow-leopard head and body, a horned animal skull worn
on the shoulders, glowing blue frost flames on his arms, leather straps and bracers, a bronze belt buckle, a teal
patterned loincloth, a long ringed tail, and two short blue runed daggers, one in each hand.

1) NEW rest pose: standing upright (no longer crouched in guard), both arms lowered, a dagger held point down in each hand, the frost flames on his arms small and calm.
2) His long tail rises behind him.
3) His tail lashes the air to one side, ears flicking.
4) The tail swinging back, curling at its tip.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Hönur, a Dévian giant: a huge hulking body covered with thick white and cream shaggy fur, a grey iron
helmet with a tall spike and a T-shaped visor glowing turquoise, enormous grey stone-like fists, studded leather
bands, a teal cloth, and a big banner with a turquoise spiral on a spear pole strapped to his back.

1) Rest pose: exactly the pose of his reference image.
2) Small white frost crystals start to form on his shoulders.
3) He shrugs his huge shoulders; snow and small ice shards fall from his fur, a puff of frost mist from his visor.
4) The last snowflakes falling.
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

Effects: only the small effects named in a row are drawn (frost mist, a few ice shards, snowflakes), as solid opaque
faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a hammer, a scythe, an antler, the
banner or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche C : Virgil, Stig

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Dévian, a people of the frozen north,
five frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Virgil, 2) Stig. For both characters frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Virgil, bottom row = Stig. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Virgil, a Dévian berserker: a muscular bare-chested man with red hair and beard, glowing blue eyes and red
scars, a dark grey feather cloak, leather straps, a teal loincloth, fur boots, and a big stone warhammer with a
glowing blue rune and icicles, held across his body in both hands.

1) Rest pose: exactly the pose of his reference image, the hammer held across his body in both hands.
2) He rolls his right shoulder, head tilted.
3) He rolls his left shoulder and cracks his neck, a grim grin, a puff of frost breath.
4) He settles, gripping the hammer.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Stig, a Dévian reaper: a tall thin dark armored knight with a narrow helmet with a glowing turquoise
slit, big antlers hung with icicles, a cream fur mantle, a tattered dark cloak, and a long scythe with an icy pale
blade, held diagonally in both hands.

1) Rest pose: exactly the pose of his reference image, the scythe held in both hands.
2) A thin pale blue frost mist leaks from the slit of his helmet.
3) The mist curls up around his antlers, a few drops falling from the icicles.
4) The mist fading.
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

Effects: only the small effects named in a row are drawn (frost mist, a few ice shards, snowflakes), as solid opaque
faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a hammer, a scythe, an antler, the
banner or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche D : Ymir, Grim

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Dévian, a people of the frozen north,
five frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Ymir, 2) Grim. For both characters frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Ymir, bottom row = Grim. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Ymir, a Dévian ice giant: a massive body made of pale blue faceted ice crystals, glowing turquoise runes on
his body, a long ice beard with braids, a cream fur mantle on one shoulder, a leather belt with a big buckle, a teal
loincloth, huge ice fists.

1) Rest pose: exactly the pose of his reference image.
2) The ice crystals on his shoulders crack and grow a little longer, his runes brighter.
3) He flexes his huge ice fists, a few ice shards breaking off his shoulders.
4) The crystals settling, his runes back to normal.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Grim, a Dévian elder: a huge stout old figure with big antlers on a fur hat, one red eye, a long white
beard with braids, a massive cream fur mantle, a long dark blue robe with Celtic knot patterns and turquoise runes,
feather charms on a round medallion, his hands tucked into his fur sleeves.

1) Rest pose: exactly the pose of his reference image, his hands tucked into his sleeves.
2) He takes a slow deep breath, his chest rising.
3) He breathes out a long puff of pale frost mist into his beard, his eyes half closed.
4) The mist fading, a few snowflakes in his beard.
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

Effects: only the small effects named in a row are drawn (frost mist, a few ice shards, snowflakes), as solid opaque
faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a hammer, a scythe, an antler, the
banner or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```
