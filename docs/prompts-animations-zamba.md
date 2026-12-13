# Planches d'animation des Zamba (poses, sélection, compétences)

Trois planches par héros, sur le modèle des autres factions ([prompts-nouveaux-heros.md](prompts-nouveaux-heros.md) et
[prompts-animations-nouveaux-heros.md](prompts-animations-nouveaux-heros.md)) : **les cinq poses** (repos,
préparation, frappe, touché, K.-O.), **l'animation de sélection** (5 images) et **les cinq compétences** (5 lignes × 5
colonnes). Chaque bloc `text` est complet : un seul copier-coller. Joindre à chaque fois **l'image du héros**
(`<héros>-se.png`), jamais une planche de faction : un seul personnage est dessiné.

Les descriptions suivent les images installées le 13 décembre 2026 (Dzata, Kito, Bok et Drill refaits ; Bogo, Kifaru
et Takouba d'origine). Si un héros est refait, son paragraphe de description est à revoir ; l'image jointe reste la
référence.

Les planches de marche et de course ne sont pas ici : elles se font par faction, voir [prompts-animations-
course.md](prompts-animations-course.md).

| Héros | Image à joindre | Ordre des lignes (compétences) | `--sans-rose` |
| --- | --- | --- | --- |
| [Bogo](#bogo) | [bogo-se.png](../src/assets/heroes/zamba/bogo-se.png) | Pique-bœufs · Peau de bête · Défi · Coup de tête · Troupeau | oui |
| [Kifaru](#kifaru) | [kifaru-se.png](../src/assets/heroes/zamba/kifaru-se.png) | Cuir tanné · Gauche-droite · Coup de corne · Charge · Séisme | oui |
| [Takouba](#takouba) | [takouba-se.png](../src/assets/heroes/zamba/takouba-se.png) | Charognarde · Ricanement · Duel · Vent de sable · Estocade | non (robe indigo) |
| [Dzata](#dzata) | [dzata-se.png](../src/assets/heroes/zamba/dzata-se.png) | Proie · Hautes herbes · Bond · Sagaie · Mise à mort | oui |
| [Kito](#kito) | [kito-se.png](../src/assets/heroes/zamba/kito-se.png) | Oreilles dressées · Moulinet · Voltige · Lance tournoyante · Cyclone | oui |
| [Bok](#bok) | [bok-se.png](../src/assets/heroes/zamba/bok-se.png) | Tir en course · Cornes · Flèche barbelée · Ruade · Volée | oui |
| [Drill](#drill) | [drill-se.png](../src/assets/heroes/zamba/drill-se.png) | Osselets · Rassemblement · Grimace · Mauvais œil · Transe | non (perles mauves) |

---

## 1. Bogo — Zamba, le buffle au bouclier <a id="bogo"></a>

<img src="../src/assets/heroes/zamba/bogo-se.png" alt="Bogo" height="220">

Joindre à chaque planche : [bogo-se.png](../src/assets/heroes/zamba/bogo-se.png)

### 1.1 Poses (5 images)

```bash
python3 scripts/pose-sheet.py <planche> zamba bogo
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Bogo, a huge heavy Cape buffalo standing upright, dark
charcoal-brown hide, two great wide horns with two tiny yellow oxpecker birds perched on them, white clay rings and
dots painted on his arms and chest, a red checked waist cloth with a beaded belt, a very tall oval red hide shield on
his left arm and a short, very wide leaf-shaped iron sword in his right hand.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: he raises the wide sword behind his shoulder, the tall shield kept in front of him, his head
   lowered.
3) Attack release: a heavy downward chop of the wide sword toward the bottom-right, his whole weight on the front
   hoof, the shield swung to his side.
4) Hurt: pushed half a step backward toward the upper-left, his head turned away, the shield knocked aside, the two
   birds flapping off his horns.
5) Knocked out: fallen heavily on his side, the tall shield lying flat under his arm, the sword on the ground, the two
   birds standing on his flank.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
```

### 1.2 Animation de sélection (5 images)

```bash
node scripts/signature-sheet.mjs <planche> zamba bogo --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Bogo, a huge heavy Cape buffalo standing upright, dark charcoal-brown hide, two great wide horns with two tiny yellow
oxpecker birds perched on them, white clay rings and dots painted on his arms and chest, a red checked waist cloth
with a beaded belt, a very tall oval red hide shield on his left arm and a short, very wide leaf-shaped iron sword in
his right hand. Draw this same character five times, as the five keyframes of a short "war stance" animation, from
left to right:
1) Exactly the pose of the reference image, unchanged.
2) He lowers his head and lifts the tall shield a little, the two birds hopping on his horns.
3) Climax: he slams the bottom edge of the shield on the ground in front of him and strikes its face with the flat of
   his sword, horns forward, the two birds taking off above his head.
4) He straightens up, the shield still planted, one bird landing back on a horn.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, horns, tail or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 1.3 Compétences (5 lignes × 5 colonnes)

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> zamba "bogo:Pique-bœufs" "bogo:Peau de bête" "bogo:Défi" "bogo:Coup de tête" "bogo:Troupeau"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Bogo, casting his five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Bogo is a huge, heavy Cape buffalo standing upright: dark charcoal-brown hide, an enormous neck and shoulders, thick
arms, short sturdy legs ending in black hooves, a massive head carried low with two great wide horns curling up, pale
grey at the tips, a stern calm glare. Two tiny yellow oxpecker birds with red beaks are perched on his horns and
shoulder. White clay rings and rows of dots on his arms, chest and muzzle. A red and dark checked cloth around the
waist with a wide beaded belt, a stacked beaded collar. On his left arm a very tall oval hide shield, red ochre with a
white and black vertical band; in his right hand a short and very wide leaf-shaped iron sword. He is slow, planted and
immovable in every frame.

ROW 1, skill "Oxpeckers": his two birds clean a bad spell off his hide.
1) Idle pose of the reference.
2) He tilts his head and holds still, the shield lowered.
3) Peak: the two yellow birds flutter around his neck and shoulder, each pulling a small dark green thorn-shaped shard
   out of his hide with its red beak; three more dark shards flying away from him.
4) The birds landing back on his horns, one last dark shard falling.
5) Idle pose, one bird shaking its wings on his horn.

ROW 2, skill "Hide wall": he plants his shield; allies beside him are covered.
1) Idle pose of the reference.
2) He turns the tall shield to face forward and bends his knees.
3) Peak: the shield planted upright on the ground at arm's length, held with both hands, his shoulder against it; two
   flat arcs of pale cream hide-colored shards fanning out from the left and right edges of the shield like two extra
   shield halves.
4) The two arcs shrinking back into the shield rim.
5) Idle pose, a small chip of red ochre paint lying at the foot of the shield.

ROW 3, skill "Challenge": he calls out an enemy with a blow on his shield.
1) Idle pose of the reference.
2) He raises the wide sword and takes a deep breath, chest swelling.
3) Peak: he strikes the face of his shield with the flat of the sword and bellows toward the bottom-right, mouth wide
   open; three thick white clay-colored sound arcs leaving his muzzle and a ring of small red triangle shards bursting
   from the shield.
4) The sound arcs breaking into short white shards, his sword pointing at the target.
5) Idle pose, a thin puff of pale breath at his nostrils.

ROW 4, skill "Headbutt": a blow of the horns that throws the enemy back.
1) Idle pose of the reference.
2) He steps back on one hoof and lowers his head very low, horns pointing forward, shield tucked against his side.
3) Peak: he drives his head forward and up toward the bottom-right, horns first, his whole body stretched behind them;
   a star of cream and pale yellow faceted impact shards at the tips of the horns, the two birds lifted off by the
   shock.
4) His head raised at the end of the blow, a few shards falling, small tan dust shards at his hooves.
5) Idle pose, the two birds landing back on his horns.

ROW 5, skill "Stampede": he charges straight ahead like a whole herd.
1) Idle pose of the reference.
2) He scrapes the ground with one hoof, head low, shield held in front like a ram.
3) Peak: full gallop toward the bottom-right, body leaning far forward, shield and horns ahead, both hooves off the
   ground; thick tan and ochre faceted dust clouds boiling behind his hooves, three short cream hoof-print shards in
   the dust.
4) He skids to a stop, hooves dug in, the dust cloud catching up with him and thinning.
5) Idle pose, small tan dust shards settling around his hooves.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, dust cloud, blade of grass or wind
ribbon is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts
of the character's own outfit that have these colors stay as in the reference.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames, and within a row the
five frames rest on the same invisible horizontal ground line, the feet at the same height in all five; a character
who leaps comes back down to that line in frame 5. Size the character so that its standing frames fill most of the
height of a row. Every figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 2. Kifaru — Zamba, le rhinocéros boxeur <a id="kifaru"></a>

<img src="../src/assets/heroes/zamba/kifaru-se.png" alt="Kifaru" height="220">

Joindre à chaque planche : [kifaru-se.png](../src/assets/heroes/zamba/kifaru-se.png)

### 2.1 Poses (5 images)

```bash
python3 scripts/pose-sheet.py <planche> zamba kifaru
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Kifaru, a barrel-shaped rhinoceros standing upright, thick
grey hide like folded leather plates covered with dark painted tribal patterns (rings, gear-like suns, sawtooth
bands), one very large pale front horn and a smaller one behind it, a sand-colored loincloth, a cord necklace with a
turquoise stone ring, and heavy brass knuckles on both fists raised in a boxer's guard.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: he pulls his right fist far back, left fist guarding his face, his body twisted and his weight on
   the back foot.
3) Attack release: a huge straight right punch toward the bottom-right at full arm's length, brass knuckles first, his
   body thrown behind it, the left fist tucked at his chin.
4) Hurt: rocked backward toward the upper-left, both arms crossed in front of his face, his head turned away, one foot
   off the ground.
5) Knocked out: flat on his back, his round belly up, arms spread, the brass knuckles still on his fists, his horn
   pointing at the sky.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
```

### 2.2 Animation de sélection (5 images)

```bash
node scripts/signature-sheet.mjs <planche> zamba kifaru --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Kifaru, a barrel-shaped rhinoceros standing upright, thick grey hide like folded leather plates covered with dark
painted tribal patterns (rings, gear-like suns, sawtooth bands), one very large pale front horn and a smaller one
behind it, a sand-colored loincloth, a cord necklace with a turquoise stone ring, and heavy brass knuckles on both
fists raised in a boxer's guard. Draw this same character five times, as the five keyframes of a short "boxer's warm-
up" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He bumps his two brass-knuckled fists together in front of his chest and lowers his horn.
3) Climax: a wide right hook thrown through the air toward the bottom-right, his body turning with it, the left fist
   guarding his chin, his small tail raised.
4) He brings both fists back up into his guard and snorts, shoulders rolling.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, horns, tail or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 2.3 Compétences (5 lignes × 5 colonnes)

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> zamba "kifaru:Cuir tanné" "kifaru:Gauche-droite" "kifaru:Coup de corne" "kifaru:Charge" "kifaru:Séisme"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Kifaru, casting his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Kifaru is a barrel-shaped rhinoceros standing upright: thick grey hide like folded leather plates, a huge round belly
and chest, short thick legs with three-toed feet, a small tufted tail, a big head with one very large pale front horn
and a smaller one behind it, heavy half-closed grumpy eyes. His whole body is covered with dark painted tribal
patterns: concentric rings, gear-like suns, sawtooth bands and zigzags. A cord necklace with a turquoise stone ring, a
simple sand-colored loincloth with a leather belt. On each fist a heavy set of brass knuckles with four blunt studs.
He fights like a boxer, fists up, and stays massive and heavy in every frame.

ROW 1, skill "Tanned hide": he hardens his skin into armor plates.
1) Idle pose of the reference.
2) He crosses both forearms in front of his chest and tenses his whole body.
3) Peak: his chest thrown out, fists at his hips; his grey hide plates outlined by bright pale grey-white hard edges,
   as if turned to stone, and six small pale grey angular plate shards locking onto his shoulders and forearms.
