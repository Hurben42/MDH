# Animations manquantes : le top 20 du rapport de méta

Inventaire au 11 décembre 2026. **Les dix nouveaux héros** ont tout, sauf la **course** et la **marche** : leur prompt
est en fin de document (Ymir, Ernest, Hotaru et la marche de Tavaké sont dans les planches de faction). **Les anciens héros** animent en général 2 ou 3 compétences sur 4 ou 5. Ce document anime les
compétences qui manquent aux **20 héros les mieux classés** du [rapport de méta](rapport-meta.md) (Blac, déjà complet,
n'y figure pas) : **40 lignes en 10 planches**, une par faction.

| Rang | Héros | Force | Compétences sans animation |
| --- | --- | --- | --- |
| 1 | Malfuri | +2,2 | Don de mère nature, Griffure infectée |
| 2 | Philipp | +1,6 | Âme en paix, Dard spectral |
| 3 | Ulf | +1,5 | Un-deux, Poings glacés |
| 4 | Gramdah | +1,4 | À bout de souffle, Illumination, Purificateur |
| 5 | Sono | +1,3 | Poudre d'écailles, Lanterne |
| 6 | Baldur | +1,2 | Tir frénétique, Visée ajustée, Brume |
| 7 | Kaliana | +1,0 | Totem ancestral, Afflux de mana |
| 8 | Aata | +0,8 | Souffre douleur, Tranchoir courroucé |
| 9 | Herni | +0,7 | Grognement, Hachoir |
| 10 | Berim | +0,7 | Rage au ventre, Coup de tête, Jeu de jambe |
| 11 | Brakkar | +0,6 | Couverture émaillée, Regain |
| 12 | Trakna | +0,5 | Oeil du dragon |
| 13 | Vanatü | +0,5 | Carapace de récif, Force des marées, Pluie battante |
| 14 | Kalha | +0,2 | Crevasse de lave |
| 15 | Thorak | +0,2 | Allonge, Double tranchant |
| 16 | Muryn | +0,2 | Défense renforcée, Assaut, Détermination sanglante |
| 17 | Kujom | +0,2 | Bec et ongle, Migration |
| 18 | Sukel | +0,1 | Gribouillage, Piqure |
| 19 | Blac | +0,1 | — (complet) |
| 20 | Flink | 0,0 | Souffle de bannissement |

Laissées de côté : les passifs communs à toute une faction (**Aura protectrice** des Drakko, **Regain victorieux**
des Nalga), qui méritent un effet partagé plutôt qu'une ligne par héros.

Méthode : comme les planches A et B de [prompts-animations-competences.md](prompts-animations-competences.md). Joindre
la planche de référence de la faction, coller le prompt, format 3:2. Le nombre de lignes varie d'une planche à l'autre
(de 1 à 6). Les compétences passives ont un petit geste qui montre l'effet.

Ailleurs, sans planche ici : les animations de **sélection** des anciens héros sont dans
[prompts-animations-selection.md](prompts-animations-selection.md), leurs **courses et marches** dans
[prompts-animations-course.md](prompts-animations-course.md) (Scribs, Nalga, Dévian, Nécro, Hexapoda encore à générer).

---

## Elfes — Malfuri (2 lignes)

Joindre : `docs/references-animations/elfe.png`

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> elfe "malfuri:Don de mère nature" "malfuri:Griffure infectée"`

```text
Skill animation sheet for a fantasy tactics video game: 2 rows, one skill per row, five frames per skill, 10 figures
in total. The attached board shows the five characters of the faction, numbered from left to right; use it as the
exact reference for every row, and only draw the characters named below.

All five are forest beings made of fur, leaves, bark and vines.

ROW 1, Malfuri (character 1, huge bear druid, cream fur with moss and leaves, bear skull face, green crystal claws),
skill "Gift of mother nature": the forest heals him a little after each of his turns.
1) Idle pose of the reference.
2) He plants his staff or paws on the ground and closes his eyes; small green leaves start to swirl up from the ground
   around his feet.
3) Peak: a ring of fresh green leaves and small white blossoms spirals around his whole body from feet to head, a few
   short green vines curling up his legs, his face calm and content.
4) The leaves settling on his shoulders and falling, the vines sinking back.
5) Idle pose, two leaves at his feet.

ROW 2, Malfuri (character 1, huge bear druid, cream fur with moss and leaves, bear skull face, green crystal claws),
skill "Infected scratch": a vicious claw swipe that makes the wound bleed.
1) Idle pose of the reference.
2) He rears up and raises one huge clawed paw high over his shoulder, the claws spread, snarling.
3) Peak: he rakes the paw down toward the bottom-right; three long jagged dark red claw trails cut through the air in
   front of him, a few dark red drops flying, dark green sickly spots on the claws.
4) The paw low, the trails breaking into red shards.
5) Idle pose, one red drop falling from a claw.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference on the attached board,
nothing added, nothing removed, and no item borrowed from another row. Same art style as the references: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, wave, smoke puff, rune or
spirit is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under
the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the purple
parts that belong to a character's own outfit stay as in the reference.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one character casting one skill; the five columns are the five moments of the same
animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture and
the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, a tail, a spark or a puff of smoke. Within a row, the five frames
are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet (or
tail, or base) at the same height in all five; a character who leaps comes back down to that line in frame 5. Each
row has its own scale: size each character so that its standing frames fill most of the height of its row. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all frames: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Nécro — Herni, Philipp (4 lignes)

Joindre : `docs/references-animations/necro.png`

Découpe : `python3 scripts/skill-sheet.py <planche> necro "herni:Grognement" "herni:Hachoir" "philipp:Âme en paix" "philipp:Dard spectral"`

