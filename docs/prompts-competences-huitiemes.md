# Planches de compétences des huitièmes héros (7 planches)

Les animations de compétence des derniers héros arrivés : une planche par héros, **une ligne par compétence** (passifs
compris), **cinq images par ligne**. Même gabarit que les autres factions
([prompts-animations-zamba.md](prompts-animations-zamba.md)). Chaque bloc `text` est complet : un seul copier-coller.
Joindre à chaque fois **l'image du héros** (`<héros>-se.png`), jamais une planche de faction.

Korso (7ᵉ nain) et Elyth (les deux compétences de nuit) ont déjà leur prompt, pas encore dessiné :
[prompts-animations-nouveaux-heros.md](prompts-animations-nouveaux-heros.md).

| Héros | Image à joindre | Ordre des lignes | `--sans-rose` |
| --- | --- | --- | --- |
| [Sobek](#sobek) | [sobek-se.png](../src/assets/heroes/zamba/sobek-se.png) | Point d'eau · Eaux troubles · Embûche · Roulade de la mort | oui |
| [Félix](#felix) | [felix-se.png](../src/assets/heroes/necro/felix-se.png) | Cortège · Levée des morts · Renvoi · Goule · Charnier | oui |
| [Wakinya](#wakinya) | [wakinya-se.png](../src/assets/heroes/kawap/wakinya-se.png) | Nuage d'orage · Brume · Foudre · Grande brume | oui |
| [Snaer](#snaer) | [snaer-se.png](../src/assets/heroes/devian/snaer-se.png) | Patte de velours · Crocs de givre · Lames au venin · Saut des cimes · Tempête blanche | oui |
| [Onu](#onu) | [onu-se.png](../src/assets/heroes/nalga/onu-se.png) | À contre-courant · Bulle d'air · Ressac · Marteau de corail · Maelström | oui |
| [Mitsuki](#mitsuki) | [mitsuki-se.png](../src/assets/heroes/hexapoda/mitsuki-se.png) | Vol de la reine · Gelée royale · Miel · Reflet · Alvéole · Soleil levant | oui |
| [Brenna](#brenna) | [brenna-se.png](../src/assets/heroes/nain/brenna-se.png) | Fille de la forge · Rosée · Souffle de braise · Danse des enclumes · Trempe | non (robe violette) |

---

## 1. Sobek (4 lignes × 5 colonnes) <a id="sobek"></a>

<img src="../src/assets/heroes/zamba/sobek-se.png" alt="Sobek" height="220">

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> zamba "sobek:Point d'eau" "sobek:Eaux troubles" "sobek:Embûche" "sobek:Roulade de la mort"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Sobek, casting four skills, one skill
per row, five frames per skill, 20 figures in total. The attached image is the exact reference for the character in
every frame.

Sobek, a Nile crocodile standing upright like a man, tall, long and heavy, olive green and golden yellow hide with
dark blotches and a pale cream belly, rows of angular armor plates down his back, a very long thick tail lying on the
ground behind him, a long flat snout with big uneven teeth and a scar, white clay war paint, a red checked cloth at
the waist with a beaded belt and crocodile teeth, a stacked bead collar, brass rings, and in his right hand a large
African ceremonial sword with a crescent tip and thin curved hooks along the blade. His left hand is open, claws
spread. He is heavy, slow and low on his legs in every frame, the long tail always on the ground behind him.

ROW 1, skill "Waterhole": he digs a pool of muddy water under his feet.
1) Idle pose of the reference.
2) He crouches and drives the claws of his open left hand into the ground.
3) Peak: a round pool of flat olive-green and teal water opens under his feet, with a raised rim of tan mud shards and
   four short teal splash shards; he stands in it up to the ankles.
4) The splash shards falling back, two thin pale ripple rings on the water.
5) Idle pose, a small teal puddle with one ripple ring under his feet.

ROW 2, skill "Murky waters": he sinks under the surface and disappears.
1) Idle pose of the reference.
2) He bends low, snout forward, the sword held flat against his side.
3) Peak: his body has sunk to the chest into a flat disc of dark teal-green water on the ground, only the top of the
   head, the two eyes, the back plates and the tip of the tail above it; three pale ripple rings around him.
4) Only the two eyes and the ridge of the back plates left above the water disc, one ripple ring.
5) The same water disc, nearly closed, with only the two yellow eyes and the nostrils showing at the surface.

