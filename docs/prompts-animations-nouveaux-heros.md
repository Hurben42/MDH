# Planches d'animation des compétences des dix nouveaux héros (une planche par héros)

Une planche par héros, qui réunit **ses cinq compétences** : **5 lignes × 5 colonnes**, format **3:2**. Chaque ligne
est une compétence, chaque colonne un des cinq temps habituels : **1) départ**, **2) préparation**, **3) apogée**,
**4) relâchement**, **5) retour au calme**. Les compétences passives (Charognard, Écholocation, Traqueur, Bois sec,
Aura protectrice, Étincelle, Runes de givre, Sang glacé, Insensible au charme, Morsure putride, Toxines…) ont aussi
leur ligne : un petit geste qui montre l'effet en jeu.

Chaque bloc `text` est **complet** : un seul copier-coller. Joindre **l'image du héros** (`<héros>-se.png`, lien dans
chaque section), pas la planche de faction : un seul personnage est dessiné.

Découpe (même script que les autres planches, une ligne par compétence, dans l'ordre du prompt) :

```bash
python3 scripts/skill-sheet.py [--sans-rose] <planche> <faction> "<héros>:<compétence 1>" … "<héros>:<compétence 5>"
```

`--sans-rose` quand le héros n'a pas de rose ni de violet sur lui (voir le tableau).

| Héros | Faction | Image à joindre | Ordre des lignes | `--sans-rose` |
| --- | --- | --- | --- | --- |
| [Maboa](#maboa) | Scribs | [maboa-se.png](../src/assets/heroes/scribs/maboa-se.png) | Venin du boa · Constriction · Coup de boa · Envol du vautour · Charognard | non (cou rose-gris) |
| [Tavaké](#tavake) | Nalga | [tavake-se.png](../src/assets/heroes/nalga/tavake-se.png) | Sonar · Onde mentale · Suggestion · Coup de melon · Écholocation | non (écharpe violette) |
| [Bromm](#bromm) | Nains | [bromm-se.png](../src/assets/heroes/nain/bromm-se.png) | Sceau de pureté · Sceau de protection · Marteau consacré · Sceau du châtiment · Grand sceau sacré | oui |
| [Nahuk](#nahuk) | Kawap | [nahuk-se.png](../src/assets/heroes/kawap/nahuk-se.png) | Esprit du vent · Collet du vent · Lance des tempêtes · Bourrasque · Traqueur | oui |
| [Fenka](#fenka) | Gnomes | [fenka-se.png](../src/assets/heroes/gnome/fenka-se.png) | Fumigène à vapeur · Lame à ressort · Visée mécanique · Jet de vapeur · Vol à la tire | oui |
| [Vivécorce](#vivecorce) | Elfes | [vivecorce-se.png](../src/assets/heroes/elfe/vivecorce-se.png) | Lancer de tronc · Piétinement · Racines · Étreinte des branches · Bois sec | oui |
| [Mouza](#mouza) | Drakko | [mouza-se.png](../src/assets/heroes/drakko/mouza-se.png) | Aura protectrice · Étincelle · Saut du pétard · Griffes de lanterne · Nuage de poudre | non (écharpe violette) |
| [Ymir](#ymir) | Dévian | [ymir-se.png](../src/assets/heroes/devian/ymir-se.png) | Muraille de stalagmites · Chute de stalactites · Runes de givre · Sang glacé · Poings de glace | oui |
| [Ernest](#ernest) | Nécro | [ernest-se.png](../src/assets/heroes/necro/ernest-se.png) | Insensible au charme · Morsure putride · Galopade · Galerie d'os · Ronge-os | non (écharpe violette) |
| [Hotaru](#hotaru) | Hexapoda | [hotaru-se.png](../src/assets/heroes/hexapoda/hotaru-se.png) | Signal · Faux signal · Éclair · Synchronie · Toxines | non (fleurs rose pâle) |

---

## 1. Maboa — Scribs, le chaman vautour et son boa <a id="maboa"></a>

<img src="../src/assets/heroes/scribs/maboa-se.png" alt="Maboa" height="220">

Joindre : [maboa-se.png](../src/assets/heroes/scribs/maboa-se.png)

Découpe : `python3 scripts/skill-sheet.py <planche> scribs "maboa:Venin du boa" "maboa:Constriction" "maboa:Coup de boa" "maboa:Envol du vautour" "maboa:Charognard"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Maboa, casting his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Maboa is a frail, skinny vulture-headed creature, hunched and patient: a bare wrinkled grey vulture neck and head, a
long hooked pale beak, small pale green eyes, a ruff of ragged dark brown and black feathers, ragged feather sleeves
on his thin arms, a big thick olive-green and dark brown boa coiled around his neck and shoulders, a small round gourd
of pale green venom stoppered with a bone, a tattered charcoal loincloth, a bone medallion belt with two scrolls, thin
scaly bird legs. He stays scrawny in every frame, never muscular.

ROW 1, skill "Boa venom": he unstoppers his gourd and the boa spits venom far across the battlefield.
1) Idle pose of the reference, the gourd in his claw, the boa coiled on his shoulders.
2) He pulls the bone stopper out with his beak; the boa dips its head into the open gourd, two pale green drops on its
   fangs.
3) Peak: the boa rears high above his head, mouth wide open, and spits a thick arc of pale green venom drops toward
   the upper-right; Maboa raises the gourd high like an offering.
4) The last green drops leaving toward the upper-right corner of the cell, the boa closing its mouth.
5) Idle pose, the gourd stoppered again, one green drop on the boa's lip.

ROW 2, skill "Constriction": the boa uncoils from his shoulders and squeezes an enemy in front of him.
1) Idle pose of the reference.
2) He leans forward toward the bottom-right, one arm stretched out; the boa slides down along that arm, its head
   reaching past his claw.
3) Peak: most of the boa's body has left his shoulders and is coiled into three tight rings in the air in front of him
   at chest height, squeezing an empty space, its head raised and hissing; a few small olive scale shards flying from
   the tight rings.
4) The rings loosening, the boa crawling back up his arm.
5) Idle pose, the boa back around his neck.

ROW 3, skill "Boa strike": the boa lashes out like a spring and bites an enemy two steps away.
1) Idle pose of the reference.
2) The boa draws its head back in an S-curve beside his face, mouth opening; Maboa ducks his head to make room.
3) Peak: the boa lunges forward toward the bottom-right, its body stretched straight out from his shoulder like a
   spear, jaws wide open, long fangs out, two pale green venom drops flying from the fangs.
4) The boa snapping its jaws shut and pulling back into an S-curve.
5) Idle pose, the boa licking its lips with a forked tongue.

ROW 4, skill "Vulture flight": he spreads huge feather wings and takes off.
1) Idle pose of the reference.
2) Deep crouch, his feather sleeves opening into two large ragged dark brown wings, the boa clinging tight to his
   shoulders.
3) Peak: he leaps up off the ground, both wings fully spread wide above him, legs tucked under, a ring of dark brown
   feathers bursting under his feet.
4) He glides back down onto the ground line, wings half open, talons forward, a few feathers drifting.
5) Idle pose, the wings folded back into sleeves, one feather on the ground.

ROW 5, skill "Scavenger": he smells a wounded prey and his hunger sharpens his strikes.
1) Idle pose of the reference.
2) He stretches his long bare neck forward toward the bottom-right, sniffing, the boa mirroring him.
3) Peak: neck fully stretched forward, beak wide open in a hungry cry, his feather ruff bristling into a spiky collar;
   his green eyes and the boa's eyes both shine with a big pale green star-shaped glint.
4) The ruff settling, the glints shrinking to small sparks, his claws flexing.
5) Idle pose, hunched and patient again.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, smoke puff, rune or wind ribbon is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under the
feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts of the
character's own outfit that have these colors stay as in the reference.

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

## 2. Tavaké — Nalga, le télépathe béluga <a id="tavake"></a>

<img src="../src/assets/heroes/nalga/tavake-se.png" alt="Tavaké" height="220">

Joindre : [tavake-se.png](../src/assets/heroes/nalga/tavake-se.png)

Découpe : `python3 scripts/skill-sheet.py <planche> nalga "tavake:Sonar" "tavake:Onde mentale" "tavake:Suggestion" "tavake:Coup de melon" "tavake:Écholocation"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Tavaké, casting his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Tavaké is a humanoid beluga: a broad strong upper body with arms, and instead of legs a thick white beluga tail coiled
under him with a wide flat fluke; smooth pearly white skin, a big round bulging forehead (the melon), a short rounded
beak-like mouth with a calm smile, small dark eyes; three or four small flat pale cyan symbols floating around his
head like a telepathic crown; white shell and pearl necklaces, a dark ribbed shell shoulder plate, a muted violet
sash, dark iron bracers, a short staff of pale driftwood topped with a big pearl.

ROW 1, skill "Sonar": he sends out a sonar pulse that reveals hidden enemies.
1) Idle pose of the reference, two fingers at his temple.
2) He lifts his head, eyes closed, his melon swelling; the floating cyan symbols gather above his forehead.
3) Peak: a series of four flat concentric pale cyan rings bursts out of his melon toward the upper-right, each ring a
   solid faceted band, growing in size away from his head.
4) Only two small cyan rings left drifting away, his eyes opening.
5) Idle pose, the symbols back around his head.

ROW 2, skill "Mind wave": he hurls a crushing wave of thought.
1) Idle pose of the reference.
2) Both hands pressed to his temples, staff tucked against his chest, his face tense; the cyan symbols spin faster and
   pile up in front of his forehead.
3) Peak: he thrusts both open palms toward the bottom-right; a thick jagged cyan and white shock wave shaped like a
   wide crescent blasts out of his palms, the symbols swept along inside it.
4) The crescent breaking into cyan shards falling toward the ground.
5) Idle pose, one cyan symbol floating back to its place.

ROW 3, skill "Suggestion": he slips into an enemy's mind and pulls it like a puppet.
1) Idle pose of the reference.
2) He raises the pearl staff and the pearl lights up pale cyan; a thin cyan ribbon starts to unroll from it.
3) Peak: staff stretched toward the bottom-right, the cyan ribbon flying out of the pearl in a long winding loop
   ending in a small cyan spiral, his free hand making a beckoning curl of the fingers.
