# Malkhor — Drakko, Soutien (démoniste du feu)

Huitième héros des Drakko. **Nom provisoire.** Codé le 2026-12-15 (src/engine/malkhor.test.js) ; portrait installé.

## Fiche proposée

Soutien très offensif : il ne soigne pas, il **empile les états** sur une cible et fait **frapper ses alliés**.

| PV | Armure | Défense | Mouvement | Attaque | Allonge | Sort | Portée |
|---|---|---|---|---|---|---|---|
| 14 | 0 | 2 | 6 | 3 | 1 | 3 | 4 |

Il frappe au corps à corps (3 dés) et lance une attaque magique (3 dés) : peu de dés dans les deux cas.

| Compétence | Rang | Effet |
|---|---|---|
| Aura protectrice | passif | Celui de tous les Drakko : un critique adverse ne compte que comme une touche. |
| Ailes du démon | trait | Il se déplace en volant, comme Flink. |
| Compteurs ouverts | passif | Les états qu'il maudit **se cumulent** sur la cible, jusqu'à **3 charges** par état. Chaque charge coûte 1 PV à la fin du tour. |
| Malédiction (2 PE) | I | Sur un ennemi à portée, il choisit **Poison ou Saignement** : la cible reçoit l'état et devient maudite jusqu'à la fin du tour. Tant qu'elle l'est, chaque **critique** qu'elle subit d'un Drakko ajoute 1 charge de cet état, et chaque **Brûlure** qu'on lui inflige s'empile aussi. La Brûlure n'est pas au choix : les autres Drakko la posent déjà. |
| À la curée (3 PE) | II | Un allié à portée frappe aussitôt avec son **attaque de base**, même s'il a déjà été activé. |
| Triple malédiction (4 PE) | III | Évolution de Malédiction : la cible reçoit les **trois états** d'un coup. Chaque critique qu'elle subit d'un Drakko ajoute 1 charge **à chacun**. |

### Le compromis sur le cumul

Trois états à 3 charges feraient 9 PV par tour. Proposition :

- **Malédiction simple** : jusqu'à 3 charges d'un seul état, soit 3 PV par tour au plus.
- **Triple malédiction** : plafond de **2 charges par état**, soit 6 PV par tour au plus.
- **Se soigner** reste la règle actuelle : 1 PE retire un état **avec toutes ses charges**. Trois états coûtent donc 3 PE à nettoyer.
- La malédiction (l'écoute des critiques) s'arrête à la fin du tour ; les charges déjà posées restent.

## 1. Image du héros <a id="malkhor"></a>

Joindre, dans cet ordre :

1. L'image de référence du démon rouge à cornes : « design reference for the head, the horns and the body ».
2. [flink-se.png](../src/assets/heroes/drakko/flink-se.png) et [azrok-se.png](../src/assets/heroes/drakko/azrok-se.png) :
   « style references ».

Fond magenta, comme pour les autres héros : aucun Drakko ne porte de rose.

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/drakko malkhor-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached style references, NOT the style of the design reference): flat 2D
vector illustration in a low-poly faceted style, every form built from large angular polygonal facets like geometric
papercraft; no outlines at all, no line art, shapes defined only by color; each material painted with only 2 or 3
flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard straight edges; no gradients, no
texture, no noise, no painterly brushwork, no glow halos; soft light from the upper left, planes facing left are
lighter; exaggerated chunky cartoon proportions, a simple bold readable silhouette with few large shapes; torn cloth
drawn as jagged triangular shards; eyes as bright flat shapes; muted slightly desaturated palette, plus one saturated
accent.

Faction look (Drakko, winged dragonkin): every character has a pair of large wings growing from the back, held raised
and half-folded upward so they stay within the character's own space; palette of charcoal black, ash grey, worn iron
and brick red; tiny glowing yellow eyes; fire (ember orange and bright yellow) as the saturated accent.

Malkhor, the fire warlock: a tall, lean, long-limbed demon standing upright, shoulders back, arms slightly away from
the body, a sinister and calm sorcerer who curses rather than fights. He carries NO weapon at all.

Head, exactly as in the design reference: a narrow, smooth, wedge-shaped mask-like head pointing down to a sharp
chin, with no visible mouth and no nose; brick red in the middle of the face, charcoal black on the sides and on top
like a hood of dark plates; two slanted almond-shaped eyes glowing bright yellow; two very large charcoal black horns
rising from the temples, sweeping outward then curling back inward like a crescent, with pale chipped tips.

Body, as in the design reference: bare brick red torso and arms, lean and sinewy, with thin dark cracks in the skin
and one pale glowing crack on the chest; charcoal black forearms and clawed hands, jagged dark plates growing along
the forearms; two worn grey iron shoulder plates with short spikes, held by a dark leather strap across the chest; a
long thin red tail ending in a point.

Both hands are empty and open, palms up, fingers spread: above the right palm floats a small flame, above the left
palm a small swirl of dark smoke, as if weighing two curses.

