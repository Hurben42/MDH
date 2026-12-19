# Prompts des Qomirs, les bêtes blanches du quipu

Les règles et les caractéristiques proposées sont dans [faction-qomirs.md](faction-qomirs.md). Ce document contient
les prompts des **huit héros**, du **logo** de la faction et de son **décor**.

Pour chaque héros, joindre deux images :

1. [nahuk-se.png](../src/assets/heroes/kawap/nahuk-se.png) : « use this image only as a reference for the art style,
   not for the character, not for the faction ».
2. [tuta-se.png](../src/assets/heroes/qomirs/tuta-se.png), le premier Qomir validé : « same faction as this
   character: same white fur, same white and jade-green mane, same stone fists with red cracks, same jade beads,
   same loincloth; a different animal, a different pose ».

Tes images d'inspiration sont l'œuvre d'autres artistes : les prompts décrivent nos propres personnages plutôt que de
les recopier. Si tu en joins une, précise « only a loose inspiration for the animal and the outfit, not for the
style, not to be copied ».

Fond magenta, comme pour les autres héros : aucun Qomir ne porte de rose. Le rouge des yeux et des poings est un rouge
braise, franc, jamais rosé.

## 1. Tuta — Qomir, Assassin (puma) <a id="tuta"></a>

**Installé** le 19 décembre 2026 : [tuta-se.png](../src/assets/heroes/qomirs/tuta-se.png). Il sert de modèle aux autres.

Taille voulue : élancé, de la taille d'un assassin, nettement plus fin que le tank.

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
soft glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon
proportions, a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged
triangular shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated
accents: the jade green, the gold and the ember red of the eyes and fists.

Faction look (Qomirs, albino beast-folk of the Andes and the rainforest, Inca world): a South American animal
standing upright on two legs like a human, with human-like arms and hands but the animal's head, fur, tail and feet.
Every Qomir is albino: white to very pale grey fur, markings barely visible in a slightly darker grey. Glowing red
eyes with no pupils, drawn as flat bright ember-red shapes with one lighter red facet around them. A very long mane
of hair (or a crest and tail of long feathers for a bird) flowing far behind the head and shoulders like a flame in
the wind, white at the roots and jade green toward the tips, drawn as large jagged shards. Forearms and fists of dark cracked stone, the cracks filled with flat
ember-red. Heavy necklaces of large round jade beads with small gold and bone pendants, a gold pectoral, pale spiral
body paint on the chest and arms. A long off-white loincloth falling to the shins, with green and gold Inca stepped
patterns and one red band down the middle, held by an ochre cloth sash with a jade ring. Jade and gold only for the
metal and stone, Inca stepped-fret motifs and sun faces, never any European armor.

Tuta, the puma, the night blade of the Qomirs: a lean, wiry albino puma standing upright, long limbs, narrow waist,
broad shoulders, a long thick tail held low behind him. A feline head with small round ears, a pale grey muzzle, the
mouth half open on long fangs, the two red eyes blazing. His white and jade-green mane streams far behind him. He is
bare-chested, with pale spiral paint on the chest and upper arms, a short dark charcoal cape of feathers covering
only the shoulders and the back, and one necklace of large jade beads with a small gold sun pendant. The off-white
Inca loincloth with green and gold stepped patterns and a red central band, the ochre sash with a jade ring. Bare
clawed feet. His forearms and hands are dark cracked stone with ember-red cracks. In each hand, held low and
reversed, blade pointing backward, a short dagger of black obsidian with a chipped edge and a grip wrapped in green
cord. He is crouched forward on bent legs, one foot ahead, about to pounce, head low, silent and threatening.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

## 2. Rumi — Qomir, Tank (capybara) <a id="rumi"></a>

**Installé** le 19 décembre 2026 : [rumi-se.png](../src/assets/heroes/qomirs/rumi-se.png).

Taille voulue : Le plus large et le plus lourd de la faction, bas sur pattes.

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/qomirs rumi-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
soft glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon
proportions, a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged
triangular shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated
accents: the jade green, the gold and the ember red of the eyes and fists.

Faction look (Qomirs, albino beast-folk of the Andes and the rainforest, Inca world): a South American animal
standing upright on two legs like a human, with human-like arms and hands but the animal's head, fur, tail and feet.
Every Qomir is albino: white to very pale grey fur, markings barely visible in a slightly darker grey. Glowing red
eyes with no pupils, drawn as flat bright ember-red shapes with one lighter red facet around them. A very long mane
of hair (or a crest and tail of long feathers for a bird) flowing far behind the head and shoulders like a flame in
the wind, white at the roots and jade green toward the tips, drawn as large jagged shards. Forearms and fists of dark cracked stone, the cracks filled with flat
ember-red. Heavy necklaces of large round jade beads with small gold and bone pendants, a gold pectoral, pale spiral
body paint on the chest and arms. A long off-white loincloth falling to the shins, with green and gold Inca stepped
patterns and one red band down the middle, held by an ochre cloth sash with a jade ring. Jade and gold only for the
metal and stone, Inca stepped-fret motifs and sun faces, never any European armor.

