# Planches d'animation des compétences des nouveaux héros (une planche par héros)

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
| [Skara](#skara) (2ᵉ série) | Scribs | [skara-se.png](../src/assets/heroes/scribs/skara-se.png) | Pacte de sang · Cicatrisation · Parade de l'ara · Scarification · Poupée d'encre | non (pagne bordeaux) |
| [Toa](#toa) (2ᵉ série) | Nalga | [toa-se.png](../src/assets/heroes/nalga/toa-se.png) | Peau neuve · Barrière de corail · Remous · Chant de la conque · Marée de corail | non (ceinture violette, branchies lavande) |
| [Elyth](#elyth) (2ᵉ série, deux planches : jour et nuit) | Elfe | [elyth-se.png](../src/assets/heroes/elfe/elyth-se.png) et [elyth-nuit-se.png](../src/assets/heroes/elfe/elyth-nuit-se.png) | Jour : Frappe éclair · Bond du renard · Lames de belladone · Crépuscule · Esprit du renard. Nuit : Pas de velours · Lianes étrangleuses · Lames de belladone · Crépuscule · Esprit du renard | non (roux, vert, bleu nuit) |
| [Kumado](#kumado) (2ᵉ série) | Hexapoda | [kumado-se.png](../src/assets/heroes/hexapoda/kumado-se.png) | Éventail de scène · Trappe de scène · Mie · Jet corrosif · Nuage de punaise | oui |
| [Korso](#korso) (2ᵉ série) | Nain | [korso-se.png](../src/assets/heroes/nain/korso-se.png) | Pillage · Supplice de la planche · Abordage · Barre toute ! | non |
| [Amanda](#amanda) (2ᵉ série) | Nécro | [amanda-se.png](../src/assets/heroes/necro/amanda-se.png) | Mèche courte · Flamme témoin · Pluie de cire · Souffle retenu · Veillée funèbre | non (fond vert) |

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

## 11. Skara — Scribs, la chamane à coiffe d'ara <a id="skara"></a>

<img src="../src/assets/heroes/scribs/skara-se.png" alt="Skara" height="220">

Joindre : [skara-se.png](../src/assets/heroes/scribs/skara-se.png)

Découpe : `python3 scripts/skill-sheet.py <planche> scribs "skara:Pacte de sang" "skara:Cicatrisation" "skara:Parade de l'ara" "skara:Scarification" "skara:Poupée d'encre"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Skara, casting her five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Skara is a small, frail macaw shamaness, slightly hunched: a bone macaw-skull mask with a dark grey hooked beak and
narrow pale green eyes, a huge fan headdress of long red, yellow and blue macaw feathers, a very long red feather mane
falling down her back and trailing on the ground behind her, a necklace of bones and fangs, a small collar of red and
blue feathers, thin tan arms with spiral tattoos and rows of small red scar marks, a bone belt with a round medallion
set with a red gem and two parchment scrolls, a charcoal feather skirt with a long burgundy patterned front panel,
thin scaly bird legs with clawed feet. She holds a tall wooden staff wrapped in red cloth, topped with a grey stone
carved with a spiral, and in her other hand a thin bone stylus tipped with red ink. She never fights hand to hand:
everything she does is a rite cast from a distance. She stays scrawny in every frame, never muscular.

ROW 1, skill "Blood pact": the blood she spilled comes back as strength; a quiet rite of the staff.
1) Idle pose of the reference.
2) She lifts the bone stylus to the spiral stone of her staff and touches it with the red tip.
3) Peak: the spiral carved in the stone is filled with bright scarlet ink, three red drops rising upward from the
   stone, each one shaped like a small faceted heart; her head bowed, eyes closed.
4) The hearts shrinking into small red drops above the stone, the spiral fading back to grey.
5) Idle pose, one last red drop on the tip of the stylus.

ROW 2, skill "Cicatrization": she closes a wound from afar with a breath of pale green leaves.
1) Idle pose of the reference.
2) She plants the staff and brings her free hand, palm up, in front of her beak, the stylus tucked under her thumb.
3) Peak: she blows across her open palm toward the bottom-right; a short stream of five pale green faceted leaves
   and one small green cross leaves her palm.
4) The last two leaves drifting away from her palm, her hand lowering.
5) Idle pose, one small green leaf settling on her shoulder.

ROW 3, skill "Macaw display": she fans out her headdress in a blinding burst of color.
1) Idle pose of the reference.
2) She crouches and lowers her head, the headdress feathers folded tight together and pointing backward, the staff
   held close.
3) Peak: she springs upright, arms wide open, the headdress snapped fully open into a huge circular fan twice as
   wide as her body, red, yellow and blue; a ring of small loose feathers of the same three colors bursting outward
   around her head, bright yellow faceted flash shards between them.
4) The fan half closing, a few loose feathers falling around her.
5) Idle pose, two small feathers lying at her feet.

ROW 4, skill "Scarification": she carves the air with her stylus; the cut lands on a distant ally.
1) Idle pose of the reference.
2) She raises the bone stylus high above her head, the red tip pointing down, the staff planted; her eyes narrowed.
3) Peak: she slashes the stylus diagonally down toward the bottom-right; three parallel scarlet cut lines hang in
   the air in front of her like claw marks, four red drops flying off the tip of the stylus, the spiral of the
   staff stone filled with scarlet.
4) The three cut lines breaking into short red shards, the stylus held low at the end of the stroke.
5) Idle pose, one red drop falling from the stylus.

ROW 5, skill "Ink doll": she pricks a small cloth doll and an enemy far away feels it.
1) Idle pose of the reference.
2) She leans the staff in the crook of her arm and holds up a small stitched beige cloth doll in her free hand, the
   stylus raised in the other like a needle.
3) Peak: she stabs the stylus into the chest of the doll; three drops of dark charcoal ink and two red drops spurt
   from the doll, the doll's stitched limbs jerking outward.
4) She pulls the stylus out, one dark ink drop falling from the doll.
5) Idle pose, the doll hanging from her belt beside the scrolls.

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

## 12. Toa — Nalga, l'axolotl à la conque <a id="toa"></a>

<img src="../src/assets/heroes/nalga/toa-se.png" alt="Toa" height="220">

Joindre : [toa-se.png](../src/assets/heroes/nalga/toa-se.png)

Découpe : `python3 scripts/skill-sheet.py <planche> nalga "toa:Peau neuve" "toa:Barrière de corail" "toa:Remous" "toa:Chant de la conque" "toa:Marée de corail"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Toa, casting his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Toa is a small larval axolotl who never grew legs: a chubby upright upper body with two thin arms, and instead of
legs a long cream-white tail coiled under him, with a wavy coral, lavender and turquoise fin; no feet, he always
rests on his coiled tail. A big wide flat head with a broad friendly smile, two large round dark eyes, pale lilac
spots, and three feathery gills on each side fading from coral orange to lavender with turquoise tips. A necklace of
shells with one big pearl, a violet sash with ragged ends around the waist, a small net bag of coral twigs at the
hip. Under one arm an enormous spiral conch shell, cream and orange with a turquoise lip; in the other hand a tall
forked staff of red coral. He stays small, soft and cheerful in every frame.

ROW 1, skill "New skin": the axolotl heals himself by growing a fresh skin.
1) Idle pose of the reference.
2) He curls up a little, hugging the conch, eyes closed, his gills folding down.
3) Peak: a thin pale cream shell of old skin cracks open around his shoulders and tail into large faceted flakes
   that lift away from him; his body underneath is brighter; two small green crosses beside his head.
4) The last flakes falling at the base of his tail, his gills spreading back out.
5) Idle pose, one small pale flake lying beside his tail.

ROW 2, skill "Coral barrier": he plants his staff and coral grows out of the ground beside him.
1) Idle pose of the reference.
2) He raises the coral staff straight up with one hand, looking down at the ground in front of him.
3) Peak: he drives the foot of the staff into the ground; right beside him, on the bottom-right, a low bush of
   three red-orange coral branches with turquoise tips bursts up from the ground, small sand shards flying.
