# Refonte de Faria, Baldur et Thorak (17 décembre)

Comme pour les Hexapoda : on redessine trois nains de la première planche, **sans changer qui ils sont**, pour qu'ils
rejoignent la qualité de Merlo, Frym et Brenna.

## Ce qui les sépare de Merlo, Frym et Brenna

| | Faria, Baldur, Thorak (planche du 4 décembre) | Merlo, Frym, Brenna |
|---|---|---|
| Définition | petites images (450 à 570 px de large), facettes floues, bords mous | grandes images (650 à 1 200 px), facettes nettes et tranchées |
| Couleurs | palette terne et grisée, peu de contraste entre les matières | couleurs franches, chaque matière bien séparée (métal, cuir, tissu, peau) |
| Accent | les runes turquoise se perdent | un accent saturé qui ressort : runes turquoise vives, or, flammes |
| Visage | petits yeux, traits peu lisibles | visage expressif : gros sourcils, yeux lumineux, nez rond, expression nette |
| Détails | équipement simple, peu d'ornements | ornements lisibles : rivets, motifs nains gravés, anneaux de tresse, clous, boucles |
| Silhouette | volumes un peu mous | silhouette en blocs, formes massives et contrastées, lumière marquée en haut à gauche |

Le prompt de chaque héros garde **sa description d'origine** (couleurs, tenue, arme, pose) et demande le niveau de la
deuxième série.

## Ce qu'il faut joindre (à chaque prompt)

1. **L'image actuelle du héros** (`src/assets/heroes/nain/faria-se.png`, `baldur-se.png` ou `thorak-se.png`) : la
   **référence du personnage**, à garder.
2. **`merlo-se.png`, `frym-se.png` et `brenna-se.png`** : la **référence du style et de la qualité** seulement.

Les prompts le disent déjà : « the first attached image is the character to keep; the three others are only the
reference for the art style and the quality level ».