Rumi, the capybara, the stone wall of the Qomirs: a huge, squat, barrel-bodied albino capybara standing upright,
very wide and heavy, short thick legs, a massive blunt square muzzle, tiny round ears, a calm unmoved face with two
glowing red eyes. A stiff bristly crest of white and jade-green hair runs from his forehead down his back and streams
behind him. He is the only one in heavy armor: thick carved jade plates with gold trim and stepped-fret engravings, a
broad pauldron on each shoulder ending in a large curved jade horn, a jade helmet-band on the forehead with two short
jade horns, a round jade and gold belly plate with a sun face, jade shin guards. Under the armor, the off-white Inca
loincloth with green and gold stepped patterns and a red central band. One necklace of large jade beads over the
chest plate. His forearms and fists are dark cracked stone with ember-red cracks. In his right hand, resting on his
shoulder, a heavy war mace: a short thick wooden shaft topped with a six-pointed star-shaped head of dark stone, its
cracks ember-red. His left fist is closed at his side. He stands planted on wide feet, immovable, chin up.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

## 3. Yupanki — Qomir, Chasseur (jaguar, le gardien des nœuds) <a id="yupanki"></a>

**Installé** le 19 décembre 2026 : [yupanki-se.png](../src/assets/heroes/qomirs/yupanki-se.png).

Taille voulue : Massif et musclé, plus large que Tuta, moins que Rumi.

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/qomirs yupanki-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
soft glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon
proportions, a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged
triangular shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated
accents: the jade green, the gold and the ember red of the eyes and fists.

Faction look (Qomirs, albino beast-folk of the Andes and the rainforest, Inca world): a South American animal
standing upright on two legs like a human, with human-like arms and hands but the animal's head, fur, tail and feet.
Every Qomir is albino: white to very pale grey fur, markings barely visible in a slightly darker grey. Glowing red
eyes with no pupils, drawn as flat bright ember-red shapes with one lighter red facet around them. A very long mane
of hair (or a crest and tail of long feathers for a bird) flowing far behind the head and shoulders like a flame in
the wind, white at the roots and jade green toward the tips, drawn as large jagged shards. Forearms and fists of dark cracked stone, the cracks filled with flat
ember-red. Heavy necklaces of large round jade beads with small gold and bone pendants, a gold pectoral, pale spiral
body paint on the chest and arms. A long off-white loincloth falling to the shins, with green and gold Inca stepped
patterns and one red band down the middle, held by an ochre cloth sash with a jade ring. Jade and gold only for the
metal and stone, Inca stepped-fret motifs and sun faces, never any European armor.

Yupanki, the jaguar, keeper of the knots: a massive, heavily muscled albino jaguar standing upright, huge shoulders
and arms, a thick neck, faint pale grey rosettes on the white fur, a long tail. A broad feline head with a short
muzzle and bared fangs; a dark cloth blindfold with one small gold stepped motif is tied over his eyes, and two
ember-red flat shapes shine through the cloth where the eyes are. His long white and jade-green mane streams behind
him. Around his neck and resting on his chest, one enormous necklace of exactly six very large round jade spheres,
each as big as his fist, with small jagged flat shards of pale blue-white lightning between the spheres. He is
bare-chested, with pale spiral paint on the arms, a dark red string of small beads around the waist over the ochre
sash, and the off-white Inca loincloth with green and gold stepped patterns and a red central band. Bare clawed
feet. His forearms and hands are dark cracked stone with ember-red cracks. In each hand a gigantic tumi: a
ceremonial Inca blade of gold shaped like a wide crescent moon, as tall as he is, with a notched outer edge and
three small jade stones set in the blade, held by a short grip in the middle; the two crescents are held out at his
sides, points down, framing his body like two parentheses. He stands wide and steady, a calm warrior-monk.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

## 4. Wayra — Qomir, Chasseuse (lama) <a id="wayra"></a>

**Installé** le 19 décembre 2026 : [wayra-se.png](../src/assets/heroes/qomirs/wayra-se.png).

Taille voulue : Haute et fine, la plus grande par le cou ; silhouette légère.

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/qomirs wayra-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
soft glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon
proportions, a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged
triangular shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated
accents: the jade green, the gold and the ember red of the eyes and fists.

Faction look (Qomirs, albino beast-folk of the Andes and the rainforest, Inca world): a South American animal
standing upright on two legs like a human, with human-like arms and hands but the animal's head, fur, tail and feet.
Every Qomir is albino: white to very pale grey fur, markings barely visible in a slightly darker grey. Glowing red
eyes with no pupils, drawn as flat bright ember-red shapes with one lighter red facet around them. A very long mane
of hair (or a crest and tail of long feathers for a bird) flowing far behind the head and shoulders like a flame in
the wind, white at the roots and jade green toward the tips, drawn as large jagged shards. Forearms and fists of dark cracked stone, the cracks filled with flat
ember-red. Heavy necklaces of large round jade beads with small gold and bone pendants, a gold pectoral, pale spiral
body paint on the chest and arms. A long off-white loincloth falling to the shins, with green and gold Inca stepped
patterns and one red band down the middle, held by an ochre cloth sash with a jade ring. Jade and gold only for the
metal and stone, Inca stepped-fret motifs and sun faces, never any European armor.

