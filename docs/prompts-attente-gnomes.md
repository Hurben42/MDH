# Gnomes : poses de repos et animations d'attente (17 décembre)

Suite de `docs/poses-attente.md`. Quatre planches de 2 héros × 5 images. Image 1 et image 5 de chaque ligne =
la pose de repos du plateau ; images 2 à 4 = la petite scène d'attente.

| Planche | Héros | Pose de repos | Joindre (dans l'ordre) |
|---|---|---|---|
| A | Muryn, Groum | **nouvelle** | `gnome/muryn-se.png`, `gnome/groum-se.png` |
| B | Fenka, Zefyn | **nouvelle** | `gnome/fenka-se.png`, `gnome/zefyn-se.png` |
| C | Ohma, Berim | **nouvelle** / inchangée | `gnome/ohma-se.png`, `gnome/berim-se.png` |
| D | Duna, Brumin | inchangée | `gnome/duna-se.png`, `gnome/brumin-se.png` |

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> gnome "muryn:attente" "groum:attente"` (etc.), puis
l'image 1 de chaque ligne devient la pose de repos du plateau.

## Planche A : Muryn, Groum

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Gnomes, a people of steampunk tinkerers,
five frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Muryn, 2) Groum. For both characters frame 1 is a NEW calm rest pose described below, not the pose of the reference:
only the pose changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Muryn, bottom row = Groum. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Muryn, an old gnome gunner: a purple pointed hat with a brass cog, round blue goggle lenses, a bushy white
beard and big pointed ears, heavy brass and iron armor over a teal tunic, glowing orange coils on his back and at his
belt, and a big brass and wooden steam cannon with a glowing blue crystal muzzle.

1) Rest pose: standing calmly, the steam cannon held in both arms with its muzzle pointing down to the ground in front of him, no smoke.
2) He lifts the cannon a little and looks at a small brass gauge on its side.
3) He taps the gauge twice with one finger, frowning, a tiny white puff of steam from a valve.
4) He nods, satisfied, lowering the cannon.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Groum, a mad gnome alchemist: spiky white hair, brass goggles on his forehead, a wide grin and a long
nose, a brown leather coat, a glass tank of bubbling green acid with a brass valve on his back, linked by a ribbed
hose to a brass sprayer gun with a funnel muzzle, green vials at his belt, legs wrapped in brass springs.

1) Rest pose: standing upright, the sprayer gun resting on his shoulder, muzzle pointing up behind him, nothing dripping.
2) He reaches back and grabs the green tank on his back.
3) He shakes the tank with a mad grin, the green acid bubbling, a few small green faceted bubbles popping out of the valve.
4) He lets go, the bubbles settling.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Small gnome proportions, the same as the reference: never taller, slimmer or more cartoony. The gesture stays
small and readable at a small size.

Effects: only the small effects named in a row are drawn (a puff of steam, small green bubbles, a glint), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a cannon, a hose, the balloon, a staff, a shield
or a beard. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche B : Fenka, Zefyn

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Gnomes, a people of steampunk tinkerers,
five frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Fenka, 2) Zefyn. For both characters frame 1 is a NEW calm rest pose described below, not the pose of the reference:
only the pose changes, never the character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Fenka, bottom row = Zefyn. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Fenka, a gnome thief: a purple pointed hood, a single brass monocle goggle with a blue lens, glowing white
eyes, a teal face mask, a long white braid, a brown leather outfit with belts and pouches, a big sack of loot, and a
long thin dagger.

1) Rest pose: standing upright (no longer crouching), the dagger held low in one hand, pointing down, the loot sack on her shoulder.
2) She lifts the dagger in front of her.
3) She spins the dagger around her fingers, eyes on the blade.
4) She catches it by the handle.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Zefyn, a gnome aeronaut: a small patched airship balloon with a propeller strapped above his back by
ropes, a leather aviator cap with brass goggles, a white moustache, an orange scarf, a teal tunic with leather
straps, a coil of rope and small bombs at his belt, and a brass spyglass with a blue lens.

1) Rest pose: standing calmly, the spyglass hanging at his belt, both hands free at his sides, the balloon above his back.
2) He takes the spyglass from his belt and extends it.
3) He holds the spyglass to his eye and looks far away toward the bottom-right, his other hand on his hip.
4) He folds the spyglass back.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Small gnome proportions, the same as the reference: never taller, slimmer or more cartoony. The gesture stays
small and readable at a small size.

Effects: only the small effects named in a row are drawn (a puff of steam, small green bubbles, a glint), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a cannon, a hose, the balloon, a staff, a shield
or a beard. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche C : Ohma, Berim

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Gnomes, a people of steampunk tinkerers,
five frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Ohma, 2) Berim. Top row: frame 1 is a NEW calm rest pose described below, not the pose of the reference (only the
pose changes, never the character). Bottom row: frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Ohma, bottom row = Berim. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Ohma, a gnome trickster merchant: a huge mane of white hair, a brass top hat with goggles, dark skin and
green eyes with gold markings, a cream blouse with a brown leather vest, a big leather satchel with a gold cog, teal
baggy trousers, and white dice with black pips.

1) NEW rest pose: standing calmly, both hands resting on the leather satchel at her hip, no dice in the air, no electric sparks.
2) She takes two dice out of the satchel.
3) She shakes the dice in her closed fist next to her ear with a sly smile.
4) She looks at the two dice in her open palm, then drops them back in the satchel.
5) Rest pose, exactly as frame 1.

BOTTOM ROW, Berim, a gnome shield-bearer: a purple pointed hat over an iron helmet, a grey beard, heavy iron and
brass armor over a teal tunic, a big wooden kite shield with an iron rim and a golden stag head, and a spiked iron
claw on a chain.

1) Rest pose: exactly the pose of his reference image.
2) He lifts a sleeve toward the shield.
3) He rubs the golden stag head of his shield with his sleeve; a small glint on the stag.
4) He admires the shield, chin up.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Small gnome proportions, the same as the reference: never taller, slimmer or more cartoony. The gesture stays
small and readable at a small size.

Effects: only the small effects named in a row are drawn (a puff of steam, small green bubbles, a glint), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a cannon, a hose, the balloon, a staff, a shield
or a beard. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```

## Planche D : Duna, Brumin

```text
Idle animation sheet for a fantasy tactics video game: two characters of the Gnomes, a people of steampunk tinkerers,
five frames each, 10 figures in total. The two attached images are the exact character references, in this order: 1)
Duna, 2) Brumin. For both characters frame 1 is exactly the pose of its reference image.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. Top row = Duna, bottom row = Brumin. Each row is a short, quiet idle moment while the character waits for
its turn on the board: frame 1 and frame 5 are exactly the same calm rest pose, so that the animation starts and ends
on it; frames 2, 3 and 4 are a small natural gesture, clearly different from one another. The feet never move from
their spot.

TOP ROW, Duna, an old gnome sage: a purple pointed hat with brass goggles, a very long white beard down to his knees,
a dark purple cloak over leather armor, a big wrench at his belt, and a tall brass staff topped with a crescent and a
blue crystal.

1) Rest pose: exactly the pose of his reference image: the tall brass staff held upright in his left hand, the big wrench hanging at his belt.
2) He takes the big wrench from his belt with his right hand and looks up at the blue crystal rune at the top of his staff.
3) He holds the staff steady with his left hand and, with the wrench in his right hand, tightens the brass claws that hold the blue crystal rune at the top of his staff, his tongue out in concentration.
4) A small glint on the blue crystal, now firmly fixed; he lowers the staff, satisfied, the wrench going back toward his belt.
5) Rest pose, exactly as frame 1, the wrench back at his belt.

BOTTOM ROW, Brumin, a gnome pilot inside a stout steam-powered iron mech: grey riveted armor plates with brass cogs,
chimneys and a pressure gauge on top, a rotary gatling gun on one arm and a huge iron fist with a blue gem on the
other, the small white-bearded gnome visible in the cockpit.

1) Rest pose: exactly the pose of his reference image.
2) The whole mech tenses: it crouches slightly, the shoulders hunch, the arms pulled in, the iron plates pressed together as if building up pressure.
3) Peak: the mech still crouched and contracted, big white faceted puffs of steam burst out of the chimneys on the top and back of the mech, the needle of the pressure gauge jumping into the red.
4) The mech relaxing and straightening up, the last puffs of steam drifting up from the chimneys.
5) Rest pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and nothing borrowed from the other row. Art style and quality, exactly as the attached reference images:
flat 2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated
angular facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast
between lit and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated
colors. Small gnome proportions, the same as the reference: never taller, slimmer or more cartoony. The gesture stays
small and readable at a small size.

Effects: only the small effects named in a row are drawn (a puff of steam, small green bubbles, a glint), as solid
opaque faceted shapes with sharp edges, 2 or 3 flat tones, no glow, no blur, no transparency; they stay close to the
character, inside its cell. No other effect: no motion lines, no speed streaks, no sparkles.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another, nothing crosses into another cell: not a cannon, a hose, the balloon, a staff, a shield
or a beard. Within a row, all five figures are drawn at exactly the same scale and rest on the same invisible
horizontal ground line; each character as large as possible within its row. Every figure entirely visible with a
margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the
characters.
```