ROW 3, skill "Ambush": he bursts out of the water onto his prey.
1) Idle pose of the reference.
2) Half sunk in a flat disc of dark teal water, only the head and shoulders out, jaws closed.
3) Peak: he leaps out toward the bottom-right, body stretched almost flat, jaws wide open showing all the teeth, the
   crescent sword swung forward; a crown of teal and pale cream water shards bursting behind his legs.
4) He lands on both feet, jaws snapping shut, a few water shards falling behind him.
5) Idle pose, small teal drops falling from his snout and tail.

ROW 4, skill "Death roll": he grabs his enemy and rolls with it.
1) Idle pose of the reference.
2) He drops the sword point to the ground and opens both arms wide, jaws half open.
3) Peak: his whole body twisted in a full barrel roll, lying sideways in the air just above the ground, belly up, tail
   whipping in a wide arc around him; two thick curved cream and tan faceted swirl bands circling his body.
4) He comes back onto his feet facing the same way, the tail finishing its arc, the swirl bands breaking into short
   shards.
5) Idle pose, small tan dust shards settling around his feet.

Rules. It must be exactly the same character in all 20 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, dust cloud, blade of grass or wind
ribbon is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts
of the character's own outfit that have these colors stay as in the reference.

Layout: a strict grid of 4 rows and 5 columns of equal cells. Image format: landscape with a 16:10 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 20 frames, and within a row the
five frames rest on the same invisible horizontal ground line, the feet at the same height in all five; a character
who leaps comes back down to that line in frame 5. Size the character so that its standing frames fill most of the
height of a row. Every figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 20 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 2. Félix (5 lignes × 5 colonnes) <a id="felix"></a>

<img src="../src/assets/heroes/necro/felix-se.png" alt="Félix" height="220">

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> necro "felix:Cortège" "felix:Levée des morts" "felix:Renvoi" "felix:Goule" "felix:Charnier"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Felix, casting five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Felix, a very tall, very thin, stooped living corpse dressed like a ragged stage magician, with ashen grey-green skin
(a full face of skin and flesh, not a skull), a long hooked nose, a thin smile showing long teeth, two small neon
green eyes, long lank pale blond hair, a tall crooked black top hat with a dark red band and a rusty key, a torn black
tailcoat with two long ragged tails, a burgundy waistcoat, a crooked bow tie, torn black trousers, pointed shoes with
spats, a collar of black crow feathers on one shoulder, a heavy chain with a large iron padlock on his chest, a big
iron ring of cemetery keys in his right hand, an ornate iron lantern filled with flat acid neon green light in his
raised left hand, and an iron shackle with broken chain links on one ankle. He is stooped, slow and theatrical in
every frame; he never runs. He is alone in every frame: no other creature is ever drawn, only hands, bones and green
light.

ROW 1, skill "Procession": his dead follow him wherever he walks.
1) Idle pose of the reference.
2) He lifts the lantern higher and takes one slow, long step.
3) Peak: mid-step, the ring of keys jingling at the end of his arm, the lantern swinging; three small flat acid neon
   green footprints of bony feet on the ground just behind his heels.
4) The step finished, the green footprints fading into small green shards.
5) Idle pose, one green footprint shard left behind his heel.

ROW 2, skill "Raise the dead": he calls revenants out of the ground.
1) Idle pose of the reference.
2) He raises the ring of keys above his head and bows his long back.
3) Peak: he shakes the keys downward toward the ground; right in front of his feet, three grey bony hands burst out of
   three small mounds of dark earth shards, each wrapped in a flat acid neon green flame.
4) The three hands clawing higher, forearms out, the green flames shrinking.
5) Idle pose, three small mounds of dark earth shards in front of his feet.

ROW 3, skill "Dismissal": he sends all his dead back with one key turn.
1) Idle pose of the reference.
2) He lowers the lantern and holds one large key out in front of him at arm's length.
3) Peak: he turns the key in the air like in a lock; around the key a flat acid neon green keyhole shape, and four
   small green flame shards being sucked from the ground toward the lantern.
4) The lantern flaring brighter, the keyhole shape breaking into green shards.
5) Idle pose, a thin curl of green flame above the lantern.

ROW 4, skill "Ghoul": he calls up a ghoul.
1) Idle pose of the reference.
2) He crouches and knocks on the ground twice with the ring of keys.
3) Peak: he steps back, arms spread in a showman's gesture; in front of his feet, one enormous pale blue-grey clawed
   hand with ropes around the wrist bursts out of a large mound of dark earth shards, ringed by flat acid neon green
   flames.