Wayra, the llama, the wind of the peaks: a tall, slender albino llama standing upright, a very long neck, long
legs ending in two-toed hooves, thick white woolly fleece on the neck, shoulders and hips, a narrow head with a
split upper lip, long upright ears each tied with a small jade-green and red wool tassel, two glowing red eyes, a
proud slightly scornful look. A long woolly mane runs down the back of her neck and streams behind her, white at the
roots and jade green at the tips, with a few thin green braids. She wears a short striped woven poncho over the
shoulders in off-white, jade green, gold and one red stripe, a necklace of large jade beads, and the off-white Inca
loincloth with green and gold stepped patterns and a red central band. Her forearms and hands are dark cracked stone
with ember-red cracks. Her right hand whirls a woven sling above her shoulder: a long braided cord in green and
white with a small leather pouch holding a round stone. In her left hand, hanging low, a bolas: three round stones
tied at the end of three cords joined together. A small pouch of sling stones at her belt. She stands on her toes,
weight on the back leg, about to cast.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

## 5. Willka — Qomir, Mage (toucan, le prêtre du Soleil) <a id="willka"></a>

**Installé** le 19 décembre 2026 : [willka-se.png](../src/assets/heroes/qomirs/willka-se.png).

Taille voulue : Taille moyenne, tout en bec et en plumes ; silhouette en éventail.

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/qomirs willka-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
soft glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon
proportions, a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged
triangular shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated
accents: the jade green, the gold and the ember red of the eyes and fists.

Faction look (Qomirs, albino beast-folk of the Andes and the rainforest, Inca world): a South American animal
standing upright on two legs like a human, with human-like arms and hands but the animal's head, fur, tail and feet.
Every Qomir is albino: white to very pale grey fur, markings barely visible in a slightly darker grey. Glowing red
eyes with no pupils, drawn as flat bright ember-red shapes with one lighter red facet around them. A very long mane
of hair (or a crest and tail of long feathers for a bird) flowing far behind the head and shoulders like a flame in
the wind, white at the roots and jade green toward the tips, drawn as large jagged shards. Forearms and fists of dark cracked stone, the cracks filled with flat
ember-red. Heavy necklaces of large round jade beads with small gold and bone pendants, a gold pectoral, pale spiral
body paint on the chest and arms. A long off-white loincloth falling to the shins, with green and gold Inca stepped
patterns and one red band down the middle, held by an ochre cloth sash with a jade ring. Jade and gold only for the
metal and stone, Inca stepped-fret motifs and sun faces, never any European armor.

Willka, the toucan, priest of the Sun: an albino toucan standing upright like a man, a compact white-feathered
body, an enormous long curved beak, pale gold with a jade-green tip and two thin jade rings around it, two glowing
red eyes on the sides of the head. A tall fan-shaped crest of long feathers on his head and a long fan of tail
feathers behind him, white at the base and jade green at the tips, streaming like flames. His large white wings are
half folded and hang from his shoulders like a feathered cape, the long flight feathers tipped with jade green. He
wears a wide gold pectoral with a sun face, several necklaces of large jade beads, and the off-white Inca loincloth
with green and gold stepped patterns and a red central band. His legs and three-toed talons are dark cracked stone
with ember-red cracks. At the bend of each wing, a small hand of the same dark cracked stone: with both hands he
holds high in front of him a large flat disc of gold, as wide as his chest, engraved with a calm sun face and
surrounded by short triangular rays. He stands straight, chest out, beak raised, solemn.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

## 6. Killari — Qomir, Soutien (paresseux, le sacrificateur) <a id="killari"></a>

**Installé** le 19 décembre 2026 : [killari-se.png](../src/assets/heroes/qomirs/killari-se.png).

Taille voulue : Taille moyenne, voûté, des bras qui descendent jusqu'aux genoux.

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/qomirs killari-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
soft glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon
proportions, a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged
triangular shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated
accents: the jade green, the gold and the ember red of the eyes and fists.

