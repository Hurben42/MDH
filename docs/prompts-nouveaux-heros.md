# Prompts des dix nouveaux héros (un par faction)

Fiches de jeu : [heros-nouveaux.md](heros-nouveaux.md). Même méthode que les héros existants : **d'abord l'image du
héros** (`<héros>-se.png`), puis, avec cette image jointe, **ses poses de combat** et **son animation de sélection**.
Les **icônes** des compétences se font en deux planches à la fin. Chaque bloc `text` est complet : un seul
copier-coller dans le générateur, fond magenta, la plus haute résolution proposée.

Les images m'arrivent dans l'ordre que tu veux ; dis-moi juste de quel héros et de quelle étape il s'agit.

| Héros | Faction | Rôle | Taille en jeu | Référence de style à joindre (étape 1) |
|---|---|---|---|---|
| [Maboa](#maboa) | Scribs | Soutien offensif | aussi grand qu'Oka | [oka-se.png](../src/assets/heroes/scribs/oka-se.png) |
| [Tavaké](#tavake) | Nalga | Mage guerrier | de la taille de Hunapo | [hunapo-se.png](../src/assets/heroes/nalga/hunapo-se.png) |
| [Bromm](#bromm) | Nain | Soutien (paladin) | un nain trapu, comme Faria | [faria-se.png](../src/assets/heroes/nain/faria-se.png) |
| [Nahuk](#nahuk) | Kawap | Chasseur | de la taille de Bawal | [bawal-se.png](../src/assets/heroes/kawap/bawal-se.png) |
| [Fenka](#fenka) | Gnome | Assassin (voleuse) | une petite gnome, comme Muryn | [muryn-se.png](../src/assets/heroes/gnome/muryn-se.png) |
| [Vivécorce](#vivecorce) | Elfe | Tank (lanceur de troncs) | très grand et élancé, plus grand que Malfuri | [malfuri-se.png](../src/assets/heroes/elfe/malfuri-se.png) |
| [Mouza](#mouza) | Drakko | Assassin | tout petit, comme Kraama | [flink-se.png](../src/assets/heroes/drakko/flink-se.png) |
| [Ymir](#ymir) | Dévian | Tank (guerrier) | aussi grand que Vanatü, le plus grand du jeu | [honur-se.png](../src/assets/heroes/devian/honur-se.png) |
| [Ernest](#ernest) | Nécro | Assassin | de la taille d'un nain | [slam-se.png](../src/assets/heroes/necro/slam-se.png) |
| [Hotaru](#hotaru) | Hexapoda | Soutien (lumière) | grande et fine, comme Shinzu | [shinzu-se.png](../src/assets/heroes/hexapoda/shinzu-se.png) |
| [Skara](#skara) (2ᵉ série) | Scribs | Mage (chamane) | aussi grande qu'Oka | [oka-se.png](../src/assets/heroes/scribs/oka-se.png) |
| [Toa](#toa) (2ᵉ série) | Nalga | Soutien (axolotl) | entre Kraama et Hunapo | [kraama-se.png](../src/assets/heroes/nalga/kraama-se.png) |
| [Elyth](#elyth) (2ᵉ série, jour et nuit) | Elfe | Assassin (esprit du renard) | comme Wyrn | [wyrn-se.png](../src/assets/heroes/elfe/wyrn-se.png) |
| [Kumado](#kumado) (2ᵉ série) | Hexapoda | Chasseur (punaise, kabuki) | trapu, de la hauteur de Jindo | [wagu-se.png](../src/assets/heroes/hexapoda/wagu-se.png) |
| [Korso](#korso) (2ᵉ série) | Nain | Chasseur (pirate) | celle de Merlo | [merlo-se.png](../src/assets/heroes/nain/merlo-se.png) |
| [Amanda](#amanda) (2ᵉ série) | Nécro | Chasseuse (tireuse d'élite) | celle d'Alfred | [alfred-se.png](../src/assets/heroes/necro/alfred-se.png) |

Les liens pointent directement vers les images du jeu (`src/assets/heroes/`) : clique sur un lien pour l'afficher, puis glisse-la dans le générateur.

Ordre conseillé pour chaque héros : **1.** image → je la découpe et l'installe ; **2.** poses ; **3.** animation de
sélection. Les animations de compétences et les planches de marche viendront ensuite, sur le modèle des autres héros.

Mouza est un design **original** : un petit dragon farceur à grandes moustaches, sans reprendre le dessin d'aucun
personnage existant. Ne joindre aucune image d'un personnage de film.

---

## 1. Maboa — Scribs, Soutien offensif <a id="maboa"></a>

### 1.1 Image du héros

Joindre [oka-se.png](../src/assets/heroes/scribs/oka-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : aussi grand qu'Oka.

![Référence de style](../src/assets/heroes/scribs/oka-se.png)

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/scribs maboa-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette, plus one small saturated accent.

Faction look (Scribs, voodoo tribe of scribes): very small frail creatures, as short as gnomes and dwarves,
scrawny and bony, thin stick-like limbs, slightly hunched, oversized clawed hands and feet; tattered charcoal and faded
burgundy cloth, round bone medallion belts; two or three old yellowed parchment scrolls covered with tiny dark
scribbled glyphs tied to the belt; pale green as the only saturated accent.

Maboa, the vulture shaman with a boa: a frail, skinny vulture-headed creature, as tall as the attached
reference, with a bare wrinkled pinkish-grey vulture neck and head, a long hooked pale beak and small patient pale
green eyes; a ruff of ragged dark brown and black feathers around the base of the neck like a tattered collar, ragged
dark feather sleeves along his thin arms; a big thick boa snake, olive-green and dark brown with a pattern of large
dark saddle markings, coiled around his neck and shoulders, its head raised beside his face, mouth open, ready to
strike; one clawed hand holding a small round gourd of pale green venom stoppered with a bone, the other hand resting
on the boa's coils; tattered charcoal loincloth, a bone medallion belt with two scrolls; thin scaly bird legs with
long clawed feet; he stands slightly hunched and patient, like a vulture waiting on a branch.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 1.2 Poses de combat (une ligne de 5)

Joindre la nouvelle image du héros, [maboa-se.png](../src/assets/heroes/scribs/maboa-se.png) (le lien marche dès que l'image du héros est installée).

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> scribs maboa
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Maboa, a frail vulture-headed creature with a bare wrinkled neck, a ragged dark feather ruff, and a big olive-green boa coiled around his neck and shoulders; the boa strikes for him.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: he leans back, the boa's head drawn far back over his shoulder, mouth wide open, the coils tightening.
3) Strike release: the boa lunges out toward the bottom-right at full length from his shoulders, jaws wide open, Maboa leaning forward behind it.
4) Hurt: knocked backward toward the upper-left, the feather ruff ruffled, the boa recoiling around his neck.
5) Knocked out: collapsed on his side, wings of ragged feathers spread flat, the boa lying limp across his body.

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

### 1.3 Animation de sélection

Joindre la nouvelle image du héros, [maboa-se.png](../src/assets/heroes/scribs/maboa-se.png) (le lien marche dès que l'image du héros est installée).

```bash
node scripts/signature-sheet.mjs <planche> scribs maboa --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Maboa, a frail vulture-headed creature with a bare wrinkled neck, a ragged dark feather ruff, and a big olive-green boa coiled around his neck and shoulders. Draw this same character five times, as the five keyframes of a short "patient vulture" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He hunches lower and tilts his bald head, watching, the boa slowly rising beside his face.
3) Climax: he spreads his ragged feather sleeves wide like vulture wings, head thrust forward, the boa raised high and hissing toward the bottom-right.
4) He folds back, the boa coiling down around his shoulders, he lifts the small venom gourd as if offering it.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

---

## 2. Tavaké — Nalga, Mage guerrier <a id="tavake"></a>

### 2.1 Image du héros

Joindre [hunapo-se.png](../src/assets/heroes/nalga/hunapo-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : de la taille de Hunapo.

![Référence de style](../src/assets/heroes/nalga/hunapo-se.png)

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/nalga tavake-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette, plus one small saturated accent.

Faction look (Nalga, warriors of the abyss): sea-dwelling creatures whose lower body is a long thick tail
instead of legs, coiled under them so they stand upright; palette of slate grey, deep sea green, dark teal, muted violet
cloth, worn dark iron, pale bone and pearl; a few small white water bubbles and sea-foam splashes as bright accents.

Tavaké, the beluga telepath, a humanoid beluga whale: a broad strong upper body with arms, and instead of legs
a thick white beluga tail coiled under him ending in a wide flat fluke; smooth pearly white skin with very pale grey
and cream facets; a big round bulging forehead (the beluga's melon), a short rounded beak-like mouth with a gentle
calm smile, small dark calm eyes; around his head, three or four small flat glowing pale cyan symbols (simple rings
and wave signs) floating in a half circle like a telepathic crown; necklaces of white shells and pearls, a shoulder
plate made of a big dark ribbed sea shell, a muted violet sash across the chest, dark iron bracers; one hand raised
with two fingers at his temple, the other hand holding a short heavy staff of pale driftwood topped with a big pearl.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 2.2 Poses de combat (une ligne de 5)

Joindre la nouvelle image du héros, [tavake-se.png](../src/assets/heroes/nalga/tavake-se.png) (le lien marche dès que l'image du héros est installée).

```bash
python3 scripts/pose-sheet.py <planche> nalga tavake
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Tavaké, a humanoid beluga whale with pearly white skin, a big round forehead, a coiled white tail with a wide fluke, shell and pearl necklaces and a driftwood staff topped with a pearl; he strikes with his huge forehead and casts with his pearl staff.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Headbutt wind-up: he rears back on his coiled tail, the big round forehead pulled back, staff held behind.
3) Headbutt release: he lunges toward the bottom-right, the big round forehead driven forward at arm's length, tail stretched.
4) Hurt: knocked backward toward the upper-left, one hand at his temple, the staff held low.
5) Knocked out: lying on his side on the coiled tail, eyes closed, the staff lying flat beside him.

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

### 2.3 Animation de sélection

Joindre la nouvelle image du héros, [tavake-se.png](../src/assets/heroes/nalga/tavake-se.png) (le lien marche dès que l'image du héros est installée).

```bash
node scripts/signature-sheet.mjs <planche> nalga tavake --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Tavaké, a humanoid beluga whale with pearly white skin, a big round forehead, a coiled white tail with a wide fluke, shell and pearl necklaces and a driftwood staff topped with a pearl. Draw this same character five times, as the five keyframes of a short "sonar call" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He closes his eyes and touches his temple with two fingers, the head slightly tilted.
3) Climax: he lifts his head high, mouth open in a silent song, both arms spread, the pearl staff raised, the floating symbols around his head spread wider.
4) He lowers his head and points the pearl staff toward the bottom-right, eyes opened, calm.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

---

## 3. Bromm — Nain, Soutien (paladin) <a id="bromm"></a>

### 3.1 Image du héros

Joindre [faria-se.png](../src/assets/heroes/nain/faria-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : un nain trapu, comme Faria.

![Référence de style](../src/assets/heroes/nain/faria-se.png)

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/nain bromm-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette, plus one small saturated accent.

Faction look (Dwarves, mountain clans): short and extremely wide, about three heads tall, built like boulders,
enormous forearms and fists, tiny stubby legs; faces visible with big noses, bushy eyebrows and huge beards drawn as
chunky triangular shards; oversized gear almost as big as its owner; glowing runes as the saturated accent.

Bromm, the dwarf paladin: a stout broad dwarf in a beautiful ornate golden plate armor (warm gold and pale
gold facets with darker bronze shadows) engraved with sun motifs, a round sun emblem on the chest plate, big rounded
golden pauldrons; a short white cape hanging behind; a huge braided chestnut-brown beard with golden rings; a golden
open-faced helm with a small sun crest; in one hand an enormous one-handed mace with a heavy flanged golden head, as
big as his torso; in the other hand a thick prayer book held always open, its pages glowing a soft warm white-gold,
with a small golden circular seal of runes floating just above the pages; a calm, solemn, kindly face, eyes on the
book.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 3.2 Poses de combat (une ligne de 5)

Joindre la nouvelle image du héros, [bromm-se.png](../src/assets/heroes/nain/bromm-se.png) (le lien marche dès que l'image du héros est installée).

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> nain bromm
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Bromm, a stout dwarf paladin in ornate golden sun-engraved armor with a short white cape, a huge braided beard with gold rings, a huge one-handed golden mace and an open glowing prayer book; he strikes with his huge mace, the book always open in the other hand.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Mace wind-up: the huge mace raised high above his head, the open book held to his chest.
3) Mace release: the mace smashed down toward the bottom-right in front of him, a heavy step forward, the book still open.
4) Hurt: knocked backward toward the upper-left, the book clutched to his chest, the mace trailing.
5) Knocked out: fallen on his back, the mace on the ground beside him, the book closed on his chest.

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

### 3.3 Animation de sélection

Joindre la nouvelle image du héros, [bromm-se.png](../src/assets/heroes/nain/bromm-se.png) (le lien marche dès que l'image du héros est installée).

```bash
node scripts/signature-sheet.mjs <planche> nain bromm --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Bromm, a stout dwarf paladin in ornate golden sun-engraved armor with a short white cape, a huge braided beard with gold rings, a huge one-handed golden mace and an open glowing prayer book. Draw this same character five times, as the five keyframes of a short "prayer seal" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He lifts the open book to his face and reads, lips moving, the mace lowered.
3) Climax: he raises the open book high above his head with one hand, face lifted, the mace held upright like a sceptre, a large flat golden circle of runes drawn on the ground under his feet as part of the pose.
4) He lowers the book and bows his head, the mace resting on his shoulder.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

---

## 4. Nahuk — Kawap, Chasseur <a id="nahuk"></a>

### 4.1 Image du héros

Joindre [bawal-se.png](../src/assets/heroes/kawap/bawal-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : de la taille de Bawal.

![Référence de style](../src/assets/heroes/kawap/bawal-se.png)

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/kawap nahuk-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette, plus one small saturated accent.

Faction look (Kawap, reptilian shamans of wind and lightning): slender reptile people with long tails, sandy
yellow scaly skin (pale yellow-beige with darker ochre scale facets and a lighter cream belly), lizard or cobra heads,
tiny glowing amber eyes, clawed hands and feet; palette of sandy yellow, deep indigo cloth, olive green, dark brown
leather, brass and gold, pale bone; turquoise wind magic drawn as flat jagged angular ribbons as the saturated accent.

Nahuk, the wind hunter, a lean muscular lizard man with sandy yellow scales: on his head a huge mane of long
feathers fanning out around his head and falling down his back like a great chief's feathered war bonnet (cream,
brown and dark indigo feathers with turquoise tips, a beaded brow band); glowing amber eyes, a proud stern face;
clothes of buckskin leather and bison hide: a fringed leather tunic with a shaggy dark brown bison fur collar over the
shoulders, fringed leather leggings, leather wraps on the forearms with small turquoise beads; on his back a tall
leather quiver holding four or five short throwing spears made of pale bison bone; in his hand a hunting spear whose
long pale head is shaped like a curved bison horn, bound to the shaft with leather and two small feathers; a long tail;
a thin flat turquoise ribbon of wind curling around his legs.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 4.2 Poses de combat (une ligne de 5)

Joindre la nouvelle image du héros, [nahuk-se.png](../src/assets/heroes/kawap/nahuk-se.png) (le lien marche dès que l'image du héros est installée).

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> kawap nahuk
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Nahuk, a lean sandy-yellow lizard man with a huge feathered mane like a chief's war bonnet, buckskin and bison-fur clothes, a quiver of bone spears on his back and a spear with a bison-horn head; he throws his bone spears.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Throw wind-up: he leans far back, the bison-horn spear raised behind his head at full arm's reach, the other arm pointing toward the bottom-right.
3) Throw release: his arm snapped forward toward the bottom-right, the hand open and empty just after the throw, the body twisted, the feathered mane flying.
4) Hurt: knocked backward toward the upper-left, one arm raised before his face, the spear held low.
5) Knocked out: lying face down, the feathered mane spread on the ground, the spear lying beside him.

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

### 4.3 Animation de sélection

Joindre la nouvelle image du héros, [nahuk-se.png](../src/assets/heroes/kawap/nahuk-se.png) (le lien marche dès que l'image du héros est installée).

```bash
node scripts/signature-sheet.mjs <planche> kawap nahuk --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Nahuk, a lean sandy-yellow lizard man with a huge feathered mane like a chief's war bonnet, buckskin and bison-fur clothes, a quiver of bone spears on his back and a spear with a bison-horn head. Draw this same character five times, as the five keyframes of a short "wind spirit" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He crouches low, one hand touching the ground, the head turned as if listening to the wind.
3) Climax: he springs up tall, the bison-horn spear raised high overhead, the feathered mane fanned out wide, his tail lashing.
4) He lowers the spear across his body and draws one bone spear from the quiver, looking toward the bottom-right.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

---

## 5. Fenka — Gnome, Assassin (voleuse) <a id="fenka"></a>

### 5.1 Image du héros

Joindre [muryn-se.png](../src/assets/heroes/gnome/muryn-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : une petite gnome, comme Muryn.

![Référence de style](../src/assets/heroes/gnome/muryn-se.png)

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/gnome fenka-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette, plus one small saturated accent.

Faction look (Gnomes, ingenious mechanical engineers): small wiry gnomes about three heads tall with long
pointed ears and huge long noses; dark slate grey cloth, dark gunmetal steel parts with big round rivets, hex bolts and
little pistons, thin glowing orange heat seams; teal-green cloth, worn brown leather, brass rings, goggles and lenses;
glowing bright blue crystal lenses and the orange heat seams as the saturated accents.

Fenka, the gnome thief, a small agile gnome woman: no armor at all, only light clothes; a dark slate hood
pulled low, a dark teal bandana tied over her nose and mouth like an outlaw, leaving only her eyes visible; over one
eye a brass aiming scope with a glowing blue lens and a fine crosshair; long pointed ears poking out of the hood, a
long nose shape under the bandana; a short dark leather jacket with many pockets, fingerless gloves, a belt of small
round copper smoke grenades with little steam valves; on her right forearm a mechanical spring-loaded dagger: a
gunmetal brace with a coiled steel spring and a folding articulated arm ending in a long narrow blade, half extended;
a small bulging sack of loot tied at her hip; crouched low and sly, ready to dart.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 5.2 Poses de combat (une ligne de 5)

Joindre la nouvelle image du héros, [fenka-se.png](../src/assets/heroes/gnome/fenka-se.png) (le lien marche dès que l'image du héros est installée).

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> gnome fenka
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Fenka, a small gnome thief with a dark hood, a teal bandana over her face, a brass aiming scope over one eye, a belt of copper smoke grenades and a spring-loaded mechanical dagger on her forearm; she strikes with the spring-loaded dagger on her forearm.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: crouched very low, the forearm with the spring dagger pulled back, the spring compressed, the scope eye aimed toward the bottom-right.
3) Strike release: the spring fully released, the articulated arm and its long blade shot forward toward the bottom-right far beyond her reach, her body lunging.
4) Hurt: thrown backward toward the upper-left, the hood half fallen, one hand holding the scope.
5) Knocked out: sprawled on her back, the spring dagger folded, the loot sack spilled beside her.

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

### 5.3 Animation de sélection

Joindre la nouvelle image du héros, [fenka-se.png](../src/assets/heroes/gnome/fenka-se.png) (le lien marche dès que l'image du héros est installée).

```bash
node scripts/signature-sheet.mjs <planche> gnome fenka --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Fenka, a small gnome thief with a dark hood, a teal bandana over her face, a brass aiming scope over one eye, a belt of copper smoke grenades and a spring-loaded mechanical dagger on her forearm. Draw this same character five times, as the five keyframes of a short "pickpocket" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She glances over her shoulder, tossing a small copper smoke grenade in her free hand.
3) Climax: she leaps sideways in a sly crouch, the spring dagger snapping half out, one hand holding up a stolen gold coin with a wink.
4) She lands and slips the coin into the loot sack, adjusting the scope over her eye.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

---

## 6. Vivécorce — Elfe, Tank (lanceur de troncs) <a id="vivecorce"></a>

### 6.1 Image du héros

Joindre [malfuri-se.png](../src/assets/heroes/elfe/malfuri-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : très grand et élancé, plus grand que Malfuri.

![Référence de style](../src/assets/heroes/elfe/malfuri-se.png)

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/elfe vivecorce-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette, plus one small saturated accent.

Faction look (Elves, spirits of the ancient forest): creatures half-flesh half-nature, mixing bark, leaves
and moss; palette of moss green, fresh leaf green, bark brown, pale cream, with deep wine-red autumn leaves; soft
cyan-green glowing eyes as the saturated accent; leaves drawn as jagged triangular shards.

Vivécorce, the ent: a tall, thin, very long-limbed tree humanoid, the tallest of the elves, slender rather
than bulky; a body of living dark brown bark with deep vertical grooves and patches of green moss; long knotty
branch-arms ending in twig fingers; legs that end in spreading roots instead of feet; a long narrow face carved in the
bark with two small glowing cyan-green eyes deep in hollows and a crack for a mouth; a crown of leafy branches on his
head with fresh green and a few wine-red leaves, ivy hanging from his shoulders; he holds a freshly torn-out tree trunk
with broken roots at one end, carried on his shoulder ready to be thrown.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 6.2 Poses de combat (une ligne de 5)

Joindre la nouvelle image du héros, [vivecorce-se.png](../src/assets/heroes/elfe/vivecorce-se.png) (le lien marche dès que l'image du héros est installée).

```bash
python3 scripts/pose-sheet.py <planche> elfe vivecorce
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Vivécorce, a very tall, thin ent of dark living bark with moss, long knotty branch-arms, roots for feet, glowing green eyes and a leafy crown, carrying a torn-out tree trunk on his shoulder; he throws tree trunks.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Throw wind-up: the tree trunk lifted high above his head in both branch-arms, his long body arched back.
3) Throw release: both arms swung forward toward the bottom-right, empty, just after the throw, his body bent forward, leaves shaken loose.
4) Hurt: leaning back toward the upper-left, cracked bark, a branch-arm raised, a few leaves falling.
5) Knocked out: toppled like a felled tree, lying at full length on the ground, roots in the air, the trunk beside him.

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

### 6.3 Animation de sélection

Joindre la nouvelle image du héros, [vivecorce-se.png](../src/assets/heroes/elfe/vivecorce-se.png) (le lien marche dès que l'image du héros est installée).

```bash
node scripts/signature-sheet.mjs <planche> elfe vivecorce --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Vivécorce, a very tall, thin ent of dark living bark with moss, long knotty branch-arms, roots for feet, glowing green eyes and a leafy crown, carrying a torn-out tree trunk on his shoulder. Draw this same character five times, as the five keyframes of a short "ancient stomp" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He slowly lifts one root foot, the trunk still on his shoulder, leaves rustling.
3) Climax: he stamps the root foot down hard, the whole long body leaning forward, the trunk raised in one arm, the leafy crown shaking.
4) He straightens up tall again, the trunk lowered across his chest, eyes glowing calmly.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

---

## 7. Mouza — Drakko, Assassin <a id="mouza"></a>

### 7.1 Image du héros

Joindre [flink-se.png](../src/assets/heroes/drakko/flink-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : tout petit, comme Kraama.

![Référence de style](../src/assets/heroes/drakko/flink-se.png)

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/drakko mouza-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette, plus one small saturated accent.

Faction look (Drakko, winged dragonkin): every character has a pair of leathery dragon wings and a horned
draconic head; palette of charcoal black, ash grey, dusty violet cloth, worn iron, brick red fabric; tiny glowing yellow
eyes; fire (ember orange and bright yellow flames) as the saturated accent; wing membranes drawn as flat angular panels.

Mouza, a tiny dragon, the smallest of all the Drakko, full of energy: an original design of a small slim
lizard-like dragon standing upright on two short legs, with a long whip-like tail; red and gold scales (deep red back,
golden belly plates); a big head for his size with two short curled horns, a mane of small orange flames running from
the top of his head down his neck, big lively yellow eyes and a mischievous grin; two very long thin dragon whiskers
growing from his snout and floating in the air in big S-curves, longer than his body; two small red dragon wings with
golden membranes; small sharp golden claws; a tiny dusty violet sash around his waist with a little brass bell and a
string of red firecrackers; he is caught in mid-hop, bouncing on the tips of his toes, claws raised.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 7.2 Poses de combat (une ligne de 5)

Joindre la nouvelle image du héros, [mouza-se.png](../src/assets/heroes/drakko/mouza-se.png) (le lien marche dès que l'image du héros est installée).

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> drakko mouza
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Mouza, a tiny original red-and-gold dragon standing upright, with short curled horns, a mane of little flames, two very long floating whiskers, small wings, a violet sash and a string of red firecrackers; he strikes with his little golden claws.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Pounce wind-up: crouched very low on his toes like a spring, claws raised, tail coiled, whiskers streaming back.
3) Pounce release: leaping forward toward the bottom-right in mid-air, both claws slashing forward, wings open, whiskers flying.
4) Hurt: tumbling backward toward the upper-left, eyes squeezed shut, whiskers tangled.
5) Knocked out: flat on his back, little legs in the air, tongue out, the whiskers lying in loops on the ground.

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

### 7.3 Animation de sélection

Joindre la nouvelle image du héros, [mouza-se.png](../src/assets/heroes/drakko/mouza-se.png) (le lien marche dès que l'image du héros est installée).

```bash
node scripts/signature-sheet.mjs <planche> drakko mouza --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Mouza, a tiny original red-and-gold dragon standing upright, with short curled horns, a mane of little flames, two very long floating whiskers, small wings, a violet sash and a string of red firecrackers. Draw this same character five times, as the five keyframes of a short "firecracker" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He bounces on his toes, shaking his head so the long whiskers swing in big loops.
3) Climax: he jumps high in the air with arms and wings flung wide, a big proud grin, the flame mane standing up, the whiskers spread in two big curls.
4) He lands in a little fighting pose, one claw raised, one fist on his hip, the tail swishing.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

---

## 8. Ymir — Dévian, Tank (guerrier) <a id="ymir"></a>

### 8.1 Image du héros

Joindre [honur-se.png](../src/assets/heroes/devian/honur-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : aussi grand que Vanatü, le plus grand du jeu.

![Référence de style](../src/assets/heroes/devian/honur-se.png)

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/devian ymir-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette, plus one small saturated accent.

Faction look (Devian, frozen north): big northern warriors, fur mantles drawn as big jagged shards, worn iron,
brown leather, dark teal cloth; pale blue ice shards and a little white snow; glowing icy cyan eyes and icy cyan runes
as the saturated accents.

Ymir, the ice viking giant: a colossal viking whose whole body is made of solid blue-white ice (pale ice blue,
white and deeper glacier blue facets), as tall and massive as a giant, bigger than any other Devian; no armor at all:
a bare muscular chest and arms of ice; his skin covered with carved runes glowing bright icy cyan; a viking face of ice
with a heavy brow, a long braided beard of icicles and long hair of frozen strands; a simple dark teal loincloth and a
wide leather belt with an iron buckle; a short shaggy grey fur over one shoulder; around his shoulders and back,
jagged stalagmite-like ice spikes growing out of his body; huge fists; heavy, slow and immovable.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 8.2 Poses de combat (une ligne de 5)

Joindre la nouvelle image du héros, [ymir-se.png](../src/assets/heroes/devian/ymir-se.png) (le lien marche dès que l'image du héros est installée).

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> devian ymir
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Ymir, a colossal viking made entirely of blue-white ice, no armor, glowing cyan runes carved over his body, a beard of icicles and ice spikes growing from his shoulders; he strikes with his huge ice fists.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Punch wind-up: one huge ice fist pulled far back at shoulder height, the body twisted, the other arm forward.
3) Punch release: the huge ice fist driven forward toward the bottom-right at full arm's length, a heavy step forward.
4) Hurt: rocking backward toward the upper-left, a crack across his ice chest, one arm raised.
5) Knocked out: collapsed on his back like a fallen glacier block, cracks across his body, the runes dimmed to pale blue.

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

### 8.3 Animation de sélection

Joindre la nouvelle image du héros, [ymir-se.png](../src/assets/heroes/devian/ymir-se.png) (le lien marche dès que l'image du héros est installée).

```bash
node scripts/signature-sheet.mjs <planche> devian ymir --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Ymir, a colossal viking made entirely of blue-white ice, no armor, glowing cyan runes carved over his body, a beard of icicles and ice spikes growing from his shoulders. Draw this same character five times, as the five keyframes of a short "glacier wall" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He plants his feet wide and lowers his head, his fists clenched, the runes brightening.
3) Climax: he slams both fists against his ice chest and roars, head thrown back, the ice spikes on his shoulders standing tall.
4) He lowers his arms and stands immovable, fists at his sides, breath frosting.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 8.4 Stalagmites (Muraille de stalagmites)

Une planche de **6 images sur une rangée** : la stalagmite surgit du sol (images 1 à 3), se tient debout (image 4, celle
qui reste sur le plateau tant qu'elle a son PV), puis vole en éclats quand on la détruit (images 5 et 6). Le jeu la pose
sur chacune des cases autour d'Ymir et lui met sa jauge d'1 PV au-dessus.

Joindre l'image du héros, [ymir-se.png](../src/assets/heroes/devian/ymir-se.png), pour le style et les couleurs de la
glace (ses runes cyan).

```text
Animation sheet for a fantasy tactics video game: ONE stalagmite of ice summoned by a frost giant, bursting out of
the ground on a single floor cell, seen from the isometric game camera (looking down at about 30 degrees), in 6
frames on one row on a plain flat solid magenta (#FF00FF) background. Every frame the same size, separated by wide
magenta gutters, nothing touching between frames.

The stalagmite: a cluster of three sharp spikes of pale blue glacier ice rising from one base, the middle spike the
tallest (about one and a half times the width of the cell), the two side spikes shorter and leaning outward, faceted
low-poly shapes, a faint cyan rune glowing in the ice of the middle spike, a few shards and frost around the base.

From left to right:
1) The ground cracks: only a small ring of broken ice and frost on the cell, a few tips of ice just piercing through.
2) The spikes burst halfway out of the ground, ice chips flying up.
3) The spikes at full height, slightly overshooting, a puff of frost around the base.
4) The finished stalagmite, standing still, at rest: this frame is the one that stays on the board, keep it clean.
5) It is hit and shatters: the spikes crack and break into big chunks flying outward.
6) Only small ice shards and a frosty crack remain on the ground, fading.

The base of the stalagmite stays at exactly the same place in every frame (the centre of the cell), and the
stalagmite has the same size in frames 3 to 5.

Same art style as the attached character: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per facet separated by hard straight edges, no gradients, soft light from the upper left. Ice blue, white
and pale cyan only.

No floor tile drawn, no ground line, no cast shadow, no scenery, no character, no text, no labels, no numbers, no
frame, no watermark. Image format 3:1, highest resolution available.
```

---

## 9. Ernest — Nécro, Assassin <a id="ernest"></a>

### 9.1 Image du héros

Joindre [slam-se.png](../src/assets/heroes/necro/slam-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : de la taille d'un nain.

![Référence de style](../src/assets/heroes/necro/slam-se.png)

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/necro ernest-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette, plus one small saturated accent.

Faction look (Necro, necromancers and undead revenants): pale, sickly, cold tones (ashen blue-grey, pale teal,
bone white); dark charcoal iron and dark violet cloth, rusty, tattered and old; ghostly spectral matter drawn as solid
flat shapes of pale cyan and spectral teal (#2dd4bf), never as a blurry glow; spectral teal is the only saturated accent.

Ernest, the bone rat, a dwarf-sized rat creature standing on its hind legs, made of spirit and recomposed bones:
its skeleton of yellowed bone (a long rat skull with big front incisors, a ribcage, bony limbs and a long bony tail
made of small vertebrae) is held together and filled out by solid flat spectral teal ectoplasm that forms the rest of
its body, its ears and the tip of its tail; two small glowing spectral teal eyes in the skull; a few rusty iron rings
and nails holding the bones, a tattered dark violet scarf around the neck; long bony claws, each hand ending in two
long curved bone blades like big rat claws; a lean, crouched, twitchy hunting pose, ready to dart.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 9.2 Poses de combat (une ligne de 5)

Joindre la nouvelle image du héros, [ernest-se.png](../src/assets/heroes/necro/ernest-se.png) (le lien marche dès que l'image du héros est installée).

```bash
python3 scripts/pose-sheet.py <planche> necro ernest
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Ernest, a dwarf-sized rat creature of yellowed recomposed bones filled with solid spectral teal ectoplasm, a long rat skull with big incisors, a bony tail, a tattered violet scarf and long curved bone claw blades; he strikes with his long bone claw blades and his incisors.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: crouched low on all fours like a rat about to pounce, both claw blades drawn back, tail raised.
3) Strike release: lunging forward toward the bottom-right, both bone claw blades slashing forward, incisors bared.
4) Hurt: thrown backward toward the upper-left, the skull turned aside, a few bones loosened from the ectoplasm.
5) Knocked out: collapsed into a heap of bones on the ground, the spectral teal ectoplasm faded to pale grey.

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

### 9.3 Animation de sélection

Joindre la nouvelle image du héros, [ernest-se.png](../src/assets/heroes/necro/ernest-se.png) (le lien marche dès que l'image du héros est installée).

```bash
node scripts/signature-sheet.mjs <planche> necro ernest --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Ernest, a dwarf-sized rat creature of yellowed recomposed bones filled with solid spectral teal ectoplasm, a long rat skull with big incisors, a bony tail, a tattered violet scarf and long curved bone claw blades. Draw this same character five times, as the five keyframes of a short "twitchy scavenger" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He sniffs the air, the long skull raised, whiskers of ectoplasm twitching, the tail curling.
3) Climax: he rears up tall on his hind legs, both bone claw blades spread wide, incisors bared in a hiss.
4) He drops back into his crouch and scrapes his two claw blades together, the tail swishing.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

---

## 10. Hotaru — Hexapoda, Soutien (lumière) <a id="hotaru"></a>

### 10.1 Image du héros

Joindre [shinzu-se.png](../src/assets/heroes/hexapoda/shinzu-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : grande et fine, comme Shinzu.

![Référence de style](../src/assets/heroes/hexapoda/shinzu-se.png)

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/hexapoda hotaru-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette, plus one small saturated accent.

Faction look (Hexapoda, insect warriors with a feudal Japanese look): an upright humanoid insect, chitin shell
shaped like lacquered plates, dark brown-black lacquer; two antennae; amber (#f59e0b) is the faction accent (amber
eyes, small amber resin beads). No bright blue and no bright red dominating a costume.

Hotaru, the firefly geisha, tall, slender and graceful: an elegant upright firefly woman with a small dark
insect head, large round amber eyes, a pale painted face with small deep red lips, two long thin antennae rising from
a tall geisha hairstyle of dark lacquered loops pinned with long hairpins, small white blossoms and amber beads; a
sumptuous floor-length geisha kimono of deep night indigo-black covered with a large incredible cherry blossom pattern
(blossoms in white and pale blush with deep crimson centers, dark branches, fine gold threads), a wide obi sash of
gold and dark red tied in a big bow at the back; her dark lacquered wing covers open behind her shoulders like a
short cape, and below the obi her round firefly abdomen glows a soft yellow-green like a paper lantern (drawn as flat
solid shapes); in one hand a folding fan with a cherry blossom pattern, half open; in the other hand a round red-and-
cream paper lantern (chōchin) hanging from a short dark stick, three or four small fireflies glowing yellow-green
inside it; a couple of fireflies and cherry petals floating around her.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 10.2 Poses de combat (une ligne de 5)

Joindre la nouvelle image du héros, [hotaru-se.png](../src/assets/heroes/hexapoda/hotaru-se.png) (le lien marche dès que l'image du héros est installée).

```bash
python3 scripts/pose-sheet.py <planche> hexapoda hotaru
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Hotaru, a tall slender firefly geisha with a pale painted face, amber eyes, antennae, a tall pinned hairstyle, an indigo kimono with a large cherry blossom pattern, a gold obi, a glowing yellow-green firefly abdomen, a fan and a paper lantern; she casts with her lantern and her fan.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Cast wind-up: the fan opened wide and raised, the lantern pulled back, the body turned gracefully, the wing covers lifted.
3) Cast release: the lantern thrust forward toward the bottom-right at arm's length, the fan swept open behind her, the abdomen glowing brighter.
4) Hurt: bent backward toward the upper-left, the fan raised before her face, the lantern swinging.
5) Knocked out: fallen on her side, the kimono spread like a flower on the ground, the fan closed, the lantern on the ground.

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

### 10.3 Animation de sélection

Joindre la nouvelle image du héros, [hotaru-se.png](../src/assets/heroes/hexapoda/hotaru-se.png) (le lien marche dès que l'image du héros est installée).

```bash
node scripts/signature-sheet.mjs <planche> hexapoda hotaru --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Hotaru, a tall slender firefly geisha with a pale painted face, amber eyes, antennae, a tall pinned hairstyle, an indigo kimono with a large cherry blossom pattern, a gold obi, a glowing yellow-green firefly abdomen, a fan and a paper lantern. Draw this same character five times, as the five keyframes of a short "geisha's lure" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She opens her fan slowly in front of her face, only the amber eyes visible above it.
3) Climax: she turns gracefully with the lantern raised high, the fan swept wide, the kimono sleeves flowing, the firefly abdomen glowing bright.
4) She lowers the lantern and bows slightly, the fan closing, a few petals around her.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

---

## 11. Icônes des compétences (trois planches)

Même gabarit que `docs/prompts-icones.md` : joindre [icones-style-scribs.png](references-icones/icones-style-scribs.png) comme **référence de style**.

![Référence de style des icônes](references-icones/icones-style-scribs.png)

Les passifs ont le fond ardoise et le fin cadre doré. Les icônes sont numérotées dans l'ordre des compétences de la fiche.

### 11.A Planche A : Maboa, Tavaké, Bromm, Nahuk (20 icônes)

Découpe : chaque icône va dans le dossier de sa faction.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/_nouveaux-A maboa-1 maboa-2 maboa-3 maboa-4 maboa-5 tavake-1 tavake-2 tavake-3 tavake-4 tavake-5 bromm-1 bromm-2 bromm-3 bromm-4 bromm-5 nahuk-1 nahuk-2 nahuk-3 nahuk-4 nahuk-5
mv src/assets/icons/_nouveaux-A/maboa-*.png src/assets/icons/scribs/
mv src/assets/icons/_nouveaux-A/tavake-*.png src/assets/icons/nalga/
mv src/assets/icons/_nouveaux-A/bromm-*.png src/assets/icons/nain/
mv src/assets/icons/_nouveaux-A/nahuk-*.png src/assets/icons/kawap/
```

```text
Game ability icon sheet: exactly 20 square icons arranged in a grid of 5 columns and 4 rows, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Maboa – Venin du boa (choose: heal allies anywhere, or poison enemies anywhere): a boa head dripping one green drop that splits into a small green cross on one side and a skull on the other; teal background.
2) Maboa – Constriction (the boa squeezes an enemy: damage and immobilization): a thick snake coil wrapped tight around a small silhouette; deep crimson background.
3) Maboa – Coup de boa (melee bite at 2 squares, poison): a boa striking forward with wide open jaws and two fangs, one green drop; olive green background.
4) Maboa – Envol du vautour (flies, extra movement): a vulture with spread ragged wings rising above a curved arrow; deep indigo background.
5) Maboa – Charognard (passive: stronger against wounded enemies): a vulture perched above a cracked half-empty heart; charcoal slate background with a thin gold frame.
6) Tavaké – Sonar (reveals invisible enemies in a 5x5 zone anywhere): concentric sound rings spreading from a beluga head over a grid, one hidden silhouette appearing; teal background.
7) Tavaké – Onde mentale (zone damage and attack penalty): a head silhouette sending a jagged psychic wave onto a square zone; dark violet background.
8) Tavaké – Suggestion (moves an enemy by mind control): a small silhouette pulled by thin glowing threads from a floating eye, a curved arrow; deep indigo background.
9) Tavaké – Coup de melon (headbutt, push and blindness): a big round beluga forehead hitting a small silhouette that flies back with stars; deep crimson background.
10) Tavaké – Écholocation (passive: cannot be blinded, sees invisible enemies nearby): an open eye inside sound wave rings, a crossed-out blindfold; charcoal slate background with a thin gold frame.
11) Bromm – Sceau de pureté (heal and remove a condition): a golden circular seal of runes above a small figure with a white cross; teal background.
12) Bromm – Sceau de protection (defense die and armor): a golden runic seal shaped like a round shield; deep indigo background.
13) Bromm – Sceau de lumière (glyph on the ground that heals allies standing on it): a glowing golden square of runes on the ground with small rising green crosses; olive green background.
14) Bromm – Sceau du châtiment (trap seal: damage and blindness): a golden seal on the ground with a bright bolt striking up into a closed eye; deep crimson background.
15) Bromm – Grand sceau sacré (big seal around him: heal and attack bonus): a huge golden ring of runes around a mace and an open book, small figures inside; burnt orange background.
16) Nahuk – Esprit du vent (becomes invisible and teleports): a fading lizard silhouette dissolving into a turquoise wind spiral; teal background.
17) Nahuk – Collet du vent (trap: damage and immobilization): a small whirlwind snare closing around a foot on the ground; olive green background.
18) Nahuk – Lance des tempêtes (spear throw: damage and push): a bone spear with a bison-horn head flying on a gust of wind; deep crimson background.
19) Nahuk – Bourrasque (line: push back and slow): three straight wind streaks pushing two small silhouettes backward; deep indigo background.
20) Nahuk – Traqueur (passive: stronger attacks while invisible): a feathered spear tip coming out of a faded dotted silhouette; charcoal slate background with a thin gold frame.
```

### 11.B Planche B : Fenka, Vivécorce, Mouza, Ymir (19 icônes)

Découpe : chaque icône va dans le dossier de sa faction.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/_nouveaux-B fenka-1 fenka-2 fenka-3 fenka-4 fenka-5 vivecorce-1 vivecorce-2 vivecorce-3 vivecorce-4 vivecorce-5 mouza-1 mouza-2 mouza-3 mouza-4 mouza-5 ymir-1 ymir-2 ymir-3 ymir-4
mv src/assets/icons/_nouveaux-B/fenka-*.png src/assets/icons/gnome/
mv src/assets/icons/_nouveaux-B/vivecorce-*.png src/assets/icons/elfe/
mv src/assets/icons/_nouveaux-B/mouza-*.png src/assets/icons/drakko/
mv src/assets/icons/_nouveaux-B/ymir-*.png src/assets/icons/devian/
```