```text
Skill animation sheet for a fantasy tactics video game: 4 rows, one skill per row, five frames per skill, 20 figures
in total. The attached board shows the five characters of the faction, numbered from left to right; use it as the
exact reference for every row, and only draw the characters named below.

All five are undead; their magic is cyan-teal ectoplasm, never purple.

ROW 1, Herni (character 2, bloated zombie with a gaping belly full of spectral teal arms, cleaver, chain with a hook),
skill "Growl": after a melee blow, he growls and hardens his guard.
1) Idle pose of the reference.
2) He hunches forward, shoulders up, his gaping belly mouth opening.
3) Peak: he roars toward the bottom-right with both his mouth and his belly mouth wide open, a short cone of cyan-teal
   ectoplasm breath, his arms raised in a guard in front of his chest.
4) The breath fading into a few teal wisps, the guard still up.
5) Idle pose.

ROW 2, Herni (character 2, bloated zombie with a gaping belly full of spectral teal arms, cleaver, chain with a hook),
skill "Cleaver": he sharpens his cleaver for a crushing next blow.
1) Idle pose of the reference.
2) He lifts his rusty cleaver and scrapes its edge along his chain or forearm, small orange sparks flying.
3) Peak: cleaver raised high over his head with both hands, its edge lit with a jagged cyan-teal ectoplasm glow, a
   ring of teal sparks around the blade.
4) The cleaver lowered to his shoulder, a few teal sparks dying on the edge.
5) Idle pose, a last spark on the blade.

ROW 3, Philipp (character 4, robed specter with a pale mask and a flaming teal ghost head, gloved hands, potions),
skill "Soul at peace": nothing touches his soul; he mends at the start of each of his turns.
1) Idle pose of the reference.
2) He folds his hands in front of his chest and bows his head; his robe stops moving.
3) Peak: a calm ring of flat cyan-teal ectoplasm circles around him at waist height, two small teal wisps rising from
   his hands, broken black chains falling off him.
4) The ring thinning, the chain shards on the ground.
5) Idle pose, one small teal wisp above his head.

ROW 4, Philipp (character 4, robed specter with a pale mask and a flaming teal ghost head, gloved hands, potions),
skill "Spectral sting": he shoots a spectral needle that can pin the target in place.
1) Idle pose of the reference.
2) He draws one pale hand back beside his face; a long thin cyan-teal needle forms between two fingers.
3) Peak: he flicks the hand toward the bottom-right; the teal needle flies off his fingers, leaving a short straight
   trail of three small teal shards.
4) His hand still stretched, a teal wisp curling at his fingertips.
5) Idle pose.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference on the attached board,
nothing added, nothing removed, and no item borrowed from another row. Same art style as the references: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, wave, smoke puff, rune or
spirit is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under
the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the purple
parts that belong to a character's own outfit stay as in the reference.

Layout: a strict grid of 4 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one character casting one skill; the five columns are the five moments of the same
animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture and
the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, a tail, a spark or a puff of smoke. Within a row, the five frames
are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet (or
tail, or base) at the same height in all five; a character who leaps comes back down to that line in frame 5. Each
row has its own scale: size each character so that its standing frames fill most of the height of its row. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all frames: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Dévian — Ulf (2 lignes)

Joindre : `docs/references-animations/devian.png`

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> devian "ulf:Un-deux" "ulf:Poings glacés"`

```text
Skill animation sheet for a fantasy tactics video game: 2 rows, one skill per row, five frames per skill, 10 figures
in total. The attached board shows the five characters of the faction, numbered from left to right; use it as the
exact reference for every row, and only draw the characters named below.

All five are warriors of the frozen North, with fur, iron and ice.

ROW 1, Ulf (character 4, grey werewolf with an ox skull pauldron, icy fists, a monocle and a pocket watch), skill
"One-two": right after a spell, he follows with a fierce fist combo.
1) Idle pose of the reference.
2) He drops into a boxer stance, both fists raised, the ox skull lowered.
3) Peak: a straight left jab thrown toward the bottom-right, the right fist pulled back for the follow-up, a small
   white star-shaped impact in front of the jab, two pale blue frost shards flying.
4) The right hook thrown, a second small white impact, the left fist back to his guard.
5) Idle pose, shaking his fists.

ROW 2, Ulf (character 4, grey werewolf with an ox skull pauldron, icy fists, a monocle and a pocket watch), skill
"Frozen fists": he hurls fists of ice that freeze and blind the enemy.
1) Idle pose of the reference.
2) He brings both fists together in front of his chest; jagged pale blue ice covers them.
3) Peak: he punches both fists forward toward the bottom-right; two big faceted ice fists shoot off his hands like
   projectiles, white frost shards and snow bursting around them.
4) His arms still stretched, frost shards falling from his bare fists.
5) Idle pose, a little frost on his knuckles.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference on the attached board,
nothing added, nothing removed, and no item borrowed from another row. Same art style as the references: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, wave, smoke puff, rune or
spirit is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under
the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the purple
parts that belong to a character's own outfit stay as in the reference.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one character casting one skill; the five columns are the five moments of the same
animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture and
the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, a tail, a spark or a puff of smoke. Within a row, the five frames
are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet (or
tail, or base) at the same height in all five; a character who leaps comes back down to that line in frame 5. Each
row has its own scale: size each character so that its standing frames fill most of the height of its row. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all frames: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Kawap — Gramdah, Kaliana (5 lignes)

Joindre : `docs/references-animations/kawap.png`

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> kawap "gramdah:À bout de souffle" "gramdah:Illumination" "gramdah:Purificateur" "kaliana:Totem ancestral" "kaliana:Afflux de mana"`