4) The coral bush at full size, as tall as his waist, a few sand shards settling at its base.
5) Idle pose, the small coral bush standing still beside him.

ROW 3, skill "Backwash": a short hard blast from the conch that shoves an enemy away.
1) Idle pose of the reference.
2) He tucks the staff in the crook of his arm and lifts the conch to his mouth with both hands, cheeks puffing.
3) Peak: he blows hard; a thick curling wave of turquoise and white water shoots out of the wide mouth of the
   conch toward the bottom-right, his gills blown backward, his tail braced.
4) The wave breaking into a few faceted droplets in front of the conch.
5) Idle pose, one droplet hanging from the lip of the conch.

ROW 4, skill "Song of the conch": a long calm call that shields and cleanses his allies.
1) Idle pose of the reference.
2) He closes his eyes and raises the conch high, its wide mouth turned toward the sky.
3) Peak: he blows a long note; three flat turquoise ring shapes of growing size rise from the mouth of the conch,
   a small round pale shield shape inside the largest ring; all six gills fully spread.
4) The rings thinning into short arcs above him, the conch coming down.
5) Idle pose, one small turquoise arc fading above the conch.

ROW 5, skill "Coral tide": he calls the tide and every coral bursts.
1) Idle pose of the reference.
2) He lifts the coral staff high above his head with both hands, the conch hanging from his sash, the tip of the
   staff turning bright red-orange.