```text
Game ability icon sheet: exactly 19 square icons arranged in a grid of 5 columns and 4 rows, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Fenka – Fumigène à vapeur (smoke zone: she passes and sees through obstacles, enemies blinded): a copper smoke grenade bursting into a square cloud with a wall shape fading inside it; dark violet background.
2) Fenka – Lame à ressort (melee attack at 2 squares): a spring-loaded articulated arm shooting a long blade forward; deep crimson background.
3) Fenka – Visée mécanique (half dice, critical on 3+): a brass scope crosshair on a single six-sided die; teal background.
4) Fenka – Jet de vapeur (defense and movement penalty): a hot jet of steam from a small valve hitting a shield; burnt orange background.
5) Fenka – Vol à la tire (passive: steals energy on a melee hit): a gloved hand snatching a small glowing energy orb from a pocket; charcoal slate background with a thin gold frame.
6) Vivécorce – Lancer de tronc (passive: first critical with a trunk throw gives 2 XP): a flying tree trunk with a small golden star; charcoal slate background with a thin gold frame.
7) Vivécorce – Piétinement (stomp around him: damage and lose energy): a big root foot stamping the ground with a cracked ring around it; burnt orange background.
8) Vivécorce – Racines (immobilization and defense penalty): thick roots bursting from the ground and wrapping around two legs; olive green background.
9) Vivécorce – Étreinte des branches (holds an enemy in melee, slows): long knotty branches gripping a small silhouette; deep indigo background.
10) Vivécorce – Bois sec (weakness: burning hurts him twice): a piece of dry bark catching fire with two small flames; deep crimson background.
11) Mouza – Aura protectrice (passive, Drakko: no critical hit against him): a small dragon silhouette inside a ring that breaks a six-sided die; charcoal slate background with a thin gold frame.
12) Mouza – Étincelle (passive: critical on 5+): a firecracker spark bursting over a six-sided die; charcoal slate background with a thin gold frame.
13) Mouza – Saut du pétard (leaps onto an enemy and attacks): a tiny dragon leaping in a high arc onto a silhouette, small claws out; deep crimson background.
14) Mouza – Griffes de lanterne (next attack: damage and burning): a golden claw glowing like a red paper lantern, small flames; burnt orange background.
15) Mouza – Nuage de poudre (disengage, invisible, extra movement): a burst of red smoke with a string of firecrackers and a fading silhouette; dark violet background.
16) Ymir – Muraille de stalagmites (ice spikes rise on every square around him): a ring of eight sharp stalagmites around a big figure, seen from slightly above; deep indigo background.
17) Ymir – Chute de stalactites (up to 2 enemies: damage and immobilization): two icicles falling from above onto two small silhouettes; teal background.
18) Ymir – Runes de givre (passive: armor for each stalagmite next to him): a glowing cyan rune on an ice shield with small stalagmites; charcoal slate background with a thin gold frame.
19) Ymir – Sang glacé (passive: heals when his stalactites immobilize): a frozen heart with a small green cross; charcoal slate background with a thin gold frame.
```