## Après la génération

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/nain faria-se    # (ou baldur-se, thorak-se)
```

Puis remettre leur entrée dans `src/assets/heroes/nain/sizes.json` (le script y écrit la hauteur de la nouvelle
image, et le héros changerait de taille en jeu) : `faria-se` → `{ "h": 586, "sheet": "nains.png" }`, `baldur-se` →
`{ "h": 518, "sheet": "nains.png" }`, `thorak-se` → `{ "h": 661, "sheet": "nains.png" }`.

Les poses (attaque, blessé, KO…) doivent suivre : reprendre leurs prompts de `docs/prompts-personnages.md`
(section 6, « Nains », un bloc par héros + le bloc commun) en joignant **la nouvelle image**, puis
`python3 scripts/pose-sheet.py --sans-rose <planche> nain <héros>`.

## Bloc de qualité (déjà inclus dans les trois prompts)

```text
Art style and quality, to match the three style references exactly: flat 2D vector illustration in a low-poly
faceted style, every form built from large, crisp, clearly separated angular facets like geometric papercraft;
no outlines, no line art, shapes defined only by color; each material in 2 or 3 flat tones with hard straight
edges, a strong value contrast between the lit facet and the shadow facet; no gradients, no texture, no noise,
no blur, no glow halos; strong light from the upper left. Rich, clean, saturated colors with every material
clearly distinct (steel, gold and brass, leather, fur, cloth, skin); the glowing runes in a vivid turquoise
(#2dd4bf) that stands out. Chunky dwarf proportions (about three heads tall, built like a boulder, huge forearms
and hands, short stubby legs), a big readable head with an expressive face: heavy eyebrows, bright eyes, big
round nose, a clear expression. Readable ornament detail on the gear: rivets, engraved dwarf knot patterns, metal
rings in the braids, studs, buckles, clan medallions. High resolution, crisp edges everywhere.
```

## 1. Faria (capitaine)

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1. The first attached image is the character to keep: redraw
the same character, same design, same colors, same outfit, same weapons and same pose; the three other attached
images are only the reference for the art style and the quality level, not characters to copy.

Art style and quality, to match the three style references exactly: flat 2D vector illustration in a low-poly
faceted style, every form built from large, crisp, clearly separated angular facets like geometric papercraft;
no outlines, no line art, shapes defined only by color; each material in 2 or 3 flat tones with hard straight
edges, a strong value contrast between the lit facet and the shadow facet; no gradients, no texture, no noise,
no blur, no glow halos; strong light from the upper left. Rich, clean, saturated colors with every material
clearly distinct (steel, gold and brass, leather, fur, cloth, skin); the glowing runes in a vivid turquoise
(#2dd4bf) that stands out. Chunky dwarf proportions (about three heads tall, built like a boulder, huge forearms
and hands, short stubby legs), a big readable head with an expressive face: heavy eyebrows, bright eyes, big
round nose, a clear expression. Readable ornament detail on the gear: rivets, engraved dwarf knot patterns, metal
rings in the braids, studs, buckles, clan medallions. High resolution, crisp edges everywhere.

Faria, captain of the dwarves, a stout broad-shouldered dwarf woman, no beard, a stern frowning face with heavy
blond eyebrows and glowing pale turquoise eyes; platinum-blond hair in thick braids hanging over her chest, each
braid tied with gold rings. A huge brown bear pelt worn as a cloak, the bear's head with its open jaws and white
fangs over her head like a hood, the fur drawn as big jagged brown shards. Bulky ivory-white plate armor with gold
trim, engraved knot patterns on the breastplate, a diamond-shaped gold plate with a turquoise gem at the center of
the chest, a round gold medallion on the belt, ivory knee guards, heavy armored boots. One gauntlet resting on the
handle of a massive square stone warhammer standing on the ground, its grey stone head with gold corner plates and
a big glowing turquoise knot rune at its center; the other hand holding up a short golden clan sceptre crowned with
turquoise crystals. Pose: standing firmly, chin up, a proud captain.
Colors: ivory, gold, bear brown, platinum blond; turquoise only for the runes, the gems and the eyes.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

## 2. Baldur (canonnier)

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1. The first attached image is the character to keep: redraw
the same character, same design, same colors, same outfit, same weapons and same pose; the three other attached
images are only the reference for the art style and the quality level, not characters to copy.

Art style and quality, to match the three style references exactly: flat 2D vector illustration in a low-poly
faceted style, every form built from large, crisp, clearly separated angular facets like geometric papercraft;
no outlines, no line art, shapes defined only by color; each material in 2 or 3 flat tones with hard straight
edges, a strong value contrast between the lit facet and the shadow facet; no gradients, no texture, no noise,
no blur, no glow halos; strong light from the upper left. Rich, clean, saturated colors with every material
clearly distinct (steel, gold and brass, leather, fur, cloth, skin); the glowing runes in a vivid turquoise
(#2dd4bf) that stands out. Chunky dwarf proportions (about three heads tall, built like a boulder, huge forearms
and hands, short stubby legs), a big readable head with an expressive face: heavy eyebrows, bright eyes, big
round nose, a clear expression. Readable ornament detail on the gear: rivets, engraved dwarf knot patterns, metal
rings in the braids, studs, buckles, clan medallions. High resolution, crisp edges everywhere.

Baldur, gunner of the dwarves, short, round and stocky, a determined scowl with bushy brows and bright turquoise
eyes; a long thick ash-brown beard in several braids tied with iron and brass rings, a curled moustache. A round
riveted iron helmet with brass goggles pushed up on it, their lenses glinting turquoise. Heavy riveted iron
pauldrons over a fur collar of pale shards, a teal-blue padded tunic with a jagged hem, a leather apron, a broad
belt with a brass buckle, chunky leather boots. He holds across his body, with both hands, a short wide-mouthed
hand cannon of dark iron with brass bands and turquoise runes engraved along the barrel, no smoke at the muzzle. A
bandolier of round black powder bombs with tiny lit orange fuses crosses his chest, and a few more bombs hang at
his belt. A rolled leather pack on his back. Pose: feet planted wide, cannon ready, leaning slightly forward.
Colors: iron grey, brass, ash brown, teal-blue cloth, leather; turquoise only for the runes, the goggles and the eyes;
orange only for the tiny fuse sparks. Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

## 3. Thorak (berserker)

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1. The first attached image is the character to keep: redraw
the same character, same design, same colors, same outfit, same weapon and same pose; the three other attached
images are only the reference for the art style and the quality level, not characters to copy.

Art style and quality, to match the three style references exactly: flat 2D vector illustration in a low-poly
faceted style, every form built from large, crisp, clearly separated angular facets like geometric papercraft;
no outlines, no line art, shapes defined only by color; each material in 2 or 3 flat tones with hard straight
edges, a strong value contrast between the lit facet and the shadow facet; no gradients, no texture, no noise,
no blur, no glow halos; strong light from the upper left. Rich, clean, saturated colors with every material
clearly distinct (steel, gold and brass, leather, fur, cloth, skin); the glowing runes in a vivid turquoise
(#2dd4bf) that stands out. Chunky dwarf proportions (about three heads tall, built like a boulder, huge forearms
and hands, short stubby legs), a big readable head with an expressive face: heavy eyebrows, bright eyes, big
round nose, a clear expression. Readable ornament detail on the gear: rivets, engraved dwarf knot patterns, metal
rings in the braids, studs, buckles, clan medallions. High resolution, crisp edges everywhere.

Thorak, berserker of the dwarves, the widest of all, a huge bare muscular chest and arms with a few old scars and
turquoise tribal rune tattoos on the shoulders and forearms; a bald head with a tall spiky crest of fiery orange
hair, a grim squinting glare with glowing turquoise eyes under heavy orange brows; an enormous rusty orange beard
falling to his belt in thick braids tied with iron rings. A thick collar of pale white fur over one shoulder, spiked
iron bracers on both forearms, a heavy leather belt with iron plates and studs, a jagged teal loincloth, wrapped dark
trousers and stubby boots. Over his shoulder, held by one big fist, a gigantic long-hafted double-bladed axe taller
than himself: wide grey stone-and-steel blades with jagged pale ice-blue edges and a round glowing turquoise rune
disc at the center, a leather-wrapped haft with an iron pommel. The other fist clenched at his side. Pose: standing
heavy and wide, chest out, ready to charge.
Colors: tanned skin, fiery orange hair and beard, grey steel, leather brown, white fur, teal cloth; turquoise only for
the runes, the tattoos and the eyes. Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

## 4. Après les trois portraits : tout ce qui suit le nouveau dessin

Les nouveaux portraits sont en jeu (fiche, initiative, sélection), mais sur le plateau les nains gardent encore
l'ancien dessin : poses, marche, course et compétences. Dix planches au total, chacune complète, à coller telle
quelle. **À chaque planche, joindre les trois nouvelles images dans cet ordre** (sauf mention) :
`src/assets/heroes/nain/faria-se.png`, `baldur-se.png`, `thorak-se.png`.

| # | Planche | Format | Découpe |
|---|---|---|---|
| 4.1 | Poses (3 héros × 5 poses) | 3:2 | `python3 scripts/pose-sheet.py --sans-rose <planche> nain faria baldur thorak` |
| 4.2 | Marche (3 × 5) | 3:2 | `python3 scripts/skill-sheet.py --allure --sans-rose <planche> nain "faria:marche" "baldur:marche" "thorak:marche"` |
| 4.3 | Course (3 × 5) | 3:2 | `python3 scripts/skill-sheet.py --allure --sans-rose <planche> nain "faria:course" "baldur:course" "thorak:course"` |
| 4.4 | Faria : Oracle de l'Ours, Traquenard | 5:2 | `python3 scripts/skill-sheet.py --sans-rose <planche> nain "faria:Oracle de l'Ours" "faria:Traquenard"` |
| 4.4 bis | Faria C : Riposte rageuse, Hébétement, Salve ravageuse | 3:2 | `python3 scripts/skill-sheet.py --sans-rose <planche> nain "faria:Riposte rageuse" "faria:Hébétement" "faria:Salve ravageuse"` |
| 4.5 | Baldur A : Pétarade, Combustion, Tir frénétique | 3:2 | `python3 scripts/skill-sheet.py --sans-rose <planche> nain "baldur:Pétarade" "baldur:Combustion" "baldur:Tir frénétique"` |
| 4.6 | Baldur B : Visée ajustée, Brume | 5:2 | `python3 scripts/skill-sheet.py --sans-rose <planche> nain "baldur:Visée ajustée" "baldur:Brume"` |
| 4.7 | Thorak A : Cri barbare, Frisson | 5:2 | `python3 scripts/skill-sheet.py --sans-rose <planche> nain "thorak:Cri barbare" "thorak:Frisson"` |
| 4.8 | Thorak B : Allonge, Double tranchant | 5:2 | `python3 scripts/skill-sheet.py --sans-rose <planche> nain "thorak:Allonge" "thorak:Double tranchant"` |
| 4.9 | Attente (voir § 5) | 3:2 | `python3 scripts/skill-sheet.py --sans-rose <planche> nain "faria:attente" "baldur:attente" "thorak:attente"` |

Pour les planches d'une seule compétence ou d'un seul héros, ne joindre que l'image de ce héros.

### 4.1 Poses (3 × 5)

```text
Animation pose sheet for a fantasy tactics video game: three characters, five poses each, 15 figures in total. The
three attached images are the exact character references, in this order: 1) Faria, 2) Baldur, 3) Thorak.