3) Peak: he slams the staff down; the forked tip of the staff bursts into a crown of sharp red-orange coral shards
   flying outward, mixed with four small green crosses, a ring of white foam splashing around the base of his tail.
4) The shards and crosses falling around him, the foam ring thinning.
5) Idle pose, two small coral shards on the ground beside his tail.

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

## 13. Elyth — Elfe, l'esprit du renard, deux planches <a id="elyth"></a>

Deux planches de 25 images, une par face. « Crépuscule » est sur les deux : sur la planche de jour il passe du jour à
la nuit, sur celle de nuit de la nuit au jour (ses deux dernières images sont donc dans les couleurs de l'autre face).

### 13.1 Planche de jour

Joindre : [elyth-se.png](../src/assets/heroes/elfe/elyth-se.png)

Découpe : `python3 scripts/skill-sheet.py <planche> elfe "elyth:Frappe éclair" "elyth:Bond du renard" "elyth:Lames de belladone" "elyth:Crépuscule" "elyth:Esprit du renard"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Elyth, casting five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Elyth, the fox spirit, an elven assassin who moves low on all fours: a carved wooden mask shaped like a fox muzzle with two tall pointed ears and a leaf-shaped gem on the forehead, a thick mane of fox fur with pale tips, a big bushy fox tail with a white tip, spiral-carved bark shoulder guards and bracers, a cream sash, clawed hands and feet, a huge cloak of large overlapping leaves, and two long living vines growing from his back, each one coiled around the handle of a leaf-shaped dagger. Day colors: cloak of fresh green, golden yellow and red leaves, vivid red-orange fur, golden amber eyes, gem and dagger blades, olive green vines. He always stays low on all fours; the two vines always stay attached to his back.

ROW 1, skill "Lightning strike": one very fast stab.
1) Idle pose of the reference.
2) He coils one vine back like a spring, its amber dagger pointing forward beside his head.
3) Peak: the vine snaps straight out toward the bottom-right, the amber dagger at full reach, a short jagged
   yellow lightning-shaped trail behind the blade.
4) The vine recoiling, two small yellow shards where the blade was.
5) Idle pose.

ROW 2, skill "Fox leap": he pounces on an enemy.
1) Idle pose of the reference.
2) He crouches very low, haunches raised, tail high, both vines swept back.
3) Peak: he is in mid-air, body stretched out toward the bottom-right, front claws forward, the cloak streaming
   behind, both vines trailing with their daggers pointing ahead, four golden leaves flying off the cloak.
4) He lands on his front paws, both daggers stabbing down in front of him, the cloak still lifted.
5) Idle pose, two golden leaves settling beside him.

ROW 3, skill "Belladonna blades": his blades drip poison.
1) Idle pose of the reference.
2) Both vines bring their daggers together in front of his mask, points up.
3) Peak: both amber blades are coated in bright green, three green drops falling from each point, two small dark
   berries on the vines near the handles.
4) The vines spreading the daggers apart again, one green drop falling from each.
5) Idle pose, the dagger blades keeping a green edge.

ROW 4, skill "Dusk": he turns from his day face to his night face.
1) Idle pose of the reference, day colors.
2) He pulls the cloak closed around him, the vines curling in; the lower leaves of the cloak have turned dark blue.
3) Peak: half changed: he is crouched and wrapped, the left half of the cloak still green and gold, the right half
   midnight blue and teal, one eye amber and one eye bright green, a ring of loose golden and dark blue leaves
   swirling around him.
4) Fully in night colors: midnight blue, dark green and teal cloak pulled closed, dark rust fur, bright green
   eyes, gem and dagger blades, deep green vines, three dark leaves still falling.
5) Still, crouched and wrapped, in full night colors.

ROW 5, skill "Spirit of the fox, daybreak": the day face wakes.
1) Idle pose of the reference.
2) He lifts his head, the tail rising, the cloak starting to open.
3) Peak: he stands tall on straight front legs, head high, the cloak thrown wide open, both vines raised, six
   golden leaves bursting upward from the cloak and a small flat golden sun disc shape above his head.
4) He lowers himself again, three golden leaves drifting down.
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
```

### 13.2 Planche de nuit

Joindre : [elyth-nuit-se.png](../src/assets/heroes/elfe/elyth-nuit-se.png)

Découpe : `python3 scripts/skill-sheet.py <planche> elfe "elyth-nuit:Pas de velours" "elyth-nuit:Lianes étrangleuses" "elyth-nuit:Lames de belladone" "elyth-nuit:Crépuscule" "elyth-nuit:Esprit du renard"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Elyth, casting five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Elyth, the fox spirit, an elven assassin who moves low on all fours: a carved wooden mask shaped like a fox muzzle with two tall pointed ears and a leaf-shaped gem on the forehead, a thick mane of fox fur with pale tips, a big bushy fox tail with a white tip, spiral-carved bark shoulder guards and bracers, a cream sash, clawed hands and feet, a huge cloak of large overlapping leaves, and two long living vines growing from his back, each one coiled around the handle of a leaf-shaped dagger. Night colors: cloak of midnight blue, dark green and teal leaves, dark rust-red fur with grey-white tips, bright spectral green eyes, gem and dagger blades, deep green vines. He always stays low on all fours; the two vines always stay attached to his back.

ROW 1, skill "Velvet steps": he vanishes.
1) Idle pose of the reference.
2) He pulls the cloak fully closed over his head, only the green eyes showing.
3) Peak: his body is breaking apart into a swirl of dark blue and teal leaves: only the mask, the front paws and
   the two green daggers are still solid.
4) Almost gone: a loose cloud of a dozen dark leaves in his shape, two green eye slits in the middle.
5) Only five dark leaves drifting and the two green eye slits.

ROW 2, skill "Strangling vines": his vines seize a distant enemy.
1) Idle pose of the reference.
2) Both vines rear up high above him like snakes about to strike, daggers pointing forward.
3) Peak: both vines shoot far out toward the bottom-right, twice their usual length, twisting around each other,
   the two green daggers at the end, small sharp thorns standing along the vines.
4) The vines pulled tight and coiled into three rings at their far end, three green drops falling from the rings.
5) Idle pose, the vines back at his sides.

ROW 3, skill "Belladonna blades": his blades drip poison.
1) Idle pose of the reference.
2) Both vines bring their daggers together in front of his mask, points up.
3) Peak: both green blades shine brighter, three green drops falling from each point, two small dark berries on
   the vines near the handles.
4) The vines spreading the daggers apart again, one green drop falling from each.
5) Idle pose.

ROW 4, skill "Dusk": he turns from his night face to his day face.
1) Idle pose of the reference, night colors.
2) He starts to rise, the cloak opening; the upper leaves of the cloak have turned golden yellow.
3) Peak: half changed: the left half of the cloak still midnight blue and teal, the right half fresh green and
   gold, one eye bright green and one eye amber, a ring of loose dark blue and golden leaves swirling around him.
4) Fully in day colors: fresh green, golden yellow and red cloak thrown open, vivid red-orange fur, golden amber
   eyes, gem and dagger blades, olive green vines, three golden leaves still falling.
5) Still, low on all fours with the cloak open and the tail high, in full day colors.

ROW 5, skill "Spirit of the fox, nightfall": the night face settles.
1) Idle pose of the reference.
2) He lowers his head, the tail wrapping around his legs.
3) Peak: he is curled tight under the closed cloak, both vines arched over him like a cage, six dark blue leaves
   falling around him and a small flat pale crescent moon shape above his head.
4) The vines lowering, three dark leaves settling on the ground.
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
```

## 14. Kumado — Hexapoda, la punaise kabuki <a id="kumado"></a>

<img src="../src/assets/heroes/hexapoda/kumado-se.png" alt="Kumado" height="220">

Joindre : [kumado-se.png](../src/assets/heroes/hexapoda/kumado-se.png)

Découpe : `python3 scripts/skill-sheet.py <planche> hexapoda "kumado:Éventail de scène" "kumado:Trappe de scène" "kumado:Mie" "kumado:Jet corrosif" "kumado:Nuage de punaise"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Kumado, casting his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Kumado, an upright stink bug kabuki actor, an insect and not a human: a small white mask-like head with two big round amber compound eyes and a long pointed brown beak, two long segmented antennae, a black lacquered wig with two side buns and a small topknot; a huge olive green shield-shaped shell on his back edged with amber, two stiff square shoulder plates each with an amber fan crest, a pale cream segmented belly, a cream sash with three small vials of green liquid; thin brown segmented insect arms and legs with clawed feet on wooden geta sandals; two glass tanks of bright acid green liquid on his back linked by a ribbed brown hose to a long wooden hand pump lance with brass rings and a golden dragon-head nozzle; an open cream folding fan with an amber sun disc in one upper hand.
He is heavy, slow and theatrical in every frame. Outside the frames that say otherwise, there is no flame at the
nozzle of the pump lance.

ROW 1, skill "Stage fan": he hides behind his fan to dodge.
1) Idle pose of the reference.
2) He lifts the open fan in front of his head with a flourish, turning his shoulder forward.
3) Peak: crouched behind the wide open fan held like a shield in front of his head and chest, only his amber eyes
   and antennae showing above it; three short pale arcs curve around the edge of the fan.
4) He peeks out from the side of the fan, the arcs thinning.
5) Idle pose, the fan back beside his head.

ROW 2, skill "Stage trapdoor": he drops through a trapdoor in the stage and is gone.
1) Idle pose of the reference.
2) He snaps the fan shut and bows low; a square wooden trapdoor of dark planks opens flat on the ground right under
   his feet.
3) Peak: he has sunk into the trapdoor up to the chest, the shell and tanks half hidden, the closed fan raised
   in a farewell salute, antennae straight up.
4) Only the two antennae and the tip of the fan still stick out of the trapdoor, one small plank shard flying.
5) The trapdoor closed flat on the ground, nobody there, one sandal print beside it.

ROW 3, skill "Mie": the frozen kabuki pose that stuns an enemy.
1) Idle pose of the reference.
2) He swings the pump lance upright against his shoulder and sweeps the closed fan down across his body, knees
   bending.
3) Peak, the frozen pose: legs wide apart and deeply bent, the pump lance planted upright on the ground like a
   staff, the fan snapped fully open high above his head, head tilted sharply to one side with the beak pointing
   down; four short stiff amber shock bars radiate from his mask toward the bottom-right.
4) He holds the pose, the shock bars thinning to two.
5) Idle pose of the reference.

ROW 4, skill "Corrosive jet": one long aimed chemical shot.
1) Idle pose of the reference.
2) He shoulders the pump lance, aims it toward the bottom-right and pulls the pump handle fully out, the liquid in
   the tanks bubbling.
3) Peak: he rams the pump handle in; a long straight jet shoots from the dragon nozzle toward the bottom-right, acid
   green with a core of orange flame, a few faceted green droplets around it; he leans back from the recoil.
4) The jet breaking into green droplets and two small orange flames near the nozzle, the level in the tanks lower.
5) Idle pose, one green drop hanging from the dragon's mouth.

ROW 5, skill "Stink bug cloud": he empties both tanks in one long burning cloud.
1) Idle pose of the reference.
2) He plants his feet wide, lowers the pump lance to his hip and pumps hard, the tanks shaking, the fan clamped
   over his beak like a mask.
3) Peak: a thick rolling cloud of acid green gas made of big faceted lumps pours from the dragon nozzle toward the
   bottom-right, with four orange flames inside it; both tanks nearly empty.
4) The cloud thinning into a few green lumps and two small flames in front of the nozzle, the tanks empty.
5) Idle pose, the tanks empty, one thin green wisp shape above the nozzle.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, smoke puff, rune or wind ribbon is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under the
feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects (the chemical is acid green, the flames orange); the parts of the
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

## 15. Korso — Nain, le corsaire <a id="korso"></a>

<img src="../src/assets/heroes/nain/korso-se.png" alt="Korso" height="220">

Joindre : [korso-se.png](../src/assets/heroes/nain/korso-se.png)

Découpe : `python3 scripts/skill-sheet.py <planche> nain "korso:Pillage" "korso:Supplice de la planche" "korso:Abordage" "korso:Barre toute !"`

```text
Skill animation sheet for a fantasy tactics video game: one single character, Korso, casting his four skills, one
skill per row, five frames per skill, 20 figures in total. The attached image is the exact reference for the character
in every frame.

Korso, a stout dwarf corsair: a huge white beard in chunky shards with three gold-ringed braids, a big white moustache, a black eyepatch, a wide grin; a large brown tricorn hat with a black feather and a gold rune coin; a sleeveless olive green corsair coat over a sand tunic printed with a skull, a brown chest strap, a wide belt with a big square steel buckle, a gold rune medallion and a leather pouch; bare upper arms each with a dark skull tattoo; long brown leather gauntlets; a wide boarding sabre with a gold guard in his right hand, a flintlock pistol in his left hand; a small turquoise parakeet on his shoulder; brown ankle boots with gold buckles. No hook, no wooden leg.
He is stout, quick on his feet and boastful in every frame; the parakeet stays with him in all 20 frames.

ROW 1, skill "Plunder": he steals an ability like a piece of loot.
1) Idle pose of the reference.
2) He tucks the pistol into his belt and reaches his open gloved left hand forward toward the bottom-right, leaning
   in with a greedy grin, the parakeet stretching its neck the same way.