### 11.C Planche C : Ernest, Hotaru (10 icônes)

Découpe : chaque icône va dans le dossier de sa faction.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/_nouveaux-C ernest-1 ernest-2 ernest-3 ernest-4 ernest-5 hotaru-1 hotaru-2 hotaru-3 hotaru-4 hotaru-5
mv src/assets/icons/_nouveaux-C/ernest-*.png src/assets/icons/necro/
mv src/assets/icons/_nouveaux-C/hotaru-*.png src/assets/icons/hexapoda/
cp src/assets/icons/hexapoda/akito-essaim.png src/assets/icons/hexapoda/hotaru-essaim.png   # passif d'armée de la Ruche
```

```text
Game ability icon sheet: exactly 10 square icons arranged in a grid of 5 columns and 2 rows, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Ernest – Insensible au charme (passive: cannot be pulled, pushed or moved by enemies): a rat skull with a broken puppet string and a crossed-out arrow; charcoal slate background with a thin gold frame.
2) Ernest – Morsure putride (passive: poison on a 5+): big rat incisors biting, with one green drop and a die showing five; charcoal slate background with a thin gold frame.
3) Ernest – Galopade (disengage, extra movement): a bony rat running fast with a long curved arrow behind it; teal background.
4) Ernest – Galerie d'os (burrows and comes out further away): a tunnel hole in the ground with a bony tail disappearing and a second hole further away; olive green background.
5) Ernest – Ronge-os (melee attack ignoring armor): big rat incisors gnawing through a cracked armor plate; deep crimson background.
6) Hotaru – Signal (marks an enemy: cannot be invisible, allies attack it better): a firefly light shining down onto one small silhouette with a target mark; burnt orange background.
7) Hotaru – Faux signal (lure: pulls an enemy toward her): a glowing paper lantern drawing a small silhouette closer with a curved arrow; dark violet background.
8) Hotaru – Éclair (flash around her: blindness): a bright yellow-green flash burst around a firefly, a closed eye; teal background.
9) Hotaru – Synchronie (allies around gain defense, and attack if several): three fireflies blinking together in a ring; deep indigo background.
10) Hotaru – Toxines (passive: poisons whoever hits her in melee): a firefly abdomen with a green drop and a cracked fist; charcoal slate background with a thin gold frame.
```

## 12. Skara — Scribs, Mage (chamane), deuxième série <a id="skara"></a>

### 12.1 Image du héros

Joindre [oka-se.png](../src/assets/heroes/scribs/oka-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : aussi grande qu'Oka. Tu peux joindre en
plus ton image du chaman à coiffe turquoise, en précisant : « second image: only an inspiration for the tribal shaman
outfit and the pose, not for the style, the colors or the body ».

![Référence de style](../src/assets/heroes/scribs/oka-se.png)

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/scribs skara-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette for the body and the cloth.

Faction look (Scribs, voodoo tribe of scribes): very small frail creatures, as short as gnomes and dwarves,
scrawny and bony, thin stick-like limbs, slightly hunched, oversized clawed hands and feet; tattered charcoal and faded
burgundy cloth, round bone medallion belts; two or three old yellowed parchment scrolls covered with tiny dark
scribbled glyphs tied to the belt.

Skara, the macaw shamaness who scarifies her allies: a small, frail female macaw-headed creature, as tall as the
attached reference, with a big hooked ivory and black macaw beak, a bare white cheek patch striped with thin dark
lines, and narrow pale green eyes; on her head a huge fan-shaped headdress of long macaw feathers, scarlet red at the
center, then bright yellow, then deep blue at the tips, spreading wide behind her head and shoulders, with two pale
bone feathers pinned at the front; very long straight scarlet red hair falling from under the headdress down her
back, far longer than her body, trailing on the ground behind her like a train; thin grey-brown arms covered with
dark ink tattoos of spirals and glyphs and rows of small raised red scar marks; a necklace of bones and small beads,
a short ragged collar of red and blue feathers on her shoulders; a tattered charcoal and faded burgundy loincloth
with a long front panel painted with jungle tribal patterns, a bone medallion belt with a large round red stone
medallion and two parchment scrolls; one clawed hand holding a tall wooden staff wrapped with cloth strips and cords,
topped with a carved grey stone head engraved with a spiral glyph, a few macaw feathers tied under it; the other
clawed hand holding a thin sharp bone stylus dripping with red ink; thin scaly bird legs with long clawed feet; she
stands slightly hunched, head tilted, staff planted, a jungle voodoo shamaness. The scarlet, yellow and blue of the
macaw feathers and the red hair are her saturated accents; everything else stays muted.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 12.2 Poses de combat (une ligne de 5)

Joindre [skara-se.png](../src/assets/heroes/scribs/skara-se.png).

```bash
python3 scripts/pose-sheet.py <planche> scribs skara
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Skara, a small frail macaw shamaness wearing a bone macaw-skull mask with a dark grey hooked beak, a huge fan headdress of red, yellow and blue feathers, a very long red feather mane trailing on the ground behind her, a tall staff topped with a spiral-carved stone, and a thin bone stylus tipped with red ink; she never fights hand to hand, she casts from a distance with her staff.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Cast wind-up: she leans back and lifts the staff high with both hands, the spiral stone above her head, the headdress feathers flaring open.
3) Cast release: she thrusts the staff forward toward the bottom-right at arm's length, the spiral stone pointing at the target, her body leaning behind it, the red mane swinging.
4) Hurt: knocked backward toward the upper-left, the headdress ruffled, the staff held across her chest, one foot off the ground.
5) Knocked out: collapsed on her side, the headdress feathers spread flat like a fan, the red mane pooled around her, the staff lying beside her.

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

