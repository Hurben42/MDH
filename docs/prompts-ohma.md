# Ohma — Gnome, Mage (la mage à condensateur)

Huitième héros des Gnomes, une femme. **Nom provisoire.** Fiche proposée le 2026-12-15, pas encore dans le jeu.

## Fiche

Première mage des Gnomes. Elle ne frappe pas fort : elle **garde des dés** et les rejoue au bon moment.
Codée le 2026-12-15 (src/engine/ohma.test.js).

| PV | Armure | Défense | Mouvement | Attaque | Allonge | Sort | Portée | Taille |
|---|---|---|---|---|---|---|---|---|
| 13 | 2 | 3 | 4 | 2 | 1 | 4 | 4 | petite |

| Compétence | Rang | Effet |
|---|---|---|
| Batterie | passif | À chacun de ses jets d'attaque, un **6** et un **1** obtenus sont **copiés** dans sa besace, sans rien retirer à son jet. **3 dés** au plus, gardés d'un tour à l'autre. |
| Arc électrique (2 PE) | I | Son attaque magique ; si la cible est blessée, l'éclair saute sur l'ennemi le plus proche à 2 cases, avec **un dé de moins**, puis une fois encore. |
| Décharge (3 PE) | II | Elle dépense un **6** sur un allié à portée (ou elle-même) : à son **prochain jet d'attaque**, son plus mauvais dé devient un 6. |
| Court-circuit (3 PE) | II | Elle dépense un **1** sur un ennemi à portée : son **prochain critique** devient un 1. |
| Surtension (4 PE) | III | Elle vide la besace sur un ennemi : **2 PV** par 6, **-1D DEF** par 1 jusqu'à la fin du tour. |

Décharge et Court-circuit se préparent **à l'avance** et attendent le jet concerné, sans limite de durée.

## 1. Image du héros <a id="ohma"></a>

Joindre, dans cet ordre :

1. Le visuel de la tête (grande queue de cheval blanche ; la peau passe en métisse, pas en rouge) : « design reference for the head and the hair ».
2. Le visuel de la tenue (mécano au casque à cadrans) : « design reference for the outfit ».
3. [fenka-se.png](../src/assets/heroes/gnome/fenka-se.png) et [zefyn-se.png](../src/assets/heroes/gnome/zefyn-se.png) :
   « style references ».

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/gnome ohma-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached style references, NOT the style of the two design references):
flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal facets like
geometric papercraft; no outlines at all, no line art, shapes defined only by color; each material painted with only
2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard straight edges; no gradients,
no texture, no noise, no painterly brushwork, no glow halos; soft light from the upper left, planes facing left are
lighter; exaggerated chunky cartoon proportions, a simple bold readable silhouette with few large shapes; hair drawn
as jagged triangular shards; eyes as bright flat shapes; muted slightly desaturated palette, plus one saturated
accent.

Faction look (Gnomes, ingenious mechanical engineers): a small gnome about three heads tall, short legs, big head and
big hands, long pointed ears; worn brown leather straps, brass rings, rivets, little cogs, goggles and lenses; palette
of slate grey, teal green, brass and brown leather; small bright blue crystal lenses as accents.

Ohma, the capacitor mage: a young female gnome, small and sturdy, standing with her weight on one leg, chin up, a sly
confident half-smile, the look of a gambler who already knows the result.

Head and hair, as in the first design reference: warm light brown skin (mixed-heritage tone, not red), a smooth face with a small nose, narrow yellow
eyes with a dark teal stripe of paint across them, very long pointed ears each wearing a large brass hoop earring.
Huge wild white and pale grey hair pulled up into one enormous spiky ponytail held by a wide brass ring on top of the
head, the ponytail as big as her torso, falling behind her in jagged shards; two long thin white braids hanging in
front of the shoulders, each tied with a small brass ring; a few loose curled strands at the temples. On her
forehead, a small square brass plate set with ONE single round dot: the face "1" of a die.

A pair of brass goggles with round amber dial lenses pushed up on the forehead, just under the ponytail ring (as on
the cap of the second design reference).