3) Peak: his fist closes on a big faceted golden star snatched out of the air in front of him, four short gold
   sparks around it, the sabre held back behind him.
4) He pulls the golden star back against his chest, looking at it with his one eye, two sparks left.
5) Idle pose, the pistol back in his hand, one small gold spark above his belt pouch.

ROW 2, skill "Walking the plank": the point of his sabre forces an enemy backward.
1) Idle pose of the reference.
2) He lowers the pistol and levels the sabre straight out toward the bottom-right at chest height, front foot
   stepping forward.
3) Peak: a long straight lunge, the sabre arm fully extended, the point of the blade far forward with a short pale
   cream thrust line at its tip; a short wooden plank lies flat on the ground under his front foot.
4) He takes one more stamping step along the plank, the sabre still levelled, the parakeet squawking with open beak.
5) Idle pose, the plank gone.

ROW 3, skill "Boarding": he leaps onto an enemy and strikes.
1) Idle pose of the reference.
2) He crouches low, sabre pulled back over his shoulder, coat tails lifting, the parakeet taking off.
3) Peak: he is in the air, both boots off the ground, flying toward the bottom-right, the sabre raised high in both
   hands, the coat spread behind him, the parakeet flying just above his hat.
4) He lands in a deep lunge, the sabre slashed all the way down in front of him with one wide pale cream crescent
   following the blade.