### 12.3 Animation de sélection

Joindre [skara-se.png](../src/assets/heroes/scribs/skara-se.png).

```bash
node scripts/signature-sheet.mjs <planche> scribs skara --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Skara, a small frail macaw shamaness wearing a bone macaw-skull mask with a dark grey hooked beak, a huge fan headdress of red, yellow and blue feathers, a very long red feather mane trailing on the ground behind her, a tall staff topped with a spiral-carved stone, and a thin bone stylus tipped with red ink. Draw this same character five times, as the five keyframes of a short "blood rite" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She raises the bone stylus in front of her beak and tilts her head, the headdress feathers starting to open.
3) Climax: the headdress fully fanned out like a macaw displaying, she slashes the stylus through the air toward the bottom-right, the staff planted firmly, the red mane lifting behind her.
4) She lowers the stylus and taps the foot of the staff on the ground, the feathers folding back.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 12.4 Icônes des compétences (5 icônes)

Joindre [icones-style-scribs.png](references-icones/icones-style-scribs.png) comme **référence de style**. Les icônes sont
numérotées dans l'ordre des compétences du jeu : Pacte de sang, Cicatrisation, Parade de l'ara, Scarification, Poupée d'encre.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/scribs skara-1 skara-2 skara-3 skara-4 skara-5
```