4) He pulls the staff back toward himself, the ribbon coiling back.
5) Idle pose, a small cyan spark fading on the pearl.

ROW 4, skill "Melon smash": he headbutts an enemy with his huge forehead.
1) Idle pose of the reference.
2) He rears back on his tail, chest out, head pulled far back, the melon swelling bigger.
3) Peak: he lunges forward toward the bottom-right on his tail and slams his huge melon forward; a star-shaped white
   and cyan impact burst flashes right in front of his forehead, a few white water bubbles flying.
4) Coming back up, shaking his head, a few bubbles drifting.
5) Idle pose, calm smile.

ROW 5, skill "Echolocation": eyes closed, he sees with sound.
1) Idle pose of the reference.
2) He closes his eyes and tilts his head, listening, a hand cupped beside his face.
3) Peak: eyes closed, a fan of three thin flat cyan arcs pulses out of his melon all around his head, like ripples on
   water, his face calm and smiling.
4) The arcs fading into a few small cyan dots around his head.
5) Idle pose, eyes open again.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, smoke puff, rune or wind ribbon is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under the
feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts of the
character's own outfit that have these colors stay as in the reference.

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

## 3. Bromm — Nains, le paladin nain <a id="bromm"></a>

<img src="../src/assets/heroes/nain/bromm-se.png" alt="Bromm" height="220">