```text
Skill animation sheet for a fantasy tactics video game: 5 rows, one skill per row, five frames per skill, 25 figures
in total. The attached board shows the five characters of the faction, numbered from left to right; use it as the
exact reference for every row, and only draw the characters named below.

All five are sandy yellow reptiles with turquoise markings; their tails stay coiled close to the body so they never
touch the next cell.

ROW 1, Gramdah (character 1, hunched old cobra witch, bundle of skulls and horns on her back, crooked staff with brass
bells), skill "Out of breath": she drains the breath and energy out of an enemy.
1) Idle pose of the reference.
2) She raises her staff and opens her clawed free hand toward the bottom-right.
3) Peak: she closes her fist and pulls it back toward her chest; a ribbon of turquoise wind and three small golden
   sparks are pulled in from the bottom-right toward her fist.
4) The ribbon swallowed into her fist, a few sparks left.
5) Idle pose.

ROW 2, Gramdah (character 1, hunched old cobra witch, bundle of skulls and horns on her back, crooked staff with brass
bells), skill "Illumination": a blinding flash of sacred light.
1) Idle pose of the reference.
2) She lifts her staff high with both hands, its top lighting up pale gold.
3) Peak: the top of the staff bursts into a big flat star-shaped flash of white and pale gold light with long sharp
   rays, her free hand shielding her eyes.
4) The rays shrinking to a small golden star on the staff.
5) Idle pose, a last golden spark on the staff.

ROW 3, Gramdah (character 1, hunched old cobra witch, bundle of skulls and horns on her back, crooked staff with brass
bells), skill "Purifier": she washes an ally clean of every condition and heals him.
1) Idle pose of the reference.
2) She lifts her crooked staff; clear blue water starts to trickle from its top and over her clawed hand.
3) Peak: she sweeps the staff toward the bottom-right, a wide fan of clear blue and white faceted water drops and a
   turquoise wind ribbon flying from the staff.
4) The last drops falling, the staff still held out.
5) Idle pose, two blue drops at her feet.

ROW 4, Kaliana (character 2, slender cobra shaman, feather shoulder pads, turquoise gems, long purple skirt), skill
"Ancestral totem": the spirit of her totem pulls her out of the fight after an enemy strikes.
1) Idle pose of the reference.
2) She recoils, her arms raised in front of her face as if just struck; a small carved wooden totem pole appears
   behind her shoulder.
3) Peak: a big turquoise spirit snake rises from the totem behind her and wraps once around her waist, pulling her
   backward; she is leaning far back, feet sliding, a trail of turquoise wind ribbons.
4) The spirit snake fading back into the totem, she lands back on her feet.
5) Idle pose, the totem gone, one turquoise ribbon at her feet.

ROW 5, Kaliana (character 2, slender cobra shaman, feather shoulder pads, turquoise gems, long purple skirt), skill
"Mana surge": her damage spells burn harder.
1) Idle pose of the reference.
2) She spreads both hands; small flat orange and golden flames light up on her fingertips.
3) Peak: arms raised wide, a crown of jagged orange and golden faceted flames burns above her head and along both
   forearms, her eyes blazing.
4) The flames shrinking back into her fingertips.
5) Idle pose, a last small flame on one finger.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference on the attached board,
nothing added, nothing removed, and no item borrowed from another row. Same art style as the references: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, wave, smoke puff, rune or
spirit is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under
the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the purple
parts that belong to a character's own outfit stay as in the reference.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one character casting one skill; the five columns are the five moments of the same
animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture and
the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, a tail, a spark or a puff of smoke. Within a row, the five frames
are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet (or
tail, or base) at the same height in all five; a character who leaps comes back down to that line in frame 5. Each
row has its own scale: size each character so that its standing frames fill most of the height of its row. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all frames: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Hexapoda — Sono (2 lignes)

Joindre : `docs/references-animations/hexapoda.png`

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> hexapoda "sono:Poudre d'écailles" "sono:Lanterne"`

```text
Skill animation sheet for a fantasy tactics video game: 2 rows, one skill per row, five frames per skill, 10 figures
in total. The attached board shows the five characters of the faction, numbered from left to right; use it as the
exact reference for every row, and only draw the characters named below.

All five are insect samurai in brown, rust and amber colors.

ROW 1, Sono (character 5, moth mage with feathered antennae, amber wing cloak with eye patterns, staff with a paper
lantern), skill "Scale powder": when struck in melee, her wings release blinding golden scale powder.
1) Idle pose of the reference.
2) She flinches, folding her moth wings around her as if struck.
3) Peak: she snaps her wings wide open; a thick burst of small golden and cream faceted scale flakes bursts out of her
   wings all around her.
4) The flakes drifting down around her.
5) Idle pose, a few golden flakes on the ground.

ROW 2, Sono (character 5, moth mage with feathered antennae, amber wing cloak with eye patterns, staff with a paper
lantern), skill "Lantern": she lights her lantern to reach farther and cast stronger.
1) Idle pose of the reference.
2) She lifts a small round paper lantern or her staff, a small amber flame lighting inside.
3) Peak: the lantern held high, it shines with a big flat amber and white star, three long straight amber rays
   pointing toward the bottom-right, her antennae raised.
4) The rays shortening, the lantern glowing softly.
5) Idle pose, the lantern lowered.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference on the attached board,
nothing added, nothing removed, and no item borrowed from another row. Same art style as the references: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, wave, smoke puff, rune or
spirit is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under
the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the purple
parts that belong to a character's own outfit stay as in the reference.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one character casting one skill; the five columns are the five moments of the same
animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture and
the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, a tail, a spark or a puff of smoke. Within a row, the five frames
are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet (or
tail, or base) at the same height in all five; a character who leaps comes back down to that line in frame 5. Each
row has its own scale: size each character so that its standing frames fill most of the height of its row. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all frames: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Nains — Baldur, Thorak (5 lignes)

Joindre : `docs/references-animations/nain.png`

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> nain "baldur:Tir frénétique" "baldur:Visée ajustée" "baldur:Brume" "thorak:Allonge" "thorak:Double tranchant"`