4) The bright edges fading, the last plate shard settling on his shoulder.
5) Idle pose, one painted ring on his shoulder a little brighter than the others.

ROW 2, skill "Left-right": two fists, two chances: a quick one-two.
1) Idle pose of the reference.
2) He pulls his left fist back, chin tucked.
3) Peak: a left jab and a right cross shown in one pose, the left arm fully extended toward the bottom-right and the
   right fist already coming behind it; two small stars of brass-yellow faceted impact shards, one in front of each
   fist.
4) Both fists pulled back to the guard, two yellow shards falling.
5) Idle pose, a thin pale puff at his nostrils.

ROW 3, skill "Horn strike": a thrust of the horn that goes through armor.
1) Idle pose of the reference.
2) He drops his fists to his hips and lowers his head, the big horn pointing forward.
3) Peak: he lunges toward the bottom-right, horn first and angled up, body stretched; at the tip of the horn a split
   steel-grey shield shape broken in two halves, with cream impact shards between them.
4) His head raised at the end of the thrust, the two shield halves falling apart.
5) Idle pose, a small grey metal shard lying at his feet.

ROW 4, skill "Charge": he runs straight at an enemy and hits him at full speed.
1) Idle pose of the reference.
2) He leans far forward, one fist on the ground like a sprinter, horn level.
3) Peak: full run toward the bottom-right, body almost horizontal, horn ahead, right fist cocked back, both feet off
   the ground; tan faceted dust clouds behind his feet and three long flat cream wind shards along his back.