Joindre : [bromm-se.png](../src/assets/heroes/nain/bromm-se.png)

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> nain "bromm:Sceau de pureté" "bromm:Sceau de protection" "bromm:Marteau consacré" "bromm:Sceau du châtiment" "bromm:Grand sceau sacré"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Bromm, casting his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Bromm is a stout, extremely wide dwarf paladin in ornate golden plate armor engraved with sun motifs, a round sun
emblem on the chest, big rounded golden pauldrons, a short white cape, a huge braided chestnut-brown beard with golden
rings, a golden open-faced helm with a small sun crest; an enormous flanged golden mace in one hand and a thick open
prayer book in the other, its pages glowing warm white-gold, a small golden circular seal of runes floating above the
pages; a calm, solemn, kindly face.

ROW 1, skill "Seal of purity": he draws a golden seal that heals and cleanses.
1) Idle pose of the reference, reading the open book.
2) He lifts the book; the small seal above the pages grows into a large flat golden circle of runes standing upright
   in front of him.
3) Peak: he pushes the book toward the bottom-right; the big golden seal spins in front of him at chest height, white
   rays shooting from its center, and small dark grey shards of a broken curse fall away from it.
4) The seal shrinking back toward the book, a few white sparks around it.
5) Idle pose, the small seal floating above the pages.

ROW 2, skill "Seal of protection": a golden seal becomes a shield.
1) Idle pose of the reference.
2) He plants his feet wide and raises the book high; the seal rises above his helm.
3) Peak: the seal grows into a large faceted golden shield of runes standing in front of him, covering him from feet
   to helm, his mace raised behind it.
4) The shield shrinking and breaking into golden plates that fold back toward the book.
5) Idle pose, a last golden spark on the pages.

ROW 3, skill "Consecrated hammer": a holy mace blow that heals an ally.
1) Idle pose of the reference.
2) He raises the mace high over his shoulder with both hands, the book tucked under one arm; the flanged head lights
   up with warm gold runes.
3) Peak: he slams the mace down toward the bottom-right onto the ground in front of him; a starburst of gold and white
   light bursts from the impact, and a small golden heart-shaped spark rises from it.
4) The mace resting on the ground, the golden spark floating up behind him.
5) Idle pose, the mace on his shoulder.

ROW 4, skill "Seal of punishment": he engraves a trap seal into the ground.
1) Idle pose of the reference.
2) He kneels on one knee, presses a gauntleted hand flat on the ground, the book open beside him.
3) Peak: a flat golden circle of runes spreads on the ground in front of him toward the bottom-right, with short
   white-gold spikes of light rising from its rim, like a bear trap of light.
4) The spikes sinking back into the circle, the circle dimming to a thin ring.
5) Idle pose, a faint golden ring on the ground at his feet.

ROW 5, skill "Great holy seal": he raises a great sun seal that blesses all his allies.
1) Idle pose of the reference.
2) He lifts both arms, mace and book high above his head; a big golden sun seal starts to form above him.
3) Peak: a large faceted golden sun with straight rays shines above his helm, a ring of golden runes on the ground
   around his feet, his cape blown backward.