Outfit, as in the second design reference: a fitted dark brown leather sleeveless vest closed with small buttons,
over a cream shirt with wide puffed sleeves gathered at the wrists; dark leather bracers and fingerless gloves; a
round brass gauge with a small glowing green lens hanging on the chest from a leather strap; a wide brown leather belt
loaded with small pouches, brass buckles and rings; dark slate grey trousers and sturdy short brown boots.

Dice motif: her belt buckle is a large square brass plate showing SIX round dots in two rows of three: the face "6"
of a die. Slung across her body, a big worn leather satchel hangs open on her right hip: four or five chunky
ivory-white dice with dark dots are bursting out of it and tumbling in the air above the satchel, linked by two or
three thin bright blue electric arcs; the two nearest dice clearly show a "6" and a "1".

On her back, a small brass and copper capacitor: a short cylinder wrapped in a copper coil, with two little bright
blue sparks at its top. Her right hand is raised, fingers spread, a small bright blue spark jumping between thumb and
index; her left hand rests on the flap of the satchel.

Accent color: the bright blue of the electric arcs and sparks. No beard. No weapon. No pink, no magenta and no purple
anywhere on the character. No text, no letters, no numbers (dice show dots only), no signature, no watermark. Plain
flat solid magenta background (#FF00FF), no ground, no shadow, no scenery.
```

## 2. Poses de combat (5 poses) <a id="poses"></a>

Joindre : [ohma-se.png](../src/assets/heroes/gnome/ohma-se.png), jamais une planche de faction.

```bash
python3 scripts/pose-sheet.py <planche> gnome ohma
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Ohma, a young female gnome mage, small and sturdy, about three heads tall, with a sly confident half-smile. Warm
light brown skin, narrow yellow eyes with a dark teal stripe of paint across them, very long pointed ears each with a
large brass hoop earring. Huge wild white hair pulled up into one enormous spiky ponytail held by a wide brass ring
on top of the head, as big as her torso; two long thin white braids in front of the shoulders, each tied with a small
brass ring. Brass goggles with two round dial lenses pushed up on her forehead, and under them a small square brass
plate with ONE single dot (the face "1" of a die). A dark brown leather sleeveless vest over a cream shirt with wide
puffed sleeves; dark leather bracers and fingerless gloves; a round brass gauge with a green lens on the chest strap;
a wide brown leather belt whose buckle is a square brass plate with SIX dots (the face "6" of a die); baggy slate
teal trousers and short brown boots with brass buckles. On her right hip a big worn leather satchel with a brass cog
on its flap, open and full of chunky ivory-white dice with dark dots. On her back a small brass and copper capacitor
coil. She carries no weapon.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image, but with no dice in the air and no electric spark: the satchel is
   closed on the dice, her raised hand is empty.
2) Attack wind-up: she plunges her right hand into the satchel and leans back, her left arm stretched forward toward
   the bottom-right for balance, her ponytail swinging behind her.
3) Attack release: she steps forward and throws her right arm toward the bottom-right, hand open as if casting dice,
   her body leaning forward, her ponytail and braids thrown backward.
4) Hurt: pushed half a step backward toward the upper-left, her head turned away with one eye shut, one arm raised
   in front of her face, the other hand holding the satchel shut, her goggles knocked askew.
5) Knocked out: lying on her back on the ground, eyes closed, arms spread, her huge ponytail spread on the ground
   behind her head, the satchel fallen open beside her with four dice spilled on the ground.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same body proportions,
same outfit, same colors and accessories as the reference, nothing added, nothing removed; same art style as the
reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no lightning, no flames in the hands, no smoke, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine).