Faction look (Qomirs, albino beast-folk of the Andes and the rainforest, Inca world): a South American animal
standing upright on two legs like a human, with human-like arms and hands but the animal's head, fur, tail and feet.
Every Qomir is albino: white to very pale grey fur, markings barely visible in a slightly darker grey. Glowing red
eyes with no pupils, drawn as flat bright ember-red shapes with one lighter red facet around them. A very long mane
of hair (or a crest and tail of long feathers for a bird) flowing far behind the head and shoulders like a flame in
the wind, white at the roots and jade green toward the tips, drawn as large jagged shards. Forearms and fists of dark cracked stone, the cracks filled with flat
ember-red. Heavy necklaces of large round jade beads with small gold and bone pendants, a gold pectoral, pale spiral
body paint on the chest and arms. A long off-white loincloth falling to the shins, with green and gold Inca stepped
patterns and one red band down the middle, held by an ochre cloth sash with a jade ring. Jade and gold only for the
metal and stone, Inca stepped-fret motifs and sun faces, never any European armor.

Killari, the sloth, the sacrificer: an old albino three-toed sloth standing upright, slightly hunched, a round
head with a flat gentle face, a darker grey stripe across each eye like a mask, two glowing red eyes, a faint calm
smile. Very long arms reaching below his knees, long shaggy white fur hanging from the arms and back, its tips jade
green, streaming behind him. On his head a tall ceremonial tiara: a gold headband with a sun face, topped with a
fan of long white and jade-green feathers. He wears many necklaces of large jade beads hanging down to his belly, a
gold pectoral, and the off-white Inca loincloth with green and gold stepped patterns and a red central band. Across
his chest, on a strap, a small square woven pouch with a stepped pattern, a few green coca leaves sticking out. His
forearms and hands are dark cracked stone with ember-red cracks, each hand ending in three very long curved claws of
the same stone. His right hand raises a ceremonial tumi: a small gold knife with a half-moon blade at the bottom and
a little gold figure on top of its handle. His left hand holds out a kero: a flared wooden goblet painted with red,
green and gold stepped bands. He stands still, slow and grave, offering the cup.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

## 7. Sinchi — Qomir, Guerrier (lama) <a id="sinchi"></a>

**Installé** le 19 décembre 2026 : [sinchi-se.png](../src/assets/heroes/qomirs/sinchi-se.png).

Taille voulue : Grand et large d'épaules, bien plus trapu que Wayra.

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/qomirs sinchi-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
soft glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon
proportions, a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged
triangular shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated
accents: the jade green, the gold and the ember red of the eyes and fists.

Faction look (Qomirs, albino beast-folk of the Andes and the rainforest, Inca world): a South American animal
standing upright on two legs like a human, with human-like arms and hands but the animal's head, fur, tail and feet.
Every Qomir is albino: white to very pale grey fur, markings barely visible in a slightly darker grey. Glowing red
eyes with no pupils, drawn as flat bright ember-red shapes with one lighter red facet around them. A very long mane
of hair (or a crest and tail of long feathers for a bird) flowing far behind the head and shoulders like a flame in
the wind, white at the roots and jade green toward the tips, drawn as large jagged shards. Forearms and fists of dark cracked stone, the cracks filled with flat
ember-red. Heavy necklaces of large round jade beads with small gold and bone pendants, a gold pectoral, pale spiral
body paint on the chest and arms. A long off-white loincloth falling to the shins, with green and gold Inca stepped
patterns and one red band down the middle, held by an ochre cloth sash with a jade ring. Jade and gold only for the
metal and stone, Inca stepped-fret motifs and sun faces, never any European armor.

Sinchi, the llama, the strong one: a tall, broad-shouldered albino llama standing upright, a thick long neck held
stiff and high, a deep chest, strong legs ending in two-toed hooves, short white fleece, a heavy head with a split
upper lip and long upright ears, the lower jaw pushed forward in a stubborn scowl, two glowing red eyes. A short
thick mane stands along the back of his neck and streams behind him, white at the roots and jade green at the tips.
He wears a light breastplate of carved jade plates with gold trim covering only the chest, a wide jade collar, one
round jade and gold shoulder plate on the left shoulder, and the off-white Inca loincloth with green and gold
stepped patterns and a red central band. On his back, a caravan pack: a rolled striped blanket in off-white, green
and red tied with cords on a small wooden frame. His forearms and hands are dark cracked stone with ember-red
cracks. He holds with both hands, pointed forward and slightly down, a very long spear: a dark wooden shaft wrapped
with green and red cords, a long leaf-shaped gold head, and a tuft of white and green feathers under the blade. He
leans forward, one hoof ahead, braced to charge.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

## 8. Samay — Qomir, Mage (paresseux) <a id="samay"></a>

**Installé** le 19 décembre 2026 : [samay-se.png](../src/assets/heroes/qomirs/samay-se.png).

Taille voulue : Le plus frêle de la faction, mince et tout en longueur.

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/qomirs samay-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached reference): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
soft glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon
proportions, a simple bold readable silhouette with few large shapes; fur, hair, feathers and leaves drawn as jagged
triangular shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated
accents: the jade green, the gold and the ember red of the eyes and fists.