4) The sun shrinking and settling into the book, the ground ring breaking into sparks.
5) Idle pose, a few small golden sparks at his feet.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, smoke puff, rune or wind ribbon is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under the
feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts of the
character's own outfit that have these colors stay as in the reference.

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

## 4. Nahuk — Kawap, le chasseur du vent <a id="nahuk"></a>

<img src="../src/assets/heroes/kawap/nahuk-se.png" alt="Nahuk" height="220">

Joindre : [nahuk-se.png](../src/assets/heroes/kawap/nahuk-se.png)

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> kawap "nahuk:Esprit du vent" "nahuk:Collet du vent" "nahuk:Lance des tempêtes" "nahuk:Bourrasque" "nahuk:Traqueur"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Nahuk, casting his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Nahuk is a lean, muscular lizard man with sandy yellow scales and a long tail: a huge war bonnet of long cream, brown
and dark indigo feathers with turquoise tips, glowing amber eyes, a proud stern face; a fringed buckskin tunic with a
shaggy dark brown bison fur collar, fringed leggings, beaded leather wraps on the forearms; a tall leather quiver of
short pale bone throwing spears on his back; a hunting spear with a long pale head shaped like a curved bison horn; a
thin flat turquoise wind ribbon curling around his legs.

ROW 1, skill "Wind spirit": he dissolves into the wind and reappears elsewhere.
1) Idle pose of the reference.
2) He spins on himself, the turquoise wind ribbon rising from his legs and wrapping around his body.
3) Peak: he is almost entirely hidden inside a tight spinning column of flat turquoise wind ribbons from feet to
   feather tips; only his amber eyes and the tip of his spear show through the gaps.
4) The column unwinding from the top, Nahuk reappearing crouched low, spear ready.
5) Idle pose, one small turquoise ribbon curling at his feet.

ROW 2, skill "Wind snare": he sets a whirlwind trap on the ground.
1) Idle pose of the reference.
2) He kneels and draws a circle on the ground in front of him with the tip of his spear; a thin turquoise line follows
   it.
3) Peak: a small flat turquoise whirlwind spins up from the circle in front of him, knee high, with a looped wind cord
   in it like a snare, two feathers caught in it.
4) The whirlwind sinking back into the ground, only the turquoise circle left.
5) Idle pose, a faint turquoise circle on the ground.

ROW 3, skill "Storm spear": he throws a bone spear carried by the wind.
1) Idle pose of the reference.
2) He pulls a short bone spear from his quiver and draws it far back over his shoulder, the wind ribbon wrapping
   around it.
3) Peak: his arm whipped forward toward the bottom-right, the bone spear just leaving his hand wrapped in a jagged
   spiral of turquoise wind, the war bonnet blown backward.
4) Follow-through, the spear gone, a few turquoise wind shreds trailing from his hand.
5) Idle pose, the hunting spear back in hand.

ROW 4, skill "Gust": he unleashes a straight blast of wind.
1) Idle pose of the reference.
2) He plants the hunting spear in front of him and holds it with both hands, the feathers of his bonnet lifting.
3) Peak: he sweeps the spear forward toward the bottom-right; a wide flat cone of turquoise and white wind ribbons
   blasts from the spear head, a few loose feathers and grass blades caught in it.
4) The wind thinning into a few ribbons, the bonnet settling.
5) Idle pose.

ROW 5, skill "Stalker": an unseen hunter who strikes harder.
1) Idle pose of the reference.
2) He crouches very low, tail straight, the spear held flat along his body; the wind ribbon wraps around his legs like
   a cloak.
3) Peak: from the crouch he lunges forward toward the bottom-right with the spear, the curved horn head sharpened by a
   jagged turquoise wind blade, his amber eyes blazing.
4) Recovering from the lunge, a turquoise wind shred dying on the spear head.
5) Idle pose.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, smoke puff, rune or wind ribbon is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under the
feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts of the
character's own outfit that have these colors stay as in the reference.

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

## 5. Fenka — Gnomes, la voleuse gnome <a id="fenka"></a>

<img src="../src/assets/heroes/gnome/fenka-se.png" alt="Fenka" height="220">

Joindre : [fenka-se.png](../src/assets/heroes/gnome/fenka-se.png)

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> gnome "fenka:Fumigène à vapeur" "fenka:Lame à ressort" "fenka:Visée mécanique" "fenka:Jet de vapeur" "fenka:Vol à la tire"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Fenka, casting her five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Fenka is a small agile gnome woman with long pointed ears: a dark slate hood pulled low, a dark teal bandana over her
nose and mouth, a brass aiming scope with a glowing blue lens over one eye, a short dark leather jacket with many
pockets, fingerless gloves, a belt of small round copper smoke grenades with steam valves, on her right forearm a
gunmetal spring-loaded dagger on a folding articulated arm, a small bulging loot sack at her hip; crouched low and
sly.