Layout: a strict grid of 3 rows and 5 columns. Image format: landscape 3:2, highest resolution available. Top row =
Faria, middle row = Baldur, bottom row = Thorak. The five columns are the same five poses for every row, from left to
right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.

TOP ROW, Faria, the dwarf captain: a stout broad-shouldered dwarf woman with no beard, a stern face with heavy blond
eyebrows and glowing pale turquoise eyes, platinum-blond braids tied with gold rings, a huge brown bear pelt worn as
a hooded cloak with the bear's open-jawed head over her head, bulky ivory-white plate armor with gold trim and
engraved knot patterns, a diamond-shaped gold chest plate with a turquoise gem, a round gold belt medallion, a
massive square grey stone warhammer with gold corner plates and a glowing turquoise knot rune, and a short golden
clan sceptre crowned with turquoise crystals.

1) Idle: a calm standing pose on the board, feet planted, the warhammer standing head-down on the ground beside her
   with one gauntlet resting on its handle, the sceptre held low at her side (not raised).
2) Attack wind-up: the stone hammer swung far back over her shoulder with one arm, torso twisted, the sceptre held
   out in front of her, the bear cloak swinging.
3) Attack release: the hammer swung down in a wide arc in front of her, the body leaning into the blow, the hammer
   head low near the ground toward the bottom-right, the sceptre arm pulled back, braids and cloak whipping.
4) Hurt: stumbling backward toward the upper-left, head turned aside, eyes shut, the sceptre arm raised across her
   chest like a shield, the hammer dragging on the ground behind her.
5) Knocked out: lying on her back, body horizontal, eyes closed, braids spread out, the bear pelt spread under her,
   the hammer and the sceptre on the ground beside her.

MIDDLE ROW, Baldur, the dwarf gunner: short, round and stocky, bushy brows and bright turquoise eyes, a long
ash-brown beard in braids tied with iron and brass rings, a curled moustache, a round riveted iron helmet with brass
goggles pushed up (turquoise lenses), riveted iron pauldrons over a pale fur collar, a teal-blue padded tunic, a
leather apron, a broad belt with a brass buckle, a short wide-mouthed dark iron hand cannon with brass bands and
turquoise runes, a bandolier of round black bombs with tiny lit orange fuses, and a rolled leather pack on his back.

1) Idle: a calm standing pose, feet planted wide, the hand cannon held across his body with both hands, muzzle
   pointing down toward the bottom-right, no smoke.
2) Shot wind-up: taking aim, the cannon raised to his shoulder and pointed toward the bottom-right, one eye closed,
   legs braced wide, leaning into the weapon.
3) Shot fired: the recoil, the cannon kicked up and back, his whole body thrown backward, beard and braids blown back,
   one foot sliding back; no muzzle flash and no smoke.
4) Hurt: staggering backward toward the upper-left, head snapped to the side, eyes shut, the goggles slipping, the
   cannon lowered in one hand, the other arm flung out.
5) Knocked out: lying on his back, round belly up, arms spread, eyes closed, the cannon on the ground beside him.

BOTTOM ROW, Thorak, the dwarf berserker: the widest of all, a huge bare muscular chest and arms with old scars and
turquoise rune tattoos, a bald head with a tall spiky crest of fiery orange hair, glowing turquoise eyes under heavy
orange brows, an enormous rusty orange beard to his belt in braids tied with iron rings, a pale white fur collar over
one shoulder, spiked iron bracers, a studded leather belt with iron plates, a jagged teal loincloth, and a gigantic
long-hafted double-bladed axe taller than himself with jagged pale ice-blue edges and a round turquoise rune disc.

1) Idle: a calm heavy standing pose, chest out, the giant axe resting on his shoulder held by one fist, the other
   fist at his side.
2) Attack wind-up: the axe raised high above and behind his head with both hands, back arched, mouth open in a
   roar, one foot stepping forward.
3) Attack release: the axe chopped all the way down in front of him in a deep lunge, both arms extended, the blade
   low near the ground toward the bottom-right, beard whipping forward.
4) Hurt: recoiling backward toward the upper-left, head thrown back, teeth clenched, one hand on his chest, the axe
   hanging low in the other hand with its head on the ground, knees buckling.
5) Knocked out: lying flat on his back, arms spread, eyes closed, beard on his chest, the axe on the ground beside him.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Art style and quality, exactly as the attached reference images: flat
2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated angular
facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast between lit
and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated colors, every
material clearly distinct; the runes in vivid turquoise (#2dd4bf). Chunky dwarf proportions in every figure (about
three heads tall, built like a boulder, huge forearms and hands, short stubby legs): never taller or slimmer than the
reference.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another, and nothing crosses into another row or column: not the hammer, the axe, the cannon, the
bear pelt, a braid or an effect. Within a row, all five figures are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. Keep the relative sizes of the references between the rows, each as large as
possible within its row. Every figure entirely visible with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

No visual effects at all: no sparks, no smoke, no dust, no motion lines, no speed streaks, no impact stars (effects
are added by the game engine). Keep only what is part of the characters: the turquoise eyes, runes and gems, the tiny
fuse flames of Baldur's bombs.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any
pink or magenta on the characters.
```

La pose 1 est la **pose du plateau** : volontairement plus calme que le portrait (Faria baisse son sceptre). C'est
elle qui respire en jeu.

### 4.2 Marche (3 × 5)

```text
Walking animation sheet for a fantasy tactics video game: three characters, five frames each, 15 figures in total.
The three attached images are the exact character references, in this order: 1) Faria, 2) Baldur, 3) Thorak.

Layout: a strict grid of 3 rows and 5 columns. Image format: landscape 3:2, highest resolution available. Top row =
Faria, middle row = Baldur, bottom row = Thorak. Each row shows the same character five times, as one looping walk
cycle: a calm, steady walk, not a run. All three are stout, broad dwarves with short legs and short heavy strides.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns, the same for every row, from left to right: 1) Contact: right foot stepping forward, heel touching
the ground, left foot behind on its toes. 2) Down: the weight on the right leg, knee slightly bent, body at its
lowest point. 3) Passing: the right leg straight under the body, the left knee passing forward, body at its highest
point. 4) Contact: left foot stepping forward, right foot behind on its toes (the mirror of frame 1). 5) Passing: the
left leg straight under the body, the right knee passing forward, body at its highest point.

