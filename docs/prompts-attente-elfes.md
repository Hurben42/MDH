# Elfes : poses de repos et animations d'attente (17 décembre)

Suite de `docs/poses-attente.md`. Quatre planches de 2 héros × 5 images. Image 1 et image 5 de chaque ligne =
la pose de repos du plateau ; images 2 à 4 = la petite scène d'attente. Les mains sont précisées : main droite du
personnage = côté gauche de l'image (vue 3/4 tournée vers le bas à droite).

| Planche | Héros | Pose de repos | Joindre (dans l'ordre) |
|---|---|---|---|
| A | Galmir, Elowen | **nouvelle** | `elfe/galmir-se.png`, `elfe/elowen-se.png` |
| B | Lirièn, Malfuri | **nouvelle** / inchangée | `elfe/lirien-se.png`, `elfe/malfuri-se.png` |
| C | Nerdaël, Wyrn | inchangée | `elfe/nerdael-se.png`, `elfe/wyrn-se.png` |
| D | Elyth de jour, Elyth de nuit | inchangée | `elfe/elyth-se.png`, `elfe/elyth-nuit-se.png` |

Elyth a deux faces (jour, nuit) : le jeu choisit seul la bande de la face qu'il porte (`elyth:attente` ou
`elyth-nuit:attente`). Vivécorce passe avec un héros Drakko (planche des Drakko, découpée en deux).

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> elfe "galmir:attente" "elowen:attente"` (etc.), puis
l'image 1 de chaque ligne devient la pose de repos du plateau.

## Planche A : Galmir, Elowen

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Elves of the forest, elves and forest
spirits, five frames each, 10 figures in total. The two attached images are the exact character references, in this
order: 1) Galmir, 2) Elowen. For both characters frame 1 is a NEW calm rest pose described below, not the pose of the
reference: only the pose changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Galmir, bottom row = Elowen. Each row is a short, quiet idle moment while the character waits
for its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and
ends on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet, hooves or
paws never move from their spot.

TOP ROW, Galmir, a deer-centaur archer: the upper body of a lean elf man with long dark red hair, small antlers,
pointed ears and glowing green eyes, a teal sash and leaf armor, a leather bracer, the lower body of a spotted brown
deer with four slender legs and hooves, a leather quiver of arrows at his flank, and a living wooden bow wrapped with
vines and leaves.

1) Rest pose: standing calmly on his four legs, no longer aiming: the bow held low in his left hand, pointing down along his flank, his right arm relaxed at his side, empty, the arrows in the quiver.
2) He lifts one front hoof.
3) He stamps the ground with the front hoof, a small puff of dust, and tosses his head with a snort, his hair flying.
4) The hoof back down, his head settling.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Elowen, a hooded forest ranger: a brown hood with glowing green eyes in the shadow and two pale green
antlers hung with a feather and a ring, a long cloak of green, red and brown leaves, leather bracers and boots, a
quiver at her hip, a wooden crossbow, and her companion, a grey and white wolf with glowing green eyes standing at
her side.

1) Rest pose: standing calmly, no longer aiming: the crossbow held low in her left hand, pointing at the ground, her right hand resting on the head of the wolf standing at her side.
2) The wolf sits down and lifts a hind leg.
3) The wolf scratches its ear with its hind leg, eyes half closed; Elowen looks down at it, her right hand lifted off its head.
4) The wolf stands up again and shakes its head.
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
one on the RIGHT side of the image. Hands and paws keep the number of fingers or claws of the reference; never an
extra hand or arm, never a hand that disappears, never an object floating without a hand holding it.

Effects: only the small effects named in a row are drawn (a few falling leaves, a water drop, a golden glint), as
solid opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close
to the character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a bow, a crossbow, a staff, the wolf, a log, an
antler, a vine or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same
invisible horizontal ground line; each character as large as possible within its row. Every figure entirely visible
with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche B : Lirièn, Malfuri

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Elves of the forest, elves and forest
spirits, five frames each, 10 figures in total. The two attached images are the exact character references, in this
order: 1) Lirièn, 2) Malfuri. Top row: frame 1 is a NEW calm rest pose described below, not the pose of the reference
(only the pose changes, never the character). Bottom row: frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Lirièn, bottom row = Malfuri. Each row is a short, quiet idle moment while the character waits
for its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and
ends on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet, hooves or
paws never move from their spot.

TOP ROW, Lirièn, a holy badger sage: a black and white badger head with a golden halo floating above it, a long white
robe made of pale leaves with a white sash, dark grey paws, and a tall white wooden staff topped with white flowers
and a golden crystal.

1) NEW rest pose: standing calmly, the staff held upright in his right hand, his left paw lowered and resting on his belly, no star in his paw, the halo floating above his head.
2) The halo tilts a little and starts to turn.
3) The halo spins and shines, three small golden faceted glints around it, his eyes closed peacefully.
4) The halo slowing down, back level.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Malfuri, a huge bear spirit of the forest: a massive brown and cream bear body covered with moss, leaves
and twigs, small antler branches with leaves on his head, glowing turquoise eyes, turquoise crystal claws, and roots
wrapped around his legs.

1) Rest pose: exactly the pose of his reference image.
2) He lifts his right paw toward his left shoulder.
3) He scratches his shoulder with his claws, eyes half closed; a few leaves fall from his back.
4) The paw coming back down, the last leaves falling.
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
one on the RIGHT side of the image. Hands and paws keep the number of fingers or claws of the reference; never an
extra hand or arm, never a hand that disappears, never an object floating without a hand holding it.

Effects: only the small effects named in a row are drawn (a few falling leaves, a water drop, a golden glint), as
solid opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close
to the character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a bow, a crossbow, a staff, the wolf, a log, an
antler, a vine or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same
invisible horizontal ground line; each character as large as possible within its row. Every figure entirely visible
with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche C : Nerdaël, Wyrn

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Elves of the forest, elves and forest
spirits, five frames each, 10 figures in total. The two attached images are the exact character references, in this
order: 1) Nerdaël, 2) Wyrn. For both characters frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Nerdaël, bottom row = Wyrn. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet, hooves or paws
never move from their spot.

TOP ROW, Nerdaël, a dryad: a slender elf woman with pale green skin, a mane of red and orange autumn leaves, glowing
turquoise eyes, a dress of autumn leaves, and a twisted wooden staff topped with a crescent moon and a glowing
turquoise water drop, hung with red leaves.

1) Rest pose: exactly the pose of her reference image, the staff in her left hand.
2) The turquoise water drop at the top of her staff swells.
3) A single round turquoise drop falls from the staff; she holds out her right palm and catches it, smiling.
4) She closes her right hand, the drop gone.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Wyrn, a little forest spirit: a round owl-like body with feather wings marked with green eye spots, a
cream belly with green vine patterns, a mossy green pointed hood with red leaves, mushrooms and small white
butterflies, two glowing green eyes in the dark hood, small clawed feet.

1) Rest pose: exactly the pose of its reference image.
2) Its two glowing eyes close in a slow blink.
3) The little white butterflies flutter up from its hood, the mushrooms wobbling.
4) The butterflies settling back on the hood, its eyes open again.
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
one on the RIGHT side of the image. Hands and paws keep the number of fingers or claws of the reference; never an
extra hand or arm, never a hand that disappears, never an object floating without a hand holding it.

Effects: only the small effects named in a row are drawn (a few falling leaves, a water drop, a golden glint), as
solid opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close
to the character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a bow, a crossbow, a staff, the wolf, a log, an
antler, a vine or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same
invisible horizontal ground line; each character as large as possible within its row. Every figure entirely visible
with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche D : Elyth de jour, Elyth de nuit

```text
Idle animation sheet for a fantasy tactics video game: the same character, Elyth, in its two forms (day and night),
five frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Elyth (day), 2) Elyth (night). For both rows frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Elyth (day), bottom row = Elyth (night). Each row is a short, quiet idle moment while the
character waits for its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the
animation starts and ends on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another.
The paws never move from their spot.