ROW 1, skill "Steam smoke bomb": she throws a smoke grenade and hides in the steam.
1) Idle crouch of the reference.
2) She unhooks a copper grenade from her belt and twists its valve; a thin jet of white steam hisses out.
3) Peak: she throws it down at her own feet; a thick cloud of grey and white faceted steam puffs bursts up around her
   up to her shoulders, her hood and blue scope lens still visible above it.
4) The cloud thinning into a few grey puffs at her waist.
5) Idle crouch, one small grey puff at her feet.

ROW 2, skill "Spring blade": her forearm dagger springs out to strike from afar.
1) Idle crouch of the reference.
2) She pulls her right arm back; the spring on the brace compresses, the articulated arm folds tight.
3) Peak: she punches toward the bottom-right; the folding arm snaps fully open and the long blade shoots far forward,
   twice its normal reach, a small burst of white steam and orange sparks at the spring.
4) The articulated arm folding back, a puff of steam from the brace.
5) Idle crouch, the blade half extended again.

ROW 3, skill "Mechanical aim": she aims with her scope for a deadly precise strike.
1) Idle crouch of the reference.
2) She taps the brass scope; its blue lens turns and clicks, a thin blue crosshair appearing in front of the lens.
3) Peak: she thrusts the forearm blade straight toward the bottom-right; the blue scope lens shines with a big blue
   star-shaped glint and three thin blue lines run from the lens along the blade.
4) The blade still forward, the glint shrinking.
5) Idle crouch, the scope lens back to its normal glow.

ROW 4, skill "Steam jet": she blasts boiling steam into an enemy's face.
1) Idle crouch of the reference.
2) She raises the forearm brace and opens a small valve on it with her other hand.
3) Peak: a powerful straight jet of white and pale grey faceted steam shoots from the brace toward the bottom-right at
   head height, small orange heat sparks inside it.
4) The jet sputtering into a few puffs.
5) Idle crouch, a wisp of steam curling from the brace.

ROW 5, skill "Pickpocket": she snatches a bit of the enemy's energy and pockets it.
1) Idle crouch of the reference.
2) She darts forward, her free hand reaching toward the bottom-right, fingers spread.
3) Peak: her hand snaps closed on a small glowing faceted blue crystal, a couple of blue sparks flying, her eyes
   smiling above the bandana.
4) She tucks the blue crystal into the loot sack at her hip.
5) Idle crouch, the loot sack a little rounder, patting it.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, smoke puff, rune or wind ribbon is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under the
feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts of the
character's own outfit that have these colors stay as in the reference.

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

## 6. Vivécorce — Elfes, l'ent lanceur de troncs <a id="vivecorce"></a>

<img src="../src/assets/heroes/elfe/vivecorce-se.png" alt="Vivécorce" height="220">

Joindre : [vivecorce-se.png](../src/assets/heroes/elfe/vivecorce-se.png)

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> elfe "vivecorce:Lancer de tronc" "vivecorce:Piétinement" "vivecorce:Racines" "vivecorce:Étreinte des branches" "vivecorce:Bois sec"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Vivécorce, casting his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Vivécorce is a tall, thin, very long-limbed tree humanoid, slender rather than bulky: a body of living dark brown bark
with deep vertical grooves and moss patches, long knotty branch-arms with twig fingers, legs ending in spreading
roots, a long narrow face carved in the bark with two small glowing cyan-green eyes and a crack for a mouth, a crown
of leafy branches with fresh green and a few wine-red leaves, ivy hanging from his shoulders, a freshly torn-out tree
trunk with broken roots carried on his shoulder.

ROW 1, skill "Trunk throw": he hurls his torn-out tree trunk.
1) Idle pose of the reference, the trunk on his shoulder.
2) He leans far back, both long arms lifting the trunk high behind his head, roots dangling.
3) Peak: his whole body whips forward toward the bottom-right, the trunk just leaving his twig hands, a spray of dirt
   clods and green leaves flying from its roots.
4) Follow-through, arms down, empty hands, a few leaves falling.
5) Idle pose, a new smaller trunk back on his shoulder.

ROW 2, skill "Trample": he stomps the ground all around him.
1) Idle pose of the reference.
2) He lifts one huge root-foot high, the trunk raised in both hands.
3) Peak: he stomps down hard; a ring of cracked earth slabs and flying dirt clods bursts around his feet, short jagged
   root tips poking out of the ground all around him.
4) The slabs settling, dust clods falling.
5) Idle pose, a few small cracks at his feet.

ROW 3, skill "Roots": roots burst out of the ground to grab an enemy.
1) Idle pose of the reference.
2) He plunges his root-feet deeper into the ground, one long arm stretched toward the bottom-right, twig fingers
   spread.
3) Peak: thick twisted roots burst out of the ground in front of him toward the bottom-right, curling upward like
   grasping claws, green moss on them, dirt flying.
4) The roots sinking back into the ground.
5) Idle pose, a small root tip left at his feet.