TOP ROW, Faria, the dwarf captain: a stout broad-shouldered dwarf woman with no beard, a stern face with heavy blond
eyebrows and glowing pale turquoise eyes, platinum-blond braids tied with gold rings, a huge brown bear pelt worn as
a hooded cloak with the bear's open-jawed head over her head, bulky ivory-white plate armor with gold trim and
engraved knot patterns, a diamond-shaped gold chest plate with a turquoise gem, a round gold belt medallion, a
massive square grey stone warhammer with gold corner plates and a glowing turquoise knot rune, and a short golden
clan sceptre crowned with turquoise crystals. She marches like a queen, the hammer resting on her shoulder, the
sceptre held upright before her.

MIDDLE ROW, Baldur, the dwarf gunner: short, round and stocky, bushy brows and bright turquoise eyes, a long
ash-brown beard in braids tied with iron and brass rings, a curled moustache, a round riveted iron helmet with brass
goggles pushed up (turquoise lenses), riveted iron pauldrons over a pale fur collar, a teal-blue padded tunic, a
leather apron, a broad belt with a brass buckle, a short wide-mouthed dark iron hand cannon with brass bands and
turquoise runes, a bandolier of round black bombs with tiny lit orange fuses, and a rolled leather pack on his back.
He walks steadily, the hand cannon resting on his shoulder, the bombs swaying at his chest.

BOTTOM ROW, Thorak, the dwarf berserker: the widest of all, a huge bare muscular chest and arms with old scars and
turquoise rune tattoos, a bald head with a tall spiky crest of fiery orange hair, glowing turquoise eyes under heavy
orange brows, an enormous rusty orange beard to his belt in braids tied with iron rings, a pale white fur collar over
one shoulder, spiked iron bracers, a studded leather belt with iron plates, a jagged teal loincloth, and a gigantic
long-hafted double-bladed axe taller than himself with jagged pale ice-blue edges and a round turquoise rune disc. He
walks with a swagger, the giant axe on his shoulder, his free fist swinging.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Art style and quality, exactly as the attached reference images: flat
2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated angular
facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast between lit
and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated colors, every
material clearly distinct; the runes in vivid turquoise (#2dd4bf). Chunky dwarf proportions in every figure (about
three heads tall, built like a boulder, huge forearms and hands, short stubby legs): never taller or slimmer than the
reference. The five frames of a row must be clearly different, the legs in visibly different positions from one frame
to the next; never five nearly identical poses.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another, and nothing crosses into another row or column: not the hammer, the axe, the cannon, the
bear pelt, a braid or an effect. Within a row, all five figures are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. Keep the relative sizes of the references between the rows, each as large as
possible within its row. Every figure entirely visible with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

No visual effects at all: no sparks, no smoke, no dust, no motion lines, no speed streaks, no impact stars (effects
are added by the game engine). Keep only what is part of the characters: the turquoise eyes, runes and gems, the tiny
fuse flames of Baldur's bombs.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any
pink or magenta on the characters.
```

### 4.3 Course (3 × 5)

```text
Running animation sheet for a fantasy tactics video game: three characters, five frames each, 15 figures in total.
The three attached images are the exact character references, in this order: 1) Faria, 2) Baldur, 3) Thorak.

Layout: a strict grid of 3 rows and 5 columns. Image format: landscape 3:2, highest resolution available. Top row =
Faria, middle row = Baldur, bottom row = Thorak. Each row shows the same character five times, as one looping run
cycle: a fast, heavy charge. All three are stout, broad dwarves with short legs and short heavy strides. Every
character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns, the same for every row, from left to right: 1) Contact: right foot planted in front, left leg
stretched behind, arms swinging opposite to the legs. 2) Down: the weight on the bent right leg, body at its lowest
point, the left leg passing under the body. 3) Push-off: the right leg pushing off behind, the left knee raised in
front, both feet off the ground. 4) Contact: left foot planted in front, right leg stretched behind (the mirror of
frame 1). 5) Push-off: the left leg pushing off behind, the right knee raised in front, both feet off the ground.

TOP ROW, Faria, the dwarf captain: a stout broad-shouldered dwarf woman with no beard, a stern face with heavy blond
eyebrows and glowing pale turquoise eyes, platinum-blond braids tied with gold rings, a huge brown bear pelt worn as
a hooded cloak with the bear's open-jawed head over her head, bulky ivory-white plate armor with gold trim and
engraved knot patterns, a diamond-shaped gold chest plate with a turquoise gem, a round gold belt medallion, a
massive square grey stone warhammer with gold corner plates and a glowing turquoise knot rune, and a short golden
clan sceptre crowned with turquoise crystals. She charges, the stone hammer dragged behind her in one hand, the
sceptre raised in the other, the bear pelt flapping.

MIDDLE ROW, Baldur, the dwarf gunner: short, round and stocky, bushy brows and bright turquoise eyes, a long
ash-brown beard in braids tied with iron and brass rings, a curled moustache, a round riveted iron helmet with brass
goggles pushed up (turquoise lenses), riveted iron pauldrons over a pale fur collar, a teal-blue padded tunic, a
leather apron, a broad belt with a brass buckle, a short wide-mouthed dark iron hand cannon with brass bands and
turquoise runes, a bandolier of round black bombs with tiny lit orange fuses, and a rolled leather pack on his back.
He runs heavily, the hand cannon held across his chest in both arms, the bombs bouncing on the bandolier.

BOTTOM ROW, Thorak, the dwarf berserker: the widest of all, a huge bare muscular chest and arms with old scars and
turquoise rune tattoos, a bald head with a tall spiky crest of fiery orange hair, glowing turquoise eyes under heavy
orange brows, an enormous rusty orange beard to his belt in braids tied with iron rings, a pale white fur collar over
one shoulder, spiked iron bracers, a studded leather belt with iron plates, a jagged teal loincloth, and a gigantic
long-hafted double-bladed axe taller than himself with jagged pale ice-blue edges and a round turquoise rune disc. He
charges like a berserker, the giant axe held high on his shoulder, the beard flying, the mouth open in a shout.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Art style and quality, exactly as the attached reference images: flat
2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated angular
facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast between lit
and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated colors, every
material clearly distinct; the runes in vivid turquoise (#2dd4bf). Chunky dwarf proportions in every figure (about
three heads tall, built like a boulder, huge forearms and hands, short stubby legs): never taller or slimmer than the
reference. The five frames of a row must be clearly different, the legs in visibly different positions from one frame
to the next; never five nearly identical poses.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another, and nothing crosses into another row or column: not the hammer, the axe, the cannon, the
bear pelt, a braid or an effect. Within a row, all five figures are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. Keep the relative sizes of the references between the rows, each as large as
possible within its row. Every figure entirely visible with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