5) Idle pose, back on the ground line, the parakeet landing on his shoulder.

ROW 4, skill "Hard over!": he spins the ship's wheel and throws everyone around him back.
1) Idle pose of the reference.
2) He tucks the sabre and the pistol into his belt and grips with both gloved hands a big wooden ship's wheel with gold
   fittings standing upright in front of him.
3) Peak: he heaves the wheel around with his whole body, the wheel blurred into a faceted disc of wooden spokes, three
   curved pale cream shock arcs bursting outward on both sides of him, his coat and beard whipped sideways.
4) The wheel slowing, one shock arc left, he leans back laughing, the parakeet clinging to his hat.
5) Idle pose of the reference, sabre and pistol back in his hands, the wheel gone.

Rules. It must be exactly the same character in all 20 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, smoke puff, rune or wind ribbon is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under the
feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects (the loot glows gold, the sabre trails are pale cream, the water is teal); the parts of the
character's own outfit that have these colors stay as in the reference.

Layout: a strict grid of 4 rows and 5 columns of equal cells. Image format: landscape with a 4:3 aspect ratio, highest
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

## 16. Amanda — Nécro, la vampire tireuse d'élite <a id="amanda"></a>

<img src="../src/assets/heroes/necro/amanda-se.png" alt="Amanda" height="220">