```text
Skill animation sheet for a fantasy tactics video game: 5 rows, one skill per row, five frames per skill, 25 figures
in total. The attached board shows the five characters of the faction, numbered from left to right; use it as the
exact reference for every row, and only draw the characters named below.

All five are stout, broad dwarves; they keep their short, heavy proportions in every frame.

ROW 1, Baldur (character 2, round iron helmet with goggles, braided brown beard, big brass hand cannon, black bombs),
skill "Frenzied fire": explosive bullets.
1) Idle pose of the reference.
2) He slams a fat brass cartridge with a red tip into his brass hand cannon, grinning.
3) Peak: he fires toward the bottom-right; a big orange and yellow muzzle blast bursts from the barrel with small red
   and orange explosion sparks.
4) Recoil, the barrel up, a puff of grey smoke from the muzzle.
5) Idle pose, a thin smoke wisp from the barrel.

ROW 2, Baldur (character 2, round iron helmet with goggles, braided brown beard, big brass hand cannon, black bombs),
skill "Adjusted aim": he takes careful aim to fix a missed shot.
1) Idle pose of the reference.
2) He lowers his goggles over his eyes with one hand, the hand cannon on his shoulder.
3) Peak: he aims the hand cannon toward the bottom-right with both hands, one eye closed; a small golden crosshair
   ring floats in front of the muzzle and his goggle lens shines with a golden glint.
4) The crosshair shrinking, still aiming.
5) Idle pose, goggles back up on the helmet.

ROW 3, Baldur (character 2, round iron helmet with goggles, braided brown beard, big brass hand cannon, black bombs),
skill "Fog": he throws a smoke bomb that blinds an enemy.
1) Idle pose of the reference.
2) He pulls a round black iron smoke bomb with a lit fuse from his belt.
3) Peak: his arm whipped toward the bottom-right, the bomb leaving his hand, a thick puff of grey smoke already
   bursting from the fuse.
4) Follow-through, a grey smoke trail curling from his hand.
5) Idle pose, a small grey puff at his side.

ROW 4, Thorak (character 3, bare tattooed chest, huge orange braided beard, giant cleaver axe on the shoulder), skill
"Reach": he swings his axe wide to strike from farther away.
1) Idle pose of the reference.
2) He grips the haft of his huge axe at its very end with both hands and pulls it far back behind him.
3) Peak: he sweeps the axe in a huge flat arc toward the bottom-right, both arms fully stretched, a long pale crescent
   trail following the blade.
4) The axe at the end of the arc, the crescent fading.
5) Idle pose, axe on his shoulder.

ROW 5, Thorak (character 3, bare tattooed chest, huge orange braided beard, giant cleaver axe on the shoulder), skill
"Double edge": a vicious slash that leaves a bleeding wound.
1) Idle pose of the reference.
2) He raises the axe high over his shoulder, teeth bared.
3) Peak: he slashes down diagonally toward the bottom-right; two parallel dark red slash trails cut through the air in
   front of him, dark red drops flying.
4) The axe low, the trails breaking into red shards.
5) Idle pose, one red drop dripping from the blade.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference on the attached board,
nothing added, nothing removed, and no item borrowed from another row. Same art style as the references: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, wave, smoke puff, rune or
spirit is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under
the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the purple
parts that belong to a character's own outfit stay as in the reference.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one character casting one skill; the five columns are the five moments of the same
animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture and
the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, a tail, a spark or a puff of smoke. Within a row, the five frames
are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet (or
tail, or base) at the same height in all five; a character who leaps comes back down to that line in frame 5. Each
row has its own scale: size each character so that its standing frames fill most of the height of its row. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all frames: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Nalga — Aata, Vanatü (5 lignes)

Joindre : `docs/references-animations/nalga.png`

Découpe : `python3 scripts/skill-sheet.py <planche> nalga "aata:Souffre douleur" "aata:Tranchoir courroucé" "vanatu:Carapace de récif" "vanatu:Force des marées" "vanatu:Pluie battante"`

```text
Skill animation sheet for a fantasy tactics video game: 5 rows, one skill per row, five frames per skill, 25 figures
in total. The attached board shows the five characters of the faction, numbered from left to right; use it as the
exact reference for every row, and only draw the characters named below.

All five are sea creatures who move on their fish or serpent tail, never on legs.

ROW 1, Aata (character 1, old giant merman, green seaweed beard, iron crown with streaming white sea foam, trident),
skill "Whipping boy": he grabs an enemy and crushes it, pinning it in place.
1) Idle pose of the reference.
2) He reaches forward toward the bottom-right with his huge open hand, his tail coiling tighter under him.
3) Peak: his fist closes hard on empty air in front of him; a dark red star-shaped impact and a ring of green seaweed
   tendrils lashing around the fist, a few water drops flying.
4) He pulls the fist back to his chest, the seaweed falling.
5) Idle pose.

ROW 2, Aata (character 1, old giant merman, green seaweed beard, iron crown with streaming white sea foam, trident),
skill "Wrathful cleaver": a furious cleaving blow with his weapon.
1) Idle pose of the reference.
2) He raises his trident high above his head with both hands, rearing up on his tail.
3) Peak: he brings the trident crashing down toward the bottom-right; a big jagged white and dark teal crescent slash
   in front of him, a splash of white sea foam and water drops at the impact.
4) The trident low, the foam falling.
5) Idle pose.

ROW 3, Vanatü (character 5, hulking reef colossus covered in barnacles, coral antlers, seaweed hair, shark tail),
skill "Reef shell": his coral shell deflects arrows and bolts.
1) Idle pose of the reference.
2) He hunches and turns his coral-covered back and shoulder toward the bottom-right.
3) Peak: two broken arrows bounce off his coral shoulder with small white star-shaped impacts, coral shards and water
   drops flying.
4) The broken arrow pieces falling at his side.
5) Idle pose, two broken arrows on the ground.

ROW 4, Vanatü (character 5, hulking reef colossus covered in barnacles, coral antlers, seaweed hair, shark tail),
skill "Strength of the tides": the tide washes away the conditions that strike him.
1) Idle pose of the reference.
2) He spreads his arms; water starts to swirl up from under his tail.
3) Peak: a flat ring of white-crested dark teal water spins around him at waist height, washing away a few dark grey
   shards of chains and curses.
4) The wave sinking back around his tail.
5) Idle pose, a small puddle under him.

ROW 5, Vanatü (character 5, hulking reef colossus covered in barnacles, coral antlers, seaweed hair, shark tail),
skill "Pouring rain": he calls a pouring rain all around him.
1) Idle pose of the reference.
2) He raises both arms to the sky; a small dark grey storm cloud forms just above his head.
3) Peak: the dark grey cloud spread wide above him, heavy slanted pale blue rain streaks falling all around him down
   to the ground, splashes at the ground.