No visual effects at all: no sparks, no smoke, no dust, no motion lines, no speed streaks, no impact stars (effects
are added by the game engine). Keep only what is part of the characters: the turquoise eyes, runes and gems, the tiny
fuse flames of Baldur's bombs.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any
pink or magenta on the characters.
```

### 4.4 Faria : Oracle de l'Ours, Traquenard (joindre `faria-se.png`)

```text
Skill animation sheet for a fantasy tactics video game: one character, 2 skills, one skill per row, five frames per
skill, 10 figures in total. Use the attached image as the exact character reference for every row.

Faria, the dwarf captain: a stout broad-shouldered dwarf woman with no beard, a stern face with heavy blond eyebrows
and glowing pale turquoise eyes, platinum-blond braids tied with gold rings, a huge brown bear pelt worn as a hooded
cloak with the bear's open-jawed head over her head, bulky ivory-white plate armor with gold trim and engraved knot
patterns, a diamond-shaped gold chest plate with a turquoise gem, a round gold belt medallion, a massive square grey
stone warhammer with gold corner plates and a glowing turquoise knot rune, and a short golden clan sceptre crowned
with turquoise crystals.

ROW 1, Faria, skill "Oracle of the Bear": she takes the shape of the bear and moves unseen.
1) Calm idle pose: feet planted, hammer head-down on the ground beside her, sceptre held low.
2) She pulls the bear head of her pelt down over her face, crouching low.
3) Peak: hunched on all fours under the pelt, she looks like a big brown bear; the bear head snarls, the turquoise
   rune of the hammer glowing at her side.
4) Still under the pelt, rising halfway.
5) Calm idle pose, the bear head back over her head as a hood.

ROW 2, Faria, skill "Ambush": she plants a poisoned trap.
1) Calm idle pose: feet planted, hammer head-down on the ground beside her, sceptre held low.
2) She raises the stone warhammer high, a handful of iron caltrops in the other fist.
3) Peak: she slams the hammer down; iron caltrops scatter on the ground around her, acid green poison dripping from
   their spikes.
4) The hammer resting on the ground, green drops still falling.
5) Calm idle pose, a few iron caltrops at her feet.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed,. Art style and quality, exactly as the attached reference images: flat 2D vector illustration in a low-poly
faceted style, every form built from large, crisp, clearly separated angular facets; no outlines; each material in 2
or 3 flat tones with hard straight edges and a strong contrast between lit and shadow facets; no gradients, no
texture, no blur; strong light from the upper left; rich saturated colors, every material clearly distinct; the runes
in vivid turquoise (#2dd4bf). Chunky dwarf proportions in every figure (about three heads tall, built like a boulder,
huge forearms and hands, short stubby legs): never taller or slimmer than the reference.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, shockwave, smoke puff,
poison drop or slash trail is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no
halo, no blur, no transparency. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never pink, magenta, violet or purple in the effects.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. The five columns are the five moments of the same animation, from left to right: 1) start, the calm idle
pose (frame 1 of the reference sheet), 2) wind-up, 3) peak, the gesture and the effect at full strength, 4) release,
the effect dying down, 5) back to the calm idle pose, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another, and nothing crosses into another row or column: not the hammer, the axe, the cannon, the
bear pelt, a braid or an effect. Within a row, all five figures are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. The character as large as possible within its row, the feet at the same height
in all five frames. Every figure entirely visible with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any
pink or magenta on the characters.
```

### 4.4 bis Faria, planche C : Riposte rageuse, Hébétement, Salve ravageuse (joindre `faria-se.png`)

Ces trois compétences n'avaient pas encore d'animation.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> nain "faria:Riposte rageuse" "faria:Hébétement" "faria:Salve ravageuse"
```

```text
Skill animation sheet for a fantasy tactics video game: one character, 3 skills, one skill per row, five frames per
skill, 15 figures in total. Use the attached image as the exact character reference for every row.

Faria, the dwarf captain: a stout broad-shouldered dwarf woman with no beard, a stern face with heavy blond eyebrows
and glowing pale turquoise eyes, platinum-blond braids tied with gold rings, a huge brown bear pelt worn as a hooded
cloak with the bear's open-jawed head over her head, bulky ivory-white plate armor with gold trim and engraved knot
patterns, a diamond-shaped gold chest plate with a turquoise gem, a round gold belt medallion, a massive square grey
stone warhammer with gold corner plates and a glowing turquoise knot rune, and a short golden clan sceptre crowned
with turquoise crystals.

ROW 1, Faria, skill "Furious riposte": an enemy steps next to her and she strikes back at once.
1) Calm idle pose: feet planted, hammer head-down on the ground beside her, sceptre held low.
2) She turns sharply toward the bottom-right, teeth bared, yanking the hammer up from the ground with both hands.
3) Peak: a short, brutal backhand swing of the hammer toward the bottom-right at chest height, the bear head of her
   hood snarling; a short wide arc of turquoise and white faceted shards follows the hammer head.
4) The hammer at the end of its swing, the shards breaking up.
5) Calm idle pose, the hammer back on the ground.

ROW 2, Faria, skill "Daze": a distant enemy is struck with exhaustion.
1) Calm idle pose: feet planted, hammer head-down on the ground beside her, sceptre held low.
2) She raises the golden sceptre and points it toward the bottom-right, her eyes glowing brighter.
3) Peak: a ring of three heavy turquoise faceted knot runes spins out of the crystals of the sceptre toward the
   bottom-right, the sceptre arm fully stretched.
4) The runes sinking down and fading into small turquoise shards.
5) Calm idle pose, the sceptre lowered.

ROW 3, Faria, skill "Ravaging volley": a strike at range that leaves the target bleeding and readies her next blow.
1) Calm idle pose: feet planted, hammer head-down on the ground beside her, sceptre held low.
2) She lifts the warhammer high over her shoulder with both hands, the sceptre tucked in her belt, the bear pelt
   flaring.
3) Peak: she slams the hammer into the ground; a fan of sharp grey stone shards with dark red tips bursts toward the
   bottom-right along the ground, her turquoise hammer rune flashing.
4) The hammer back up on her shoulder, the stone shards falling, a few dark red drops.
5) Calm idle pose, a faint turquoise glow left on the hammer rune.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed,. Art style and quality, exactly as the attached reference images: flat 2D vector illustration in a low-poly
faceted style, every form built from large, crisp, clearly separated angular facets; no outlines; each material in 2
or 3 flat tones with hard straight edges and a strong contrast between lit and shadow facets; no gradients, no
texture, no blur; strong light from the upper left; rich saturated colors, every material clearly distinct; the runes
in vivid turquoise (#2dd4bf). Chunky dwarf proportions in every figure (about three heads tall, built like a boulder,
huge forearms and hands, short stubby legs): never taller or slimmer than the reference.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, shockwave, smoke puff,
poison drop or slash trail is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no
halo, no blur, no transparency. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never pink, magenta, violet or purple in the effects.

Layout: a strict grid of 3 rows and 5 columns of equal cells. Image format: landscape 3:2, highest resolution
available. The five columns are the five moments of the same animation, from left to right: 1) start, the calm idle
pose (frame 1 of the reference sheet), 2) wind-up, 3) peak, the gesture and the effect at full strength, 4) release,
the effect dying down, 5) back to the calm idle pose, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another, and nothing crosses into another row or column: not the hammer, the axe, the cannon, the
bear pelt, a braid or an effect. Within a row, all five figures are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. The character as large as possible within its row, the feet at the same height
in all five frames. Every figure entirely visible with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any
pink or magenta on the characters.
```