4) The punch landed: right arm extended, feet dug in, the dust cloud thinning behind him.
5) Idle pose, tan dust shards settling at his feet.

ROW 5, skill "Earthquake": he hammers the ground with both fists.
1) Idle pose of the reference.
2) He joins both fists above his head, body stretched upward, belly out.
3) Peak: crouched, both brass-knuckled fists smashed into the ground right in front of his feet; a ring of jagged red-
   brown earth slabs thrown up around his fists, black cracks spreading under him, small stones in the air.
4) He lifts his fists, the slabs falling back, the cracks shorter.
5) Idle pose, three small stones and a short crack at his feet.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, dust cloud, blade of grass or wind
ribbon is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts
of the character's own outfit that have these colors stay as in the reference.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames, and within a row the
five frames rest on the same invisible horizontal ground line, the feet at the same height in all five; a character
who leaps comes back down to that line in frame 5. Size the character so that its standing frames fill most of the
height of a row. Every figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 3. Takouba — Zamba, la hyène duelliste <a id="takouba"></a>

<img src="../src/assets/heroes/zamba/takouba-se.png" alt="Takouba" height="220">

Joindre à chaque planche : [takouba-se.png](../src/assets/heroes/zamba/takouba-se.png)

### 3.1 Poses (5 images)

```bash
python3 scripts/pose-sheet.py <planche> zamba takouba
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Takouba, a stocky female spotted hyena standing upright,
sandy fur with dark spots, a spiky dark mane, a mean laughing grin, a large white turban, a long loose deep indigo
robe open on a white tunic and tied with a red sash, one brass shoulder plate and two brass bracers, a long straight
broad-bladed takouba sword with a square crossguard and a red leather grip, its red scabbard at her hip.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: she draws the sword back beside her head, point forward, her free hand stretched in front of her,
   knees bent.
3) Attack release: a long lunge toward the bottom-right, the sword thrust straight at full arm's length, her back leg
   stretched, the robe flying behind her.
4) Hurt: thrown backward toward the upper-left, her turban knocked askew, the sword held across her body, her grin
   gone.
5) Knocked out: lying on her side, the indigo robe spread around her, the turban half unrolled, the sword beside her
   open hand.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
```

### 3.2 Animation de sélection (5 images)

```bash
node scripts/signature-sheet.mjs <planche> zamba takouba --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Takouba, a stocky female spotted hyena standing upright, sandy fur with dark spots, a spiky dark mane, a mean laughing
grin, a large white turban, a long loose deep indigo robe open on a white tunic and tied with a red sash, one brass
shoulder plate and two brass bracers, a long straight broad-bladed takouba sword with a square crossguard and a red
leather grip, its red scabbard at her hip. Draw this same character five times, as the five keyframes of a short
"duelist's salute" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She raises the sword vertically in front of her muzzle, in a salute, her free hand on her hip.
3) Climax: she sweeps the blade down and out toward the bottom-right in a wide flourish, her head thrown back in a big
   laugh, the robe and the turban tail swinging.
4) She rests the flat of the blade on her shoulder, still grinning.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, horns, tail or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 3.3 Compétences (5 lignes × 5 colonnes)

```bash
python3 scripts/skill-sheet.py <planche> zamba "takouba:Charognarde" "takouba:Ricanement" "takouba:Duel" "takouba:Vent de sable" "takouba:Estocade"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Takouba, casting her five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Takouba is a stocky female spotted hyena standing upright: short, wide and muscular, sloping shoulders higher than her
hips, sandy grey-brown fur with dark spots, a dark muzzle, a spiky dark mane down her back, a mean laughing grin full
of teeth, one brass ring in a torn ear. A large white turban with one end hanging on her shoulder, a long loose deep
indigo robe with wide sleeves open on a white tunic, tied with a red sash, one worn brass and leather shoulder plate
and two brass bracers. In her right hand a takouba: a long straight double-edged sword with a broad pale blade, a flat
square crossguard and a red leather grip; its red leather scabbard hangs at her hip. She is a mocking duelist in every
frame.

