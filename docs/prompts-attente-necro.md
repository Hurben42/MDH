# Nécro : poses de repos et animations d'attente (17 décembre)

Suite de `docs/poses-attente.md`. Quatre planches de 2 héros × 5 images. Image 1 et image 5 de chaque ligne =
la pose de repos du plateau ; images 2 à 4 = la petite scène d'attente. Alfred a quatre bras.

| Planche | Héros | Pose de repos | Joindre (dans l'ordre) |
|---|---|---|---|
| A | Alfred, Philipp | **nouvelle** | `necro/alfred-se.png`, `necro/philipp-se.png` |
| B | Ernest, Félix | **nouvelle** | `necro/ernest-se.png`, `necro/felix-se.png` |
| C | Herni, Slam | inchangée | `necro/herni-se.png`, `necro/slam-se.png` |
| D | Oktav, Amanda | **nouvelle** (pose du plateau) / inchangée | `necro/oktav-se.png`, `necro/amanda-se.png` |

Planche D : cheveux roses d'Amanda, découpe à vérifier (rose proche du fond).
Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> necro "alfred:attente" "philipp:attente"` (etc.).

## Planche A : Alfred, Philipp

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Nécro, a people of the undead, five
frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Alfred, 2) Philipp. For both characters frame 1 is a NEW calm rest pose described below, not the pose of the
reference: only the pose changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Alfred, bottom row = Philipp. Each row is a short, quiet idle moment while the character waits
for its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and
ends on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet (or Alfred's
ghostly tail) never move from their spot.

TOP ROW, Alfred, a four-armed lich priest: a skull face under a deep red hood with two black horns, a glowing cyan
star sigil floating above his head, purple skin, a bone shoulder plate, a belt of small skulls, a ragged purple and
red robe, a ghostly cyan wisp instead of legs ending in cyan ice spikes. Four arms: upper right hand holds nothing
(raised in the reference), lower right hand holds a red crystal dagger, upper left hand holds a black staff with a
cyan crystal and a red gem, lower left hand holds a small iron bell.

1) Rest pose: floating calmly, all four arms lowered: the upper right hand resting on his chest (no longer raised), the staff held upright in the upper left hand, the dagger and the bell held low in the two lower hands; the star sigil floating above his head.
2) The star sigil above his head starts to turn.
3) The star sigil spins and shines, three small cyan faceted glints around it.
4) The sigil slowing down.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Philipp, a necromancer: a skull wreathed in cyan ghost flames instead of a head, a high collared brown
leather coat, a ragged purple robe, dark gloves, a belt with cyan potion flasks and a chain, wrapped legs.

1) Rest pose: standing calmly, both hands lowered at his sides, empty, no souls in his hands, the ghost flames of his skull small and calm.
2) He raises his right hand, palm up.
3) Three small cyan soul wisps with tiny skull faces circle around his right hand.
4) The wisps sinking back into his palm as he closes it.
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
one on the RIGHT side of the image. Every character keeps exactly the number of arms and hands of its reference (two,
or four for Alfred): never an extra arm or hand, never a hand that disappears, never an object floating without a
hand holding it.

Effects: only the small effects named in a row are drawn (cyan ghost wisps, a puff of smoke, a soft glint), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a sword, a rifle, the gravestone, a
lantern or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters, except Amanda's own pink hair tips, eyes and candle flame, which stay a clearly lighter, warmer bubblegum
pink, never the magenta of the background.
```

## Planche B : Ernest, Félix

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Nécro, a people of the undead, five
frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Ernest, 2) Félix. For both characters frame 1 is a NEW calm rest pose described below, not the pose of the reference:
only the pose changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Ernest, bottom row = Félix. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet (or Alfred's
ghostly tail) never move from their spot.

TOP ROW, Ernest, a skeletal cat-beast: a big feline skull with long fangs and ears marked with cyan, bones held with
rusty iron bands and bolts, cyan ghostly flesh between the bones, a ragged purple cloth, long bone claws, a long bony
tail.

1) Rest pose: standing on all fours, back less hunched, the claws resting on the ground (no longer spread), the tail low.
2) His bony tail rises behind him.
3) The tail lashes to one side with a rattle of bones, his jaw opening a little.
4) The tail swinging back.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Félix, a gaunt undead jailer: a tall thin figure with long pale hair, green glowing eyes, a black top hat
with a red band and a key, a dark feather collar, a red vest, a chain and padlock across his chest, a ragged dark red
coat, a big ring of old keys in his right hand, and a small iron lantern with a green flame in his left hand.