4) The cloud thinning, a few last drops.
5) Idle pose, small puddles at his sides.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference on the attached board,
nothing added, nothing removed, and no item borrowed from another row. Same art style as the references: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, wave, smoke puff, rune or
spirit is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under
the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the purple
parts that belong to a character's own outfit stay as in the reference.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one character casting one skill; the five columns are the five moments of the same
animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture and
the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, a tail, a spark or a puff of smoke. Within a row, the five frames
are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet (or
tail, or base) at the same height in all five; a character who leaps comes back down to that line in frame 5. Each
row has its own scale: size each character so that its standing frames fill most of the height of its row. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all frames: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Gnomes — Muryn, Berim (6 lignes)

Joindre : `docs/references-animations/gnome.png`

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> gnome "muryn:Défense renforcée" "muryn:Assaut" "muryn:Détermination sanglante" "berim:Rage au ventre" "berim:Coup de tête" "berim:Jeu de jambe"`

```text
Skill animation sheet for a fantasy tactics video game: 6 rows, one skill per row, five frames per skill, 30 figures
in total. The attached board shows the five characters of the faction, numbered from left to right; use it as the
exact reference for every row, and only draw the characters named below.

All five are small gnome engineers with long noses and brass and gunmetal gear; they keep their small size in every
frame.

ROW 1, Muryn (character 1, purple hat with a brass gear, white beard, blue monocle, heavy rifle-launcher with a blue
muzzle), skill "Reinforced defense": he forces an enemy to reroll a success.
1) Idle pose of the reference.
2) He raises his heavy rifle-launcher crosswise in front of him like a guard; its blue crystal lights up.
3) Peak: a round flat faceted shield of pale blue light opens in front of him from the blue crystal, ringed with small
   spinning brass gears, a white impact spark ringing off its face.
4) The light shield folding back into the crystal.
5) Idle pose.

ROW 2, Muryn (character 1, purple hat with a brass gear, white beard, blue monocle, heavy rifle-launcher with a blue
muzzle), skill "Assault": he charges, faster and harder.
1) Idle pose of the reference.
2) He crouches low, his boots hissing small white steam jets.
3) Peak: he dashes forward toward the bottom-right, leaning far forward, two white steam jets blasting from his heels,
   small orange heat sparks.
4) He skids to a stop, steam puffs around his feet.
5) Idle pose, a small steam wisp at his heels.

ROW 3, Muryn (character 1, purple hat with a brass gear, white beard, blue monocle, heavy rifle-launcher with a blue
muzzle), skill "Bloody determination": his shots hit much harder.
1) Idle pose of the reference.
2) He snaps a glowing orange round into his weapon, his goggles lighting up.
3) Peak: he fires toward the bottom-right; a big orange and dark red muzzle blast with jagged flame shards bursts from
   the barrel, the weapon recoiling.
4) A grey smoke puff from the barrel.
5) Idle pose.

ROW 4, Berim (character 2, taller half-gnome, iron helm, wooden shield carved like a stag head, chain with a grappling
hook), skill "Rage in the belly": his critical blows hit even harder.
1) Idle pose of the reference.
2) He clenches his fists and hunches, red veins appearing on his arms.
3) Peak: he roars, arms spread, jagged dark red and orange faceted rage flames bursting from his shoulders and fists.
4) The flames shrinking.
5) Idle pose, a last small flame on one fist.

ROW 5, Berim (character 2, taller half-gnome, iron helm, wooden shield carved like a stag head, chain with a grappling
hook), skill "Headbutt": a devastating headbutt that makes the enemy bleed.
1) Idle pose of the reference.
2) He leans far back, chest out, his iron helmet pulled back.
3) Peak: he slams his iron helmet forward toward the bottom-right; a big white and dark red star-shaped impact right
   in front of his helmet, red drops flying.
4) Coming back up, rubbing his helmet.
5) Idle pose.

ROW 6, Berim (character 2, taller half-gnome, iron helm, wooden shield carved like a stag head, chain with a grappling
hook), skill "Footwork": nimble footwork that makes him harder to hit.
1) Idle pose of the reference.
2) He starts bouncing lightly on the balls of his feet, fists raised.
3) Peak: a quick sidestep, his body leaning to dodge, two short white motion streaks behind him, dust puffs under his
   feet.
4) Bouncing back to center, fists up.
5) Idle pose.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference on the attached board,
nothing added, nothing removed, and no item borrowed from another row. Same art style as the references: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, wave, smoke puff, rune or
spirit is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under
the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the purple
parts that belong to a character's own outfit stay as in the reference.

Layout: a strict grid of 6 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one character casting one skill; the five columns are the five moments of the same
animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture and
the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, a tail, a spark or a puff of smoke. Within a row, the five frames
are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet (or
tail, or base) at the same height in all five; a character who leaps comes back down to that line in frame 5. Each
row has its own scale: size each character so that its standing frames fill most of the height of its row. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all frames: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Drakko — Brakkar, Trakna, Kalha, Flink (5 lignes)

Joindre : `docs/references-animations/drakko.png`

Découpe : `python3 scripts/skill-sheet.py <planche> drakko "brakkar:Couverture émaillée" "brakkar:Regain" "trakna:Oeil du dragon" "kalha:Crevasse de lave" "flink:Souffle de bannissement"`