ROW 1, skill "Scavenger": she smells weakness and goes for the wounded.
1) Idle pose of the reference.
2) She lifts her muzzle and sniffs the air, ears forward.
3) Peak: crouched low, head forward toward the bottom-right, tongue out in a hungry grin, the sword held low and
   ready; three small scarlet drop shards floating in front of her nose like a scent trail.
4) She licks her chops, two red drops left in the air.
5) Idle pose, one red drop on the tip of her blade.

ROW 2, skill "Cackle": two critical hits and she laughs her team an orb.
1) Idle pose of the reference.
2) She puts her free hand on her belly and her shoulders start to shake.
3) Peak: head thrown back, mouth wide open in a huge laugh, sword pointing at the sky; three jagged yellow sound
   shards leaving her mouth and one small bright blue-white faceted orb floating above the tip of her sword.
4) Her head coming back down, still grinning, the orb sinking toward her open hand.
5) Idle pose, a single small yellow shard near her ear.

ROW 3, skill "Duel": she points her sword at one enemy: you and me.
1) Idle pose of the reference.
2) She pulls the turban tail off her shoulder and steps one foot forward.
3) Peak: sword arm fully extended, the blade pointing straight at the target toward the bottom-right, her free hand
   beckoning with two fingers; a small pair of crossed white blade shards above the tip of her sword and four short
   red triangle shards around it.
4) She lowers the point a little, the crossed shards breaking apart.
5) Idle pose, her grin wider than before.

ROW 4, skill "Sand wind": she spins and her robe throws sand in every eye around her.
1) Idle pose of the reference.
2) She gathers the hem of her robe in her free hand and coils her body, sword held close.
3) Peak: mid-spin on one foot, the indigo robe flared out into a wide disc around her, the turban tail flying; a ring
   of tan and pale yellow faceted sand shards whirling around her at waist height.
4) The robe falling back, the ring of sand breaking into scattered shards.
5) Idle pose, a small pile of tan sand shards at her feet.

ROW 5, skill "Killing thrust": her best thrust, all her weight behind the point.
1) Idle pose of the reference.
2) She draws the sword far back with both hands on the grip, point forward at eye level, body low.
3) Peak: an extreme lunge toward the bottom-right, the blade driven straight forward, both feet stretched apart; a
   long narrow cream faceted thrust shard along the blade and a star of white and yellow impact shards at its point.
4) She holds the end of the lunge, the impact shards falling.
5) Idle pose, she flicks the blade clean, one white shard falling from it.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, dust cloud, blade of grass or wind
ribbon is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts
of the character's own outfit that have these colors stay as in the reference.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames, and within a row the
five frames rest on the same invisible horizontal ground line, the feet at the same height in all five; a character
who leaps comes back down to that line in frame 5. Size the character so that its standing frames fill most of the
height of a row. Every figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 4. Dzata — Zamba, la lionne albinos <a id="dzata"></a>

<img src="../src/assets/heroes/zamba/dzata-se.png" alt="Dzata" height="220">

Joindre à chaque planche : [dzata-se.png](../src/assets/heroes/zamba/dzata-se.png)

### 4.1 Poses (5 images)

```bash
python3 scripts/pose-sheet.py <planche> zamba dzata
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Dzata, an albino lioness standing upright, cream-white fur
with red ochre stripes on her arms and shoulders and a red band painted across her pale blue eyes, small gold
earrings, a wide stacked beaded collar in red, yellow, blue and white with gold discs, a red loincloth with a zigzag
hem and a belt of gold discs, leather bracers and anklets set with ivory claws, a long tufted tail, and a long spear
with a very wide red leaf-shaped blade painted with a black and white sawtooth band.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: she pulls the spear back with both hands, the wide blade beside her hip, her body coiled low, tail
   curled.
3) Attack release: a long two-handed thrust toward the bottom-right, the wide blade far in front of her, her back leg
   stretched, tail straight behind.
4) Hurt: knocked backward toward the upper-left, the spear held across her chest, her head turned away with a snarl,
   one foot off the ground.
5) Knocked out: lying on her side, the spear on the ground beside her, her tail limp, the beaded collar spread on her
   shoulder.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
```

### 4.2 Animation de sélection (5 images)