ROW 4, skill "Branch embrace": his branches grab an enemy and hold it.
1) Idle pose of the reference.
2) He sets the trunk down; both arms grow longer and split into many thin branches.
3) Peak: his branch-arms reach far forward toward the bottom-right and twist together into a tight cage of branches
   and ivy closing around an empty space, a few wine-red leaves flying.
4) The branches loosening and pulling back.
5) Idle pose, the trunk back on his shoulder.

ROW 5, skill "Dry wood": his dry bark catches fire easily.
1) Idle pose of the reference.
2) A few small orange embers land on his shoulder; he turns his head toward them, startled.
3) Peak: ember orange and bright yellow faceted flames burn along his arm and shoulder, a few leaves of his crown
   catching fire, his eyes wide, he beats at the flames with his other hand.
4) The flames smothered, a few black scorch marks on his bark, small dark grey smoke puffs.
5) Idle pose, one blackened patch on his shoulder.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, smoke puff, rune or wind ribbon is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under the
feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts of the
character's own outfit that have these colors stay as in the reference.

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

## 7. Mouza — Drakko, le petit dragon farceur <a id="mouza"></a>

<img src="../src/assets/heroes/drakko/mouza-se.png" alt="Mouza" height="220">

Joindre : [mouza-se.png](../src/assets/heroes/drakko/mouza-se.png)