4) The huge hand gripping the edge of the hole, earth shards rolling off, the green ring shrinking.
5) Idle pose, a large mound of dark earth shards with claw marks in front of his feet.

ROW 5, skill "Charnel": he opens the pit and calls the Charnel.
1) Idle pose of the reference.
2) He unhooks the heavy padlock chain from his chest with one hand and raises the lantern as high as he can.
3) Peak: he slams the padlock down toward the ground; in front of him a wide round pit of flat acid neon green light
   rimmed with dark earth shards and a few pale bones, and two huge pale stitched hands locked in iron shackles
   gripping its rim from inside.
4) The two stitched hands pulling upward, bones and earth shards flying off the rim, the green light narrowing.
5) Idle pose, a ring of scattered pale bones and dark earth shards on the ground in front of him.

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

## 3. Wakinya (4 lignes × 5 colonnes) <a id="wakinya"></a>

<img src="../src/assets/heroes/kawap/wakinya-se.png" alt="Wakinya" height="220">

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> kawap "wakinya:Nuage d'orage" "wakinya:Brume" "wakinya:Foudre" "wakinya:Grande brume"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Wakinya, casting four skills, one skill
per row, five frames per skill, 20 figures in total. The attached image is the exact reference for the character in
every frame.

Wakinya, an old, thin, frail reptile shaman with sandy yellow scales, a narrow lizard snout, eyes closed with a thin
line of electric blue light under the lids, a tall topknot and a very long beard both made of white and pale blue-grey
cloud lumps, two cloud whiskers, an indigo loincloth, a beaded belt, a long turquoise and bone necklace, brass arm
rings, red wrappings on the wrists and ankles and two white and turquoise feathers in the topknot. He has no weapon.
He never stands and never touches the ground: he sits cross-legged in a lotus pose on a small flat-bottomed
thundercloud, dark slate underneath and pale on top, with a few short forked bolts of pale electric blue lightning
under it, his thin tail hanging over its edge. In every pose the cloud is under him, at the same height above the
invisible ground line. He stays seated cross-legged on his cloud in every frame, the cloud always at the same height
above the invisible ground line; he never stands and never touches the ground.

ROW 1, skill "Thundercloud": his cloud carries him above everything.
1) Idle pose of the reference.
2) The cloud rises a little, he leans forward, hands on his knees.
3) Peak: the cloud at its highest, tilted forward, his beard and topknot blown back; four short forked bolts of pale
   electric blue under the cloud and two small pale cloud lumps left behind it.
4) The cloud coming back down, level again, the two cloud lumps thinning.
5) Idle pose, one small pale cloud lump drifting behind the cloud.

ROW 2, skill "Mist": he spreads a small mist that hides his allies.
1) Idle pose of the reference.
2) He takes a deep breath, cheeks puffed, both hands cupped in front of his mouth.
3) Peak: he blows a long, flat bank of pale grey-white faceted mist lumps out toward the bottom-right, low and wide,
   at the level of the cloud's underside.
4) The mist bank spreading wider and thinner into separate flat lumps.
5) Idle pose, two small pale mist lumps floating beside the cloud.

ROW 3, skill "Lightning": three bolts strike the ground.
1) Idle pose of the reference.
2) He raises both thin arms straight up, fingers spread, the line under his eyelids shining brighter.
3) Peak: he throws both arms down; three thick forked bolts of pale electric blue and white strike down from the
   underside of his cloud to the ground, each ending in a small star of cream impact shards.
4) The bolts reduced to three thin broken lines, the impact stars fading to small shards.
5) Idle pose, three tiny blue spark shards on the ground under the cloud.

ROW 4, skill "Great mist": a huge bank of mist rolls out around him.
1) Idle pose of the reference.
2) He opens both arms wide and tips his head back, the cloud swelling under him.
3) Peak: thick banks of pale grey-white faceted mist lumps pour out from both sides of his cloud at once, low and very
   wide, half hiding the underside of the cloud; his beard streaming into the mist.
4) The mist banks settling lower and breaking into many flat lumps.
5) Idle pose, four small pale mist lumps floating on both sides of the cloud.

Rules. It must be exactly the same character in all 20 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, dust cloud, blade of grass or wind
ribbon is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts
of the character's own outfit that have these colors stay as in the reference.