TOP ROW, Elyth in its DAY form (first reference image), a fox spirit: a small fox-like creature with orange and red
fur, a big white-tipped fluffy tail raised behind it, a mane and back of green, yellow and red autumn leaves, a swirl
marking on the chest, glowing yellow eyes, and two long curling olive vines rising from its back, each ending in a
golden leaf blade.

1) Rest pose: exactly the pose of the day reference image.
2) Its big tail sweeps to one side.
3) The tail sweeps the ground to the other side, a few autumn leaves lifted, its ears twitching.
4) The tail curling back up, the vines on its back swaying.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Elyth in its NIGHT form (second reference image), the same fox spirit at night: a cloak of dark blue,
teal and green leaves covering its back, a red and cream fox head with glowing green eyes, the white-tipped tail
tucked low, crouched low on its paws, and two curling green vines rising from its back, each ending in a glowing
green crystal blade.

1) Rest pose: exactly the pose of the night reference image.
2) It crouches a little lower, head down, ears flat, as if stalking.
3) Its green eyes narrow, the two vines curl forward over its head like raised scorpion tails, a small green glint on each crystal blade.
4) The vines pulling back, it rises a little, ears up.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Same body proportions and the same size as the reference: never taller, slimmer or more cartoony. The gesture
stays small and readable at a small size. The two rows are the same creature: same body, same size, same head; only
the colors, the leaf cloak, the vine blades and the attitude change between day and night. Hands: each object stays
in the same hand as in the reference unless a frame says otherwise. 'Right hand' and 'left hand' always mean the
character's own hands: in this 3/4 view turned toward the bottom-right, the character's right hand is the one on the
LEFT side of the image and the left hand is the one on the RIGHT side of the image. Hands and paws keep the number of
fingers or claws of the reference; never an extra hand or arm, never a hand that disappears, never an object floating
without a hand holding it.

Effects: only the small effects named in a row are drawn (a few falling leaves, a small green glint), as solid opaque
faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a vine, a blade, a leaf or the tail. Within a
row, all five figures are drawn at exactly the same scale and rest on the same invisible horizontal ground line; each
character as large as possible within its row. Every figure entirely visible with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```