```text
Game ability icon sheet: exactly 5 square icons arranged in a single row of 5 columns, read left to right,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping. Image format: wide landscape 5:1.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Skara – Pacte de sang (passive: each critical hit of a scarified ally gives him back 1 HP): two clawed hands clasped together, one red drop falling from them and turning into a small bright heart; charcoal slate background with a thin gold frame.
2) Skara – Cicatrisation (heals 1 HP and stops bleeding): a forearm with a row of red scar marks closing under a pale green leaf bandage, a small green cross above; teal background.
3) Skara – Parade de l'ara (blinds the enemies around her): a wide open fan of red, yellow and blue macaw feathers with a dazzling flash at its center, a small closed eye below; burnt orange background.
4) Skara – Scarification (cuts an ally: he loses HP and bleeds, but gains attack dice): a bone stylus carving three red scar lines on a raised clenched fist, three red drops, a small upward arrow beside the fist; deep crimson background.
5) Skara – Poupée d'encre (voodoo doll: damage and bleeding on a distant enemy): a small stitched cloth doll pierced by a bone needle, dark ink dripping from the wound; dark violet background.
```

---

## 13. Toa — Nalga, Soutien (axolotl), deuxième série <a id="toa"></a>

### 13.1 Image du héros

Joindre [kraama-se.png](../src/assets/heroes/nalga/kraama-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : entre Kraama et Hunapo. Tu peux joindre en
plus tes deux images d'axolotl, en précisant : « other images: only an inspiration for the colors and the creature,
not for the style ».

Le fond reste magenta : les branchies sont donc demandées en corail, saumon, lavande et turquoise, sans rose vif ni
magenta, pour que le détourage ne les mange pas.

![Référence de style](../src/assets/heroes/nalga/kraama-se.png)

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/nalga toa-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated accents on the gills and fins.

Faction look (Nalga, warriors of the abyss): sea-dwelling creatures whose lower body is a long thick tail
instead of legs, coiled under them so they stand upright; palette of slate grey, deep sea green, dark teal, muted violet
cloth, worn dark iron, pale bone and pearl; a few small white water bubbles and sea-foam splashes as bright accents.

Toa, the axolotl reef-keeper, a small larval axolotl who never grew legs: a short chubby upright upper body with two
small thin arms and four-fingered hands, and instead of legs a long smooth tail coiled under him, ending in a tall
wavy fin that runs up along his back; no feet at all. Smooth pearly cream-white skin with very pale lilac shadow
facets and a few small soft spots on the head. A big wide flat rounded head, much wider than the body, with a broad
friendly smile and two large round glossy dark eyes set far apart. On each side of the head, three long feathery
external gills spreading out like branches of coral, each one fading from coral orange at the base to salmon, then
lavender, with turquoise tips; the fin of the tail and back in the same coral, lavender and turquoise. Never any
hot pink or magenta on the character. A necklace of small white shells and one big pearl, a muted violet sash tied
around the waist, a small net bag of coral twigs at the hip. Under one arm he hugs an enormous spiral conch shell,
almost as big as his body, cream and pale orange with a turquoise lip, its opening turned forward like a horn. In
the other hand he holds a staff made of one long branch of pale red coral, forked at the top. Three small white
bubbles near his gills. He stands upright on his coiled tail, gentle and cheerful.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 13.2 Poses de combat (une ligne de 5)

Joindre [toa-se.png](../src/assets/heroes/nalga/toa-se.png).

```bash
python3 scripts/pose-sheet.py <planche> nalga toa
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Toa, a small larval axolotl with no legs who stands upright on a long coiled cream-white tail with a coral, lavender and turquoise fin, a big wide smiling head with large dark eyes and three feathery coral-and-lavender gills on each side, a shell necklace with a big pearl, a violet sash, a net bag at the hip, an enormous spiral conch shell with a turquoise lip hugged under one arm, and a tall forked staff of red coral in the other hand. He has no feet: in every pose he rests on his coiled tail.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: he leans back on his tail and lifts the coral staff high behind his head with one hand, the conch held tight under the other arm, gills flared.
3) Strike release: he swings the coral staff down and forward toward the bottom-right, body stretched behind it, the tail uncoiling a little to push him forward.
4) Hurt: knocked backward toward the upper-left, eyes shut, gills drooping, the conch slipping in his arm, the tail fin flung up.
5) Knocked out: lying flat on his side, the tail loose and stretched out, gills limp, the conch rolled beside him and the staff on the ground.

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

### 13.3 Animation de sélection

Joindre [toa-se.png](../src/assets/heroes/nalga/toa-se.png).

```bash
node scripts/signature-sheet.mjs <planche> nalga toa --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Toa, a small larval axolotl with no legs who stands upright on a long coiled cream-white tail with a coral, lavender and turquoise fin, a big wide smiling head with large dark eyes and three feathery coral-and-lavender gills on each side, a shell necklace with a big pearl, a violet sash, a net bag at the hip, an enormous spiral conch shell with a turquoise lip hugged under one arm, and a tall forked staff of red coral in the other hand. Draw this same character five times, as the five keyframes of a short "call of the conch" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He plants the staff and lifts the big conch toward his mouth with one arm, cheeks starting to puff, gills rising.
3) Climax: he blows into the narrow end of the conch, cheeks fully puffed, eyes closed, the wide turquoise mouth of the conch pointed up toward the upper-right, all six gills spread wide open, the tail fin fanned out.
4) He lowers the conch back under his arm with a happy open smile, gills settling.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 13.4 Icônes des compétences (5 icônes)

Joindre [icones-style-scribs.png](references-icones/icones-style-scribs.png) comme **référence de style**.
Les icônes sont numérotées dans l'ordre des compétences du jeu : Peau neuve, Barrière de corail, Remous, Chant de la
conque, Marée de corail.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/nalga toa-1 toa-2 toa-3 toa-4 toa-5
```

```text
Game ability icon sheet: exactly 5 square icons arranged in a single row of 5 columns, read left to right,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping. Image format: wide landscape 5:1.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Toa – Peau neuve (passive: he regenerates 1 HP at the start of every turn): a small cream axolotl tail tip growing back out of a fading old pale skin, a small green cross beside it; charcoal slate background with a thin gold frame.
2) Toa – Barrière de corail (plants up to three coral barriers that block enemies, then burst): three branches of red-orange coral standing in a row like a fence on the ground, turquoise tips; teal background.
3) Toa – Remous (a blast from the conch pushes an enemy back): a big spiral conch shell blowing a curling wave of water that throws a small silhouette backward; deep indigo background.
4) Toa – Chant de la conque (allies around gain defense and lose a condition): a spiral conch shell with three round sound rings spreading from it, a small round shield inside the rings; olive green background.
5) Toa – Marée de corail (all his corals burst at once: damage to enemies, healing to allies): a branch of red coral exploding into sharp shards on one side and into small green crosses on the other, over a rising wave; deep crimson background.
```

### 13.5 Le corail : dessin et animation (2 lignes de 5)

Le corail est un **objet qui reste sur la case**, comme la fosse d'Oktav. La planche a deux lignes :

- **`corail`** : la pousse (images 1 et 2), le corail **au repos** (image 3, affichée le tour de la pose), puis le
  même corail **armé** (images 4 et 5, affichées en alternance au second tour, quand il peut éclater) ;
- **`corail-eclat`** : l'éclat, joué quand un ennemi s'approche ou sur « Marée de corail ».

Joindre [toa-se.png](../src/assets/heroes/nalga/toa-se.png) comme référence de style et de couleurs uniquement.

```bash
python3 scripts/fx-sheet.py <planche> 5 corail corail-eclat
```

```text
Visual effects sprite sheet for a fantasy tactics video game: one ground object, a coral bush, in two animations of
five frames each, 10 images in total. Use the attached image only as a reference for the art style and for the
colors of the coral staff; do not draw that character or any character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 16:9 aspect ratio.
Each row is one animation. In every row the five columns are five steps, from left to right.

Camera and ground: everything is seen from the same 3/4 view from above as an isometric game board. The coral
stands on flat ground: its footprint on the ground is a flat ellipse about twice as wide as it is tall, never a full
round circle seen from the top and never a pure side view. The coral rises straight up from that ellipse. In each
cell the ellipse is centred, and its centre is at the same place in all 10 cells, so that the frames line up when
played one after the other. Same scale in all 10 cells.

The coral: a low sturdy bush of five thick forked branches of red-orange coral, the tallest in the middle, lighter
salmon orange on the lit side and darker brick red on the shadow side, every branch ending in a small turquoise tip.
It grows out of a small ring of pale sand-colored pebbles and two tiny cream shells that marks the ellipse. The bush
is about as tall as its ellipse is wide and fills about 60% of the width of its cell.

ROW 1, the coral grows, then stands, then is armed.
1) Three short coral stubs with turquoise tips breaking out of the pebble ring, a few small sand shards lifting.
2) The bush at half height, five branches starting to fork, sand shards thrown outward around it.
3) The complete coral bush at rest: full size, calm and still, turquoise tips, nothing flying around it.
4) Exactly the same bush as in frame 3, same shape, same size, same place, but armed: every tip is now bright
   yellow-orange instead of turquoise, and three small sharp yellow-orange spark shapes float just above the tips.
5) Exactly the same bush again, armed and brighter: the tips are near-white yellow, the upper half of each branch is
   a hotter bright orange, and five small spark shapes float above the tips, a little higher than in frame 4.

ROW 2, the coral bursts.
1) The armed bush of row 1 frame 5, with jagged cracks running down its branches and its tips flaring.
2) The branches snapping apart from the top, the upper pieces starting to fly outward, a low ring of white foam
   rising from the pebble ring.
3) Peak: the bush shattered into a wide crown of long sharp red-orange coral shards flying outward and upward in
   every direction, a ring of white and turquoise foam splashing over the whole ellipse.
4) A few shards falling back and sticking into the ground, the foam ring breaking into short arcs, only a broken
   stump left in the pebble ring.
5) The pebble ring with a tiny broken stump, three small coral shards lying on the ground and two fading foam arcs.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze, no fog: coral, sparks, shards and foam are drawn as solid opaque faceted shapes with
sharp edges. Light from the upper left.

Do not use any pink, magenta, violet or purple color anywhere: the coral is red-orange and salmon orange only. No
character, no creature, no weapon, no tool, no ground tiles, no floor texture, no scenery and no cast shadow: only
the coral itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; nothing touches or crosses into another
cell, not even a shard; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

---

## Après les images

- **Tailles** : après chaque découpe, je règle la taille du héros en jeu (`HERO_SCALE` dans
  `src/components/sprites.js`) d'après le tableau du début : Ymir comme Vanatü, Mouza minuscule, Vivécorce très grand.