Layout: a strict grid of 4 rows and 5 columns of equal cells. Image format: landscape with a 16:10 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 20 frames, and within a row the
five frames rest on the same invisible horizontal ground line, the feet at the same height in all five; a character
who leaps comes back down to that line in frame 5. Size the character so that its standing frames fill most of the
height of a row. Every figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 20 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 4. Snaer (5 lignes × 5 colonnes) <a id="snaer"></a>

<img src="../src/assets/heroes/devian/snaer-se.png" alt="Snaer" height="220">

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> devian "snaer:Patte de velours" "snaer:Crocs de givre" "snaer:Lames au venin" "snaer:Saut des cimes" "snaer:Tempête blanche"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Snaer, casting five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Snaer, a snow leopard standing upright on two legs, lean, long-limbed and supple, with thick white and pale grey fur
covered in dark charcoal rosettes, a pale unspotted chest, a very long thick ringed tail, bare padded feet, pale
ice-blue eyes, a long scar across the left eye, three thin braided plaits of fur with bone beads, two huge pauldrons
made of horned beast skulls with solid icy cyan light in their eye sockets, a ruff of white fur, a short tattered
slate blue cloak, fur-trimmed leather bracers, slate blue trousers with a faded blue sash and a bronze buckle, both
hands wreathed in a small flame of flat icy cyan, and a Viking seax in each hand: a long single-edged knife with a
pale steel blade etched with cyan runes and an antler grip. He is supple, silent and low on his legs in every frame,
the long ringed tail always balancing him.

ROW 1, skill "Velvet paw": after a clean cut, he slips away unseen.
1) Idle pose of the reference.
2) He crosses both knives in front of his chest and drops into a low crouch.
3) Peak: he springs backward toward the upper-left, body arched, tail whipping, his cloak covering half of his face;
   his legs and tail already replaced by flat pale icy cyan and white snowflake-shaped shards, as if dissolving.
4) He lands in a crouch further back, half of his body still made of pale cyan and white shards.
5) Idle pose, a few small white snow shards drifting around his feet.

ROW 2, skill "Frost fangs": a bite of ice that slows the enemy.
1) Idle pose of the reference.
2) He draws both knives back at his hips, blades pointing forward, the cyan flames on his hands growing.
3) Peak: he thrusts both knives forward and down toward the bottom-right like two fangs closing; each blade sheathed
   in a long jagged spike of flat icy cyan and white ice, a burst of small ice shards at the tips.
4) The blades pulled back, the ice spikes cracking and falling in shards.
5) Idle pose, a few small ice shards on the ground in front of his feet.

ROW 3, skill "Venom blades": a cut that poisons.
1) Idle pose of the reference.
2) He draws one knife along the other, both blades now coated with a flat sickly yellow-green band.
3) Peak: a wide crossing double slash toward the bottom-right, arms fully extended; two curved yellow-green faceted
   slash arcs in an X, with four small yellow-green drop shards flying off the blades.
4) The arms finishing the swing low, the two arcs breaking into short yellow-green shards.
5) Idle pose, one yellow-green drop shard falling from the tip of a knife.

ROW 4, skill "Leap of the peaks": he leaps far and the ground freezes where he lands.
1) Idle pose of the reference.
2) He crouches very low on all his weight, tail coiled, both knives pointing behind him.
3) Peak: he is at the top of a high leap, body curled, knees tucked, both knives raised above his head, cloak and tail
   streaming; three small white snow shards trailing under his feet.
4) He lands hard in a three-point crouch, one knife planted in the ground; a ring of sharp icy cyan and white ice
   spikes bursting out of the ground around his feet.
5) Idle pose, a ring of small broken ice shards around his feet.

ROW 5, skill "Whiteout": a snow squall blinds everyone around him.
1) Idle pose of the reference.
2) He spins on one foot, both arms out, knives held flat, the tail following.
3) Peak: a full spin, body twisted in a tight pose; a thick ring of white and pale icy cyan faceted snow gusts and
   large snowflake shards whirling all around him at chest height, hiding his legs.
4) The ring of snow rising and thinning, only his eyes and the two skull pauldrons clearly visible through it.
5) Idle pose, large white snowflake shards falling slowly around him.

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

## 5. Onu (5 lignes × 5 colonnes) <a id="onu"></a>