### 4.5 Baldur A : Pétarade, Combustion, Tir frénétique (joindre `baldur-se.png`)

```text
Skill animation sheet for a fantasy tactics video game: one character, 3 skills, one skill per row, five frames per
skill, 15 figures in total. Use the attached image as the exact character reference for every row.

Baldur, the dwarf gunner: short, round and stocky, bushy brows and bright turquoise eyes, a long ash-brown beard in
braids tied with iron and brass rings, a curled moustache, a round riveted iron helmet with brass goggles pushed up
(turquoise lenses), riveted iron pauldrons over a pale fur collar, a teal-blue padded tunic, a leather apron, a broad
belt with a brass buckle, a short wide-mouthed dark iron hand cannon with brass bands and turquoise runes, a
bandolier of round black bombs with tiny lit orange fuses, and a rolled leather pack on his back.

ROW 1, Baldur, skill "Firecracker": his cannon fires an explosive shell.
1) Calm idle pose: the hand cannon held across his body with both hands, no smoke.
2) He braces his feet, the cannon raised to the shoulder and aimed toward the bottom-right.
3) Peak: a big orange and yellow faceted muzzle blast bursting out of the cannon, the recoil pushing him back on one
   heel, his beard blown sideways.
4) Thick grey faceted smoke puffs rolling out of the muzzle.
5) Calm idle pose, a thin grey smoke wisp from the muzzle.

ROW 2, Baldur, skill "Combustion": he loads a fire shell.
1) Calm idle pose: the hand cannon held across his body with both hands, no smoke.
2) He pulls a black bomb with a lit sparking fuse off his bandolier.
3) Peak: he rams the bomb into the muzzle of the cannon; the turquoise runes of the barrel flare orange, flames
   licking out of the muzzle.
4) He shoulders the loaded cannon, small flames at the muzzle.
5) Calm idle pose, a few embers at the muzzle.

ROW 3, Baldur, skill "Frenzied fire": explosive bullets.
1) Calm idle pose: the hand cannon held across his body with both hands, no smoke.
2) He slams a fat brass cartridge with a red tip into the hand cannon, grinning.
3) Peak: he fires toward the bottom-right; a big orange and yellow muzzle blast with small red and orange explosion
   sparks.
4) Recoil, the barrel up, a puff of grey smoke from the muzzle.
5) Calm idle pose, a thin smoke wisp from the barrel.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed,. Art style and quality, exactly as the attached reference images: flat 2D vector illustration in a low-poly
faceted style, every form built from large, crisp, clearly separated angular facets; no outlines; each material in 2
or 3 flat tones with hard straight edges and a strong contrast between lit and shadow facets; no gradients, no
texture, no blur; strong light from the upper left; rich saturated colors, every material clearly distinct; the runes
in vivid turquoise (#2dd4bf). Chunky dwarf proportions in every figure (about three heads tall, built like a boulder,
huge forearms and hands, short stubby legs): never taller or slimmer than the reference.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, shockwave, smoke puff,
poison drop or slash trail is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no
halo, no blur, no transparency. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never pink, magenta, violet or purple in the effects.

Layout: a strict grid of 3 rows and 5 columns of equal cells. Image format: landscape 3:2, highest resolution
available. The five columns are the five moments of the same animation, from left to right: 1) start, the calm idle
pose (frame 1 of the reference sheet), 2) wind-up, 3) peak, the gesture and the effect at full strength, 4) release,
the effect dying down, 5) back to the calm idle pose, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another, and nothing crosses into another row or column: not the hammer, the axe, the cannon, the
bear pelt, a braid or an effect. Within a row, all five figures are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. The character as large as possible within its row, the feet at the same height
in all five frames. Every figure entirely visible with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any
pink or magenta on the characters.
```

### 4.6 Baldur B : Visée ajustée, Brume (joindre `baldur-se.png`)

```text
Skill animation sheet for a fantasy tactics video game: one character, 2 skills, one skill per row, five frames per
skill, 10 figures in total. Use the attached image as the exact character reference for every row.

Baldur, the dwarf gunner: short, round and stocky, bushy brows and bright turquoise eyes, a long ash-brown beard in
braids tied with iron and brass rings, a curled moustache, a round riveted iron helmet with brass goggles pushed up
(turquoise lenses), riveted iron pauldrons over a pale fur collar, a teal-blue padded tunic, a leather apron, a broad
belt with a brass buckle, a short wide-mouthed dark iron hand cannon with brass bands and turquoise runes, a
bandolier of round black bombs with tiny lit orange fuses, and a rolled leather pack on his back.

ROW 1, Baldur, skill "Adjusted aim": he takes careful aim to fix a missed shot.
1) Calm idle pose: the hand cannon held across his body with both hands, no smoke.
2) He pulls his brass goggles down over his eyes with one hand, the cannon on his shoulder.
3) Peak: he aims the cannon toward the bottom-right with both hands, one eye closed; a small golden faceted crosshair
   ring floats in front of the muzzle and his goggle lens flashes a golden glint.
4) The crosshair shrinking, still aiming.
5) Calm idle pose, the goggles back up on the helmet.

ROW 2, Baldur, skill "Fog": he throws a smoke bomb that blinds an enemy.
1) Calm idle pose: the hand cannon held across his body with both hands, no smoke.
2) He pulls a round black iron smoke bomb with a lit fuse from his belt.
3) Peak: his arm whipped toward the bottom-right, the bomb leaving his hand, a thick puff of grey faceted smoke
   already bursting from the fuse.
4) Follow-through, a grey smoke trail curling from his hand.
5) Calm idle pose, a small grey puff at his side.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed,. Art style and quality, exactly as the attached reference images: flat 2D vector illustration in a low-poly
faceted style, every form built from large, crisp, clearly separated angular facets; no outlines; each material in 2
or 3 flat tones with hard straight edges and a strong contrast between lit and shadow facets; no gradients, no
texture, no blur; strong light from the upper left; rich saturated colors, every material clearly distinct; the runes
in vivid turquoise (#2dd4bf). Chunky dwarf proportions in every figure (about three heads tall, built like a boulder,
huge forearms and hands, short stubby legs): never taller or slimmer than the reference.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, shockwave, smoke puff,
poison drop or slash trail is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no
halo, no blur, no transparency. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never pink, magenta, violet or purple in the effects.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. The five columns are the five moments of the same animation, from left to right: 1) start, the calm idle
pose (frame 1 of the reference sheet), 2) wind-up, 3) peak, the gesture and the effect at full strength, 4) release,
the effect dying down, 5) back to the calm idle pose, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another, and nothing crosses into another row or column: not the hammer, the axe, the cannon, the
bear pelt, a braid or an effect. Within a row, all five figures are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. The character as large as possible within its row, the feet at the same height
in all five frames. Every figure entirely visible with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any
pink or magenta on the characters.
```