- **Ernest** n'a pas le Voile nécrotique : pas d'icône `ernest-voileNecrotique`.
- **Hotaru** reçoit l'icône du passif d'armée de la Ruche (`hotaru-essaim`), copiée de celle d'Akito.
- **Ymir** n'a que quatre compétences, donc quatre icônes.

---

## 14. Elyth — Elfe, Assassin (esprit du renard), deuxième série, jour et nuit <a id="elyth"></a>

Deux images du même personnage. **Générer d'abord le jour**, puis la nuit en joignant l'image de jour obtenue, pour
que ce soit bien le même renard.

### 14.1 Image du héros, de jour

Joindre [wyrn-se.png](../src/assets/heroes/elfe/wyrn-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : comme Wyrn. Tu peux joindre en plus tes
trois images de référence, en précisant : « other images: only an inspiration for the mask, the vines holding
daggers, the leaf cloak and the red fur, not for the style ».

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/elfe elyth-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated accents on the fox fur and the eyes.

Faction look (Elves, spirits of the ancient forest): creatures half-flesh half-nature, mixing bark, leaves
and moss; palette of moss green, fresh leaf green, bark brown, pale cream, with deep wine-red autumn leaves; leaves
drawn as jagged triangular shards.

Elyth, the fox spirit, an elven assassin: a lean, agile, slightly crouched elf of medium height. His face is
entirely hidden by a carved wooden mask shaped like a fox muzzle: a long pointed snout, two tall pointed wooden ears
rising from the top of the mask, a small leaf-shaped gem on the forehead and two slanted eye slits filled with flat
bright color. Behind the mask, a thick wild mane of red-orange fox fur with white tips falls on his shoulders, and a
big bushy red-orange fox tail with a white tip shows behind his legs. Carved bark shoulder guards, a fitted dark
bark-brown jerkin with a cream sash, bark greaves, bare clawed hands. From his shoulders hangs a huge heavy cloak
made of hundreds of large overlapping leaves, like a feathered mantle, reaching the ground. From his back grow two
long living vines, thick and flat like ribbons, that curl in the air on each side of him; each vine ends coiled
around the handle of a short leaf-shaped dagger, so the vines hold his two daggers for him. The vines and the
daggers are solid opaque faceted shapes, not light and not smoke. Never any pink or magenta on the character.

DAY VERSION: warm and bright. The leaf cloak is fresh leaf green and golden yellow with a few wine-red leaves, thrown
wide open and lifted by his movement. The fox fur is vivid red-orange. The eye slits, the forehead gem, the two
vines and the two dagger blades are warm golden amber. Pose: quick and springy, weight on the front foot, about to
leap, one vine and its dagger stretched forward, the tail high.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 14.2 Image du héros, de nuit

Joindre **l'image de jour obtenue en 14.1** (référence exacte du personnage) et
[wyrn-se.png](../src/assets/heroes/elfe/wyrn-se.png) (référence de style).

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/elfe elyth-nuit-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated accents on the fox fur and the eyes.

Faction look (Elves, spirits of the ancient forest): creatures half-flesh half-nature, mixing bark, leaves
and moss; palette of moss green, fresh leaf green, bark brown, pale cream, with deep wine-red autumn leaves; leaves
drawn as jagged triangular shards.

Elyth, the fox spirit, an elven assassin: a lean, agile, slightly crouched elf of medium height. His face is
entirely hidden by a carved wooden mask shaped like a fox muzzle: a long pointed snout, two tall pointed wooden ears
rising from the top of the mask, a small leaf-shaped gem on the forehead and two slanted eye slits filled with flat
bright color. Behind the mask, a thick wild mane of red-orange fox fur with white tips falls on his shoulders, and a
big bushy red-orange fox tail with a white tip shows behind his legs. Carved bark shoulder guards, a fitted dark
bark-brown jerkin with a cream sash, bark greaves, bare clawed hands. From his shoulders hangs a huge heavy cloak
made of hundreds of large overlapping leaves, like a feathered mantle, reaching the ground. From his back grow two
long living vines, thick and flat like ribbons, that curl in the air on each side of him; each vine ends coiled
around the handle of a short leaf-shaped dagger, so the vines hold his two daggers for him. The vines and the
daggers are solid opaque faceted shapes, not light and not smoke. Never any pink or magenta on the character.

NIGHT VERSION of the exact character of the attached image: same character, same mask, same fur shapes, same
clothes, same vines and daggers, same size, but recolored and reposed for the night. The leaf cloak is now deep
midnight blue and dark forest green with a few dull teal leaves, pulled closed around his body like a shroud, only
the mask, one hand and the legs showing. The fox fur is a darker rust red with pale grey-white tips. The eye slits,
the forehead gem, the two vines and the two dagger blades are bright spectral green. Pose: low and still, crouched
and stalking, both vines curled close to his sides with the daggers pointing down, the tail low and wrapped around
his legs.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 14.3 Poses de combat, de jour (une ligne de 5)

Joindre [elyth-se.png](../src/assets/heroes/elfe/elyth-se.png).

```bash
python3 scripts/pose-sheet.py <planche> elfe elyth
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Elyth, the fox spirit, an elven assassin who moves low on all fours: a carved wooden mask shaped like a fox muzzle with two tall pointed ears and a leaf-shaped gem on the forehead, a thick mane of fox fur with pale tips, a big bushy fox tail with a white tip, spiral-carved bark shoulder guards and bracers, a cream sash, clawed hands and feet, a huge cloak of large overlapping leaves, and two long living vines growing from his back, each one coiled around the handle of a leaf-shaped dagger. Day colors: cloak of fresh green, golden yellow and red leaves, vivid red-orange fur, golden amber eyes, gem and dagger blades, olive green vines. The two vines always stay attached to his back and each one always holds its dagger.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: he crouches lower and pulls both vines far back behind him like two drawn whips, the amber daggers pointing forward over his shoulders, tail raised.
3) Strike release: he lunges toward the bottom-right, both vines shooting forward and crossing in front of him, the two amber daggers stabbing ahead, the cloak streaming behind.
4) Hurt: thrown backward toward the upper-left, mask turned away, the cloak flaring, both vines whipping loosely above him, a few leaves torn off the cloak.
5) Knocked out: lying flat on his side, limbs loose, the cloak spread on the ground, the tail limp, both vines fallen flat with the daggers on the ground.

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

### 14.4 Poses de combat, de nuit (une ligne de 5)

Joindre [elyth-nuit-se.png](../src/assets/heroes/elfe/elyth-nuit-se.png).

```bash
python3 scripts/pose-sheet.py <planche> elfe elyth-nuit
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Elyth, the fox spirit, an elven assassin who moves low on all fours: a carved wooden mask shaped like a fox muzzle with two tall pointed ears and a leaf-shaped gem on the forehead, a thick mane of fox fur with pale tips, a big bushy fox tail with a white tip, spiral-carved bark shoulder guards and bracers, a cream sash, clawed hands and feet, a huge cloak of large overlapping leaves, and two long living vines growing from his back, each one coiled around the handle of a leaf-shaped dagger. Night colors: cloak of midnight blue, dark green and teal leaves, dark rust-red fur with grey-white tips, bright spectral green eyes, gem and dagger blades, deep green vines. The two vines always stay attached to his back and each one always holds its dagger.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: still wrapped in his cloak, he lowers his head and coils both vines tight against his sides like springs, the green daggers pointing forward at ground level.
3) Strike release: both vines snap out low toward the bottom-right from under the cloak, the two green daggers stabbing ahead, while his body barely moves and stays hidden in the cloak.
4) Hurt: thrown backward toward the upper-left, mask turned away, the cloak flaring, both vines whipping loosely above him, a few leaves torn off the cloak.
5) Knocked out: lying flat on his side, limbs loose, the cloak spread on the ground, the tail limp, both vines fallen flat with the daggers on the ground.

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

### 14.5 Animation de sélection, de jour

Joindre [elyth-se.png](../src/assets/heroes/elfe/elyth-se.png).

```bash
node scripts/signature-sheet.mjs <planche> elfe elyth --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Elyth, the fox spirit, an elven assassin who moves low on all fours: a carved wooden mask shaped like a fox muzzle with two tall pointed ears and a leaf-shaped gem on the forehead, a thick mane of fox fur with pale tips, a big bushy fox tail with a white tip, spiral-carved bark shoulder guards and bracers, a cream sash, clawed hands and feet, a huge cloak of large overlapping leaves, and two long living vines growing from his back, each one coiled around the handle of a leaf-shaped dagger. Day colors: cloak of fresh green, golden yellow and red leaves, vivid red-orange fur, golden amber eyes, gem and dagger blades, olive green vines. Draw this same character five times, as the five keyframes of a short animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He rises a little on his front legs, the tail lifting, both vines curling upward.
3) Climax: he rears up with his head thrown back like a fox calling, the cloak spread wide open like wings, both vines raised high and crossing their amber daggers above his head.
4) He drops back on all fours, the cloak settling, the vines uncrossing.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 14.6 Animation de sélection, de nuit

Joindre [elyth-nuit-se.png](../src/assets/heroes/elfe/elyth-nuit-se.png).

```bash
node scripts/signature-sheet.mjs <planche> elfe elyth-nuit --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Elyth, the fox spirit, an elven assassin who moves low on all fours: a carved wooden mask shaped like a fox muzzle with two tall pointed ears and a leaf-shaped gem on the forehead, a thick mane of fox fur with pale tips, a big bushy fox tail with a white tip, spiral-carved bark shoulder guards and bracers, a cream sash, clawed hands and feet, a huge cloak of large overlapping leaves, and two long living vines growing from his back, each one coiled around the handle of a leaf-shaped dagger. Night colors: cloak of midnight blue, dark green and teal leaves, dark rust-red fur with grey-white tips, bright spectral green eyes, gem and dagger blades, deep green vines. Draw this same character five times, as the five keyframes of a short animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He sinks lower, the cloak closing further over his body, the vines drawing in.
3) Climax: he is almost entirely hidden under the closed cloak, a dark mound of leaves; only the two bright green eye slits and the forehead gem show, and the two vines rise on each side like snakes with their green daggers pointing inward.
4) The cloak opens a little, the mask coming back out.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 14.7 Icônes des compétences (7 icônes)

Joindre [icones-style-scribs.png](references-icones/icones-style-scribs.png) comme **référence de style**. Les icônes sont numérotées
dans l'ordre des compétences du jeu : Esprit du renard, Lames de belladone, Frappe éclair, Bond du renard, Pas de
velours, Lianes étrangleuses, Crépuscule. Les deux compétences de jour ont un fond chaud, les deux de nuit un fond froid.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/elfe elyth-1 elyth-2 elyth-3 elyth-4 elyth-5 elyth-6 elyth-7
```

```text
Game ability icon sheet: exactly 7 square icons arranged in a single row of 7 columns, read left to right,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping. Image format: wide landscape 7:1.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Elyth – Esprit du renard (passive: a day face and a night face): a wooden fox mask seen from the front, split down the middle, the left half lit warm gold with an amber eye and a small sun, the right half dark blue with a green eye and a crescent moon; charcoal slate background with a thin gold frame.
2) Elyth – Lames de belladone (passive: critical hits poison the target): a leaf-shaped dagger held by a coiled vine, one dark purple-black berry and a green poison drop falling from its tip; charcoal slate background with a thin gold frame.
3) Elyth – Frappe éclair (day: a very fast strike that crits easily): an amber leaf-shaped dagger slashing diagonally with a jagged yellow lightning-shaped trail; warm golden orange background.
4) Elyth – Bond du renard (day: he leaps onto an enemy): a red-orange fox silhouette in mid-leap along a curved arc, front claws out, a few golden leaves behind it; warm amber yellow background.
5) Elyth – Pas de velours (night: he becomes invisible): a fox paw print fading into a swirl of dark blue leaves, two small green eye slits above it; deep midnight blue background.
6) Elyth – Lianes étrangleuses (night: vines wound, poison and immobilize): two dark green vines coiled tightly around a small pale silhouette, a green dagger at the end of one vine; dark teal background.
7) Elyth – Crépuscule (he switches to his other face): a horizon line with a half sun setting on the left and a crescent moon rising on the right, a fox tail silhouette crossing between them; background split diagonally, warm orange on one side and deep blue on the other.
```

### 14.8 Icônes d'état Jour et Nuit (2 icônes)

Deux icônes tirées de celle d'« Esprit du renard » : le même masque, mais **entier** dans une seule face. Elles servent
à deux endroits : comme **état** affiché sur Elyth en partie (Jour : +2 MOUV, Nuit : +2D DEF), et comme **boutons de
bascule** au-dessus de lui sur sa fiche, pour afficher sa version de jour ou de nuit et l'arbre des talents qui va avec.

Joindre [icone-elyth-esprit-du-renard.png](references-icones/icone-elyth-esprit-du-renard.png) en précisant : « exact
reference for the mask, the frame and the drawing style ».

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/states jour nuit
```