Lower body: instead of trousers, a long ragged warlock robe of charcoal and ash grey cloth hanging from a wide belt
down to the ankles, slit at the front, its hem torn into long jagged strips that are burning: the tips of the strips
turn ember orange then bright yellow, with a few small flame shards and sparks rising from them. Clawed dark feet
visible under the robe.

Belt: a wide dark leather belt with a worn brass diamond-shaped buckle (as in the design reference), from which hang
exactly three small round glass vials with cork stoppers, side by side, clearly readable: one filled with dark red
blood, one filled with bright acid green poison, one holding a small orange flame.

Wings: a pair of large charcoal black bat-like dragon wings with brick red membranes, raised and half-folded behind
the shoulders.

No weapon, no blades, no staff, no blue or cyan flames (all fire is orange and yellow). No text, no letters, no
signature, no watermark. Plain flat solid magenta background (#FF00FF), no ground, no shadow, no scenery.
```

## 2. Poses de combat (5 poses) <a id="poses"></a>

Joindre : [malkhor-se.png](../src/assets/heroes/drakko/malkhor-se.png), jamais une planche de faction.

```bash
python3 scripts/pose-sheet.py <planche> drakko malkhor
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Malkhor, a tall, lean, long-limbed fire warlock demon standing upright, sinister and calm. Narrow smooth wedge-shaped
mask-like head pointing down to a sharp chin, with no visible mouth and no nose: brick red in the middle of the face,
charcoal black plates on the sides and on top; two slanted eyes glowing bright yellow; two very large charcoal black
horns rising from the temples and curling back inward like a crescent, with pale tips. Bare brick red torso and upper
arms with one pale glowing crack on the chest; charcoal black forearms and clawed hands with jagged plates along the
forearms; two worn grey iron shoulder plates with short spikes held by a dark leather strap across the chest; a long
thin red tail ending in a point. A wide dark leather belt with a brass diamond buckle, from which hang exactly three
small round glass vials with cork stoppers: one of dark red blood, one of bright green poison, one holding a small
orange flame. A long ragged charcoal and ash grey warlock robe hanging from the belt to the ankles, its hem torn into
long jagged strips whose tips burn ember orange and bright yellow; clawed dark feet. A pair of large charcoal black
dragon wings with brick red membranes, raised and half-folded behind the shoulders. He carries no weapon: his hands
are always empty.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image, but both open hands are empty: no flame, no smoke above them.
2) Attack wind-up: he draws his right arm far back, claws spread, his left arm stretched forward toward the
   bottom-right with the palm open, his body twisted and leaning back, his wings opening, his tail whipping.
3) Attack release: he lunges forward and slashes with his right claws toward the bottom-right, the arm fully
   extended, his robe and its burning strips thrown backward, his wings swept back.
4) Hurt: pushed half a step backward toward the upper-left, his head turned away, one forearm raised in front of his
   face, his wings folded tight around his shoulders, the vials swinging on his belt.
5) Knocked out: lying on his side on the ground, eyes closed (two thin dark lines), his wings spread flat and limp,
   his robe spread around him, the strips of the hem no longer burning (plain ash grey), the three vials lying
   beside his belt.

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

Joindre : [malkhor-se.png](../src/assets/heroes/drakko/malkhor-se.png).

```bash
node scripts/signature-sheet.mjs <planche> drakko malkhor --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Malkhor, a tall, lean, long-limbed fire warlock demon standing upright, sinister and calm. Narrow smooth wedge-shaped
mask-like head pointing down to a sharp chin, with no visible mouth and no nose: brick red in the middle of the face,
charcoal black plates on the sides and on top; two slanted eyes glowing bright yellow; two very large charcoal black
horns rising from the temples and curling back inward like a crescent, with pale tips. Bare brick red torso and upper
arms with one pale glowing crack on the chest; charcoal black forearms and clawed hands with jagged plates along the
forearms; two worn grey iron shoulder plates with short spikes held by a dark leather strap across the chest; a long
thin red tail ending in a point. A wide dark leather belt with a brass diamond buckle, from which hang exactly three
small round glass vials with cork stoppers: one of dark red blood, one of bright green poison, one holding a small
orange flame. A long ragged charcoal and ash grey warlock robe hanging from the belt to the ankles, its hem torn into
long jagged strips whose tips burn ember orange and bright yellow; clawed dark feet. A pair of large charcoal black
dragon wings with brick red membranes, raised and half-folded behind the shoulders. He carries no weapon: his hands
are always empty.
Draw this same character five times, as the five keyframes of a short "weighing the curses" animation, from left to right:
1) Exactly the pose of the reference image, unchanged: the small flame above his right palm, the swirl of dark smoke
   above his left palm.
2) He brings both hands together in front of his chest, the flame and the smoke merging into one small dark red and
   orange knot, his head bowed, his wings folding forward.
3) Climax: he throws both arms wide open and lifts his head, his wings fully spread; between his hands hang three
   faceted shapes in an arc: an orange flame, a bright green drop and a dark red drop; the burning strips of his
   robe flare higher.
4) The three shapes shrink and fall back toward his belt, his arms lowering, his wings half-folding.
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

The only effects drawn are the flame, the smoke and the three shapes described above: solid opaque flat faceted
shapes with sharp edges (orange and yellow, charcoal, bright green, dark red), no soft glow, no halo of light, no
blur, no transparency. No motion lines, no speed streaks, no dust.

No pink, no purple, no violet anywhere. On a plain flat solid magenta (#FF00FF) background: no floor, no ground line
drawn, no cast shadow, no contact shadow, no scenery, no text, no labels, no numbers, no frame, no watermark.
Image format 3:1, highest resolution available.
```