Découpe : `python3 scripts/skill-sheet.py <planche> drakko "mouza:Aura protectrice" "mouza:Étincelle" "mouza:Saut du pétard" "mouza:Griffes de lanterne" "mouza:Nuage de poudre"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Mouza, casting his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Mouza is the smallest of the Drakko, an original design: a small slim lizard-like dragon standing upright on two short
legs, a long whip-like tail, deep red back scales and golden belly plates, a big head with two short curled horns, a
mane of small orange flames down his neck, big lively yellow eyes and a mischievous grin, two very long thin whiskers
floating in big S-curves, two small red wings with golden membranes, small sharp golden claws, a tiny dusty violet
sash with a little brass bell and a string of red firecrackers; always bouncing on his toes.

ROW 1, skill "Protective aura": a ring of golden flames protects him from critical blows.
1) Idle pose of the reference, bouncing.
2) He crosses his arms over his chest, closes his eyes; his flame mane flares.
3) Peak: a ring of large faceted golden and orange flame scales stands all around him like a shield from feet to
   horns, his wings spread inside it.
4) The scales of flame falling apart into small golden embers.
5) Idle pose, grinning.

ROW 2, skill "Spark": his claws crackle with sparks, his blows always find their mark.
1) Idle pose of the reference.
2) He rubs his claws together quickly; small yellow sparks jump between them.
3) Peak: claws raised and spread, bright yellow and orange star-shaped sparks crackling at the tip of each claw and
   along his whiskers.
4) The sparks shrinking.
5) Idle pose, one last spark on a claw.

ROW 3, skill "Firecracker leap": he lights a firecracker under his feet and leaps onto an enemy.
1) Idle pose of the reference.
2) Crouched low, he lights a red firecracker held between his toes with a flick of his flame mane.
3) Peak: he shoots up and forward toward the bottom-right in a leap, claws out, tail straight behind; under him a
   burst of orange and yellow faceted fire and red paper scraps.
4) He lands back on the ground line, claws slashing down, small red paper scraps falling.
5) Idle pose, bouncing, a tiny dark grey smoke puff at his feet.

ROW 4, skill "Lantern claws": his claws catch fire like lanterns.
1) Idle pose of the reference.
2) He blows on his claws; small orange flames light up on each of them.
3) Peak: he slashes toward the bottom-right with both claws ablaze, two big crescent trails of orange and yellow
   faceted fire in front of him.
4) The fire trails dying into embers.
5) Idle pose, small flames on his claw tips going out.

ROW 5, skill "Powder cloud": a firecracker bursts into red smoke and he vanishes.
1) Idle pose of the reference.
2) He pulls a firecracker off his sash and throws it at his own feet, giggling.
3) Peak: a big round cloud of brick red and dark red faceted smoke bursts around him, hiding him completely except for
   his two long whiskers sticking out of the top and his yellow eyes.
4) The smoke thinning, Mouza reappearing crouched to the side, ready to run.
5) Idle pose, bouncing, one red smoke puff left.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, smoke puff, rune or wind ribbon is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under the
feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts of the
character's own outfit that have these colors stay as in the reference.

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

## 8. Ymir — Dévian, le géant de glace <a id="ymir"></a>

<img src="../src/assets/heroes/devian/ymir-se.png" alt="Ymir" height="220">

Joindre : [ymir-se.png](../src/assets/heroes/devian/ymir-se.png)

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> devian "ymir:Muraille de stalagmites" "ymir:Chute de stalactites" "ymir:Runes de givre" "ymir:Sang glacé" "ymir:Poings de glace"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Ymir, casting his five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Ymir is a colossal ice viking whose whole body is made of solid blue-white ice: a bare muscular chest and arms of ice
covered with carved runes glowing bright icy cyan, a heavy brow, a long braided beard of icicles, long hair of frozen
strands, a dark teal loincloth, a wide leather belt with an iron buckle, a short shaggy grey fur over one shoulder,
jagged ice spikes growing from his shoulders and back, huge fists; heavy, slow and immovable.

ROW 1, skill "Stalagmite wall": ice stalagmites burst out of the ground all around him.
1) Idle pose of the reference.
2) He raises both huge fists high above his head, his runes lighting up.
3) Peak: he slams both fists into the ground; a ring of tall jagged pale blue and white ice stalagmites bursts up all
   around him, waist high, snow and ice shards flying.
4) The stalagmites standing, ice shards falling around them.
5) He stands up between the stalagmites, back in his idle pose, a few ice crystals on the ground.

ROW 2, skill "Stalactite fall": he calls down stalactites from above.
1) Idle pose of the reference.
2) He raises one fist toward the sky; jagged icicles form in the air above his fist.
3) Peak: he brings his fist down toward the bottom-right; three long sharp stalactites shoot down in front of him and
   stab into the ground, white snow bursting at their points.
4) The stalactites cracking into shards.
5) Idle pose, small ice shards on the ground.

ROW 3, skill "Frost runes": his runes harden his ice into armor.
1) Idle pose of the reference.
2) He clenches his fists and tenses his chest; the runes on his body glow brighter cyan.
3) Peak: thick faceted plates of pale blue ice grow over his shoulders, chest and forearms like armor, each plate
   marked with a bright cyan rune, small ice crystals bursting around him.
4) The plates settling and thinning.
5) Idle pose, the runes back to their normal glow.

ROW 4, skill "Ice blood": the cold heals his cracked ice.
1) Idle pose of the reference, a few dark cracks across his ice chest.
2) He breathes in deeply; small cyan and white ice crystals swirl toward his chest.
3) Peak: the crystals rush into his chest; the cracks seal with bright cyan light and fresh white frost, his head
   thrown back, his beard of icicles growing longer.
4) The last crystals melting into his ice.
5) Idle pose, no more cracks.

ROW 5, skill "Ice fists": his fists are covered with huge blocks of ice.
1) Idle pose of the reference.
2) He brings his fists together in front of his chest; ice starts to grow over them.
3) Peak: both fists covered with huge jagged blocks of pale blue ice twice their size, he punches toward the bottom-
   right, ice shards and snow flying from the impact.
4) The fists pulled back, a few shards falling.
5) Idle pose, the ice blocks still on his fists, smaller.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, smoke puff, rune or wind ribbon is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under the
feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts of the
character's own outfit that have these colors stay as in the reference.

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

## 9. Ernest — Nécro, le rat d'os <a id="ernest"></a>

<img src="../src/assets/heroes/necro/ernest-se.png" alt="Ernest" height="220">

Joindre : [ernest-se.png](../src/assets/heroes/necro/ernest-se.png)

Découpe : `python3 scripts/skill-sheet.py <planche> necro "ernest:Insensible au charme" "ernest:Morsure putride" "ernest:Galopade" "ernest:Galerie d'os" "ernest:Ronge-os"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Ernest, casting his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Ernest is a dwarf-sized rat creature standing on its hind legs, made of spirit and recomposed bones: a skeleton of
yellowed bone (a long rat skull with big front incisors, a ribcage, bony limbs and a long bony tail of small
vertebrae) filled out by solid flat spectral teal ectoplasm that forms the rest of its body, ears and tail tip; two
small glowing spectral teal eyes, rusty iron rings and nails holding the bones, a tattered dark violet scarf, each
hand ending in two long curved bone blades; lean, crouched and twitchy.

ROW 1, skill "Unmovable": no force can push or pull him.
1) Idle crouch of the reference.
2) He digs his bone claws and toes into the ground, bracing, his scarf blown backward by an invisible force.
3) Peak: braced low, a jagged wave of pale cyan force breaks against him from the bottom-right and splits around his
   body into two shards, he does not move at all, teeth bared.
4) The shards fading behind him; he shakes his head.
5) Idle crouch, a few small scratches on the ground under his claws.

ROW 2, skill "Putrid bite": his bite poisons.
1) Idle crouch of the reference.
2) He opens his skull jaws wide, big incisors out; green drool drips from his teeth.
3) Peak: he lunges forward toward the bottom-right and snaps his jaws shut, a spray of sickly yellow-green poison
   drops flying from his teeth.
4) Pulling back, licking his teeth, a green drop falling.
5) Idle crouch.

ROW 3, skill "Scurry": he scurries away from the fight at full speed.
1) Idle crouch of the reference.
2) He drops onto all fours, tail lifted, ready to run.
3) Peak: full sprint on all fours toward the bottom-right, legs stretched, tail straight behind him, small teal
   ectoplasm wisps and dust puffs trailing from his feet.