Faction look (Qomirs, albino beast-folk of the Andes and the rainforest, Inca world): a South American animal
standing upright on two legs like a human, with human-like arms and hands but the animal's head, fur, tail and feet.
Every Qomir is albino: white to very pale grey fur, markings barely visible in a slightly darker grey. Glowing red
eyes with no pupils, drawn as flat bright ember-red shapes with one lighter red facet around them. A very long mane
of hair (or a crest and tail of long feathers for a bird) flowing far behind the head and shoulders like a flame in
the wind, white at the roots and jade green toward the tips, drawn as large jagged shards. Forearms and fists of dark cracked stone, the cracks filled with flat
ember-red. Heavy necklaces of large round jade beads with small gold and bone pendants, a gold pectoral, pale spiral
body paint on the chest and arms. A long off-white loincloth falling to the shins, with green and gold Inca stepped
patterns and one red band down the middle, held by an ochre cloth sash with a jade ring. Jade and gold only for the
metal and stone, Inca stepped-fret motifs and sun faces, never any European armor.

Samay, the sloth, the dreamer: a thin, frail young albino two-toed sloth standing upright, a small round head
tilted to one side, a short pale snout, eyes half closed with two narrow slits of glowing red showing under heavy
eyelids, a sleepy peaceful face. Very long thin arms, long shaggy white fur hanging from the arms, head and back,
its tips jade green, drifting behind him. He leans his whole weight on a tall staff much taller than he is: a
twisted branch of pale wood with a forked top, hung with long white and jade-green feathers, small round jade bells
and a few green leaves. Both arms are hooked high around the staff, hanging from it by two very long curved claws of
dark cracked stone on each hand, as if he were dozing against it. He wears two necklaces of large jade beads, a
small gold sun pendant, a narrow woven headband with a stepped pattern, and the off-white Inca loincloth with green
and gold stepped patterns and a red central band. His forearms, hands and feet are dark cracked stone with ember-red
cracks. His legs are slightly bent, feet together, body sagging, relaxed and half asleep.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

## 9. Logo de la faction (1 médaillon) <a id="logo"></a>

Même format que les douze autres : un disque, le symbole au centre, un anneau. Joindre
[kosmo.png](../src/assets/factions/emblems/kosmo.png) : « exact reference for the medallion format: the size of the
disc, the width of the ring, the rendering ».

| Faction | Symbole | Disque | Anneau |
|---|---|---|---|
| Qomirs | Une croix andine en escalier (chakana) de jade, un soleil d'or aux yeux rouges en son centre | pierre blanche | or gravé de frises en escalier, quatre perles de jade |

Le disque est clair, à l'inverse des autres factions : c'est la marque des albinos, et le vert jade reste lisible à
côté du vert forêt des Elfes et du sarcelle des Nécros.

```bash
python3 scripts/slice-sheet.py --plein <image> src/assets/factions/emblems qomirs
```

```text
One single round faction emblem medallion for a fantasy tactics video game, alone and centered on a plain flat solid
magenta background (#FF00FF), seen straight from the front. Use the attached image as the exact format reference:
same size of disc, same width of ring, same rendering, same level of detail; only the materials and the symbol
change.

The medallion: a thick round ring of polished gold with a lighter bevel on top and a darker bevel below, engraved
all around with a continuous Inca stepped-fret pattern, and set with four round jade beads at the top, bottom, left
and right; inside, a flat disc of pale off-white limestone with a slightly lighter center; on the disc, one single
bold symbol with a strong simple silhouette, drawn in 2 or 3 flat bright tones, filling about two thirds of the
disc and perfectly centered.

The symbol (Qomirs, albino beast-folk of the Inca world): a chakana, the Andean stepped cross, a square cross whose
four arms are cut in three steps, made of jade green stone with a lighter green facet on the upper left and a
darker green facet on the lower right. In the round hole at its center, a small gold sun disc with a simple calm
face and two ember-red eyes, surrounded by eight short triangular gold rays that stay inside the cross. No animal,
no weapon, no knots, no cords.

Art style: flat 2D vector illustration in a low-poly faceted style, forms built from a few large angular facets; no
outlines, shapes defined only by color, 2 or 3 flat tones per material separated by hard edges; clean, bold and
readable even at very small size (40 pixels).

No garland, no ribbon, no rope, no hanging pennants, no glow or halo spilling outside the ring, no drop shadow on
the background, no pink, no text, no letters, no labels, no names, no numbers, no watermark, no frame.
```

Si le soleil est illisible en petit, remplacer sa phrase par : « in its center, a plain round gold disc with two
small ember-red dots ».

## 10. Décor de faction (écran de sélection, initiative, fiche) <a id="decor"></a>

Une illustration **en portrait (9:16)**, comme les décors des autres factions : un paysage sans personnage, au
premier plan sombre, avec une grande lumière au centre. Joindre un décor existant (par ex.
[devian.webp](../src/assets/factions/devian.webp)) comme référence de style. À enregistrer en
`src/assets/factions/qomirs.webp` (ou `.jpg` / `.png`).