```text
Skill animation sheet for a fantasy tactics video game: 5 rows, one skill per row, five frames per skill, 25 figures
in total. The attached board shows the five characters of the faction, numbered from left to right; use it as the
exact reference for every row, and only draw the characters named below.

All five are winged dragonkin; their wings stay close to their bodies unless the frame says otherwise, so that they
never touch the next cell.

ROW 1, Brakkar (character 3, hulking dragon with a skull helm, purple coat, curved bone cleaver, smoke on the
shoulders), skill "Enamelled cover": his blows go straight through armor.
1) Idle pose of the reference.
2) He raises his curved bone cleaver; its edge starts to glow ember orange.
3) Peak: he strikes toward the bottom-right; the glowing weapon cuts through a floating dark iron armor plate that
   breaks into two pieces, orange sparks flying.
4) The two broken plate pieces falling.
5) Idle pose, the edge cooling.

ROW 2, Brakkar (character 3, hulking dragon with a skull helm, purple coat, curved bone cleaver, smoke on the
shoulders), skill "Renewal": he restores an ally and burns away its conditions.
1) Idle pose of the reference.
2) He holds out one clawed hand; a small warm orange flame lights in his palm.
3) Peak: he blows on the flame toward the bottom-right; it flies off his palm as a ring of warm golden and orange
   faceted flames with a small golden heart in its center.
4) His hand still out, a few golden embers.
5) Idle pose.

ROW 3, Trakna (character 1, dragon woman with flaming yellow hair, ram horns, burning wings, red dress), skill "Dragon
eye": her critical shots strike even harder.
1) Idle pose of the reference.
2) She narrows her eyes; her pupils turn into thin golden slits.
3) Peak: she aims toward the bottom-right, her eyes shining with a big golden star-shaped glint and three thin golden
   lines pointing from her eye toward the bottom-right, small orange flames on her mane.
4) The glint shrinking.
5) Idle pose.

ROW 4, Kalha (character 4, round red dragon ogre with a big dragon-head mace), skill "Lava rift": sshe smashes the
ground with her mace and opens lava cracks in front of her.
1) Idle pose of the reference.
2) She raises her big dragon-head mace high over her head with both hands.
3) Peak: she smashes the mace into the ground in front of her; jagged glowing orange and yellow lava cracks open on
   the ground in front of her toward the bottom-right, rock shards and small flames flying.
4) The cracks cooling to dark red, a few embers.
5) Idle pose, the mace on her shoulder.

ROW 5, Flink (character 5, slender red winged devil with a flaming horn, long red rune sword, fire in his hand), skill
"Banishing breath": he blows a straight gust of dark fire that pushes enemies back.
1) Idle pose of the reference.
2) He breathes in deeply, chest swelling, his wings half opening.
3) Peak: he breathes out toward the bottom-right a long straight jet of dark red and orange faceted fire and ash, his
   wings spread back.
4) The jet breaking into ash and embers.
5) Idle pose, a wisp of smoke from his nostrils.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference on the attached board,
nothing added, nothing removed, and no item borrowed from another row. Same art style as the references: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, wave, smoke puff, rune or
spirit is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under
the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the purple
parts that belong to a character's own outfit stay as in the reference.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one character casting one skill; the five columns are the five moments of the same
animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture and
the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, a tail, a spark or a puff of smoke. Within a row, the five frames
are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet (or
tail, or base) at the same height in all five; a character who leaps comes back down to that line in frame 5. Each
row has its own scale: size each character so that its standing frames fill most of the height of its row. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all frames: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Scribs — Kujom, Sukel (4 lignes)

Joindre : `docs/references-animations/scribs.png`

Découpe : `python3 scripts/skill-sheet.py <planche> scribs "kujom:Bec et ongle" "kujom:Migration" "sukel:Gribouillage" "sukel:Piqure"`

```text
Skill animation sheet for a fantasy tactics video game: 4 rows, one skill per row, five frames per skill, 20 figures
in total. The attached board shows the five characters of the faction, numbered from left to right; use it as the
exact reference for every row, and only draw the characters named below.

All five are small, bony creatures with grey-green skin, black ink markings and carved bone bird-skull masks; they
stay scrawny in every frame, never muscular.

ROW 1, Kujom (character 2, brown feather mane, bow, white eagle on a gloved fist), skill "Beak and claw": his eagle
swoops on an enemy that comes too close.
1) Idle pose of the reference, the eagle on his fist.
2) The eagle spreads its wings and screeches, Kujom pointing toward the bottom-right.
3) Peak: the eagle dives off his fist toward the bottom-right, talons forward, beak open, a white star-shaped impact
   in front of its talons, white feathers flying.
4) The eagle flapping back toward him.
5) Idle pose, the eagle back on the fist.

ROW 2, Kujom (character 2, brown feather mane, bow, white eagle on a gloved fist), skill "Migration": he moves
farther, like a migrating bird.
1) Idle pose of the reference.
2) He crouches and spreads his arms like wings, brown feathers bristling.
3) Peak: he leaps forward toward the bottom-right in a long gliding stride, arms spread, a trail of brown and white
   feathers behind him.
4) He lands back on the ground line, feathers drifting around him.
5) Idle pose, a feather on the ground.

ROW 3, Sukel (character 1, white feather war-bonnet, staff topped with a black quill, open scroll), skill "Scribble":
his scrawled glyphs make his allies' spells burn harder.
1) Idle pose of the reference.
2) He scribbles fast on his open scroll with the quill of his staff; small yellow-green glyphs pop off the page.
3) Peak: a swirl of a dozen small yellow-green glyphs spins around the open scroll above his head, small orange flames
   on their edges.
4) The glyphs drifting off toward the upper-right.
5) Idle pose.

ROW 4, Sukel (character 1, white feather war-bonnet, staff topped with a black quill, open scroll), skill "Sting": he
punishes an enemy who lands a critical blow with a stinging curse.
1) Idle pose of the reference.
2) He points the quill of his staff toward the bottom-right, glaring.
3) Peak: a sharp black ink needle shoots from the quill toward the bottom-right, a small green poison drop at its tip,
   three small black ink drops behind it.
4) The staff lowered, a drop of ink on the quill.
5) Idle pose.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference on the attached board,
nothing added, nothing removed, and no item borrowed from another row. Same art style as the references: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, wave, smoke puff, rune or
spirit is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under
the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the purple
parts that belong to a character's own outfit stay as in the reference.

Layout: a strict grid of 4 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one character casting one skill; the five columns are the five moments of the same
animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture and
the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, a tail, a spark or a puff of smoke. Within a row, the five frames
are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet (or
tail, or base) at the same height in all five; a character who leaps comes back down to that line in frame 5. Each
row has its own scale: size each character so that its standing frames fill most of the height of its row. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all frames: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

---

# Course et marche des nouveaux héros