```text
Game status icon sheet: exactly 2 square icons side by side in a single row, read left to right, both the same
size, separated by a wide pure black (#000000) gutter, nothing touching or overlapping. Image format: landscape 2:1.

The attached image is the exact reference: the same carved wooden fox mask seen from the front (pointed ears, a
faceted leaf-shaped gem on the forehead, two slanted eye slits, a small dark nose), the same thin gold square frame,
the same flat low-poly faceted drawing style with hard straight edges, 2 or 3 flat tones per material, no outlines,
no gradients, no glow, no texture. In the reference the mask is split in two halves, day on the left and night on
the right. Here, each icon shows the whole mask in one single state:

1) DAY: the whole mask in warm golden-orange wood, lit from the upper left, both eye slits bright golden yellow,
   the forehead gem golden yellow. Above the mask, centred, the same small golden sun with eight short pointed
   rays as in the reference, and no moon. Background inside the gold frame: warm amber and golden orange, lighter
   at the top, in two or three flat tones.

2) NIGHT: the whole mask in dark brown wood with cool shadows, both eye slits bright spectral green, the forehead
   gem bright green. Above the mask, centred, the same small pale cream crescent moon as in the reference, and no
   sun. Background inside the gold frame: deep midnight blue and dark navy, in two or three flat tones.

Both masks have exactly the same shape, the same size and the same position in their square, so that the two icons
can replace each other. The mask fills about 70% of the height of the icon and stays readable at a very small
size: large simple shapes, strong contrast between the mask and its background, no small details.

No pink, no magenta, no purple. No text, no letters, no numbers, no labels, no watermark, no extra symbols.
```

---

## 15. Kumado — Hexapoda, Chasseur (punaise, acteur de kabuki), deuxième série <a id="kumado"></a>

### 15.1 Image du héros

Joindre [wagu-se.png](../src/assets/heroes/hexapoda/wagu-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : trapu, de la hauteur de Jindo. Tu peux
joindre en plus ton image de punaise (la première), en précisant : « other image: only an inspiration for the insect
head, the shield-shaped shell and the chemical tanks, not for the style ». Ne joins pas les photos d'acteurs : elles
tirent le rendu vers un visage humain.

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/hexapoda kumado-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated accents: the green chemical and the amber eyes.

Faction look (Hexapoda, insect warriors with a feudal Japanese look): an upright humanoid insect, chitin shell
shaped like lacquered plates, dark brown-black lacquer; two antennae; amber (#f59e0b) is the faction accent (amber
eyes, small amber resin beads). No bright blue and no bright red dominating a costume.

Kumado, the stink bug kabuki actor, a hunter who fights from afar. He is an INSECT, not a human in a costume: a
real stink bug standing upright, short, stocky and heavy, wider than he is tall. Nothing human about him: no human
face, no skin, no nose, no lips, no human hands, no human feet, no hair.

His head is a true stink bug head: small, flat and triangular, in dark brown-black chitin, with two large round
faceted amber compound eyes on the sides, a short pointed beak-like rostrum folded down under the head instead of a
mouth, and two long segmented antennae. Over the upper half of this insect head he wears a small rigid kabuki mask
of white lacquered wood with bold curved wine red kumadori lines; the mask is clearly a separate object tied on
with a cord, it covers only the forehead and the area between the eyes, and the insect head shows all around and
below it: the big amber compound eyes, the dark chitin cheeks and the rostrum stay fully visible. A small black
lacquered topknot is fixed on top of the mask.

His body is a stink bug body: the back is one huge flat shield-shaped shell (the pentagonal shield of a stink bug:
broad angular shoulders with a small spike on each side, a big triangular plate in the middle, pointed at the
bottom) in dark olive green and brown-black lacquer with a thin amber edge, in plain view and not covered by
cloth. The belly is made of pale segmented chitin plates. He wears very little clothing so the insect shows
everywhere: only a short open sleeveless stage vest with two stiff square shoulder wings and one large simple amber
crest, and a cream sash around the waist holding three small glass vials of green liquid.

He has six thin segmented insect limbs in dark chitin with clear joints and small spines: four arms ending in
two-clawed insect tarsi (not fingers) and two short bowed insect legs ending in clawed insect feet, which wear
wooden geta sandals with a simple strap, like the other Hexapoda heroes; no socks.

On his back, fixed to the shell, two glass tanks full of bright acid green liquid with small brass caps, linked by
a ribbed brown hose to the weapon he holds in his two lower claws: a long hand pump lance made of dark lacquered
wood and bamboo with brass rings, like an old Japanese fire brigade pump, its nozzle shaped like a small dragon
head, with a short solid faceted tongue of acid green flame at the tip. In one upper claw he holds an open folding
dance fan, cream with an amber sun disc, raised beside his head. The green flame and the liquid are solid opaque
faceted shapes, not glowing. He stands planted, heavy and theatrical, in a proud frozen stage pose.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 15.2 Poses de combat (une ligne de 5)

Joindre [kumado-se.png](../src/assets/heroes/hexapoda/kumado-se.png).

```bash
python3 scripts/pose-sheet.py <planche> hexapoda kumado
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Kumado, an upright stink bug kabuki actor, an insect and not a human: a small white mask-like head with two big round amber compound eyes and a long pointed brown beak, two long segmented antennae, a black lacquered wig with two side buns and a small topknot; a huge olive green shield-shaped shell on his back edged with amber, two stiff square shoulder plates each with an amber fan crest, a pale cream segmented belly, a cream sash with three small vials of green liquid; thin brown segmented insect arms and legs with clawed feet on wooden geta sandals; two glass tanks of bright acid green liquid on his back linked by a ribbed brown hose to a long wooden hand pump lance with brass rings and a golden dragon-head nozzle; an open cream folding fan with an amber sun disc in one upper hand.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image, but with no flame at the nozzle.
2) Strike wind-up: he snaps the fan shut and pulls the pump lance back along his hip with his two lower hands, the pump handle drawn out, knees bent, antennae swept back.
3) Strike release: he thrusts the pump lance forward toward the bottom-right, the pump handle pushed in, body leaning behind it, the closed fan held out behind him for balance.
4) Hurt: knocked backward toward the upper-left, head thrown back, antennae bent, the fan slipping from his claws, one sandal lifting off the ground, the tanks tilting.
5) Knocked out: fallen flat on his back on his big shell like an overturned bug, legs and arms folded up in the air, the pump lance and the open fan lying beside him.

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

### 15.3 Animation de sélection

Joindre [kumado-se.png](../src/assets/heroes/hexapoda/kumado-se.png).

```bash
node scripts/signature-sheet.mjs <planche> hexapoda kumado --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Kumado, an upright stink bug kabuki actor, an insect and not a human: a small white mask-like head with two big round amber compound eyes and a long pointed brown beak, two long segmented antennae, a black lacquered wig with two side buns and a small topknot; a huge olive green shield-shaped shell on his back edged with amber, two stiff square shoulder plates each with an amber fan crest, a pale cream segmented belly, a cream sash with three small vials of green liquid; thin brown segmented insect arms and legs with clawed feet on wooden geta sandals; two glass tanks of bright acid green liquid on his back linked by a ribbed brown hose to a long wooden hand pump lance with brass rings and a golden dragon-head nozzle; an open cream folding fan with an amber sun disc in one upper hand. Draw this same character five times, as the five keyframes of a short "kabuki mie pose" animation,
from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He snaps the fan shut and sweeps it down across his body, lowering his head, knees bending, the pump lance swung upright against his shoulder.
3) Climax, the frozen kabuki "mie" pose: legs wide apart and deeply bent, the pump lance planted upright on the ground like a staff, the fan snapped fully open and held high above his head, his head tilted sharply to one side with the beak pointing down, antennae standing straight up.
4) He rises out of the pose, the fan coming back down beside his head, the pump lance returning to his lower hands.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 15.4 Icônes des compétences (6 icônes)

Joindre [icones-style-scribs.png](references-icones/icones-style-scribs.png) comme **référence de style**.
Les icônes sont numérotées dans l'ordre des compétences du jeu : Aragoto, Éventail de scène, Trappe de scène, Mie,
Jet corrosif, Nuage de punaise.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/hexapoda kumado-1 kumado-2 kumado-3 kumado-4 kumado-5 kumado-6
```

```text
Game ability icon sheet: exactly 6 square icons arranged in a single row of 6 columns, read left to right,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping. Image format: wide landscape 6:1.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Kumado – Aragoto (passive: if he has not moved, his ranged attack gains one more die): two clawed insect feet in wooden geta sandals planted wide apart on the ground, a small target reticle above them; charcoal slate background with a thin gold frame.
2) Kumado – Éventail de scène (he hides behind his fan: more defense): an open cream folding fan with an amber sun disc, held like a shield, a small arrow bouncing off it; amber brown background.
3) Kumado – Trappe de scène (he vanishes through a stage trapdoor and reappears nearby): a square wooden trapdoor open in a plank floor, two insect antennae sinking into it, a small curved arrow leading to a second trapdoor; dark teal background.
4) Kumado – Mie (his frozen kabuki pose stuns an enemy, who loses energy): a white kabuki mask with bold wine red lines and two big amber eyes, staring straight ahead, short stiff shock lines around it; deep wine red background.
5) Kumado – Jet corrosif (a ranged chemical jet; on a critical hit, poison and burning): a golden dragon-head nozzle spitting a jet that is acid green on one half and orange flame on the other half; dark olive green background.
6) Kumado – Nuage de punaise (he empties his tanks in a straight line: damage and burning): a long straight cloud of acid green gas rolling forward with small orange flames inside it, two empty glass tanks behind; deep forest green background.
```

---

## 16. Korso — Nain, Chasseur (pirate), deuxième série <a id="korso"></a>

### 16.1 Image du héros

Joindre [merlo-se.png](../src/assets/heroes/nain/merlo-se.png) en précisant : « use the attached image only as a reference for
the art style and the faction look, not for the character ». Taille voulue : celle de Merlo. Ton image d'inspiration
est l'œuvre d'un autre artiste : le prompt décrit notre propre nain pirate plutôt que de la recopier ; si tu la
joins, précise « only a loose inspiration for the pirate outfit, not for the style, not to be copied ».

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/nain korso-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated accents: the turquoise parakeet and the gold coins.

Faction look (Dwarves, mountain clans): short and extremely wide, about three heads tall, built like boulders,
enormous forearms and fists, tiny stubby legs; faces visible with big noses, bushy eyebrows and huge beards drawn as
chunky triangular shards; oversized gear almost as big as its owner; glowing runes as the saturated accent.

Korso, the dwarf corsair, a hunter who fights with pistol and sabre: a stout, barrel-chested dwarf with a huge
dark blue-grey beard in chunky triangular shards, a big nose, one fierce eye under a bushy eyebrow and a black
leather eyepatch over the other eye, a wide toothy grin. A large worn dark brown tricorn hat with a frayed brim, a
big black feather and one gold coin stamped with a glowing amber dwarf rune pinned on the front. A long sleeveless
corsair coat in faded olive green with a wide dark collar, brown leather straps with gold studs across the chest,
open over a pale sand tunic printed with a dark skull; a wide black belt with a big square iron buckle; dark
trousers. His thick arms are bare from the shoulder to the elbow and each upper arm shows a simple dark skull
tattoo; long brown leather gauntlet gloves cover his hands and forearms up to the elbows. In his right hand, held
low, a heavy boarding sabre with a wide pale steel blade and a curved brass guard; in his left hand, raised beside
his head, a short flintlock pistol of wood and grey steel. On his shoulder, a tiny cheerful turquoise parakeet with
a yellow-orange tail. He has two normal legs and two normal hands: no wooden leg, no hook. Fine brown leather
ankle boots with turned-down cuffs and small gold buckles. He stands planted, chest out, proud and roguish.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 16.2 Poses de combat (une ligne de 5)

Joindre [korso-se.png](../src/assets/heroes/nain/korso-se.png).

```bash
python3 scripts/pose-sheet.py <planche> nain korso
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Korso, a stout dwarf corsair: a huge white beard in chunky shards with three gold-ringed braids, a big white moustache, a black eyepatch, a wide grin; a large brown tricorn hat with a black feather and a gold rune coin; a sleeveless olive green corsair coat over a sand tunic printed with a skull, a brown chest strap, a wide belt with a big square steel buckle, a gold rune medallion and a leather pouch; bare upper arms each with a dark skull tattoo; long brown leather gauntlets; a wide boarding sabre with a gold guard in his right hand, a flintlock pistol in his left hand; a small turquoise parakeet on his shoulder; brown ankle boots with gold buckles. No hook, no wooden leg.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: he pulls the sabre far back over his right shoulder, body twisted, knees bent, the pistol lowered beside his hip, the parakeet flapping its wings to keep its balance on his shoulder.
3) Strike release: a wide sabre slash swung down toward the bottom-right, body leaning forward behind the blade, the coat tails flying back, the pistol arm thrown back for balance, the parakeet clinging on.
4) Hurt: knocked backward toward the upper-left, head thrown back, the tricorn tilting off his head, one boot lifting off the ground, the parakeet taking off just above his shoulder.
5) Knocked out: fallen flat on his back, arms spread, the sabre and the pistol lying beside him, the tricorn fallen next to his head, the parakeet standing on his belly.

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