Joindre : [amanda-se.png](../src/assets/heroes/necro/amanda-se.png). **Fond vert** : envoie-moi la planche telle quelle.

Ordre des lignes : Mèche courte · Flamme témoin · Pluie de cire · Souffle retenu · Veillée funèbre.

```bash
python3 scripts/fond-vert.py <planche> <planche-bleu.png> --bleu
```

```bash
python3 scripts/skill-sheet.py --avec-rose <planche-bleu.png> necro "amanda:Mèche courte" "amanda:Flamme témoin" "amanda:Pluie de cire" "amanda:Souffle retenu" "amanda:Veillée funèbre"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Amanda, casting her five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Amanda, a slender vampire sharpshooter: ashen blue-grey skin; a huge pointed dark violet witch hat with a bent tip and two rows of brass cartridges around it, the brim hiding her eyes, which show only as two hot pink glints; a thin smile with two white fangs; very long wavy hair, bone white at the roots and hot pink at the tips; a long dark grey-green double-breasted trench coat with pewter buttons, a high collar and a brown belt with a brass buckle; black lace-up heeled ankle boots; a very long sniper rifle of brown wood and dark iron with a big brass scope, and a dripping bone-white candle fixed at the end of the barrel like a bayonet, burning with a hot pink flame and a ribbon of hot pink smoke.
She is a diva: every gesture is big, graceful and theatrical, a little coquettish, never stiff; her long hair and the long skirt of her coat always swirl and fan out with the movement.

ROW 1, skill "Short wick": she steps back out of reach.
1) Idle pose of the reference.
2) She blows on the candle with pursed lips; the pink flame bends and a big curl of hot pink smoke rolls out in front of her.
3) Peak: she spins backward on her heels in a pirouette, the coat skirt opened wide like a flower, the rifle held high above her head, her hair wrapped around her in a pink and white spiral, a ring of faceted pink smoke left where she stood.
4) She lands one step back on the tips of her boots, one hand holding her hat, the smoke ring breaking into three small pink puffs.
5) Idle pose, one small pink smoke puff at her feet.

ROW 2, skill "Tell-tale flame": she lights an enemy like a candle so everyone can find him.
1) Idle pose of the reference.
2) She dips two fingers into the candle flame and lifts a small hot pink flame on her fingertips, admiring it, hip tilted.
3) Peak: she blows the flame off her fingertips like a kiss toward the bottom-right, a tall hot pink flame with a white heart flying away from her hand, four small pink sparks around it, the brim lifted on a fanged smile.
4) She wiggles her fingers in a little goodbye wave, two pink sparks left in the air.
5) Idle pose of the reference.

ROW 3, skill "Wax rain": she calls down a rain of burning candles.
1) Idle pose of the reference.
2) She plants the rifle butt on the ground like a staff and raises her free arm to the sky, head thrown back, hair lifting upward.
3) Peak: arms wide open, head back, laughing with her fangs out, while five bone-white candles with hot pink flames fall upside down around her, long strings of melted wax stretching from them, three fat wax drops splashing at her feet.
4) She twirls once under the last two falling candles, the coat skirt flared, a white wax puddle shape on the ground in front of her.
5) Idle pose, two wax drops and one small pink flame left on the ground.

ROW 4, skill "Held breath": the perfect, patient shot.
1) Idle pose of the reference.
2) She drops gracefully to one knee, the coat skirt spread around her in a circle, rifle raised to her shoulder, eye to the brass scope, completely still; the candle flame stands perfectly straight.
3) Peak: the shot; a long thin straight hot pink streak leaves the muzzle toward the bottom-right, the candle flame blown flat, a faceted ring of pale pink smoke around the barrel, her hair thrown back.
4) She lifts her cheek from the stock and blows the smoke off the end of the barrel with a pout, one pink smoke curl rising.
5) Idle pose of the reference.

ROW 5, skill "Funeral wake": the vampire's shot, and she drinks.
1) Idle pose of the reference.
2) She licks one fang, lifts the rifle one-handed with her arm stretched out toward the bottom-right, the other hand on her hip, the candle flame growing tall and heart-shaped.
3) Peak: the shot; a thick hot pink bolt with a white core leaves the muzzle, six small pink heart-shaped sparks bursting around it, her hair and coat blown back, her two eyes glowing as two big pink glints under the brim.
4) She pulls the rifle back against her and catches on her fingertips a ribbon of pink that flows back from the bottom-right to her mouth, eyes closed with delight, three hearts left.
5) Idle pose, one small pink heart above her shoulder.

Rules. It must be exactly the same character in all 25 frames: same face, same body proportions, same outfit, same
colors, same weapon and accessories as the attached reference image, nothing added, nothing removed. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every flame, spark, wave, smoke puff, rune or wind ribbon is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under the
feet) and never reach into another cell. The effects are hot pink (#FF3D9A), pale pink and bone-white wax; never use green in the effects.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty green gaps between the columns and a wide empty green band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames, and within a row the
five frames rest on the same invisible horizontal ground line, the feet at the same height in all five; a character
who leaps comes back down to that line in frame 5. Size the character so that its standing frames fill most of the
height of a row. Every figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid pure green (#00FF00) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Après les images

Envoie-moi chaque planche en disant de quel héros il s'agit : je la découpe, je cale les 25 images et je les branche
sur les compétences du jeu.