### 4.7 Thorak A : Cri barbare, Frisson (joindre `thorak-se.png`)

```text
Skill animation sheet for a fantasy tactics video game: one character, 2 skills, one skill per row, five frames per
skill, 10 figures in total. Use the attached image as the exact character reference for every row.

Thorak, the dwarf berserker: the widest of all, a huge bare muscular chest and arms with old scars and turquoise rune
tattoos, a bald head with a tall spiky crest of fiery orange hair, glowing turquoise eyes under heavy orange brows,
an enormous rusty orange beard to his belt in braids tied with iron rings, a pale white fur collar over one shoulder,
spiked iron bracers, a studded leather belt with iron plates, a jagged teal loincloth, and a gigantic long-hafted
double-bladed axe taller than himself with jagged pale ice-blue edges and a round turquoise rune disc.

ROW 1, Thorak, skill "Barbarian cry": a war cry that drives enemies back.
1) Calm idle pose: the axe resting on his shoulder.
2) He fills his chest, head lowered, fists clenched, the axe still on his shoulder.
3) Peak: roaring toward the bottom-right, mouth wide open, beard braids flying back, a cone of cream-white and pale
   sand faceted shockwave shards blasting out of his mouth.
4) The shockwave shards breaking up, his mouth closing.
5) Calm idle pose, a little dust at his feet.

ROW 2, Thorak, skill "Shiver": he rallies his allies.
1) Calm idle pose: the axe resting on his shoulder.
2) He swings the giant axe off his shoulder.
3) Peak: the axe raised high above his head with one hand, the other fist on his chest, mouth open in a shout; golden
   faceted sparks bursting from the blades.
4) The axe lowered, a few golden sparks falling.
5) Calm idle pose, the axe back on his shoulder.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed,. Art style and quality, exactly as the attached reference images: flat 2D vector illustration in a low-poly
faceted style, every form built from large, crisp, clearly separated angular facets; no outlines; each material in 2
or 3 flat tones with hard straight edges and a strong contrast between lit and shadow facets; no gradients, no
texture, no blur; strong light from the upper left; rich saturated colors, every material clearly distinct; the runes
in vivid turquoise (#2dd4bf). Chunky dwarf proportions in every figure (about three heads tall, built like a boulder,
huge forearms and hands, short stubby legs): never taller or slimmer than the reference.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, shockwave, smoke puff,
poison drop or slash trail is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no
halo, no blur, no transparency. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never pink, magenta, violet or purple in the effects.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. The five columns are the five moments of the same animation, from left to right: 1) start, the calm idle
pose (frame 1 of the reference sheet), 2) wind-up, 3) peak, the gesture and the effect at full strength, 4) release,
the effect dying down, 5) back to the calm idle pose, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another, and nothing crosses into another row or column: not the hammer, the axe, the cannon, the
bear pelt, a braid or an effect. Within a row, all five figures are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. The character as large as possible within its row, the feet at the same height
in all five frames. Every figure entirely visible with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any
pink or magenta on the characters.
```

### 4.8 Thorak B : Allonge, Double tranchant (joindre `thorak-se.png`)

```text
Skill animation sheet for a fantasy tactics video game: one character, 2 skills, one skill per row, five frames per
skill, 10 figures in total. Use the attached image as the exact character reference for every row.

Thorak, the dwarf berserker: the widest of all, a huge bare muscular chest and arms with old scars and turquoise rune
tattoos, a bald head with a tall spiky crest of fiery orange hair, glowing turquoise eyes under heavy orange brows,
an enormous rusty orange beard to his belt in braids tied with iron rings, a pale white fur collar over one shoulder,
spiked iron bracers, a studded leather belt with iron plates, a jagged teal loincloth, and a gigantic long-hafted
double-bladed axe taller than himself with jagged pale ice-blue edges and a round turquoise rune disc.

ROW 1, Thorak, skill "Reach": he swings his axe wide to strike from farther away.
1) Calm idle pose: the axe resting on his shoulder.
2) He grips the haft at its very end with both hands and pulls the axe far back behind him.
3) Peak: he sweeps the axe in a huge flat arc toward the bottom-right, both arms fully stretched, a long pale
   ice-blue faceted crescent trail following the blades.
4) The axe at the end of the arc, the crescent breaking up.
5) Calm idle pose, the axe on his shoulder.

ROW 2, Thorak, skill "Double edge": a vicious slash that leaves a bleeding wound.
1) Calm idle pose: the axe resting on his shoulder.
2) He raises the axe high over his shoulder, teeth bared.
3) Peak: he slashes down diagonally toward the bottom-right; two parallel dark red faceted slash trails cut the air in
   front of him, dark red drops flying.
4) The axe low, the trails breaking into red shards.
5) Calm idle pose, one red drop on the blade.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed,. Art style and quality, exactly as the attached reference images: flat 2D vector illustration in a low-poly
faceted style, every form built from large, crisp, clearly separated angular facets; no outlines; each material in 2
or 3 flat tones with hard straight edges and a strong contrast between lit and shadow facets; no gradients, no
texture, no blur; strong light from the upper left; rich saturated colors, every material clearly distinct; the runes
in vivid turquoise (#2dd4bf). Chunky dwarf proportions in every figure (about three heads tall, built like a boulder,
huge forearms and hands, short stubby legs): never taller or slimmer than the reference.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, shockwave, smoke puff,
poison drop or slash trail is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no
halo, no blur, no transparency. The effects stay attached to the character (weapon, hands, body, the ground right
under the feet) and never reach into another cell. Never pink, magenta, violet or purple in the effects.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape 5:2, highest resolution
available. The five columns are the five moments of the same animation, from left to right: 1) start, the calm idle
pose (frame 1 of the reference sheet), 2) wind-up, 3) peak, the gesture and the effect at full strength, 4) release,
the effect dying down, 5) back to the calm idle pose, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another, and nothing crosses into another row or column: not the hammer, the axe, the cannon, the
bear pelt, a braid or an effect. Within a row, all five figures are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. The character as large as possible within its row, the feet at the same height
in all five frames. Every figure entirely visible with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any
pink or magenta on the characters.
```