### 16.3 Animation de sélection

Joindre [korso-se.png](../src/assets/heroes/nain/korso-se.png).

```bash
node scripts/signature-sheet.mjs <planche> nain korso --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Korso, a stout dwarf corsair: a huge white beard in chunky shards with three gold-ringed braids, a big white moustache, a black eyepatch, a wide grin; a large brown tricorn hat with a black feather and a gold rune coin; a sleeveless olive green corsair coat over a sand tunic printed with a skull, a brown chest strap, a wide belt with a big square steel buckle, a gold rune medallion and a leather pouch; bare upper arms each with a dark skull tattoo; long brown leather gauntlets; a wide boarding sabre with a gold guard in his right hand, a flintlock pistol in his left hand; a small turquoise parakeet on his shoulder; brown ankle boots with gold buckles. No hook, no wooden leg.
Five poses of the same character in a single row, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He spins the pistol around his finger and lowers it toward his belt, while the sabre starts to rise, his grin widening.
3) Climax: the sabre raised high above his head, pointing at the sky, the pistol tucked into his belt, his free gloved fist on his hip, chest out, head thrown back in a roaring laugh, the parakeet with both wings spread wide on his shoulder.
4) The sabre comes back down to his side, he draws the pistol from his belt again, the parakeet folding its wings.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 16.4 Icônes des compétences (6 icônes)

Joindre [icones-style-scribs.png](references-icones/icones-style-scribs.png) comme **référence de style**.
Les icônes sont numérotées dans l'ordre des compétences du jeu : Sabre et pistolet, Pied marin, Pillage,
Supplice de la planche, Abordage, Barre toute !

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/nain korso-1 korso-2 korso-3 korso-4 korso-5 korso-6
```

```text
Game ability icon sheet: exactly 6 square icons arranged in a single row of 6 columns, read left to right,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping. Image format: wide landscape 6:1.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Korso – Sabre et pistolet (passive: after a shot, his next sabre blow is stronger, and the other way round): a boarding sabre and a flintlock pistol crossed in an X, a small spark where they cross; charcoal slate background with a thin gold frame.
2) Korso – Pied marin (passive: he cannot be pushed back): two sturdy leather boots with gold buckles planted wide apart on a tilted ship deck, a wave breaking against them without moving them; deep navy blue background with a thin gold frame.
3) Korso – Pillage (he steals an ability from an enemy and uses it): a gloved hand snatching a glowing golden star out of an open treasure chest; rich purple background.
4) Korso – Supplice de la planche (the point of his sabre forces an enemy backward): a wooden plank sticking out over waves, the tip of a sabre pushing a small silhouette toward its end; dark sea teal background.
5) Korso – Abordage (he leaps onto an enemy and strikes): a grappling hook on a taut rope with a boarding sabre swinging along it in a wide arc; deep crimson red background.
6) Korso – Barre toute ! (he spins the ship's wheel: every enemy around is hurt and thrown back): a wooden ship's wheel with gold fittings spinning, curved shock waves bursting outward all around it; dark ocean blue background.
```

---

## 17. Amanda — Nécro, Chasseuse (tireuse d'élite), deuxième série <a id="amanda"></a>

### 17.1 Image du héros

Joindre [alfred-se.png](../src/assets/heroes/necro/alfred-se.png) en précisant : « use the attached image only as a reference
for the art style and the faction look, not for the character ». Taille voulue : celle d'Alfred. Tes deux images
d'inspiration sont l'œuvre d'autres artistes : le prompt décrit notre propre personnage ; si tu les joins, précise
« only a loose inspiration for the outfit and the weapon, not for the style, not to be copied ».

**Fond vert, pas magenta** : Amanda porte du rose vif, que le fond magenta habituel mangerait à la découpe. Envoie-moi
l'image telle quelle, j'adapterai la découpe.

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged triangular
shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated accents: the hot pink of her hair tips, her eyes and the candle flame.

Faction look (Necro, necromancers and undead revenants): pale, sickly, cold tones (ashen blue-grey, pale teal,
bone white); dark charcoal iron and dark cloth, rusty, tattered and old. For this character the only saturated accent
is hot pink (#FF3D9A), used for her hair tips, the glint of her eyes, the candle flame and its smoke.

Amanda, the vampire sharpshooter, a cold-blooded sniper huntress: a tall, slender woman with a narrow waist and
round hips, ashen blue-grey skin. A huge pointed witch hat in dark charcoal violet, its tip bent backward, the wide
brim pulled low so that the upper half of her face is hidden in flat shadow: of her face we only see two small hot
pink glints where her eyes are, and below the brim a pale chin and a thin confident smile showing two pointed white
vampire fangs. A belt of brass machine-gun cartridges is wrapped twice around the base of the hat. Very long, thick,
wavy hair falling down to her hips in big faceted curls, bone white at the roots and turning hot pink at the tips.
She wears a long double-breasted trench raincoat in dark, dull, greyish bottle green (a muted dark tone, far from the bright background green), buttoned up to a high collar, tightly belted at
the waist, the skirt of the coat flaring down to her ankles, with two rows of dull pewter buttons; long sleeves,
thin pale clawed hands. Black lace-up ankle boots with small heels. She holds in both hands, diagonally across her
body with the muzzle pointing down toward the bottom-right, a very long old sniper rifle of dark wood and charcoal
iron with a long brass telescopic sight on top. Fixed under the end of the barrel like a bayonet, held by two iron
bands: a thick bone-white wax candle, long drips of melted wax hanging from it, burning with a small hot pink flame
and one thin ribbon of hot pink smoke drawn as a solid faceted shape. She stands still and poised, weight on one hip,
calm and dangerous. No wings, no horns, no cigarette. Never any bright or saturated green on the character.

Isolated on a plain flat solid pure green (#00FF00) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

### 17.2 Poses de combat (une ligne de 5)

Joindre [amanda-se.png](../src/assets/heroes/necro/amanda-se.png). **Fond vert**, comme pour son image : envoie-moi la
planche telle quelle.

```bash
python3 scripts/fond-vert.py <planche> <planche-bleu.png> --bleu
```

```bash
python3 scripts/pose-sheet.py --avec-rose <planche-bleu.png> necro amanda
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Amanda, a slender vampire sharpshooter: ashen blue-grey skin; a huge pointed dark violet witch hat with a bent tip and two rows of brass cartridges around it, the brim hiding her eyes, which show only as two hot pink glints; a thin smile with two white fangs; very long wavy hair, bone white at the roots and hot pink at the tips; a long dark grey-green double-breasted trench coat with pewter buttons, a high collar and a brown belt with a brass buckle; black lace-up heeled ankle boots; a very long sniper rifle of brown wood and dark iron with a big brass scope, and a dripping bone-white candle fixed at the end of the barrel like a bayonet, burning with a hot pink flame and a ribbon of hot pink smoke.
She is a diva: every gesture is big, graceful and theatrical, a little coquettish, never stiff; her long hair and the long skirt of her coat always swirl and fan out with the movement.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Shot wind-up: she swings the long rifle up to her shoulder in one sweeping arc, cheek against the stock, eye to the brass scope, one heel lifted, hip tilted, her hair and coat skirt whipping around her, the candle flame streaming back.
3) Shot release: the rifle fired toward the bottom-right, her shoulders rocked back by the recoil, the brim of the hat lifted just enough to show a wide fanged grin, the hair thrown out behind her like a pink and white banner, the coat skirt flared open in a bell.
4) Hurt: knocked backward toward the upper-left, one hand clutching her hat to keep it on, the rifle swung up and away in the other hand, one heel off the ground, mouth open in an offended gasp showing her fangs, hair tossed forward over her shoulder.
5) Knocked out: fainted like a stage actress, lying on her side on the ground, the back of one hand on her forehead, the huge hat fallen over her face, her long hair spread around her in a fan of white and pink curls, the rifle lying beside her with its candle gone out, one thin curl of grey smoke shape above the wick.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty green gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows that are part of the character in the reference.

On a plain flat solid pure green (#00FF00) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
```

### 17.3 Animation de sélection

Joindre [amanda-se.png](../src/assets/heroes/necro/amanda-se.png). **Fond vert**.

```bash
python3 scripts/fond-vert.py <planche> <planche-t.png>
```

```bash
node scripts/signature-sheet.mjs <planche-t.png> necro amanda --avec-rose --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Amanda, a slender vampire sharpshooter: ashen blue-grey skin; a huge pointed dark violet witch hat with a bent tip and two rows of brass cartridges around it, the brim hiding her eyes, which show only as two hot pink glints; a thin smile with two white fangs; very long wavy hair, bone white at the roots and hot pink at the tips; a long dark grey-green double-breasted trench coat with pewter buttons, a high collar and a brown belt with a brass buckle; black lace-up heeled ankle boots; a very long sniper rifle of brown wood and dark iron with a big brass scope, and a dripping bone-white candle fixed at the end of the barrel like a bayonet, burning with a hot pink flame and a ribbon of hot pink smoke.
She is a diva: every gesture is big, graceful and theatrical, a little coquettish, never stiff; her long hair and the long skirt of her coat always swirl and fan out with the movement.
Five poses of the same character in a single row, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She twirls on her heel, the long coat skirt opening like a flower, the rifle swung upright against her shoulder, her free hand lifting toward the brim of her hat, the hair starting to sweep around her.
3) Climax: she leans her head back and tips the brim of the hat up with two fingers, showing for once her two hot pink eyes and a wide fanged smile; she holds the rifle upright in front of her and blows a kiss toward its candle, whose pink flame leaps up tall; her hair flies out in a wide pink and white spiral around her, the coat skirt fully flared.
4) She lets the brim fall back over her eyes with a small shrug, the rifle coming back down across her body, the hair and the coat settling.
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
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid pure green (#00FF00) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### 17.4 Icônes des compétences (7 icônes)

Joindre [icones-style-scribs.png](references-icones/icones-style-scribs.png) comme **référence de style**. Fond noir
habituel : pas de fond vert ici. Les icônes sont numérotées dans l'ordre des compétences du jeu : Ligne de mire,
Sang-froid, Mèche courte, Flamme témoin, Pluie de cire, Souffle retenu, Veillée funèbre.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/necro amanda-1 amanda-2 amanda-3 amanda-4 amanda-5 amanda-6 amanda-7
```

```text
Game ability icon sheet: exactly 7 square icons arranged in a single row of 7 columns, read left to right,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping. Image format: wide landscape 7:1.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

Shared palette for this sheet: hot pink (#FF3D9A) flames, smoke and glints, bone-white wax, brass, on dark backgrounds.

1) Amanda – Ligne de mire (passive: she cannot shoot an enemy who is too close): a round brass rifle scope seen from the front with a thin crosshair, a small silhouette far away in its center, and a hot pink forbidden ring drawn close around the scope's edge; charcoal slate background with a thin gold frame.
2) Amanda – Sang-froid (passive: when no enemy is near, her shots are deadlier): a single hot pink eye, half closed and perfectly calm, under the dark brim of a witch hat, one tiny white fang below it; deep midnight violet background with a thin gold frame.
3) Amanda – Mèche courte (she steps back out of reach): a short candle stub with a long curl of hot pink smoke trailing behind a heeled black ankle boot stepping backward, two small backward arrows; dark plum background.
4) Amanda – Flamme témoin (she lights up an enemy: everyone hits him more easily): a tall hot pink candle flame floating above a dark silhouette's head like a marker, thin pink rays pointing down at it; dark wine background.
5) Amanda – Pluie de cire (wax rains on three zones: damage and slowed movement): three bone-white candles falling upside down from the sky with hot pink flames, fat drops of melted wax splashing on the ground into a white puddle; deep magenta-violet background.
6) Amanda – Souffle retenu (a steady shot if she has not moved): a long rifle barrel perfectly horizontal with its dripping candle bayonet, the hot pink flame standing perfectly straight and still, a tiny frozen breath cloud beside it; cold dark teal background.
7) Amanda – Veillée funèbre (the vampire's shot: critical hits heal her): a bone-white candle whose hot pink flame has the shape of a heart, two white vampire fangs biting into the wax, one drop of pink falling; black cherry red background.
```