```bash
node scripts/signature-sheet.mjs <planche> zamba dzata --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Dzata, an albino lioness standing upright, cream-white fur with red ochre stripes on her arms and shoulders and a red
band painted across her pale blue eyes, small gold earrings, a wide stacked beaded collar in red, yellow, blue and
white with gold discs, a red loincloth with a zigzag hem and a belt of gold discs, leather bracers and anklets set
with ivory claws, a long tufted tail, and a long spear with a very wide red leaf-shaped blade painted with a black and
white sawtooth band. Draw this same character five times, as the five keyframes of a short "hunter's roar" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She crouches lower and lifts the spear head, ears back.
3) Climax: she rises on her toes and roars toward the bottom-right, jaws wide open, the spear raised overhead in one
   hand, the other hand open with claws out, tail whipping.
4) She brings the spear back down in both hands and closes her jaws, eyes fixed ahead.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, horns, tail or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 4.3 Compétences (5 lignes × 5 colonnes)

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> zamba "dzata:Proie" "dzata:Hautes herbes" "dzata:Bond" "dzata:Sagaie" "dzata:Mise à mort"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Dzata, casting her five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Dzata is an albino lioness standing upright: lean and powerful, cream-white fur, red ochre stripes painted on her
arms, shoulders and thighs and rows of red dots on her legs, a red band painted across her pale blue eyes, small gold
rings in her ears, a long tail ending in a white tuft. A wide stacked beaded collar in red, yellow, blue and white
edged with gold discs, a red loincloth with a zigzag hem held by a belt of gold discs, leather bracers and anklets set
with ivory claws. She holds with both hands a long spear with a dark wooden shaft, brass rings and a very wide red
leaf-shaped blade painted with a black and white sawtooth band. She is a silent hunter, low on her legs in every
frame.

ROW 1, skill "Prey": the first enemy she wounds becomes her prey.
1) Idle pose of the reference.
2) She lowers her head and narrows her eyes, the spear held still.
3) Peak: she stares toward the bottom-right, one clawed hand pointing forward; in front of her eyes a small red ochre
   faceted target mark made of a ring and four triangles, and the red band across her eyes brighter.
4) The target mark shrinking, her hand closing back on the spear.
5) Idle pose, a tiny red triangle shard still floating near the spear tip.

ROW 2, skill "Tall grass": she lies down in the grass and vanishes.
1) Idle pose of the reference.
2) She plants the spear point down and bends her knees, looking left and right.
3) Peak: crouched flat on all fours, only her ears, pale blue eyes and the spear shaft showing above a thick clump of
   tall golden-green faceted grass blades that has risen around her and hides her body.
4) The grass blades leaning apart, her head and shoulders rising above them.
5) Idle pose, three short golden grass blades at her feet.

ROW 3, skill "Leap": she jumps over heroes and obstacles.
1) Idle pose of the reference.
2) She crouches very low, both feet together, the spear held along her body, tail curled like a spring.
3) Peak: high in the air, body stretched in a long arc toward the bottom-right, arms forward with the spear, legs
   tucked behind, tail streaming; a short curved row of four tan dust shards under her showing where she took off.
4) She lands in a deep crouch on the ground line, one hand on the ground, small tan dust shards at her feet.
5) Idle pose, one dust shard settling.

ROW 4, skill "Javelin": she throws her spear; it stays planted in the ground.
1) Idle pose of the reference.
2) She raises the spear above her shoulder in one hand, the other arm pointing forward, body leaning back.
3) Peak: the throw: her arm fully extended toward the bottom-right, her body thrown forward, the spear just leaving
   her hand, flying point first right in front of it, three short cream wind shards behind the shaft.
4) Her hand empty and open, the spear planted in the ground point down at the right edge of the cell, its shaft still
   quivering.
5) Idle pose but empty-handed, claws out, the spear still planted beside her.

ROW 5, skill "Killing blow": against her prey only: every hit is a critical.
1) Idle pose of the reference.
2) She raises the spear high above her head with both hands, the wide blade pointing down, jaws open.
3) Peak: she drives the spear straight down toward the bottom-right with her whole body, a roar on her face; three
   large scarlet claw-slash shards crossing in front of the blade and a burst of white and red triangle shards at its
   point.
4) She holds the spear down, the slash shards breaking into small red drops.
5) Idle pose, one red drop falling from the blade.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, dust cloud, blade of grass or wind
ribbon is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts
of the character's own outfit that have these colors stay as in the reference.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames, and within a row the
five frames rest on the same invisible horizontal ground line, the feet at the same height in all five; a character
who leaps comes back down to that line in frame 5. Size the character so that its standing frames fill most of the
height of a row. Every figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 5. Kito — Zamba, le serval à la double lance <a id="kito"></a>

<img src="../src/assets/heroes/zamba/kito-se.png" alt="Kito" height="220">

Joindre à chaque planche : [kito-se.png](../src/assets/heroes/zamba/kito-se.png)

### 5.1 Poses (5 images)

```bash
python3 scripts/pose-sheet.py <planche> zamba kito
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Kito, a slender serval standing upright, golden fur with
black spots, a white chest ruff, two huge pointed ears with black tufts, green eyes, a gold ring in one ear, a red
bead necklace with a green gem, a short green and yellow zigzag skirt with a belt of gold discs, a rolled mat tied at
the back of his belt, a long ringed tail with a white tip, and a double-ended spear with a braided shaft and a jagged
blue-grey steel blade at each end.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: he swings the double spear back over his shoulder with both hands, standing on one leg, the other
   knee raised, ears flat.
3) Attack release: a wide two-handed diagonal slash toward the bottom-right, the front blade far ahead of him, his
   body twisting with it, tail streaming behind.
4) Hurt: knocked into the air backward toward the upper-left, back arched, ears flat, the spear held in one hand.
5) Knocked out: sprawled on his back, legs in the air, the double spear lying across his chest, his tail curled on the
   ground.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
```

### 5.2 Animation de sélection (5 images)

```bash
node scripts/signature-sheet.mjs <planche> zamba kito --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Kito, a slender serval standing upright, golden fur with black spots, a white chest ruff, two huge pointed ears with
black tufts, green eyes, a gold ring in one ear, a red bead necklace with a green gem, a short green and yellow zigzag
skirt with a belt of gold discs, a rolled mat tied at the back of his belt, a long ringed tail with a white tip, and a
double-ended spear with a braided shaft and a jagged blue-grey steel blade at each end. Draw this same character five
times, as the five keyframes of a short "spear dance" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He starts to twirl the double spear in front of him with both hands, one foot lifting.
3) Climax: balanced on one toe, the spear held horizontal above his head mid-spin, the other leg kicked out, his tail
   curled in a ring, ears straight up, a wide grin.