No pink, no purple, no violet anywhere on the character. On a plain flat solid magenta (#FF00FF) background: no
floor, no ground line drawn, no cast shadow, no contact shadow, no scenery, no text, no labels, no numbers, no frame,
no watermark.
```

## 3. Animation de sélection (5 images) <a id="selection"></a>

Joindre : [ohma-se.png](../src/assets/heroes/gnome/ohma-se.png).

```bash
node scripts/signature-sheet.mjs <planche> gnome ohma --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Ohma, a young female gnome mage, small and sturdy, about three heads tall, with a sly confident half-smile. Warm
light brown skin, narrow yellow eyes with a dark teal stripe of paint across them, very long pointed ears each with a
large brass hoop earring. Huge wild white hair pulled up into one enormous spiky ponytail held by a wide brass ring
on top of the head, as big as her torso; two long thin white braids in front of the shoulders, each tied with a small
brass ring. Brass goggles with two round dial lenses pushed up on her forehead, and under them a small square brass
plate with ONE single dot (the face "1" of a die). A dark brown leather sleeveless vest over a cream shirt with wide
puffed sleeves; dark leather bracers and fingerless gloves; a round brass gauge with a green lens on the chest strap;
a wide brown leather belt whose buckle is a square brass plate with SIX dots (the face "6" of a die); baggy slate
teal trousers and short brown boots with brass buckles. On her right hip a big worn leather satchel with a brass cog
on its flap, open and full of chunky ivory-white dice with dark dots. On her back a small brass and copper capacitor
coil. She carries no weapon.
Draw this same character five times, as the five keyframes of a short "loaded dice" animation, from left to right:
1) Exactly the pose of the reference image, unchanged: two dice floating above the satchel linked by thin blue
   electric arcs, a small blue spark between the fingers of her raised hand.
2) She snaps her raised fingers: the two dice jump higher, up to the height of her head, and a third die leaps out
   of the satchel; she looks up at them with a grin.
3) Climax: she throws her raised arm wide; the three dice hang in an arc above her head, the middle one clearly
   showing six dots, all three linked by a bright zigzag of blue lightning that ends on the capacitor on her back;
   her ponytail bristles.
4) The dice fall back toward the open satchel, the lightning reduced to two short arcs, her arm coming down.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same body proportions
and size, same outfit, same colors and accessories as the attached reference, nothing added, nothing removed; same
art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones
per material separated by hard straight edges, no gradients, no texture, soft light from the upper left. Crisp sharp
edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot.

Layout: the five poses in a single horizontal row, evenly spaced, with very wide empty gaps between them so that
nothing touches or overlaps; all five drawn at exactly the same scale, sized so that pose 3 stays entirely inside the
image; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing cropped
by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above, the
character always turned toward the bottom-right of the image.

The only effects drawn are the dice and the electric arcs described above: the arcs are solid opaque flat bright blue
zigzag shapes with a white core and sharp edges, no soft glow, no halo of light, no blur, no transparency. No motion
lines, no speed streaks, no dust. The dice show dots only, never numbers.

No pink, no purple, no violet anywhere. On a plain flat solid magenta (#FF00FF) background: no floor, no ground line
drawn, no cast shadow, no contact shadow, no scenery, no text, no labels, no numbers, no frame, no watermark.
Image format 3:1, highest resolution available.
```

## 4. Compétences (4 lignes × 5 colonnes) <a id="competences"></a>

Ordre des lignes : Arc électrique · Décharge · Court-circuit · Surtension. Les passifs n'ont pas d'animation.

Joindre : [ohma-se.png](../src/assets/heroes/gnome/ohma-se.png).

```bash
python3 scripts/skill-sheet.py <planche> gnome "ohma:Arc électrique" "ohma:Décharge" "ohma:Court-circuit" "ohma:Surtension"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Ohma, using her four skills, one
skill per row, five frames per skill, 20 figures in total. The attached image is the exact reference for the
character in every frame.

Ohma, a young female gnome mage, small and sturdy, about three heads tall, with a sly confident half-smile. Warm
light brown skin, narrow yellow eyes with a dark teal stripe of paint across them, very long pointed ears each with a
large brass hoop earring. Huge wild white hair pulled up into one enormous spiky ponytail held by a wide brass ring
on top of the head, as big as her torso; two long thin white braids in front of the shoulders, each tied with a small
brass ring. Brass goggles with two round dial lenses pushed up on her forehead, and under them a small square brass
plate with ONE single dot (the face "1" of a die). A dark brown leather sleeveless vest over a cream shirt with wide
puffed sleeves; dark leather bracers and fingerless gloves; a round brass gauge with a green lens on the chest strap;
a wide brown leather belt whose buckle is a square brass plate with SIX dots (the face "6" of a die); baggy slate
teal trousers and short brown boots with brass buckles. On her right hip a big worn leather satchel with a brass cog
on its flap, open and full of chunky ivory-white dice with dark dots. On her back a small brass and copper capacitor
coil. She carries no weapon.
She is confident and playful in every frame.

ROW 1, skill "Electric arc": a bolt of lightning that jumps from enemy to enemy.
1) Idle pose of the reference.
2) She rubs her two hands together in front of her chest, small blue zigzag shards crackling between her palms, the
   capacitor on her back topped with two sparks.