<img src="../src/assets/heroes/nalga/onu-se.png" alt="Onu" height="220">

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> nalga "onu:À contre-courant" "onu:Bulle d'air" "onu:Ressac" "onu:Marteau de corail" "onu:Maelström"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Onu, casting five skills, one skill per
row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in every
frame.

Onu, a massive sea turtle standing upright on two short, very thick legs, with a huge barrel chest and enormous
shoulders, deep matte black skin with large blood-red patches on the forearms, shins and head, an off-white throat,
jaw and chest plate, a hooked beak and two narrow red eyes, a very thick black shell of hexagonal plates with thin
glowing cyan seams, a few blood-red plates and enormous jagged rock spikes rising from its back, Maori-style spiral
tattoos, a woven cord belt with a bone hook pendant, a short skirt of dark seaweed strips, a necklace of shark teeth
and one pearl, and a gigantic war hammer of orange-red living coral, as tall as he is, held in his right hand only.
His left hand is open, palm up, with a few round pale blue air bubbles rising from it. He is slow, massive and planted
in every frame; nothing can move him.

ROW 1, skill "Against the current": nothing can push or pull him.
1) Idle pose of the reference.
2) He spreads his thick legs and plants the head of the coral hammer on the ground in front of him.
3) Peak: he leans hard into an invisible push coming from the right, both hands on the hammer shaft, feet dug in;
   three curved teal and pale blue faceted current bands split on his chest and stream away on both sides of him.
4) The current bands thinning and passing behind him, he has not moved at all.
5) Idle pose, two small teal drop shards at his feet.

ROW 2, skill "Air bubble": he sets down a great bubble of air.
1) Idle pose of the reference.
2) He raises his open left hand, the small bubbles on his palm gathering into one bigger bubble.
3) Peak: he pushes the palm forward toward the bottom-right and blows; a large round bubble of flat pale blue with a
   white highlight facet and a thin teal rim leaves his hand, three small bubbles around it.
4) The large bubble floating just in front of him near the ground, the small bubbles drifting up.
5) Idle pose, a few small pale blue bubbles rising from his open palm.

ROW 3, skill "Undertow": one of his bubbles drags the enemies toward it.
1) Idle pose of the reference.
2) He closes his left fist tight and pulls his elbow back, as if hauling a rope.
3) Peak: he hauls his fist back against his chest; in front of him a flat spiral of teal and pale blue faceted current
   bands turning inward around a small pale blue bubble at its centre.
4) The spiral tightening into a small knot of bands, the bubble at its centre splitting into shards.
5) Idle pose, a few small teal drop shards on the ground in front of him.

ROW 4, skill "Coral hammer": a blow that throws the enemy back.
1) Idle pose of the reference.
2) He swings the giant coral hammer far behind his shoulder with his right arm, his whole body turned.
3) Peak: the hammer comes down and forward toward the bottom-right, his arm fully extended, his weight on the front
   leg; a star of orange-red coral chips and cream impact shards at the hammer head.
4) The hammer head resting on the ground, coral chips falling, small tan dust shards around it.
5) Idle pose, a few orange-red coral chips on the ground in front of him.

ROW 5, skill "Maelstrom": all his bubbles pull at once.
1) Idle pose of the reference.
2) He lifts the hammer straight up above his head with one arm and opens his left hand wide.
3) Peak: he slams the butt of the hammer shaft down at his feet; a wide flat whirlpool of teal, deep blue and pale
   blue faceted current bands spinning on the ground all around him, four pale blue bubbles caught in it.
4) The whirlpool slowing, the bands breaking into curved shards, the bubbles bursting into small shards.
5) Idle pose, a thin teal ripple ring on the ground around his feet.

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

## 6. Mitsuki (6 lignes × 5 colonnes) <a id="mitsuki"></a>

<img src="../src/assets/heroes/hexapoda/mitsuki-se.png" alt="Mitsuki" height="220">

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> hexapoda "mitsuki:Vol de la reine" "mitsuki:Gelée royale" "mitsuki:Miel" "mitsuki:Reflet" "mitsuki:Alvéole" "mitsuki:Soleil levant"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Mitsuki, casting six skills, one skill
per row, five frames per skill, 30 figures in total. The attached image is the exact reference for the character in
every frame.