```text
Vertical 9:16 background illustration for a fantasy tactics video game, in exactly the same style as the reference
image: digital painting built from large angular faceted shapes, crisp edges, strong light and shadow, atmospheric
depth, cinematic composition.
Scene: a sacred Inca citadel high in the mountains, above the cloud forest, at dawn. In the centre, at the top of a
long straight stairway of pale stone, a stepped ceremonial platform carries a great altar of white stone and jade;
behind it a huge gold sun disc with a calm face stands upright, and the rising sun shines exactly behind the disc,
flooding the stairs with pale gold light and long rays through the mist. On both sides of the stairway, rows of
curved farming terraces climb the slope, held by walls of large polygonal stones fitted without mortar; trapezoid
doorways and niches, a few thatched stone houses, tall carved pillars of jade topped with gold, braziers with thin
columns of white smoke, and long knotted cords in green, red, blue and white hung between the pillars like garlands.
Behind, two steep green sugarloaf peaks wrapped in bands of cloud, and far away a chain of snow mountains. At the
bottom, in dark silhouette, giant leaves, ferns, hanging vines and white orchids of the cloud forest frame the first
steps of the stairway that leads toward the light.
Palette: jade green and deep emerald forest, pale off-white and grey stone, warm gold light, white mist, cool blue
shadows, small accents of ember red, turquoise and gold on the cords and the altar.
No characters, no animals, no birds, no creatures, no text, no signature, no watermark, no frame.
```

## 11. Socle de présentation (écran de sélection, fiche) <a id="socle"></a>

Le héros regardé se tient debout dessus, au centre de l'écran de sélection. Fichier :
`src/assets/ui/socles/qomirs.webp`. Joindre un socle déjà fait, par exemple
[zamba.webp](../src/assets/ui/socles/zamba.webp) (référence d'angle et de proportions), et un Qomir
([rumi-se.png](../src/assets/heroes/qomirs/rumi-se.png)) pour le style. La hauteur des pieds se règle ensuite dans
`SOCLE_FEET` (src/components/sprites.js).

```text
Game UI asset: a wide, low, round hero pedestal seen from a 3/4 high angle, flat top surface where a character
will stand, same camera angle and proportions as the reference pedestal. Art style: exactly the same as the attached
hero image, flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, no painted details, soft light from the upper left.
Large simple shapes only: few big ornaments, no tiny details.
Design: an Inca sun altar. A thick round drum of pale off-white limestone built from large fitted polygonal blocks
without mortar, like the walls of an Inca citadel, with one band of jade green stepped-fret pattern (chakana steps)
running around its side and a thin gold rim on top. The top surface is a flat disc of pale stone inlaid with a large
gold sun disc with a calm face, worn and flat, level with the stone. At the back, two short carved jade pillars topped
with small gold stepped finials, linked by a sagging knotted cord of red, green and blue threads with small tassels
(a quipu). On the front of the rim, one large round jade medallion set in gold. A few big green leaves of the cloud
forest and one white orchid at the base on the left. A soft warm gold glow on the top surface.
The center of the top surface stays mostly flat and empty, with a soft glow in the middle. Nothing tall on the front
half of the rim. Single object, centered, full pedestal visible, nothing cut off.
Never any pink, magenta, violet or purple on the pedestal.
Background: pure flat magenta (#FF00FF), no gradient, no floor, no cast shadow on the background, no character, no
text, no watermark.
```

## 12. Icônes des compétences (40 icônes, une seule planche) <a id="icones"></a>

Joindre [icones-style-scribs.png](references-icones/icones-style-scribs.png) comme **référence de style**. Fond noir
habituel. La planche fait **8 rangées de 5 icônes** : une rangée par héros, dans l'ordre des compétences du jeu. Le
cadre doré fin est réservé aux deux passifs de chaque héros (les deux premières icônes de chaque rangée).

- **Rumi** : Mur de Sacsayhuamán, Jade épais, Provocation, Coup de masse, Terrasse
- **Yupanki** : Six perles, Tumis jumeaux, Fil rouge, Demi-lune, Le Compte est bon
- **Wayra** : Vent des cimes, Pied sûr, Crachat, Bolas, Grêle de pierres
- **Tuta** : Nuit sans lune, Obsidienne, Pas de velours, Coup au cœur, Éclipse
- **Willka** : Colère d'Illapa, Vol court, Rayon, Éblouissement, Inti Raymi
- **Killari** : Faveur de Mama Killa, Sang versé, Libation, Feuilles de coca, Capacocha
- **Sinchi** : Coup de sabot, Têtu, Lance longue, Ruade, Caravane
- **Samay** : Sommeil de la Terre, Rêveur, Torpeur, Lianes, Songe

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/qomirs rumi-1 rumi-2 rumi-3 rumi-4 rumi-5 yupanki-1 yupanki-2 yupanki-3 yupanki-4 yupanki-5 wayra-1 wayra-2 wayra-3 wayra-4 wayra-5 tuta-1 tuta-2 tuta-3 tuta-4 tuta-5 willka-1 willka-2 willka-3 willka-4 willka-5 killari-1 killari-2 killari-3 killari-4 killari-5 sinchi-1 sinchi-2 sinchi-3 sinchi-4 sinchi-5 samay-1 samay-2 samay-3 samay-4 samay-5
```

Si le générateur se perd sur 40 icônes, génère une rangée à la fois : garde le premier bloc et le bloc de style,
remplace « exactly 40 square icons arranged in 8 rows of 5 » par « exactly 5 square icons in a single row », et ne
colle que la rangée voulue. La découpe se fait alors avec les cinq noms du héros (`rumi-1 … rumi-5`).

```text
Game ability icon sheet: exactly 40 square icons arranged in a grid of 8 rows and 5 columns, read left to right and
top to bottom, all the same size, perfectly aligned, separated by wide pure black (#000000) gutters, nothing touching
or overlapping. Image format: portrait 5:8.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

Shared palette for this sheet (albino beasts of the Inca world): jade green, gold, pale off-white stone and fur, ember
red, with Inca stepped-fret motifs and knotted cords (quipu) used sparingly as decoration. Animals are always white
with glowing red eyes.

Row 1 (Rumi):
1) Rumi – Mur de Sacsayhuamán (offering: red, blue, green knots: where his move ends, he and adjacent allies gain armor): a wall of large fitted polygonal Inca stones with a small round jade knot set in it, a protective golden glow along its top; deep jade green background with a thin gold frame.
2) Rumi – Jade épais (passive: while he has armor, he keeps his knots when pushed): a thick carved jade shoulder plate with a short curved horn, a green knotted cord tied fast behind it; dark slate teal background with a thin gold frame.
3) Rumi – Provocation (he taunts an enemy, who can only strike him in melee): a white capybara head from the front, calm and stubborn, two glowing red eyes, a bold white arrow pointing at the viewer; deep brick red background.
4) Rumi – Coup de masse (melee hit: damage and the enemy is knocked back 2 cells): a star-shaped dark stone mace head with red glowing cracks hitting a white burst, a small silhouette thrown back; burnt orange background.
5) Rumi – Terrasse (he pounds the ground: enemies around lose life and movement): a stone mace slamming down on stepped stone terraces, cracks running outward and small rocks jumping; dark terracotta background.