3) Peak: she thrusts both hands toward the bottom-right; a thick jagged bright blue lightning bolt with a white core
   shoots from her palms, forking into two smaller branches at its end.
4) Her hands still extended, the bolt reduced to three broken zigzag pieces further away, her ponytail bristling.
5) Idle pose, one small blue spark on her fingertips.

ROW 2, skill "Discharge": she gives a stored six to an ally.
1) Idle pose of the reference.
2) She picks one die out of the satchel between two fingers and holds it up in front of her eyes: it clearly shows
   six dots.
3) Peak: she flicks the die upward toward the upper-left with her thumb; the die spins in the air wrapped in a ring
   of bright blue zigzag shards, six dots visible, with four short gold ray shards around it.
4) Her hand stays open and raised, the die smaller and higher, trailing two blue zigzag pieces.
5) Idle pose, one small gold shard falling from her hand.

ROW 3, skill "Short circuit": she throws a stored one at an enemy.
1) Idle pose of the reference.
2) She picks one die out of the satchel and hides it in her closed fist, a sly grin, her other hand pointing toward
   the bottom-right.
3) Peak: she throws the die hard toward the bottom-right; the die flies showing one single dot, surrounded by a
   broken ring of dark grey smoke shards and three red-orange spark shards, like a blown fuse.
4) Her arm stays extended, the die smaller and further away, the smoke shards thinning.
5) Idle pose, one small grey smoke shard above her hand.

ROW 4, skill "Power surge": she empties the whole satchel on one enemy.
1) Idle pose of the reference.
2) She grabs the satchel with both hands and swings it back behind her hip, leaning back, the capacitor on her back
   ringed with blue sparks.
3) Peak: she swings the open satchel forward toward the bottom-right: five dice fly out in a fan, all linked together
   by one large bright blue lightning web with a white core; her ponytail stands on end.
4) The satchel hangs empty and open in her hand, the dice smaller and further away with a few zigzag pieces between
   them.
5) Idle pose with the satchel flat and empty, one small blue spark above it.

Rules for the whole sheet. It must be exactly the same character in all 20 frames: same head, same body proportions
and size, same outfit, same colors and accessories as the attached reference image, nothing added, nothing removed;
same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat
tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, bolt, die, drop or shard is a solid opaque
faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character and never reach into another cell. Effect
colors: bright electric blue with white cores, ivory white dice with dark dots (dots only, never numbers), gold for the ray shards, dark grey and red-orange only for row 3. Never use pink, magenta, violet or purple.

Layout: a strict grid of 4 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio,
highest resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the
five moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm.

Spacing: very wide empty magenta gaps between the columns and a wide empty magenta band between the rows. The
character is drawn at exactly the same scale in all 20 frames, and within a row the five frames rest on the same
invisible horizontal ground line. Every figure entirely visible with a margin, nothing cropped by the edges of the
image.

Same camera for all 20 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 5. Icônes

Les icônes de Ohma sont sur la planche commune avec Malkhor : [docs/prompts-icones.md § Malkhor et Ohma](prompts-icones.md#malkhor-ohma).