Mitsuki, a queen bee standing upright and hovering just above the ground, never walking, with a very dark brown-black
chitin body, a bee head with two large turquoise-cyan eyes and two banded antennae, a golden sun crown of upright ray
plates with jade-green beads and an amber brow stone, a huge collar of ivory-white fur, long necklaces of jade-green
comma-shaped beads and gold beads, a cuirass of dark lacquered bands with gold rivets and thin dark red cords, a thick
ivory rope belt with an amber bead, a jade-green underskirt, a long heavy abdomen banded in honey gold and dark brown,
four arms (the two lower ones small, hands on her hips), two pairs of long pale ivory wings with a gold edge spread
behind her, a large hexagonal shield that is a sacred mirror of polished bronze with amber stones at its corners and
two dark red tassels on her left arm, and a short leaf-shaped bronze blade in her raised right hand, with thick drops
of amber honey hanging from the blade and from the shield. In every pose she hovers at the same small height above the
invisible ground line, except the last one. She hovers just above the ground in every frame, wings spread, never
walking, her feet at the same height above the invisible ground line; the two small lower arms stay on her hips.

ROW 1, skill "Queen's flight": she flies over everything.
1) Idle pose of the reference.
2) Her wings sweep back and she rises a little, the mirror shield held close.
3) Peak: she is higher above the ground, body tilted forward, all four wings swept up; four short pale ivory faceted
   wing-beat arcs behind the wings.
4) She comes back down to her hovering height, wings spreading again.
5) Idle pose, one small pale ivory arc fading behind a wing.

ROW 2, skill "Royal jelly": the honey under her mends her armor.
1) Idle pose of the reference.
2) She lowers her free upper hand toward the ground, palm down.
3) Peak: under her, a flat puddle of honey gold with an amber rim; three thick honey-gold drop shards rise from it and
   stick onto the bands of her cuirass, each with a small cream highlight facet.
4) The drops flattened into the cuirass bands, the puddle smaller.
5) Idle pose, one cream highlight facet shining on the cuirass.

ROW 3, skill "Honey": she covers the ground with honey.
1) Idle pose of the reference.
2) She raises her free upper hand, a thick drop of honey gold hanging from her fingers.
3) Peak: she flings the hand down toward the bottom-right; a long thick rope of honey gold and amber pours from it and
   spreads on the ground in front of her into a wide flat puddle with a hexagon-cell rim.
4) The rope of honey breaking into three falling drop shards, the puddle spreading flat.
5) Idle pose, a small flat honey-gold puddle on the ground in front of her.

ROW 4, skill "Glare": she dazzles one enemy with her mirror.
1) Idle pose of the reference.
2) She lifts the bronze mirror shield in front of her chest with both upper arms and tilts it.
3) Peak: she aims the mirror toward the bottom-right; one long, narrow, solid cone of pale yellow and white faceted
   light leaves the centre of the mirror, with a four-point white star facet on the bronze.
4) The cone of light reduced to a short thin wedge, the star smaller.
5) Idle pose, one small white highlight facet on the mirror.

ROW 5, skill "Honeycomb cell": she seals an enemy in wax.
1) Idle pose of the reference.
2) She draws a hexagon in the air in front of her with her free upper hand.
3) Peak: she pushes both upper hands forward toward the bottom-right; in front of her a large upright hexagonal cell
   of pale wax yellow with thick amber walls, closing like a lid, and three smaller hexagon plates flying toward it.
4) The hexagonal cell closed and standing on the ground in front of her, the small plates stuck on its wall.
5) Idle pose, two small wax-yellow hexagon shards on the ground in front of her.

ROW 6, skill "Rising sun": she raises the mirror and blinds everyone around her.
1) Idle pose of the reference.
2) She takes the mirror shield in both upper hands and lowers it to her waist, head bowed.
3) Peak: she holds the mirror high above her sun crown at arm's length; from the mirror a wide half-circle of twelve
   solid pale yellow, gold and white faceted sun rays, like a rising sun fan, the crown rays shining with white
   facets.
4) The mirror still raised, the sun rays shorter and fewer, six left.
5) Idle pose, a few small gold ray shards falling around her.

Rules. It must be exactly the same character in all 30 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, dust cloud, blade of grass or wind
ribbon is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts
of the character's own outfit that have these colors stay as in the reference.

