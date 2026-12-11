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

## Après les images

- **Tailles** : après chaque découpe, je règle la taille du héros en jeu (`HERO_SCALE` dans
  `src/components/sprites.js`) d'après le tableau du début : Ymir comme Vanatü, Mouza minuscule, Vivécorce très grand.
- **Ernest** n'a pas le Voile nécrotique : pas d'icône `ernest-voileNecrotique`.
- **Hotaru** reçoit l'icône du passif d'armée de la Ruche (`hotaru-essaim`), copiée de celle d'Akito.
- **Ymir** n'a que quatre compétences, donc quatre icônes.