Une planche par héros : **ligne 1 = course, ligne 2 = marche**, cinq images chacune. Joindre l'image du héros
(`<héros>-se.png`). Format 3:2. Ymir, Ernest et Hotaru n'en ont pas : ils sont la sixième ligne des planches
Dévian, Nécro et Hexapoda de [prompts-animations-course.md](prompts-animations-course.md) (Ymir n'a pas de course).

## Maboa (Scribs, on foot)

Joindre : [maboa-se.png](../src/assets/heroes/scribs/maboa-se.png)

Découpe : `python3 scripts/skill-sheet.py --allure <planche> scribs "maboa:course" "maboa:marche"`

```text
Movement animation sheet for a fantasy tactics video game: one character, Maboa, two looping cycles of five frames
each (a run and a walk), 10 figures in total. The attached image is the exact reference for the character.

The five columns are the same five moments for both rows, from left to right:
1) Contact: right foot planted in front, left leg stretched behind, arms swinging opposite to the legs.
2) Down: the weight on the bent right leg, body at its lowest point, the left leg passing under the body.
3) Up: the left leg passing forward, body at its highest point.
4) Contact: left foot planted in front, right leg stretched behind (the mirror of frame 1).
5) Up: the right leg passing forward, body at its highest point.

ROW 1, run: He runs hunched forward like a vulture hopping on the ground, thin bird legs taking long hops, the feather
sleeves half open for balance, the boa clinging tight around his neck.

ROW 2, walk: He walks slowly and patiently, hunched, small bird steps, the boa swaying its head on his shoulders.

Rules for the whole sheet. It must be exactly the same character in all ten frames: same face, same body
proportions, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different positions
from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses. Frame 5 must flow
back naturally into frame 1.

Camera: every frame in the same 3/4 view as the reference, the character moving toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Row 1 (top) = the run cycle, row 2 (bottom) = the walk cycle.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column. All ten frames are drawn at
exactly the same scale; within a row, the five frames rest on the same invisible horizontal ground line. As large as
possible. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, floating symbols) stay,
unchanged. Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Tavaké (Nalga, crawls on his tail)

Joindre : [tavake-se.png](../src/assets/heroes/nalga/tavake-se.png)

Découpe : `python3 scripts/skill-sheet.py --allure <planche> nalga "tavake:course"`

Course seule : sa marche est dans la planche « Nalga : marche » de [prompts-animations-course.md](prompts-animations-course.md).

```text
Movement animation sheet for a fantasy tactics video game: one character, Tavaké, one looping run cycle of five
frames, 5 figures in total. The attached image is the exact reference for the character.

The five frames, from left to right:
1) The tail stretched long behind, the fluke flat on the ground, the upper body leaning forward.
2) The tail bunched into an S-curve under him, the body at its lowest point.
3) The tail pushing, the body lifted at its highest point, the fluke raised.
4) The tail stretched long behind again, the S-curve the other way (the mirror of frame 1).
5) The tail pushing the other way, the body at its highest point.

ROW 1, run: He surges forward fast on his thick white beluga tail like a wave, the upper body upright and leaning
forward, the pearl staff held across his body, the floating cyan symbols trailing a little behind his head.

Rules for the whole sheet. It must be exactly the same character in all five frames: same face, same body
proportions, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp, sharp edges, no blur, no motion blur.

The five frames must be clearly different: the legs (or tail, wings, body) are in visibly different positions
from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses. Frame 5 must flow
back naturally into frame 1.

Camera: every frame in the same 3/4 view as the reference, the character moving toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Layout: one single row of 5 equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available.

Spacing: wide empty magenta gaps between the columns. No figure
touches or overlaps another figure, and nothing crosses into another cell. All five frames are drawn at
exactly the same scale and rest on the same invisible horizontal ground line. As large as
possible. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, floating symbols) stay,
unchanged. Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Bromm (Nains, on foot)

Joindre : [bromm-se.png](../src/assets/heroes/nain/bromm-se.png)

Découpe : `python3 scripts/skill-sheet.py --allure --sans-rose <planche> nain "bromm:course" "bromm:marche"`

```text
Movement animation sheet for a fantasy tactics video game: one character, Bromm, two looping cycles of five frames
each (a run and a walk), 10 figures in total. The attached image is the exact reference for the character.

The five columns are the same five moments for both rows, from left to right:
1) Contact: right foot planted in front, left leg stretched behind, arms swinging opposite to the legs.
2) Down: the weight on the bent right leg, body at its lowest point, the left leg passing under the body.
3) Up: the left leg passing forward, body at its highest point.
4) Contact: left foot planted in front, right leg stretched behind (the mirror of frame 1).
5) Up: the right leg passing forward, body at its highest point.

ROW 1, run: He runs with short heavy strides like a charging boulder, the golden mace swinging at his side, the prayer
book held tight against his chest, the white cape flying.

ROW 2, walk: He walks with slow solemn steps, the mace resting on his shoulder, reading the open prayer book as he
walks, the cape swaying.

Rules for the whole sheet. It must be exactly the same character in all ten frames: same face, same body
proportions, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different positions
from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses. Frame 5 must flow
back naturally into frame 1.

Camera: every frame in the same 3/4 view as the reference, the character moving toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Row 1 (top) = the run cycle, row 2 (bottom) = the walk cycle.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column. All ten frames are drawn at
exactly the same scale; within a row, the five frames rest on the same invisible horizontal ground line. As large as
possible. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, floating symbols) stay,
unchanged. Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Nahuk (Kawap, on foot)

Joindre : [nahuk-se.png](../src/assets/heroes/kawap/nahuk-se.png)

Découpe : `python3 scripts/skill-sheet.py --allure --sans-rose <planche> kawap "nahuk:course" "nahuk:marche"`

```text
Movement animation sheet for a fantasy tactics video game: one character, Nahuk, two looping cycles of five frames
each (a run and a walk), 10 figures in total. The attached image is the exact reference for the character.

The five columns are the same five moments for both rows, from left to right:
1) Contact: right foot planted in front, left leg stretched behind, arms swinging opposite to the legs.
2) Down: the weight on the bent right leg, body at its lowest point, the left leg passing under the body.
3) Up: the left leg passing forward, body at its highest point.
4) Contact: left foot planted in front, right leg stretched behind (the mirror of frame 1).
5) Up: the right leg passing forward, body at its highest point.