4) He catches the spear diagonally across his body and lands on both feet.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, horns, tail or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 5.3 Compétences (5 lignes × 5 colonnes)

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> zamba "kito:Oreilles dressées" "kito:Moulinet" "kito:Voltige" "kito:Lance tournoyante" "kito:Cyclone"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Kito, casting his five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Kito is a slender, light serval standing upright: long thin legs, golden fur with black spots, a cream belly and a
white chest ruff, two huge pointed ears with black tufts and black bars on the back, sly green eyes, a gold ring in
one ear, a long ringed tail ending in a white tuft. A red bead necklace with a faceted green gem, bead armbands and
anklets in red, white and blue, leather bracers with ivory claws, a short green and yellow zigzag skirt with a belt of
gold discs, a rolled checked mat tied at the back of his belt. He holds with both hands a double-ended spear: a
braided red-brown shaft with cream rings and, at each end, a jagged barbed blue-grey steel blade. He is an acrobat,
always light on his toes, never heavy.

ROW 1, skill "Pricked ears": he hears enemies that cannot be seen.
1) Idle pose of the reference.
2) He freezes and tilts his head, one ear turning.
3) Peak: both huge ears stretched straight up and turned toward the bottom-right, eyes wide; three small pale yellow
   curved sound shards above each ear, and one small pale grey faceted footprint shard on the ground in front of him.
4) One ear relaxing, the sound shards fading to a single one.
5) Idle pose, one ear still turned to the side.

ROW 2, skill "Whirl": he spins his spear and hits everyone around him.
1) Idle pose of the reference.
2) He brings the double spear horizontal at waist height, knees bent, body coiled.
3) Peak: a full spin on one foot, the spear held out flat at arm's length; a complete flat ring of pale blue-grey
   faceted blade-trail shards around him at waist height, his tail following the turn.
4) The ring broken into three short arcs, the spear slowing.
5) Idle pose, one small blue-grey shard falling.

ROW 3, skill "Vault": he jumps over an enemy and strikes him in the back.
1) Idle pose of the reference.
2) He plants one blade of the spear in the ground in front of him and crouches.
3) Peak: upside down at the top of a pole vault, his body arched high above the planted spear, legs over his head,
   tail streaming, looking down toward the bottom-right.
4) He lands on the ground line facing back toward the left for this one frame only, the spear pulled free and thrust
   backward and low; a small star of cream impact shards at the blade tip.
5) Idle pose of the reference, a small tan dust shard at his feet.

ROW 4, skill "Spinning spear": the spear flies out in a line and comes back to his hand.
1) Idle pose of the reference.
2) He holds the spear by its middle in one hand, arm pulled back like a discus thrower.
3) Peak: his throwing arm extended toward the bottom-right, the double spear just released and spinning right in front
   of his hand as a flat blue-grey faceted disc with the two blades showing, three small scarlet drop shards flung off
   it.
4) His hand open and raised, the spinning spear coming back toward his palm, smaller trail.
5) Idle pose, spear caught, one red drop falling from a blade.

ROW 5, skill "Cyclone": he crosses a line of enemies in a whirlwind.
1) Idle pose of the reference.
2) He crosses his arms over the spear and coils his whole body tight, ears flat.
3) Peak: his body leaning toward the bottom-right inside a tall golden-tan faceted whirlwind cone that wraps him from
   feet to shoulders, his spotted arms and both blades sticking out of it, the blades tracing two blue-grey arcs.
4) The whirlwind dropping to knee height and thinning, he comes out of the spin on one foot.
5) Idle pose, two small tan wind shards circling his feet.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, dust cloud, blade of grass or wind
ribbon is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts
of the character's own outfit that have these colors stay as in the reference.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames, and within a row the
five frames rest on the same invisible horizontal ground line, the feet at the same height in all five; a character
who leaps comes back down to that line in frame 5. Size the character so that its standing frames fill most of the
height of a row. Every figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 6. Bok — Zamba, l'oryx archer <a id="bok"></a>

<img src="../src/assets/heroes/zamba/bok-se.png" alt="Bok" height="220">

Joindre à chaque planche : [bok-se.png](../src/assets/heroes/zamba/bok-se.png)

### 6.1 Poses (5 images)

```bash
python3 scripts/pose-sheet.py <planche> zamba bok
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Bok, a tall proud oryx antelope standing upright, red-brown
hide with white clay body paint, a cream chest, a white face with a black mask, two very long ringed black horns swept
back, a brass shoulder plate and brass armbands, a stacked bead necklace with a turquoise ring pendant, a quiver of
blue-fletched arrows on his back, a straw skirt with a dark blue patterned front panel, black hooves, a tall wooden
recurve bow in his left hand and one arrow in his right.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: he nocks the arrow and draws the bow fully, the string at his cheek, the bow aimed toward the
   bottom-right, his feet apart.
3) Attack release: the string released, his right hand open behind his ear, the bow arm straight toward the bottom-
   right, no arrow on the bow.
4) Hurt: staggered backward toward the upper-left, the bow held against his chest, his head thrown to the side, one
   hoof off the ground.
5) Knocked out: lying on his side, the long horns on the ground, the bow beside him, three arrows spilled from the
   quiver.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
```

### 6.2 Animation de sélection (5 images)