4) Braking, back legs sliding, dust puffs.
5) Idle crouch on two legs again.

ROW 4, skill "Bone tunnel": he burrows into the ground and comes out elsewhere.
1) Idle crouch of the reference.
2) He dives head first and digs fast into the ground with his bone claws, dirt clods flying; half of his body already
   in a hole.
3) Peak: only his bony tail sticks out of a small pile of dirt and old bones, a few teal wisps rising from the hole.
4) He bursts out of the ground in a spray of dirt clods and small bones, claws raised.
5) Idle crouch, a small pile of dirt at his feet.

ROW 5, skill "Bone gnaw": a slashing attack that goes through armor.
1) Idle crouch of the reference.
2) He raises both arms high, the four bone blades spread like a cage.
3) Peak: he slashes down crosswise toward the bottom-right with both hands; four long spectral teal claw trails cut
   through the air in front of him, a few small grey metal armor shards flying.
4) The claw trails fading, his arms crossed low.
5) Idle crouch.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, smoke puff, rune or wind ribbon is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under the
feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts of the
character's own outfit that have these colors stay as in the reference.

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

## 10. Hotaru — Hexapoda, la geisha luciole <a id="hotaru"></a>

<img src="../src/assets/heroes/hexapoda/hotaru-se.png" alt="Hotaru" height="220">

Joindre : [hotaru-se.png](../src/assets/heroes/hexapoda/hotaru-se.png)

Découpe : `python3 scripts/skill-sheet.py <planche> hexapoda "hotaru:Signal" "hotaru:Faux signal" "hotaru:Éclair" "hotaru:Synchronie" "hotaru:Toxines"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Hotaru, casting her five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Hotaru is a tall, slender, graceful firefly geisha: a small dark insect head, large round amber eyes, a pale painted
face with small deep red lips, two long thin antennae rising from a tall geisha hairstyle of dark lacquered loops with
long hairpins, white blossoms and amber beads; a floor-length night indigo-black kimono with a large cherry blossom
pattern (white blossoms with crimson centers, dark branches, gold threads), a wide gold and dark red obi with a big
bow; dark lacquered wing covers open behind her shoulders; below the obi a round firefly abdomen glowing yellow-green
like a paper lantern; a half-open folding fan in one hand, a round red-and-cream paper lantern on a short stick in the
other with small yellow-green fireflies inside.

ROW 1, skill "Signal": she marks an enemy with a beam of light.
1) Idle pose of the reference.
2) She lifts the paper lantern high; the fireflies inside gather into one bright yellow-green spot.
3) Peak: she points the closed fan toward the bottom-right; a straight yellow-green beam shoots from the lantern along
   the fan, ending in a small yellow-green target ring.
4) The beam shortening, the ring fading.
5) Idle pose.

ROW 2, skill "False signal": a luring firefly draws an enemy to her.
1) Idle pose of the reference.
2) She opens the lantern; one large firefly with a bright yellow-green abdomen flies out onto her fingertip.
3) Peak: the large firefly flies away toward the bottom-right in a winding loop, leaving a trail of small yellow-green
   dots, Hotaru beckoning with the fan.
4) The firefly coming back toward her along the dotted trail.
5) Idle pose, the firefly back in the lantern.

ROW 3, skill "Flash": a dazzling flash bursts around her.
1) Idle pose of the reference.
2) She folds her wing covers tight around her, her abdomen glowing brighter.
3) Peak: she spreads her wing covers wide; a big flat star-shaped flash of white and yellow-green light bursts from
   her abdomen all around her, sharp rays pointing out, the fan raised to shield her eyes.
4) The rays shrinking to small sparks around her.
5) Idle pose, a few fireflies drifting.

ROW 4, skill "Synchrony": her fireflies blink in rhythm to protect her allies.
1) Idle pose of the reference.
2) She lifts the open fan and the lantern, swaying gracefully; a dozen fireflies come out of the lantern.
3) Peak: she turns in a slow dance; the fireflies circle around her in a perfect ring at waist height, all glowing
   yellow-green at the same moment, a few white petals among them.
4) The ring of fireflies blinking off one by one.
5) Idle pose, the fireflies back in the lantern.

ROW 5, skill "Toxins": her shell oozes poison when she is struck.
1) Idle pose of the reference.
2) She flinches as if struck, raising the fan to protect herself.
3) Peak: her abdomen glow turns poison yellow-green and small sickly green poison drops burst from her chitin and wing
   covers all around her.
4) The drops falling to the ground, she recovers her pose.
5) Idle pose, two small green drops at her feet.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, smoke puff, rune or wind ribbon is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under the
feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the parts of the
character's own outfit that have these colors stay as in the reference.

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

Envoie-moi chaque planche en disant de quel héros il s'agit : je la découpe, je cale les 25 images et je les branche
sur les compétences du jeu.