Row 2 (Yupanki):
6) Yupanki – Six perles (passive: his necklace holds six knots: two offerings at once): a necklace of six large round jade beads in an arc with small blue lightning sparks between them; deep emerald background with a thin gold frame.
7) Yupanki – Tumis jumeaux (passive: his melee attack also hits the enemy right behind him): two golden crescent-moon tumi blades back to back, pointing in opposite directions, with two short slash arcs; dark royal blue background with a thin gold frame.
8) Yupanki – Fil rouge (he changes the color of his last knot): a single knotted cord with its last knot changing from red to green to blue, a small curved arrow around it; deep teal background.
9) Yupanki – Demi-lune (he slashes every adjacent enemy, and ties a red knot): two golden crescent tumi blades sweeping in a full bright circle; dark crimson background.
10) Yupanki – Le Compte est bon (with six knots only: he unties them all, damaging every enemy nearby): a knotted cord bursting apart, six colored knots (red, green, blue) flying outward in a ring of light; deep gold-brown background.

Row 3 (Wayra):
11) Wayra – Vent des cimes (offering: red, green, red knots: the shot knocks the target back): a sling stone flying through swirling white mountain wind, snowy peak behind; sky blue background with a thin gold frame.
12) Wayra – Pied sûr (passive: after her shot she finishes her move): a two-toed llama hoof print followed by a flying sling stone, then a second hoof print, on a dotted line; warm tan brown background with a thin gold frame.
13) Wayra – Crachat (she spits: the enemy is blinded): a white llama head in profile spitting a green splash, with a crossed-out eye; olive green background.
14) Wayra – Bolas (bolas: damage and the enemy is pinned): three round stones tied on three cords spinning toward two legs and wrapping around them; dark rust background.
15) Wayra – Grêle de pierres (a hail of stones on a 3x3 zone): many small grey sling stones raining down onto a square of ground, with impact puffs; slate grey-blue background.

Row 4 (Tuta):
16) Tuta – Nuit sans lune (offering: green, red, green knots: his next attack is stronger): a dark crescent moon over two pale puma eyes in the shadows; deep midnight blue background with a thin gold frame.
17) Tuta – Obsidienne (passive: more dice while invisible): a black obsidian dagger with a chipped edge, half fading into dark smoke; dark violet background with a thin gold frame.
18) Tuta – Pas de velours (a silent step of one cell, and he ties a green knot): a white puma paw print with a soft step arc and a small green knot; dark forest green background.
19) Tuta – Coup au cœur (a stab to the heart: a strong melee attack, critical on 5 and 6): two crossed obsidian daggers piercing a red heart shape; blood red background.
20) Tuta – Éclipse (he leaps and becomes invisible): a white puma silhouette leaping and dissolving into dark smoke under an eclipse; deep indigo background.