```bash
node scripts/signature-sheet.mjs <planche> zamba bok --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Bok, a tall proud oryx antelope standing upright, red-brown hide with white clay body paint, a cream chest, a white
face with a black mask, two very long ringed black horns swept back, a brass shoulder plate and brass armbands, a
stacked bead necklace with a turquoise ring pendant, a quiver of blue-fletched arrows on his back, a straw skirt with
a dark blue patterned front panel, black hooves, a tall wooden recurve bow in his left hand and one arrow in his
right. Draw this same character five times, as the five keyframes of a short "archer's salute" animation, from left to
right:
1) Exactly the pose of the reference image, unchanged.
2) He lifts the bow in front of him and reaches for the arrow with two fingers, head high.
3) Climax: the bow raised toward the sky at an angle, fully drawn, his chest open, his horns swept back in line with
   the arrow, one hoof stamping.
4) He lowers the bow without shooting, the arrow back in his right hand.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, horns, tail or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 6.3 Compétences (5 lignes × 5 colonnes)

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> zamba "bok:Tir en course" "bok:Cornes" "bok:Flèche barbelée" "bok:Ruade" "bok:Volée"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Bok, casting his five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Bok is a tall, proud oryx antelope standing upright: long slim legs ending in black cloven hooves, a broad chest, red-
brown hide with a cream chest and belly, white clay rings and rows of dots painted on his shoulders and arms, a white
face with a black mask and a black muzzle stripe, amber eyes, two very long ringed black horns swept far back. A
studded brass shoulder plate on his right shoulder, brass armbands and bracers, stacked bead bracelets, a stacked bead
necklace in red, white and blue with a turquoise ring pendant, a leather strap across his chest holding a quiver of
blue-fletched arrows on his back, a studded leather belt with a straw skirt and a dark blue front panel with orange
and cream triangles. He holds a tall wooden recurve bow wrapped with cream bands in his left hand and one arrow in his
right. He stands straight and calm, never hunched.

ROW 1, skill "Shot on the run": he shoots and keeps moving.
1) Idle pose of the reference.
2) He bends his knees and leans forward, bow half raised.
3) Peak: a running stride toward the bottom-right, one hoof off the ground, his upper body twisted to shoot while
   running, the bow drawn and released; four small cream hoof-print shards and tan dust shards behind his hooves.
4) He slows to a walk, the bow lowered, two dust shards behind him.
5) Idle pose, one dust shard settling at his hooves.

ROW 2, skill "Horns": whoever hits him in vain gets the horns.
1) Idle pose of the reference.
2) He lowers his chin to his chest, the long horns swinging forward over his head.
3) Peak: his head snapped down and forward toward the bottom-right, the two long horn tips pointing ahead like spears;
   a small star of cream impact shards and two scarlet drop shards at the horn tips.
4) He raises his head, the horns swinging back, one red drop falling.
5) Idle pose, a proud snort, a thin pale puff at his nostrils.

ROW 3, skill "Barbed arrow": an arrow with a barbed head that makes the target bleed.
1) Idle pose of the reference.
2) He shows the arrow in his right hand: its head is a long jagged barbed dark steel point; he nocks it.
3) Peak: the bow fully drawn toward the bottom-right, the barbed head right in front of the bow, three small scarlet
   drop shards along the arrowhead.
4) The string released, his right hand open behind his ear, two red drops in front of the bow.
5) Idle pose, a new arrow in his right hand.

ROW 4, skill "Kick": a blow of the hooves that throws the enemy two cells back.
1) Idle pose of the reference.
2) He turns his shoulders away and shifts his weight on his front hoof, the bow held out for balance.
3) Peak: balanced on one leg, the other leg kicked straight out toward the bottom-right at hip height, hoof first, his
   body leaning the other way; a star of cream and tan impact shards at the hoof.
4) The leg coming back down, a few shards falling.
5) Idle pose, a small tan dust shard at his hoof.

ROW 5, skill "Volley": three arrows at once for three targets.
1) Idle pose of the reference.
2) He pulls three arrows from his quiver at once and fans them between his fingers.
3) Peak: the bow held horizontally and fully drawn toward the bottom-right with the three arrows nocked together and
   fanned out, three small pale blue feather shards floating behind his drawing hand.
4) The string released, his hand open, three short cream wind shards fanning out right in front of the bow.
5) Idle pose, one blue feather shard drifting down.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, dust cloud, blade of grass or wind
ribbon is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts
of the character's own outfit that have these colors stay as in the reference.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames, and within a row the
five frames rest on the same invisible horizontal ground line, the feet at the same height in all five; a character
who leaps comes back down to that line in frame 5. Size the character so that its standing frames fill most of the
height of a row. Every figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 7. Drill — Zamba, le sorcier mandrill <a id="drill"></a>

<img src="../src/assets/heroes/zamba/drill-se.png" alt="Drill" height="220">

Joindre à chaque planche : [drill-se.png](../src/assets/heroes/zamba/drill-se.png)

### 7.1 Poses (5 images)

```bash
python3 scripts/pose-sheet.py <planche> zamba drill
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Drill, a wiry mandrill sorcerer standing upright, grey-brown
fur, a huge wild cream mane, a long red nose between ridged bright blue cheeks, yellow eyes, a yellow pointed beard,
white hand prints painted on his chest, stacked bead bracelets and a necklace of beads and fangs, a red checked skirt,
a belt hung with a yellow gourd and two small carved wooden masks, and a tall twisted wooden staff topped with a
carved screaming wooden head with two ivory horns, hung with feathers and brass rings.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Cast wind-up: he leans back on one leg and lifts the staff high with one hand, his free hand open and clawed above
   his head, mane bristling.
