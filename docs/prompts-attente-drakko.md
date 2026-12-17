# Drakko : poses de repos et animations d'attente (17 décembre)

Suite de `docs/poses-attente.md`. Planche E faite d'abord pour Vivécorce (Elfes), avec Brakkar (Drakko) : couper la
planche en deux lignes, puis découper chaque ligne dans sa faction :
`python3 scripts/skill-sheet.py --sans-rose <ligne du haut> elfe "vivecorce:attente"` et
`python3 scripts/skill-sheet.py --sans-rose <ligne du bas> drakko "brakkar:attente"`.

Joindre : `elfe/vivecorce-se.png`, `drakko/brakkar-se.png`.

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