1) Rest pose: standing calmly, the lantern held low in his left hand at hip height (no longer raised), the key ring hanging from his right hand.
2) He lifts the key ring in front of him.
3) He jingles the keys with a creepy smile, the keys swinging apart.
4) He lowers the keys.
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
one on the RIGHT side of the image. Every character keeps exactly the number of arms and hands of its reference (two,
or four for Alfred): never an extra arm or hand, never a hand that disappears, never an object floating without a
hand holding it.

Effects: only the small effects named in a row are drawn (cyan ghost wisps, a puff of smoke, a soft glint), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a sword, a rifle, the gravestone, a
lantern or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters, except Amanda's own pink hair tips, eyes and candle flame, which stay a clearly lighter, warmer bubblegum
pink, never the magenta of the background.
```

## Planche C : Herni, Slam

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Nécro, a people of the undead, five
frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Herni, 2) Slam. For both characters frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Herni, bottom row = Slam. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet (or Alfred's
ghostly tail) never move from their spot.

TOP ROW, Herni, a huge bloated ghoul: pale sickly skin with red sores, glowing cyan eyes, a drooling mouth, pink
worms on his shoulders, a big open hole in his belly framed by a rusty iron ring where cyan worm-like arms writhe, a
heavy chain, a rusty cleaver in his right hand, a chain with a hook in his left hand, a ragged purple loincloth with
cyan vials.

1) Rest pose: exactly the pose of his reference image.
2) The cyan worm-arms in his belly start to wriggle.
3) The worm-arms writhe and stretch out of the hole of his belly, his head tilted with a dull grin, a drop of drool falling.
4) The worm-arms pulling back in.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Slam, a skeleton knight: a skull with cyan cracks under a purple hood, a bone shoulder plate, a ragged
purple cloak, a leather belt, armored bony legs, and a big rusty broadsword with cyan cracks resting on his left
shoulder.

1) Rest pose: exactly the pose of his reference image, the sword on his left shoulder.
2) His jaw drops open.
3) His jaw snaps shut with a clack, the skull tilting, a few small cyan sparks from the cracks of his skull.
4) The jaw drops open again.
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
one on the RIGHT side of the image. Every character keeps exactly the number of arms and hands of its reference (two,
or four for Alfred): never an extra arm or hand, never a hand that disappears, never an object floating without a
hand holding it.

Effects: only the small effects named in a row are drawn (cyan ghost wisps, a puff of smoke, a soft glint), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a sword, a rifle, the gravestone, a
lantern or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters, except Amanda's own pink hair tips, eyes and candle flame, which stay a clearly lighter, warmer bubblegum
pink, never the magenta of the background.
```

## Planche D : Oktav, Amanda

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Nécro, a people of the undead, five
frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Oktav, 2) Amanda. Top row: frame 1 is a NEW calm rest pose described below, not the pose of the reference (only the
pose changes, never the character). Bottom row: frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Oktav, bottom row = Amanda. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet (or Alfred's
ghostly tail) never move from their spot.

TOP ROW, Oktav, an undead gravedigger: a stocky man with long dark hair and beard, glowing cyan eyes, pale purple
skin, a ragged purple and brown outfit, a belt with a skull and cyan vials, a big grey gravestone shaped like a cross
strapped on his back with a chain, a small cyan ghost cat sitting on top of the gravestone, a shovel and a small iron
lantern with a cyan flame.

1) NEW rest pose: standing calmly, the gravestone on his back, the shovel held point down in his right hand, the lantern held low in his left hand, the ghost cat sitting on top of the gravestone, no ghost flames around his feet.
2) The cyan flame of the lantern flickers.
3) The ghost cat on the gravestone stretches and yawns wide; Oktav glances up at it.
4) The cat curling back down.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Amanda, a vampire huntress: a pale grey face with glowing pink eyes, long wavy cream hair turning into
bright pink at the tips, a wide purple witch hat with a band of golden bullets, a long dark green military coat with
brass buttons, a long hunting rifle with a brass scope held in both hands, and a melting candle with a pink flame
fixed at the end of the barrel.

1) Rest pose: exactly the pose of her reference image, the rifle held in both hands.
2) She lifts her left hand from the rifle toward her hat.
3) She pushes up the brim of her hat with one finger, a cold smile, a thin grey wisp of smoke from the barrel.
4) Her left hand going back to the rifle.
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
one on the RIGHT side of the image. Every character keeps exactly the number of arms and hands of its reference (two,
or four for Alfred): never an extra arm or hand, never a hand that disappears, never an object floating without a
hand holding it.

Effects: only the small effects named in a row are drawn (cyan ghost wisps, a puff of smoke, a soft glint), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a staff, a sword, a rifle, the gravestone, a
lantern or a tail. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters, except Amanda's own pink hair tips, eyes and candle flame, which stay a clearly lighter, warmer bubblegum
pink, never the magenta of the background.
```