3) Cast release: he thrusts the staff forward toward the bottom-right at arm's length, the carved head pointing at the
   target, his free arm thrown back, mouth open in a shout.
4) Hurt: knocked backward toward the upper-left, both feet off the ground, the staff clutched against his chest, eyes
   shut.
5) Knocked out: flat on his back, arms and legs spread, the staff lying across him, the gourd and the two small masks
   fallen beside his belt.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
```

### 7.2 Animation de sélection (5 images)

```bash
node scripts/signature-sheet.mjs <planche> zamba drill --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Drill, a wiry mandrill sorcerer standing upright, grey-brown fur, a huge wild cream mane, a long red nose between
ridged bright blue cheeks, yellow eyes, a yellow pointed beard, white hand prints painted on his chest, stacked bead
bracelets and a necklace of beads and fangs, a red checked skirt, a belt hung with a yellow gourd and two small carved
wooden masks, and a tall twisted wooden staff topped with a carved screaming wooden head with two ivory horns, hung
with feathers and brass rings. Draw this same character five times, as the five keyframes of a short "trance dance"
animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He hops onto one foot and shakes the staff, the feathers and rings swinging, his free hand starting to rise.
3) Climax: a wild dance pose, one knee raised high, the staff shaken above his head, his free hand spread wide beside
   his face, mouth wide open, tongue out, mane fully bristled.
4) He drops back onto both feet, the staff planted, his free hand still twitching in the air.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, horns, tail or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 7.3 Compétences (5 lignes × 5 colonnes)

```bash
python3 scripts/skill-sheet.py <planche> zamba "drill:Osselets" "drill:Rassemblement" "drill:Grimace" "drill:Mauvais œil" "drill:Transe"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Drill, casting his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Drill is a wiry, long-armed mandrill sorcerer standing upright: grey-brown fur, long hands and feet with thin fingers,
a huge wild cream mane around his head, a long red nose between ridged bright blue cheeks, round yellow eyes, a wide
mouth with fangs, a yellow pointed beard. White clay hand prints on his chest, white bands and dots on his arms and
legs, stacked bead bracelets in red, blue, yellow and white, a necklace of beads and fangs with a yellow tooth
pendant, a ragged red checked skirt, a belt hung with a round yellow gourd, small bones and two small carved wooden
masks. He holds a tall twisted wooden staff wrapped in red cloth, with brass rings and ivory spikes, topped with a
carved screaming wooden head with two ivory horns and a red headband, hung with white and dark blue feathers. He never
fights hand to hand: he gesticulates, dances and casts from a distance.

ROW 1, skill "Knucklebones": he throws his bones: the spell may cost nothing, or more.
1) Idle pose of the reference.
2) He tucks the staff under his arm and shakes his closed fist beside his ear, listening.
3) Peak: his hand flung open, palm up; five small cream knucklebones tossed in the air above his palm, each with a
   small dark dot, two bright yellow triangle shards among them; his eyes wide, watching them.
4) The bones falling back into his cupped hand, one still in the air.
5) Idle pose, he closes his fist on the bones with a grin.

ROW 2, skill "Rally": he howls and waves: an ally comes running to him.
1) Idle pose of the reference.
2) He plants the staff and cups his free hand beside his mouth, chest swelling.
3) Peak: he howls toward the upper right, head thrown back, his free arm making a big 'come here' sweep, jumping with
   both feet off the ground; four thick yellow curved sound shards leaving his mouth and the feathers of the staff
   standing straight out.
4) He lands, still waving his arm, two sound shards left.
5) Idle pose, a small yellow sound shard near his ear.

ROW 3, skill "Grimace": a face so ugly the enemy loses his focus.
1) Idle pose of the reference.
2) He leans the staff on his shoulder and brings both hands up to his face.
3) Peak: leaning toward the bottom-right, he pulls his mouth wide with two fingers, eyes crossed, tongue stuck out,
   blue cheeks puffed; a ring of six small jagged orange and yellow shards around his head.
4) His hands dropping, tongue still half out, three shards left.
5) Idle pose, a smug grin.

ROW 4, skill "Evil eye": one of his belt masks opens an eye and curses an enemy.
1) Idle pose of the reference.
2) He unhooks one of the small wooden masks from his belt and holds it up beside his face.
3) Peak: he holds the small mask at arm's length toward the bottom-right, his other hand gripping the staff; on the
   forehead of the mask a single large yellow faceted eye wide open, with eight short dark red triangle shards
   radiating from it.
4) The eye on the mask half closed, four red shards left, his arm lowering.
5) Idle pose, the mask back on his belt, its eye a thin yellow slit.

ROW 5, skill "Trance": he goes into a trance; allies around him strike harder.
1) Idle pose of the reference.
2) He grips the staff with both hands and starts to stamp, head down, mane hanging.
3) Peak: a frenzied dance, one knee high, head thrown back, eyes blank bright yellow, the staff shaken above his head;
   the carved head of the staff with bright orange eyes and mouth, two rings of orange and yellow faceted flame
   shards, one around the staff head and one on the ground around his feet.
4) He slows down, head rolling, the ground ring broken into a few flame shards.
5) Idle pose, one small orange flame shard on the staff head, his eyes back to normal.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, dust cloud, blade of grass or wind
ribbon is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts
of the character's own outfit that have these colors stay as in the reference.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames, and within a row the
five frames rest on the same invisible horizontal ground line, the feet at the same height in all five; a character
who leaps comes back down to that line in frame 5. Size the character so that its standing frames fill most of the
height of a row. Every figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Après les images

Envoie-moi chaque planche en disant de quel héros il s'agit et de quelle planche (poses, sélection ou compétences) :
je la découpe, je cale les images et je les branche dans le jeu.