Row 5 (Willka):
21) Willka – Colère d'Illapa (offering: blue, blue, red knots: lightning jumps to a second enemy): a forked blue-white lightning bolt jumping between two small target marks; dark navy background with a thin gold frame.
22) Willka – Vol court (passive: he flies over heroes and obstacles): a white toucan with a big golden beak gliding over a small stone wall; sky teal background with a thin gold frame.
23) Willka – Rayon (a sun ray: damage at range): a golden sun disc with a calm face shooting one straight bright ray; deep amber background.
24) Willka – Éblouissement (his golden disc blazes: enemies around are blinded): a golden sun disc flaring with a ring of light, a crossed-out eye; bright gold-orange background.
25) Willka – Inti Raymi (festival of the Sun: damage to every enemy, one point per red knot of the army): a large golden sun face above three small red knots on a cord, rays pouring down; deep crimson-gold background.

Row 6 (Killari):
26) Killari – Faveur de Mama Killa (offering: blue, red, blue knots: his skill costs him no blood): a silver crescent moon above a small drop of blood that turns into a jade bead; dark night blue background with a thin gold frame.
27) Killari – Sang versé (passive: his skills cost his own life; each sacrifice ties a red knot to the ally): a small gold ceremonial tumi knife above one red drop falling onto a knotted red cord; dark maroon background with a thin gold frame.
28) Killari – Libation (libation: he pours chicha and 1 life: an ally attacks with more dice): a painted wooden kero goblet tipping, golden chicha pouring out in an arc; warm ochre background.
29) Killari – Feuilles de coca (coca leaves: he gives 2 life: an ally can move again): three bright green coca leaves fanning out of a small woven pouch with a stepped pattern; fresh leaf green background.
30) Killari – Capacocha (capacocha: he gives 4 life: an ally cannot fall below 1 life this turn): a gold tumi knife raised over a small stone altar with a glowing protective dome; deep blood red background.

Row 7 (Sinchi):
31) Sinchi – Coup de sabot (offering: blue, red, green knots: enemies next to him at the end of his move lose life): a two-toed llama hoof stamping down with a shockwave ring; dark clay orange background with a thin gold frame.
32) Sinchi – Têtu (passive: he cannot be pushed or pulled): a llama head in profile, jaw pushed forward, stubborn, planted in front of a solid rock; slate grey background with a thin gold frame.
33) Sinchi – Lance longue (long spear: damage on the two cells in front of him): a long spear with a leaf-shaped gold head thrusting straight through two small target marks; dark steel teal background.
34) Sinchi – Ruade (kick: damage and knockback, and he ties a red knot): two llama hooves kicking backward into a white burst; burnt sienna background.
35) Sinchi – Caravane (caravan charge in a straight line): a rolled striped blanket pack on a wooden frame with speed lines and dust, a spear point forward; deep ochre background.

Row 8 (Samay):
36) Samay – Sommeil de la Terre (offering: three blue knots: the skill also hits enemies next to the target): a sleeping crescent of moss rings rippling outward from one point; deep moss green background with a thin gold frame.
37) Samay – Rêveur (passive: his skills need no line of sight): a half-closed sleepy eye with a soft glow passing through a small stone wall; dusky violet background with a thin gold frame.
38) Samay – Torpeur (torpor: the enemy loses movement and attack): a slow spiral of drowsy mist with a small drooping clock-like snail shell; muted teal background.
39) Samay – Lianes (vines: damage and the enemy is pinned): green jungle vines with leaves wrapping around a pair of legs; jungle green background.
40) Samay – Songe (dream: the enemy is exhausted and attacks badly): a floating dream cloud with three Z shapes made of leaves over a drooping head; dark periwinkle blue background.
```

## 13. Icônes de la règle de faction (4 icônes) <a id="icones-armee"></a>

Même référence de style, même fond noir. Elles s'affichent sur la présentation de la faction : le quipu, puis les
trois offrandes communes.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/qomirs quipu griffe-de-pachamama sang-d-inti ombre-du-condor
```

```text
Game ability icon sheet: exactly 4 square icons arranged in a single row of 4 columns, read left to right,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping. Image format: wide landscape 4:1.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words. Each icon has a thin gold frame.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Qomirs – Le quipu (faction rule: every action ties a colored knot; the right sequence of three is an offering): a hanging Inca knotted cord with three large knots, red, green and blue from top to bottom, small tassels at the end; deep jade green background.
2) Qomirs – La Griffe de Pachamama (green, green, red: the attack also hurts enemies next to the target): a white jaguar claw scratching out of cracked green earth, three short slash marks; dark earth brown background.
3) Qomirs – Le Sang d'Inti (red, red, blue: the skill costs no energy): a golden sun with a calm face above one bright red drop; deep crimson background.
4) Qomirs – L'Ombre du condor (blue, green, red: after the attack the hero becomes invisible): the dark silhouette of a great condor with spread wings fading into mist; dusky blue-grey background.
```