Layout: a strict grid of 6 rows and 5 columns of equal cells. Image format: landscape with a 5:4 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 30 frames, and within a row the
five frames rest on the same invisible horizontal ground line, the feet at the same height in all five; a character
who leaps comes back down to that line in frame 5. Size the character so that its standing frames fill most of the
height of a row. Every figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 30 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 7. Brenna (5 lignes × 5 colonnes) <a id="brenna"></a>

<img src="../src/assets/heroes/nain/brenna-se.png" alt="Brenna" height="220">

```bash
python3 scripts/skill-sheet.py <planche> nain "brenna:Fille de la forge" "brenna:Rosée" "brenna:Souffle de braise" "brenna:Danse des enclumes" "brenna:Trempe"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Brenna, casting five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Brenna, a short, very wide, cheerful dwarf woman with a round freckled face, no beard, an enormous mane of
fire-colored hair (copper red at the roots, orange, yellow flame-shaped tips) with two heavy braids held by gold
rings, a long deep indigo-violet mage robe with wide sleeves and a gold and orange patterned hem, a dark red stole
with gold and orange geometric patterns hanging down the front, a necklace of white fangs, a brown leather belt with a
round bronze buckle, a pouch, a small water flask and a tiny forge hammer, bronze bracers with one glowing orange rune
(right arm) and one glowing blue rune (left arm), leather sandals, and a tall staff of dark knotted wood whose forked
top carries a flame on one prong and a ball of blue water on the other. She is short, wide and cheerful in every
frame, the staff always in her hand, the flame on one prong and the ball of water on the other.

ROW 1, skill "Daughter of the forge": smoke and binding never bother her.
1) Idle pose of the reference.
2) She plants the staff and puts her free fist on her hip, chin up.
3) Peak: she laughs, eyes wide open; a ring of dark grey smoke shards and two broken iron chain links are thrown
   outward from her at chest height, as if bouncing off her.
4) The smoke shards and chain links falling to the ground around her.
5) Idle pose, one broken chain link on the ground at her feet.

ROW 2, skill "Dew": droplets cling to an ally and heal on every critical hit.
1) Idle pose of the reference.
2) She tilts the staff so that the ball of blue water is on top and dips two fingers into it.
3) Peak: she flicks her fingers toward the bottom-right; a fan of seven round droplets of flat pale blue and
   turquoise, each with a white highlight facet, flying from her hand in an arc.
4) The droplets further away and smaller, three left, the ball of water on the staff rippling.
5) Idle pose, one small pale blue droplet hanging from her fingertip.

ROW 3, skill "Ember breath": she blows fire in a straight line.
1) Idle pose of the reference.
2) She brings the flame prong of the staff in front of her mouth and takes a huge breath, cheeks puffed, chest
   swollen.
3) Peak: she blows through the flame toward the bottom-right; a long straight jet of orange, yellow and dark red
   faceted flames, narrow at her mouth and wider at the end, with small ember shards along it.
4) The jet reduced to a short tongue of flame and a few drifting ember shards, her cheeks empty.
5) Idle pose, a thin dark grey smoke shard rising from her mouth, she grins.

ROW 4, skill "Dance of the anvils": hammers and anvils dance around her and mend armor.
1) Idle pose of the reference.
2) She raises the staff high with one hand and unhooks the tiny forge hammer from her belt with the other.
3) Peak: she strikes the air with the tiny hammer; around her, at chest height, a ring of three small dark iron anvils
   and three forge hammers flying in a circle, each hammer hitting an anvil with a small star of orange spark shards.
4) The ring of anvils and hammers wider and lower, the spark stars smaller.
5) Idle pose, the tiny hammer back on her belt, two orange spark shards falling.

ROW 5, skill "Quenching": fire, then water.
1) Idle pose of the reference.
2) She holds the staff level in both hands, the flame prong pointing toward the bottom-right, the flame twice as big.
3) Peak: she thrusts the staff forward and turns it over; a ball of orange and yellow faceted fire just ahead of the
   staff, and right behind it, leaving the other prong, a ball of flat blue and turquoise water with a white highlight
   facet.
4) The two balls have met in front of her in a burst of pale grey and white steam shards, with a few orange and blue
   shards mixed in.
5) Idle pose, a few pale grey steam shards rising in front of her.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, dust cloud, blade of grass or wind
ribbon is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts
of the character's own outfit that have these colors stay as in the reference. Her violet robe is part of the character and stays exactly as in the reference.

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

Envoie-moi chaque planche en disant de quel héros il s'agit : je la découpe, je cale les images et je les branche
dans le jeu.