## 5. Animation d'attente (proposition, à essayer sur les nains)

Le principe : sur le plateau, le héros se tient dans une **pose calme** (la pose 1 de la planche de poses), qui
respire comme aujourd'hui. De temps en temps, quand il ne fait rien, il joue une **petite scène d'attente** de cinq
images qui **part de cette pose et y revient** ; pendant la scène, la respiration s'arrête, puis reprend.

- Une seule bande de 5 images par héros, découpée comme une compétence (`"<héros>:attente"`).
- Le jeu la lance au hasard, toutes les 8 à 15 secondes par héros, jamais sur deux héros en même temps, jamais sur le
  héros qui agit, ni pendant un déplacement, une attaque ou une compétence ; elle se coupe dès qu'il faut une autre pose.
- Sans bande d'attente, le héros respire seulement : rien ne casse pour les héros qui n'en ont pas.

Le jeu sait déjà la jouer (17 décembre) : il suffit d'installer la bande.

### 5.1 Planche d'attente des trois nains (3 × 5)

**Remplacée** par les planches C et D de `docs/prompts-attente-nains.md` (2 héros par planche).

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> nain "faria:attente" "baldur:attente" "thorak:attente"
```

```text
Idle fidget animation sheet for a fantasy tactics video game: three characters, five frames each, 15 figures in
total. The three attached images are the exact character references, in this order: 1) Faria, 2) Baldur, 3) Thorak.

Layout: a strict grid of 3 rows and 5 columns. Image format: landscape 3:2, highest resolution available. Top row =
Faria, middle row = Baldur, bottom row = Thorak. Each row is a short, quiet idle moment while the character waits for
its turn: frame 1 and frame 5 are exactly the same calm idle pose, so that the animation starts and ends on it;
frames 2 to 4 are a small natural gesture. The feet never move from their spot.

TOP ROW, Faria, the dwarf captain: a stout broad-shouldered dwarf woman with no beard, a stern face with heavy blond
eyebrows and glowing pale turquoise eyes, platinum-blond braids tied with gold rings, a huge brown bear pelt worn as
a hooded cloak with the bear's open-jawed head over her head, bulky ivory-white plate armor with gold trim and
engraved knot patterns, a diamond-shaped gold chest plate with a turquoise gem, a round gold belt medallion, a
massive square grey stone warhammer with gold corner plates and a glowing turquoise knot rune, and a short golden
clan sceptre crowned with turquoise crystals.

1) Calm idle pose: feet planted, hammer head-down on the ground beside her, sceptre held low.
2) She lifts the sceptre a little and looks at its turquoise crystals.
3) She rubs a crystal of the sceptre with her thumb, the bear head of her hood tilting, a proud half-smile.
4) She lowers the sceptre again, rolling her shoulders under the pelt.
5) The calm idle pose, exactly as frame 1.

MIDDLE ROW, Baldur, the dwarf gunner: short, round and stocky, bushy brows and bright turquoise eyes, a long
ash-brown beard in braids tied with iron and brass rings, a curled moustache, a round riveted iron helmet with brass
goggles pushed up (turquoise lenses), riveted iron pauldrons over a pale fur collar, a teal-blue padded tunic, a
leather apron, a broad belt with a brass buckle, a short wide-mouthed dark iron hand cannon with brass bands and
turquoise runes, a bandolier of round black bombs with tiny lit orange fuses, and a rolled leather pack on his back.

1) Calm idle pose: the hand cannon held across his body with both hands, no smoke.
2) He lifts one hand off the cannon and pulls the brass goggles down onto his nose.
3) He peers into the muzzle of the cannon through the goggles, one eye squinting.
4) He pushes the goggles back up onto the helmet with a satisfied nod.
5) The calm idle pose, exactly as frame 1.

BOTTOM ROW, Thorak, the dwarf berserker: the widest of all, a huge bare muscular chest and arms with old scars and
turquoise rune tattoos, a bald head with a tall spiky crest of fiery orange hair, glowing turquoise eyes under heavy
orange brows, an enormous rusty orange beard to his belt in braids tied with iron rings, a pale white fur collar over
one shoulder, spiked iron bracers, a studded leather belt with iron plates, a jagged teal loincloth, and a gigantic
long-hafted double-bladed axe taller than himself with jagged pale ice-blue edges and a round turquoise rune disc.

1) Calm idle pose: the axe resting on his shoulder.
2) He rolls his neck, his free fist rubbing the back of his head.
3) He cracks his knuckles in front of his chest, a fierce grin, the beard braids swinging.
4) He shifts the axe higher on his shoulder with a little bounce.
5) The calm idle pose, exactly as frame 1.

Rules for the whole sheet. Within a row it must be exactly the same character in all five figures: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Art style and quality, exactly as the attached reference images: flat
2D vector illustration in a low-poly faceted style, every form built from large, crisp, clearly separated angular
facets; no outlines; each material in 2 or 3 flat tones with hard straight edges and a strong contrast between lit
and shadow facets; no gradients, no texture, no blur; strong light from the upper left; rich saturated colors, every
material clearly distinct; the runes in vivid turquoise (#2dd4bf). Chunky dwarf proportions in every figure (about
three heads tall, built like a boulder, huge forearms and hands, short stubby legs): never taller or slimmer than the
reference. The gesture stays small and readable at a small size: the silhouette changes only a little.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another, and nothing crosses into another row or column: not the hammer, the axe, the cannon, the
bear pelt, a braid or an effect. Within a row, all five figures are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. Keep the relative sizes of the references between the rows, each as large as
possible within its row. Every figure entirely visible with a margin, nothing cropped.

Same camera for every figure: the 3/4 view of the references, seen from slightly above, turned toward the right and
bottom-right of the image, never mirrored toward the left, never seen from behind, never a pure side profile.

No visual effects at all: no sparks, no smoke, no dust, no motion lines, no speed streaks, no impact stars (effects
are added by the game engine). Keep only what is part of the characters: the turquoise eyes, runes and gems, the tiny
fuse flames of Baldur's bombs.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any
pink or magenta on the characters.
```
