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