## 4. Compétences (3 lignes × 5 colonnes) <a id="competences"></a>

Ordre des lignes : Malédiction · À la curée · Triple malédiction. Les passifs n'ont pas d'animation.

Joindre : [malkhor-se.png](../src/assets/heroes/drakko/malkhor-se.png).

```bash
python3 scripts/skill-sheet.py <planche> drakko "malkhor:Malédiction" "malkhor:À la curée" "malkhor:Triple malédiction"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Malkhor, using his three skills, one
skill per row, five frames per skill, 15 figures in total. The attached image is the exact reference for the
character in every frame.

Malkhor, a tall, lean, long-limbed fire warlock demon standing upright, sinister and calm. Narrow smooth wedge-shaped
mask-like head pointing down to a sharp chin, with no visible mouth and no nose: brick red in the middle of the face,
charcoal black plates on the sides and on top; two slanted eyes glowing bright yellow; two very large charcoal black
horns rising from the temples and curling back inward like a crescent, with pale tips. Bare brick red torso and upper
arms with one pale glowing crack on the chest; charcoal black forearms and clawed hands with jagged plates along the
forearms; two worn grey iron shoulder plates with short spikes held by a dark leather strap across the chest; a long
thin red tail ending in a point. A wide dark leather belt with a brass diamond buckle, from which hang exactly three
small round glass vials with cork stoppers: one of dark red blood, one of bright green poison, one holding a small
orange flame. A long ragged charcoal and ash grey warlock robe hanging from the belt to the ankles, its hem torn into
long jagged strips whose tips burn ember orange and bright yellow; clawed dark feet. A pair of large charcoal black
dragon wings with brick red membranes, raised and half-folded behind the shoulders. He carries no weapon: his hands
are always empty.
He is sinister and calm in every frame, and his hands never hold a weapon.

ROW 1, skill "Curse": he curses one enemy with poison or bleeding.
1) Idle pose of the reference.
2) He unhooks one vial from his belt with his left hand and raises it, his right hand open above it.
3) Peak: he crushes the vial in his fist held out toward the bottom-right; a jagged ring of dark red and bright
   green shards bursts from his fist, with three small skull-shaped shards in it.
4) His hand opens, the shards drift toward the bottom-right and thin out, his wings half-open.
5) Idle pose, one green drop and one dark red drop falling from his hand.

ROW 2, skill "To the kill": he orders an ally to strike at once.
1) Idle pose of the reference.
2) He raises his right arm straight up, claws closed into a fist, his wings rising, his head turned to the
   bottom-right.
3) Peak: he chops his arm down and points at the target toward the bottom-right, mouthless head thrust forward,
   wings fully spread; from his pointing claw flies a single large arrowhead-shaped shard of orange flame.
4) The arm stays pointed, the flame arrowhead smaller and further away, his robe swinging.
5) Idle pose, two small ember shards falling from his hand.

ROW 3, skill "Triple curse": he curses one enemy with burning, poison and bleeding at once.
1) Idle pose of the reference.
2) He crosses both arms over his chest, a vial between the fingers of each hand, his head bowed, his wings wrapped
   around him.
3) Peak: he flings both arms open and his wings wide; above his head float three large faceted shapes in a
   triangle: an orange flame, a bright green drop and a dark red drop, linked by thin charcoal shards; the strips of
   his robe flare high.
4) The three shapes fly toward the bottom-right in a line, smaller, his arms still open.
5) Idle pose, three tiny shards (orange, green, dark red) falling in front of him.

Rules for the whole sheet. It must be exactly the same character in all 15 frames: same head, same body proportions
and size, same outfit, same colors and accessories as the attached reference image, nothing added, nothing removed;
same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat
tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, bolt, die, drop or shard is a solid opaque
faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character and never reach into another cell. Effect
colors: ember orange, bright yellow, bright acid green, dark blood red and charcoal. Never use pink, magenta, violet or purple.

Layout: a strict grid of 3 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio,
highest resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the
five moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm.

Spacing: very wide empty magenta gaps between the columns and a wide empty magenta band between the rows. The
character is drawn at exactly the same scale in all 15 frames, and within a row the five frames rest on the same
invisible horizontal ground line. Every figure entirely visible with a margin, nothing cropped by the edges of the
image.

Same camera for all 15 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 5. Icônes

Les icônes de Malkhor sont sur la planche commune avec Ohma : [docs/prompts-icones.md § Malkhor et Ohma](prompts-icones.md#malkhor-ohma).