ROW 1, run: He runs low and fast like a hunting lizard, long strides, the horn-headed spear held level beside him, the
long tail straight behind for balance, the feather war bonnet streaming back.

ROW 2, walk: He walks with long silent hunter steps, slightly crouched, the spear held upright, the tail swaying, the
turquoise wind ribbon curling around his legs.

Rules for the whole sheet. It must be exactly the same character in all ten frames: same face, same body
proportions, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different positions
from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses. Frame 5 must flow
back naturally into frame 1.

Camera: every frame in the same 3/4 view as the reference, the character moving toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Row 1 (top) = the run cycle, row 2 (bottom) = the walk cycle.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column. All ten frames are drawn at
exactly the same scale; within a row, the five frames rest on the same invisible horizontal ground line. As large as
possible. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, floating symbols) stay,
unchanged. Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Fenka (Gnomes, on foot)

Joindre : [fenka-se.png](../src/assets/heroes/gnome/fenka-se.png)

Découpe : `python3 scripts/skill-sheet.py --allure <planche> gnome "fenka:course" "fenka:marche"`

```text
Movement animation sheet for a fantasy tactics video game: one character, Fenka, two looping cycles of five frames
each (a run and a walk), 10 figures in total. The attached image is the exact reference for the character.

The five columns are the same five moments for both rows, from left to right:
1) Contact: right foot planted in front, left leg stretched behind, arms swinging opposite to the legs.
2) Down: the weight on the bent right leg, body at its lowest point, the left leg passing under the body.
3) Up: the left leg passing forward, body at its highest point.
4) Contact: left foot planted in front, right leg stretched behind (the mirror of frame 1).
5) Up: the right leg passing forward, body at its highest point.

ROW 1, run: She sprints crouched low like a thief on the run, quick short strides, the forearm blade folded back, the
loot sack bouncing at her hip.

ROW 2, walk: She sneaks forward on tiptoe, crouched, one hand raised for balance, the blue scope lens turning from
side to side.

Rules for the whole sheet. It must be exactly the same character in all ten frames: same face, same body
proportions, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different positions
from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses. Frame 5 must flow
back naturally into frame 1.

Camera: every frame in the same 3/4 view as the reference, the character moving toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Row 1 (top) = the run cycle, row 2 (bottom) = the walk cycle.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column. All ten frames are drawn at
exactly the same scale; within a row, the five frames rest on the same invisible horizontal ground line. As large as
possible. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, floating symbols) stay,
unchanged. Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Vivécorce (Elfes, on root feet)

Joindre : [vivecorce-se.png](../src/assets/heroes/elfe/vivecorce-se.png)

Découpe : `python3 scripts/skill-sheet.py --allure --sans-rose <planche> elfe "vivecorce:course" "vivecorce:marche"`

```text
Movement animation sheet for a fantasy tactics video game: one character, Vivécorce, two looping cycles of five frames
each (a run and a walk), 10 figures in total. The attached image is the exact reference for the character.

The five columns are the same five moments for both rows, from left to right:
1) Contact: right foot planted in front, left leg stretched behind, arms swinging opposite to the legs.
2) Down: the weight on the bent right leg, body at its lowest point, the left leg passing under the body.
3) Up: the left leg passing forward, body at its highest point.
4) Contact: left foot planted in front, right leg stretched behind (the mirror of frame 1).
5) Up: the right leg passing forward, body at its highest point.

ROW 1, run: He runs with huge long strides of his root legs like a walking tree in a hurry, the long branch arms
swinging, the torn-out trunk held on his shoulder, the leafy crown shaking.

ROW 2, walk: He walks slowly with heavy, deliberate steps, the roots of each foot spreading on the ground before the
other lifts, the trunk on his shoulder, the ivy swaying.

Rules for the whole sheet. It must be exactly the same character in all ten frames: same face, same body
proportions, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different positions
from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses. Frame 5 must flow
back naturally into frame 1.

Camera: every frame in the same 3/4 view as the reference, the character moving toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Row 1 (top) = the run cycle, row 2 (bottom) = the walk cycle.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column. All ten frames are drawn at
exactly the same scale; within a row, the five frames rest on the same invisible horizontal ground line. As large as
possible. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, floating symbols) stay,
unchanged. Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Mouza (Drakko, flies)

Joindre : [mouza-se.png](../src/assets/heroes/drakko/mouza-se.png)

Découpe : `python3 scripts/skill-sheet.py --allure <planche> drakko "mouza:course" "mouza:marche"`

```text
Movement animation sheet for a fantasy tactics video game: one character, Mouza, two looping cycles of five frames
each (a run and a walk), 10 figures in total. The attached image is the exact reference for the character.

The five columns are the same five moments for both rows, from left to right:
1) Wings raised high above the body, the body leaning forward, the tail trailing.
2) Wings beating down, halfway, the body at its lowest point.
3) Wings fully down under the body, the body lifted at its highest point.
4) Wings rising back up, folded at the elbows, the body leaning forward.
5) Wings almost at the top again, leading back into frame 1.

ROW 1, run: He flies low and fast like a firecracker, the body almost horizontal, quick little wing beats, the long
whiskers and the flame mane streaming back, the tail whipping, the brass bell swinging. He never touches the ground:
the whole cycle stays a little above the ground line.

ROW 2, walk: He hovers forward slowly with lazy wing beats, the body upright, the claws raised playfully, the whiskers
floating in big S-curves. He never touches the ground: the whole cycle stays a little above the ground line.

Rules for the whole sheet. It must be exactly the same character in all ten frames: same face, same body
proportions, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different positions
from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses. Frame 5 must flow
back naturally into frame 1.

Camera: every frame in the same 3/4 view as the reference, the character moving toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Row 1 (top) = the run cycle, row 2 (bottom) = the walk cycle.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column. All ten frames are drawn at
exactly the same scale; within a row, the five frames rest on the same invisible horizontal ground line. As large as
possible. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, floating symbols) stay,
unchanged. Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```
