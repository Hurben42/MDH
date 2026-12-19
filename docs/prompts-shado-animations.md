# Shado : poses, sélection et animations de compétences

Les huit Shado ont leur image, leurs icônes et leur bloc de faction. Il leur manque, comme aux autres héros : les
**poses de combat** (5 poses), l'**animation de sélection** (5 images) et les **animations de compétences**
(5 compétences × 5 images). Trois planches par héros, 24 en tout.

Pour chaque planche, joindre **l'image du héros** indiquée (`<héros>-se.png`), jamais une planche d'un autre héros.

Fond **magenta**, comme pour leurs images. Les scripts tournent **sans `--sans-rose`** : le manteau et la robe de
Fanous, l'indigo des tuniques tirent sur le prune, et l'option les ternirait. Les effets, eux, n'ont jamais ni rose ni
violet.

Les effets des compétences suivent la direction de la faction : **encre noire** (les nappes d'ombre, toujours en
forme libre, jamais une case pleine), **fumée gris fumé** (redevenir un chat gris), **jaune fluo** pour la magie et
les coups, un peu d'or et de bronze. Le double de Sayeh, translucide sur son image, est demandé en gris plein dans les
planches : un gris transparent laisserait passer le magenta.

Les noms de compétences restent en français dans les commandes : ce sont ceux de `HerosData.json`.

| Héros | Poses | Sélection | Compétences |
|---|---|---|---|
| Fanous | [poses](#fanous-poses) | [sélection](#fanous-selection) | [compétences](#fanous-competences) |
| Pashmak | [poses](#pashmak-poses) | [sélection](#pashmak-selection) | [compétences](#pashmak-competences) |
| Nakhoun | [poses](#nakhoun-poses) | [sélection](#nakhoun-selection) | [compétences](#nakhoun-competences) |
| Shabnam | [poses](#shabnam-poses) | [sélection](#shabnam-selection) | [compétences](#shabnam-competences) |
| Arash | [poses](#arash-poses) | [sélection](#arash-selection) | [compétences](#arash-competences) |
| Shararé | [poses](#sharare-poses) | [sélection](#sharare-selection) | [compétences](#sharare-competences) |
| Palang | [poses](#palang-poses) | [sélection](#palang-selection) | [compétences](#palang-competences) |
| Sayeh | [poses](#sayeh-poses) | [sélection](#sayeh-selection) | [compétences](#sayeh-competences) |

## 1. Fanous — le porteur de lanterne <a id="fanous"></a>

Image à joindre aux trois planches : [fanous-se.png](../src/assets/heroes/shado/fanous-se.png).

**Installées** le 19 décembre 2026 : poses, sélection et compétences. La ligne Mèche baissée a été générée avec l'ancien effet (fumée grise) ; le prompt ci-dessous montre la nappe d'ombre.

### Poses de combat <a id="fanous-poses"></a>

```bash
python3 scripts/pose-sheet.py <planche> shado fanous
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row. Use the attached image
as the exact character reference.

Fanous, the lantern bearer, the support of the Shado: a small, slender black cat wrapped in a large dark charcoal
hooded cloak, frayed and torn at the hem, the hood pulled low over his ears so only the two neon yellow eyes and the
muzzle show. Under the cloak, a long indigo robe with a saffron sash, a leather strap across the chest with small
pouches and a round bronze amulet, and a necklace of small amber beads that glow neon yellow. In his left hand, a tall
crooked wooden staff, its top bent like a shepherd's crook, from which hangs a pierced Persian brass lantern with an
eight-pointed star pattern; the flame inside burns neon yellow. His right hand is raised, palm up, holding a small
floating orb of neon yellow light. He stands calm, slightly leaning on the staff, a quiet guardian of the night.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio. From left to
right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out. 1) Idle: exactly the pose of the
reference image. 2) Attack wind-up: He swings the lantern staff back behind his shoulder and draws his right hand back
near his chest, the small orb held close, his cloak swinging back. 3) Attack release: He thrusts his right arm forward
toward the bottom-right, palm open, the small yellow orb just leaving his fingers, his body leaning into the throw,
the lantern swinging forward on its crook. 4) Hurt: Pushed backward toward the upper-left, his body bent, his head
turned away, his right arm raised in front of his eyes, his hood slipping, the lantern swinging wildly on its crook.
5) Knocked out: Fallen on the ground on his side, curled under his cloak, the staff lying beside him, the lantern on
the ground with its flame out and dark, his eyes closed.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions, same outfit, same colors, same weapon and accessories as the reference, nothing
added, nothing removed. He always keeps his tall crooked staff with the hanging brass lantern in his left hand. Same
art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones
per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a tail or a coat tail. All five poses drawn at exactly the same scale. In the upright poses, the feet rest on
the same invisible horizontal line; a figure caught in a leap stays above that line; the knocked-out pose lies on that
same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a margin,
nothing cropped by the edges of the image. Same camera for all five: 3/4 view seen from slightly above, turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no glow, no light rays, no sparks, no magic, no smoke, no shadow pools, no motion lines, no
speed streaks, no impact stars, no dust, nothing floating other than what the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet in the effects or
the background details.
```

### Animation de sélection <a id="fanous-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> shado fanous --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference.

Fanous, the lantern bearer, the support of the Shado: a small, slender black cat wrapped in a large dark charcoal
hooded cloak, frayed and torn at the hem, the hood pulled low over his ears so only the two neon yellow eyes and the
muzzle show. Under the cloak, a long indigo robe with a saffron sash, a leather strap across the chest with small
pouches and a round bronze amulet, and a necklace of small amber beads that glow neon yellow. In his left hand, a tall
crooked wooden staff, its top bent like a shepherd's crook, from which hangs a pierced Persian brass lantern with an
eight-pointed star pattern; the flame inside burns neon yellow. His right hand is raised, palm up, holding a small
floating orb of neon yellow light. He stands calm, slightly leaning on the staff, a quiet guardian of the night.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Draw this same character five times, as the five keyframes of a short "the lantern lights the night" animation, from
left to right: 1) Exactly the pose of the reference image, unchanged. 2) He lifts the lantern staff and looks up at
the lantern, his right hand lowered to his chest, the orb resting in his palm. 3) Climax: he holds the lantern high
above his head at the end of his straight left arm, the flame inside grown big and bright, his cloak spread open by
his raised arm, the orb floating high above his open right palm. 4) The lantern comes halfway down, the orb back above
his palm. 5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference, nothing added, nothing removed. He always keeps his tall crooked staff with the hanging brass lantern in
his left hand. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines,
2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper
left. Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot: his feet
stay at the same place in all five (the character does not travel); a pose caught in a jump stays above that place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a tail or a coat tail; all five drawn at exactly the same scale and
as large as possible; the feet on the same invisible horizontal line in all five; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
shadow pools, no extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes
(effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="fanous-competences"></a>

Ordre des lignes : Ombre portée · Veilleur · Mèche baissée · Feu follet · Lanterne éteinte.

```bash
python3 scripts/skill-sheet.py <planche> shado "fanous:Ombre portée" "fanous:Veilleur" "fanous:Mèche baissée" "fanous:Feu follet" "fanous:Lanterne éteinte"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Fanous, using his five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Fanous, the lantern bearer, the support of the Shado: a small, slender black cat wrapped in a large dark charcoal
hooded cloak, frayed and torn at the hem, the hood pulled low over his ears so only the two neon yellow eyes and the
muzzle show. Under the cloak, a long indigo robe with a saffron sash, a leather strap across the chest with small
pouches and a round bronze amulet, and a necklace of small amber beads that glow neon yellow. In his left hand, a tall
crooked wooden staff, its top bent like a shepherd's crook, from which hangs a pierced Persian brass lantern with an
eight-pointed star pattern; the flame inside burns neon yellow. His right hand is raised, palm up, holding a small
floating orb of neon yellow light. He stands calm, slightly leaning on the staff, a quiet guardian of the night.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character. He always keeps his tall crooked staff with the hanging brass lantern in his left hand.

ROW 1, skill "Cast shadow": his lantern throws a pool of shadow beside an ally.
1) Idle pose of the reference.
2) He swings the lantern out to his side at arm's length.
3) Peak: the lantern flame blazes neon yellow and, on the ground in front of him, a flat black ink pool spreads with a ragged edge and a few neon yellow glints.
4) The lantern lowered, the black pool a little smaller.
5) Idle pose, a small black ink stain on the ground in front of his feet.

ROW 2, skill "Watcher": his light reveals invisible enemies.
1) Idle pose of the reference.
2) He holds the lantern out in front of him, leaning forward, peering into the dark.
3) Peak: a wide flat fan of neon yellow star-shaped beams shines from the pierced lantern toward the bottom-right, his eyes wide open.
4) The beams shorter, broken into three.
5) Idle pose, two small neon yellow star-shaped spots of light on the ground in front of him.

ROW 3, skill "Lowered wick": his lantern lays a pool of shadow under an ally.
1) Idle pose of the reference.
2) He pinches the small door of the lantern with the clawed fingers of his right hand.
3) Peak: the lantern flame shrinks to a tiny point; a thick drip of black ink pours from the lantern and spreads on the ground in front of him into a flat pool with a ragged edge and neon yellow glints.
4) The drip stops, the pool a little smaller.
5) Idle pose, a small black ink stain on the ground in front of him.

ROW 4, skill "Will-o'-the-wisp": his orb flies to an ally and heals him.
1) Idle pose of the reference.
2) He cups the orb in his right hand near his chest; the orb has grown bigger.
3) Peak: he throws his right arm out toward the bottom-right: the neon yellow orb flies off his palm, trailing a thin wavy ribbon of faceted neon yellow light and three small yellow diamond sparks.
4) Only the wavy ribbon left, breaking up.
5) Idle pose, the small orb back above his palm.

ROW 5, skill "Lantern out": he blows out his lantern and vanishes into a pool of shadow.
1) Idle pose of the reference.
2) He lifts the lantern close to his muzzle, cheeks puffed, about to blow.
3) Peak: he blows the flame out: the lantern is dark, a wide flat black ink pool spreads on the ground under him, and his whole figure turns into flat smoky grey tones, only his two eyes still neon yellow.
4) Still all smoky grey, the black pool smaller.
5) Idle pose, his normal colors back, a tiny flame relit in the lantern, a black ink stain under his feet.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference image, nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no
texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every pool, smoke, spark, slash, ribbon, beam or plate is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (his hands or weapon, the ground right
around him, the air just in front of or above him) and never reach into another cell. Only black ink, smoky grey,
fluorescent neon yellow (like #E8FF1A), gold and bronze for the effects: never use pink, magenta, violet or purple. A
pool of shadow is a flat puddle of black ink with a ragged free-form edge and a few neon yellow glints, never a filled
diamond or square.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. Within a row, the feet
rest on the same invisible horizontal line in all five frames; a frame caught in a leap stays above that line. Size
the character so that he fills most of the height of a row, leaving room above for the effects. Every figure entirely
visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 2. Pashmak — le moine colosse <a id="pashmak"></a>

Image à joindre aux trois planches : [pashmak-se.png](../src/assets/heroes/shado/pashmak-se.png).

**Installées** le 19 décembre 2026 : poses, sélection et compétences, découpées avec `--sans-rose` (le magenta du fond avait rosi son pelage gris).

### Poses de combat <a id="pashmak-poses"></a>

```bash
python3 scripts/pose-sheet.py <planche> shado pashmak
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row. Use the attached image
as the exact character reference.

Pashmak, the colossal monk, the tank of the Shado: a huge, round, heavy cat with long fluffy smoky-grey fur, wide as a
door, short sturdy legs, a big belly, a thick bushy tail. His eyes are half closed in calm meditation, two thin neon
yellow slits. He wears a loose quilted saffron robe with very wide sleeves, a dark indigo vest over it, a long wrapped
ochre sash knotted at the side with heavy tassels, wide dark sirwal trousers and simple sandals. Around his neck, a
long string of large dark prayer beads with one bronze medallion. His forearms are wrapped in thick leather bands
studded with bronze. He joins both palms in front of his chest in a peaceful greeting; around his joined hands float
two small neon yellow flames. He stands planted on wide feet, immovable, serene.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio. From left to
right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out. 1) Idle: exactly the pose of the
reference image. 2) Attack wind-up: He draws his right palm back to his hip, his left palm stretched forward and open,
his weight on the back foot, his wide sleeves swinging back. 3) Attack release: He pushes his right palm straight
forward toward the bottom-right in a heavy open-palm strike, his whole round body leaning into it, his wide sleeves
flung forward. 4) Hurt: Pushed backward toward the upper-left, one foot lifted, his eyes wide open for once, both arms
raised in front of his face. 5) Knocked out: Fallen heavily on his back, his round belly up, his arms spread, his eyes
closed, his prayer beads still around his neck.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions, same outfit, same colors, same weapon and accessories as the reference, nothing
added, nothing removed. He always keeps his long string of prayer beads around his neck. Same art style as the
reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a tail or a coat tail. All five poses drawn at exactly the same scale. In the upright poses, the feet rest on
the same invisible horizontal line; a figure caught in a leap stays above that line; the knocked-out pose lies on that
same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a margin,
nothing cropped by the edges of the image. Same camera for all five: 3/4 view seen from slightly above, turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no glow, no light rays, no sparks, no magic, no smoke, no shadow pools, no motion lines, no
speed streaks, no impact stars, no dust, nothing floating other than what the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet in the effects or
the background details.
```

### Animation de sélection <a id="pashmak-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> shado pashmak --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference.

Pashmak, the colossal monk, the tank of the Shado: a huge, round, heavy cat with long fluffy smoky-grey fur, wide as a
door, short sturdy legs, a big belly, a thick bushy tail. His eyes are half closed in calm meditation, two thin neon
yellow slits. He wears a loose quilted saffron robe with very wide sleeves, a dark indigo vest over it, a long wrapped
ochre sash knotted at the side with heavy tassels, wide dark sirwal trousers and simple sandals. Around his neck, a
long string of large dark prayer beads with one bronze medallion. His forearms are wrapped in thick leather bands
studded with bronze. He joins both palms in front of his chest in a peaceful greeting; around his joined hands float
two small neon yellow flames. He stands planted on wide feet, immovable, serene.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Draw this same character five times, as the five keyframes of a short "the immovable monk" animation, from left to
right: 1) Exactly the pose of the reference image, unchanged. 2) He bows his head deeply over his joined palms, his
eyes closed. 3) Climax: he raises both open palms high above his head, his wide sleeves falling to the elbows, his
eyes wide open (two round neon yellow eyes), the two small flames grown bigger above his palms, his feet planted wide.
4) His hands come down in front of his chest, his eyes half closing. 5) Almost the reference pose again, palms joined.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference, nothing added, nothing removed. He always keeps his long string of prayer beads around his neck. Same art
style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per
material separated by hard straight edges, no gradients, no texture, soft light from the upper left. Crisp sharp
edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot: his feet
stay at the same place in all five (the character does not travel); a pose caught in a jump stays above that place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a tail or a coat tail; all five drawn at exactly the same scale and
as large as possible; the feet on the same invisible horizontal line in all five; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
shadow pools, no extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes
(effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="pashmak-competences"></a>

Ordre des lignes : Paupières closes · Grande ombre · Regard apaisant · Paumes jointes · Méditation.

```bash
python3 scripts/skill-sheet.py <planche> shado "pashmak:Paupières closes" "pashmak:Grande ombre" "pashmak:Regard apaisant" "pashmak:Paumes jointes" "pashmak:Méditation"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Pashmak, using his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Pashmak, the colossal monk, the tank of the Shado: a huge, round, heavy cat with long fluffy smoky-grey fur, wide as a
door, short sturdy legs, a big belly, a thick bushy tail. His eyes are half closed in calm meditation, two thin neon
yellow slits. He wears a loose quilted saffron robe with very wide sleeves, a dark indigo vest over it, a long wrapped
ochre sash knotted at the side with heavy tassels, wide dark sirwal trousers and simple sandals. Around his neck, a
long string of large dark prayer beads with one bronze medallion. His forearms are wrapped in thick leather bands
studded with bronze. He joins both palms in front of his chest in a peaceful greeting; around his joined hands float
two small neon yellow flames. He stands planted on wide feet, immovable, serene.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character. He always keeps his long string of prayer beads around his neck.

ROW 1, skill "Closed eyelids": he cannot be blinded and guards better when he stands still.
1) Idle pose of the reference.
2) He closes his eyes completely, head slightly bowed, palms joined.
3) Peak: a flat round mandala of bronze and neon yellow, shaped like an eight-pointed star, stands upright in front of his joined palms like a round shield; his eyes shut, serene.
4) The mandala smaller, cracked into four pieces.
5) Idle pose, a thin bronze ring on the ground around his feet.

ROW 2, skill "Great shadow": his huge body casts a shadow his allies can use.
1) Idle pose of the reference.
2) He spreads both arms wide to the sides, his wide sleeves hanging like wings.
3) Peak: a huge flat black ink shadow spreads on the ground all around him, much wider than his body, with a ragged edge and a few neon yellow glints.
4) The shadow pulling back toward his feet.
5) Idle pose, a ring of black shadow on the ground around his feet.

ROW 3, skill "Soothing gaze": an enemy who meets his eyes can only attack him.
1) Idle pose of the reference.
2) He lifts his head, his eyes slowly opening.
3) Peak: his eyes wide open; two long flat neon yellow ribbons go from his eyes toward the bottom-right, ending in a small neon yellow eight-pointed star; his right palm raised forward in a calming gesture.
4) The ribbons thinner and shorter.
5) Idle pose, his eyes half closed again.

ROW 4, skill "Joined palms": he hardens like bronze and hurts the first enemy who strikes him.
1) Idle pose of the reference.
2) He opens his palms wide apart, ready to clap.
3) Peak: he claps his palms together in front of his chest: flat overlapping bronze plates like large scales cover his shoulders and chest, and a ring of short sharp neon yellow spikes bursts out around his joined hands.
4) The spikes gone, the bronze plates still on him.
5) Idle pose, two small bronze plates left on his shoulders.

ROW 5, skill "Meditation": he swaps places with an ally far away and hardens.
1) Idle pose of the reference.
2) He raises his joined palms above his head, his eyes closed.
3) Peak: a tall flat column of black ink ribbons spirals up from the ground around him, hiding his body up to the chest, with neon yellow glints; only his head and his joined palms show above it.
4) The column falls apart; he stands again, flat bronze plates on his shoulders and chest.
5) Idle pose, two small bronze plates left on his shoulders.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference image, nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no
texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every pool, smoke, spark, slash, ribbon, beam or plate is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (his hands or weapon, the ground right
around him, the air just in front of or above him) and never reach into another cell. Only black ink, smoky grey,
fluorescent neon yellow (like #E8FF1A), gold and bronze for the effects: never use pink, magenta, violet or purple. A
pool of shadow is a flat puddle of black ink with a ragged free-form edge and a few neon yellow glints, never a filled
diamond or square.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. Within a row, the feet
rest on the same invisible horizontal line in all five frames; a frame caught in a leap stays above that line. Size
the character so that he fills most of the height of a row, leaving room above for the effects. Every figure entirely
visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 3. Nakhoun — les griffes d'acier <a id="nakhoun"></a>

Image à joindre aux trois planches : [nakhoun-se.png](../src/assets/heroes/shado/nakhoun-se.png).

**Installées** le 19 décembre 2026 : poses, sélection et compétences, découpées avec `--sans-rose`.

### Poses de combat <a id="nakhoun-poses"></a>

```bash
python3 scripts/pose-sheet.py <planche> shado nakhoun
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row. Use the attached image
as the exact character reference.

Nakhoun, the steel claws, an assassin of the Shado: a lean, wiry cat with charcoal fur and a pale grey mask around the
eyes, a long tuft of fur swept back from the head like a blade, a small gold ring in one ear. He wears a dark indigo
wrap tunic with very wide shoulders, crossed over the chest, the collar embroidered with neon yellow arabesques, a
dark saffron sash knotted tight, dark sirwal trousers tucked into wrapped leggings, bronze greaves on the shins. On
each forearm, a dark steel vambrace from which three long curved steel claw blades extend past the fingers like a
Persian katar. His right hand is raised at shoulder height, claws spread; his left arm hangs low, claws pointing to
the ground. He stands sideways, weight on the back leg, cold and ready to strike.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio. From left to
right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out. 1) Idle: exactly the pose of the
reference image. 2) Attack wind-up: Crouched low, his right claws drawn back high over his shoulder, his left claws
held forward and low, his tail lashing. 3) Attack release: He lunges forward toward the bottom-right, his right arm
slashing down diagonally, the three claws at the end of his straight arm, his back leg stretched out. 4) Hurt: Knocked
backward toward the upper-left, his forearms crossed in front of his face, claws spread, his head turned away. 5)
Knocked out: Lying face down on the ground, his clawed arms spread beside him, his tail limp.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions, same outfit, same colors, same weapon and accessories as the reference, nothing
added, nothing removed. He always keeps his three steel claw blades on each forearm. Same art style as the reference:
flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a tail or a coat tail. All five poses drawn at exactly the same scale. In the upright poses, the feet rest on
the same invisible horizontal line; a figure caught in a leap stays above that line; the knocked-out pose lies on that
same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a margin,
nothing cropped by the edges of the image. Same camera for all five: 3/4 view seen from slightly above, turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no glow, no light rays, no sparks, no magic, no smoke, no shadow pools, no motion lines, no
speed streaks, no impact stars, no dust, nothing floating other than what the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet in the effects or
the background details.
```

### Animation de sélection <a id="nakhoun-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> shado nakhoun --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference.

Nakhoun, the steel claws, an assassin of the Shado: a lean, wiry cat with charcoal fur and a pale grey mask around the
eyes, a long tuft of fur swept back from the head like a blade, a small gold ring in one ear. He wears a dark indigo
wrap tunic with very wide shoulders, crossed over the chest, the collar embroidered with neon yellow arabesques, a
dark saffron sash knotted tight, dark sirwal trousers tucked into wrapped leggings, bronze greaves on the shins. On
each forearm, a dark steel vambrace from which three long curved steel claw blades extend past the fingers like a
Persian katar. His right hand is raised at shoulder height, claws spread; his left arm hangs low, claws pointing to
the ground. He stands sideways, weight on the back leg, cold and ready to strike.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Draw this same character five times, as the five keyframes of a short "the claws come out" animation, from left to
right: 1) Exactly the pose of the reference image, unchanged. 2) He crosses his forearms in front of his chest, the
claws crossed in an X, his head low. 3) Climax: he throws both arms wide, all six claws spread out, his chest forward,
his eyes narrowed, crouched as if about to pounce, his tail raised high. 4) His arms coming down, half crouched. 5)
Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference, nothing added, nothing removed. He always keeps his three steel claw blades on each forearm. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left. Crisp sharp edges, no
blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot: his feet
stay at the same place in all five (the character does not travel); a pose caught in a jump stays above that place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a tail or a coat tail; all five drawn at exactly the same scale and
as large as possible; the feet on the same invisible horizontal line in all five; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
shadow pools, no extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes
(effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="nakhoun-competences"></a>

Ordre des lignes : Griffes de nuit · Retour à l'ombre · Trois griffes · Bond d'ombre · Mille griffes.

```bash
python3 scripts/skill-sheet.py <planche> shado "nakhoun:Griffes de nuit" "nakhoun:Retour à l'ombre" "nakhoun:Trois griffes" "nakhoun:Bond d'ombre" "nakhoun:Mille griffes"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Nakhoun, using his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Nakhoun, the steel claws, an assassin of the Shado: a lean, wiry cat with charcoal fur and a pale grey mask around the
eyes, a long tuft of fur swept back from the head like a blade, a small gold ring in one ear. He wears a dark indigo
wrap tunic with very wide shoulders, crossed over the chest, the collar embroidered with neon yellow arabesques, a
dark saffron sash knotted tight, dark sirwal trousers tucked into wrapped leggings, bronze greaves on the shins. On
each forearm, a dark steel vambrace from which three long curved steel claw blades extend past the fingers like a
Persian katar. His right hand is raised at shoulder height, claws spread; his left arm hangs low, claws pointing to
the ground. He stands sideways, weight on the back leg, cold and ready to strike.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character. He always keeps his three steel claw blades on each forearm.

ROW 1, skill "Night claws": his claws strike harder when he has just come out of the shadows.
1) Idle pose of the reference.
2) He rises out of a small black ink pool at his feet, the ink dripping off his legs.
3) Peak: standing in the pool, his six claws raised for a slash, now edged with flat neon yellow facets along their blades.
4) The yellow edges fading, the pool smaller.
5) Idle pose, a few black ink drops on the ground at his feet.

ROW 2, skill "Back to the shadow": after a knock-out, he melts back into the night.
1) Idle pose of the reference.
2) He stands with his claws lowered, looking down at the ground in front of him.
3) Peak: a black ink pool spreads under him and a thick flat smoky grey smoke rises from his feet and wraps his body up to the chest, his eyes bright neon yellow.
4) The smoke thinning into curls.
5) Idle pose, a black ink pool under his feet.

ROW 3, skill "Three claws": a quick slash that makes the enemy bleed.
1) Idle pose of the reference.
2) He draws his right claws back behind his shoulder.
3) Peak: a fast slash toward the bottom-right: three long flat parallel neon yellow claw marks hang in the air in front of him, with a few deep crimson red drops.
4) The claw marks breaking into pieces.
5) Idle pose, three small crimson drops on the ground in front of him.

ROW 4, skill "Shadow leap": he dives into a pool of shadow and leaps out at an enemy.
1) Idle pose of the reference.
2) He crouches and sinks up to the knees into a black ink pool.
3) Peak: he bursts out of the pool in a leap toward the bottom-right, claws forward, body stretched, a column of black ink splashing up behind him.
4) Landing, claws striking down, black ink drops falling around him.
5) Idle pose.

ROW 5, skill "Thousand claws": he spins and slashes every enemy around him.
1) Idle pose of the reference.
2) Arms crossed, crouched, coiled like a spring.
3) Peak: he spins on one foot, both arms stretched out, a full flat ring of neon yellow crescent slashes all around him like a whirlwind.
4) The ring breaking into separate crescent shards.
5) Idle pose, a small black ink pool at his feet.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference image, nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no
texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every pool, smoke, spark, slash, ribbon, beam or plate is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (his hands or weapon, the ground right
around him, the air just in front of or above him) and never reach into another cell. Only black ink, smoky grey,
fluorescent neon yellow (like #E8FF1A), gold and bronze for the effects, plus a few deep crimson red drops (bleeding):
never use pink, magenta, violet or purple. A pool of shadow is a flat puddle of black ink with a ragged free-form edge
and a few neon yellow glints, never a filled diamond or square.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. Within a row, the feet
rest on the same invisible horizontal line in all five frames; a frame caught in a leap stays above that line. Size
the character so that he fills most of the height of a row, leaving room above for the effects. Every figure entirely
visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 4. Shabnam — la danseuse aux deux sabres <a id="shabnam"></a>

Image à joindre aux trois planches : [shabnam-se.png](../src/assets/heroes/shado/shabnam-se.png).

**Installées** le 19 décembre 2026 : poses, sélection et compétences, découpées avec `--sans-rose`. Sur la planche de poses, la lame de la frappe touchait la pose suivante : un trait de fond a été repeint entre les deux avant la découpe.

### Poses de combat <a id="shabnam-poses"></a>

```bash
python3 scripts/pose-sheet.py <planche> shado shabnam
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row. Use the attached image
as the exact character reference.

Shabnam, the dancer with two sabres, an assassin of the Shado: a graceful, long-legged female cat with smoky grey fur,
a pale grey chest ruff, tall ears with long tufts and a very long bushy tail swept behind her. A thin dark veil covers
the lower half of her muzzle. She wears a loose dark indigo blouse with wide sleeves, a short fitted black vest laced
at the front with neon yellow embroidery, a saffron sash with long hanging ends, wide dark sirwal trousers gathered at
the ankle, soft brown boots, thin gold bracelets. In each hand, a curved Persian shamshir sabre, slender and deeply
curved, held low and outward like the wings of a bird. She walks forward on the tip of one foot, the other knee
raised, as in a slow dance before the strike.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio. From left to
right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out. 1) Idle: exactly the pose of the
reference image. 2) Attack wind-up: She turns on the tip of one foot, both sabres crossed high behind her head, her
veil and sash ends fluttering. 3) Attack release: She spins forward toward the bottom-right, both sabres slashing out
wide at shoulder height, arms fully stretched, her long tail swirling behind her. 4) Hurt: Thrown backward toward the
upper-left, her back arched, her sabres flung out to the sides, her head turned away. 5) Knocked out: Lying on her
side, her long tail curled around her, the two sabres on the ground beside her open hands, her veil slipped.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions, same outfit, same colors, same weapon and accessories as the reference, nothing
added, nothing removed. She always keeps one curved shamshir sabre in each hand. Same art style as the reference: flat
2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a tail or a coat tail. All five poses drawn at exactly the same scale. In the upright poses, the feet rest on
the same invisible horizontal line; a figure caught in a leap stays above that line; the knocked-out pose lies on that
same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a margin,
nothing cropped by the edges of the image. Same camera for all five: 3/4 view seen from slightly above, turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no glow, no light rays, no sparks, no magic, no smoke, no shadow pools, no motion lines, no
speed streaks, no impact stars, no dust, nothing floating other than what the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet in the effects or
the background details.
```

### Animation de sélection <a id="shabnam-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> shado shabnam --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference.

Shabnam, the dancer with two sabres, an assassin of the Shado: a graceful, long-legged female cat with smoky grey fur,
a pale grey chest ruff, tall ears with long tufts and a very long bushy tail swept behind her. A thin dark veil covers
the lower half of her muzzle. She wears a loose dark indigo blouse with wide sleeves, a short fitted black vest laced
at the front with neon yellow embroidery, a saffron sash with long hanging ends, wide dark sirwal trousers gathered at
the ankle, soft brown boots, thin gold bracelets. In each hand, a curved Persian shamshir sabre, slender and deeply
curved, held low and outward like the wings of a bird. She walks forward on the tip of one foot, the other knee
raised, as in a slow dance before the strike.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Draw this same character five times, as the five keyframes of a short "the dance of the veils" animation, from left to
right: 1) Exactly the pose of the reference image, unchanged. 2) She lifts both sabres above her head, the blades
crossed, rising on tiptoe, one knee raised. 3) Climax: a full twirl: she stands on the tip of one foot, arms stretched
wide, the two sabres held out level like wings, her sash ends and her long tail flying around her in a circle. 4) She
settles, the sabres lowered, both feet near the ground. 5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference, nothing added, nothing removed. She always keeps one curved shamshir sabre in each hand. Same art style as
the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left. Crisp sharp edges, no
blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot: her feet
stay at the same place in all five (the character does not travel); a pose caught in a jump stays above that place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a tail or a coat tail; all five drawn at exactly the same scale and
as large as possible; the feet on the same invisible horizontal line in all five; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
shadow pools, no extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes
(effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="shabnam-competences"></a>

Ordre des lignes : Danse des voiles · Deux sabres · Pas de danse · Valse des ombres · Mirage.

```bash
python3 scripts/skill-sheet.py <planche> shado "shabnam:Danse des voiles" "shabnam:Deux sabres" "shabnam:Pas de danse" "shabnam:Valse des ombres" "shabnam:Mirage"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Shabnam, using her five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Shabnam, the dancer with two sabres, an assassin of the Shado: a graceful, long-legged female cat with smoky grey fur,
a pale grey chest ruff, tall ears with long tufts and a very long bushy tail swept behind her. A thin dark veil covers
the lower half of her muzzle. She wears a loose dark indigo blouse with wide sleeves, a short fitted black vest laced
at the front with neon yellow embroidery, a saffron sash with long hanging ends, wide dark sirwal trousers gathered at
the ankle, soft brown boots, thin gold bracelets. In each hand, a curved Persian shamshir sabre, slender and deeply
curved, held low and outward like the wings of a bird. She walks forward on the tip of one foot, the other knee
raised, as in a slow dance before the strike.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character. She always keeps one curved shamshir sabre in each hand.

ROW 1, skill "Dance of veils": a dancing double slash that leaves bleeding, poisoned wounds.
1) Idle pose of the reference.
2) She rises on the tip of one foot, both sabres crossed high above her head, her veil fluttering.
3) Peak: she spins and slashes toward the bottom-right with both sabres: two flat neon yellow crescent arcs cross in front of her, with a few deep crimson red drops and a few sickly green drops.
4) The two arcs breaking into shards, a few red and green drops falling.
5) Idle pose, two small red and green drops on the ground in front of her.

ROW 2, skill "Two sabres": her attack strikes a second enemy beside her.
1) Idle pose of the reference.
2) She draws both sabres back to one side, her body twisted.
3) Peak: she slashes both ways at once, one arm to the right and one to the left: a flat neon yellow crescent arc hangs at the end of each sabre.
4) The two arcs breaking into pieces.
5) Idle pose.

ROW 3, skill "Dance step": she glides out of combat without being struck.
1) Idle pose of the reference.
2) She rises on tiptoe, one knee lifted, the sabres held out like wings.
3) Peak: she glides sideways in a long dance step; two flat solid smoky grey echoes of her silhouette trail just behind her.
4) Only one grey echo left, smaller.
5) Idle pose.

ROW 4, skill "Shadow waltz": she swaps places with another hero.
1) Idle pose of the reference.
2) She points one sabre forward, the other raised above her head.
3) Peak: she spins on herself inside a flat spiral ribbon of black ink that rises from a pool at her feet up to her head, with neon yellow sparks along it.
4) The spiral breaking into black ribbons.
5) Idle pose, a small black ink stain at her feet.

ROW 5, skill "Mirage": she lays three pools of shadow around her.
1) Idle pose of the reference.
2) She sweeps both sabres low over the ground.
3) Peak: three flat black ink pools with ragged edges and neon yellow glints lie on the ground in front of her and beside her, her sabres pointing down at them, her veil streaming.
4) The three pools a little smaller.
5) Idle pose, three small black ink stains on the ground around her.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference image, nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no
texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every pool, smoke, spark, slash, ribbon, beam or plate is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (her hands or weapon, the ground right
around her, the air just in front of or above her) and never reach into another cell. Only black ink, smoky grey,
fluorescent neon yellow (like #E8FF1A), gold and bronze for the effects, plus a few deep crimson red drops (bleeding)
and sickly green drops (poison): never use pink, magenta, violet or purple. A pool of shadow is a flat puddle of black
ink with a ragged free-form edge and a few neon yellow glints, never a filled diamond or square.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. Within a row, the feet
rest on the same invisible horizontal line in all five frames; a frame caught in a leap stays above that line. Size
the character so that she fills most of the height of a row, leaving room above for the effects. Every figure entirely
visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 5. Arash — l'arbalétrier <a id="arash"></a>

Image à joindre aux trois planches : [arash-se.png](../src/assets/heroes/shado/arash-se.png).

**Installées** le 19 décembre 2026 : poses, sélection et compétences, découpées avec `--sans-rose`. Sur la planche de compétences, les effets (corde de l'ancre, carreaux) débordaient sur la ligne voisine : la planche a été coupée en cinq bandes, une par compétence, découpées chacune à part.

### Poses de combat <a id="arash-poses"></a>

```bash
python3 scripts/pose-sheet.py <planche> shado arash
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row. Use the attached image
as the exact character reference.

Arash, the crossbowman of the Shado: a sturdy cat with tortoiseshell fur, black with warm brown and orange patches, a
striped face, tall ears. He wears a dark spiked leather shoulder guard on one side, a long torn burnt-red cloak
falling behind him to the ground, a grey-blue tunic belted with a broad leather belt, a coil of rope and a grappling
hook at his hip, wide dark sirwal trousers and wrapped leg bandages. A necklace of small blue and neon yellow glass
charms against the evil eye. He holds a compact Persian crossbow in his right hand, pointed down along his leg, its
wooden stock carved with arabesques and its string neon yellow; his left hand rests on a bolt in the quiver at his
chest. He stands upright, feet apart, a calm and watchful marksman.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio. From left to
right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out. 1) Idle: exactly the pose of the
reference image. 2) Attack wind-up: He raises the crossbow to his shoulder with both hands and aims toward the
bottom-right, one eye closed, his cloak hanging behind him. 3) Attack release: The string snapped forward, the stock
kicking up against his shoulder, his body pushed back by the recoil, no bolt drawn in the air. 4) Hurt: Pushed
backward toward the upper-left, his body bent, his head turned away, his left arm raised in front of his face, his
cloak flung to the side. 5) Knocked out: Lying on his back, his cloak spread under him, the crossbow lying beside his
open right hand, the coil of rope fallen from his hip.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions, same outfit, same colors, same weapon and accessories as the reference, nothing
added, nothing removed. He always keeps his compact Persian crossbow in his right hand. Same art style as the
reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a tail or a coat tail. All five poses drawn at exactly the same scale. In the upright poses, the feet rest on
the same invisible horizontal line; a figure caught in a leap stays above that line; the knocked-out pose lies on that
same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a margin,
nothing cropped by the edges of the image. Same camera for all five: 3/4 view seen from slightly above, turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no glow, no light rays, no sparks, no magic, no smoke, no shadow pools, no motion lines, no
speed streaks, no impact stars, no dust, nothing floating other than what the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet in the effects or
the background details.
```

### Animation de sélection <a id="arash-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> shado arash --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference.

Arash, the crossbowman of the Shado: a sturdy cat with tortoiseshell fur, black with warm brown and orange patches, a
striped face, tall ears. He wears a dark spiked leather shoulder guard on one side, a long torn burnt-red cloak
falling behind him to the ground, a grey-blue tunic belted with a broad leather belt, a coil of rope and a grappling
hook at his hip, wide dark sirwal trousers and wrapped leg bandages. A necklace of small blue and neon yellow glass
charms against the evil eye. He holds a compact Persian crossbow in his right hand, pointed down along his leg, its
wooden stock carved with arabesques and its string neon yellow; his left hand rests on a bolt in the quiver at his
chest. He stands upright, feet apart, a calm and watchful marksman.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Draw this same character five times, as the five keyframes of a short "the watchful marksman" animation, from left to
right: 1) Exactly the pose of the reference image, unchanged. 2) He takes a bolt from the quiver at his chest and
loads the crossbow, held against his body. 3) Climax: he swings the crossbow up and aims it straight toward the
bottom-right with both hands, his torn cloak blown back behind him, his evil-eye charms swinging. 4) The crossbow
lowered halfway. 5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference, nothing added, nothing removed. He always keeps his compact Persian crossbow in his right hand. Same art
style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per
material separated by hard straight edges, no gradients, no texture, soft light from the upper left. Crisp sharp
edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot: his feet
stay at the same place in all five (the character does not travel); a pose caught in a jump stays above that place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a tail or a coat tail; all five drawn at exactly the same scale and
as large as possible; the feet on the same invisible horizontal line in all five; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
shadow pools, no extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes
(effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="arash-competences"></a>

Ordre des lignes : Nazar · Tir de l'ombre · Carreau marqué · Ancre et corde · Pluie de carreaux.

```bash
python3 scripts/skill-sheet.py <planche> shado "arash:Nazar" "arash:Tir de l'ombre" "arash:Carreau marqué" "arash:Ancre et corde" "arash:Pluie de carreaux"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Arash, using his five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Arash, the crossbowman of the Shado: a sturdy cat with tortoiseshell fur, black with warm brown and orange patches, a
striped face, tall ears. He wears a dark spiked leather shoulder guard on one side, a long torn burnt-red cloak
falling behind him to the ground, a grey-blue tunic belted with a broad leather belt, a coil of rope and a grappling
hook at his hip, wide dark sirwal trousers and wrapped leg bandages. A necklace of small blue and neon yellow glass
charms against the evil eye. He holds a compact Persian crossbow in his right hand, pointed down along his leg, its
wooden stock carved with arabesques and its string neon yellow; his left hand rests on a bolt in the quiver at his
chest. He stands upright, feet apart, a calm and watchful marksman.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character. He always keeps his compact Persian crossbow in his right hand.

ROW 1, skill "Nazar": the evil eye protects him from blindness, taunts and tricks.
1) Idle pose of the reference.
2) He grabs the glass charms of his necklace with his left hand.
3) Peak: a large flat evil-eye charm floats in front of his chest, concentric rings of deep blue, white, light blue and a black center, surrounded by a ring of neon yellow facets.
4) The charm smaller, the yellow ring broken.
5) Idle pose.

ROW 2, skill "Shot from the shadow": after a shot from a pool of shadow, he can dive into the shadows again.
1) Idle pose of the reference.
2) He crouches in a black ink pool, the crossbow raised to his shoulder.
3) Peak: he shoots from the pool: the string snapped, a short flat dark grey streak just leaving the crossbow toward the bottom-right, and flat smoky grey smoke covering him up to the chest.
4) Only the smoke left around him, thinning.
5) Idle pose, a black ink stain under his feet.

ROW 3, skill "Marked bolt": his bolt marks an enemy for the whole team.
1) Idle pose of the reference.
2) He aims carefully, the tip of the loaded bolt glowing neon yellow.
3) Peak: the bolt leaves the crossbow trailing a straight flat neon yellow line toward the bottom-right, ending in a flat neon yellow target mark, an eight-pointed star inside a ring.
4) Only the target mark left, smaller.
5) Idle pose.

ROW 4, skill "Anchor and rope": he throws his grappling hook and hoists himself away.
1) Idle pose of the reference.
2) He swings the grappling hook above his head on its rope with his left hand.
3) Peak: he throws the hook up toward the upper-right, the rope stretched in a straight line from his left hand, his feet just leaving the ground.
4) He hangs from the taut rope, legs tucked, still holding the crossbow.
5) Idle pose, the rope coiled at his hip again.

ROW 5, skill "Rain of bolts": a volley of bolts falls on an area.
1) Idle pose of the reference.
2) He aims the crossbow straight up at the sky.
3) Peak: he shoots upward: a fan of five flat dark steel bolts with neon yellow fletching flies up above his head.
4) The five bolts falling back down in front of him, points down, toward the bottom-right.
5) Idle pose, three bolts planted in the ground in front of him.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference image, nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no
texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every pool, smoke, spark, slash, ribbon, beam or plate is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (his hands or weapon, the ground right
around him, the air just in front of or above him) and never reach into another cell. Only black ink, smoky grey,
fluorescent neon yellow (like #E8FF1A), gold and bronze for the effects, and the deep blue and white of his evil-eye
charms: never use pink, magenta, violet or purple. A pool of shadow is a flat puddle of black ink with a ragged
free-form edge and a few neon yellow glints, never a filled diamond or square.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. Within a row, the feet
rest on the same invisible horizontal line in all five frames; a frame caught in a leap stays above that line. Size
the character so that he fills most of the height of a row, leaving room above for the effects. Every figure entirely
visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 6. Shararé — l'étincelle acrobate <a id="sharare"></a>

Image à joindre aux trois planches : [sharare-se.png](../src/assets/heroes/shado/sharare-se.png).

**Installées** le 19 décembre 2026 : poses, sélection et compétences, découpées avec `--sans-rose`. Planche de compétences coupée en cinq bandes ; les éclats de la Gerbe d'étincelles qui débordaient sur le Crochet ont été effacés avant la découpe.

### Poses de combat <a id="sharare-poses"></a>

```bash
python3 scripts/pose-sheet.py <planche> shado sharare
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row. Use the attached image
as the exact character reference.

Shararé, the acrobat spark, an assassin of the Shado: a thin, very supple black cat with a long whip-like striped
tail, small round bronze goggles pushed on his forehead, a fluffy dark fur collar. He wears a long open saffron and
burnt-orange coat with tails flying behind him, a dark vest with many small pouches, tight indigo trousers and soft
boots. He holds a long dark wooden staff tipped with a hooked steel blade over his head with both hands, mid-leap, one
knee raised high, the other leg stretched below. Small tongues of neon yellow fire dance around his hands and the end
of the staff.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio. From left to
right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out. 1) Idle: exactly the pose of the
reference image. 2) Attack wind-up: Landed and crouched low, the staff held back horizontally behind his shoulders,
his tail coiled. 3) Attack release: A spinning slash toward the bottom-right: the hooked blade swung down at the end
of the staff held at full length, one leg kicked high behind him, his coat tails flying. 4) Hurt: Thrown backward
toward the upper-left, his body bent, his head turned away, the staff held across his chest, his goggles knocked
askew. 5) Knocked out: Sprawled on his back, the staff lying across his body, his goggles fallen over his eyes, his
long tail limp.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions, same outfit, same colors, same weapon and accessories as the reference, nothing
added, nothing removed. He always keeps his long hooked staff in his hands. Same art style as the reference: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a tail or a coat tail. All five poses drawn at exactly the same scale. In the upright poses, the feet rest on
the same invisible horizontal line; a figure caught in a leap stays above that line; the knocked-out pose lies on that
same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a margin,
nothing cropped by the edges of the image. Same camera for all five: 3/4 view seen from slightly above, turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no glow, no light rays, no sparks, no magic, no smoke, no shadow pools, no motion lines, no
speed streaks, no impact stars, no dust, nothing floating other than what the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet in the effects or
the background details.
```

### Animation de sélection <a id="sharare-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> shado sharare --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference.

Shararé, the acrobat spark, an assassin of the Shado: a thin, very supple black cat with a long whip-like striped
tail, small round bronze goggles pushed on his forehead, a fluffy dark fur collar. He wears a long open saffron and
burnt-orange coat with tails flying behind him, a dark vest with many small pouches, tight indigo trousers and soft
boots. He holds a long dark wooden staff tipped with a hooked steel blade over his head with both hands, mid-leap, one
knee raised high, the other leg stretched below. Small tongues of neon yellow fire dance around his hands and the end
of the staff.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Draw this same character five times, as the five keyframes of a short "the spark" animation, from left to right: 1)
Exactly the pose of the reference image, unchanged. 2) He lands and twirls the staff over his head with one hand. 3)
Climax: he balances upside down on one hand at the top of his staff planted upright in the ground, legs spread wide in
the air, his coat tails hanging down, small neon yellow flames around his hand. 4) He drops down and lands crouched
beside the staff, holding it again. 5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference, nothing added, nothing removed. He always keeps his long hooked staff in his hands. Same art style as the
reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left. Crisp sharp edges, no
blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot: his feet
stay at the same place in all five (the character does not travel); a pose caught in a jump stays above that place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a tail or a coat tail; all five drawn at exactly the same scale and
as large as possible; the feet on the same invisible horizontal line in all five; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
shadow pools, no extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes
(effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="sharare-competences"></a>

Ordre des lignes : Acrobate · Rebond · Gerbe d'étincelles · Crochet · Saut de flamme.

```bash
python3 scripts/skill-sheet.py <planche> shado "sharare:Acrobate" "sharare:Rebond" "sharare:Gerbe d'étincelles" "sharare:Crochet" "sharare:Saut de flamme"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Shararé, using his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character
in every frame.

Shararé, the acrobat spark, an assassin of the Shado: a thin, very supple black cat with a long whip-like striped
tail, small round bronze goggles pushed on his forehead, a fluffy dark fur collar. He wears a long open saffron and
burnt-orange coat with tails flying behind him, a dark vest with many small pouches, tight indigo trousers and soft
boots. He holds a long dark wooden staff tipped with a hooked steel blade over his head with both hands, mid-leap, one
knee raised high, the other leg stretched below. Small tongues of neon yellow fire dance around his hands and the end
of the staff.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character. He always keeps his long hooked staff in his hands.

ROW 1, skill "Acrobat": he leaps over heroes and low obstacles.
1) Idle pose of the reference.
2) He crouches, the staff held low in both hands.
3) Peak: a high somersault, his body curled in a ball in the air, the staff along his body, a flat arc of neon yellow sparks following him.
4) Landing on one foot, arms out for balance.
5) Idle pose.

ROW 2, skill "Rebound": after his attack he bounces away.
1) Idle pose of the reference.
2) He strikes the ground in front of him with the hooked end of the staff.
3) Peak: he bounces back off his staff, one hand on it, his body tilted back, his legs tucked, a few neon yellow sparks where the staff hit the ground.
4) Landing a step back, crouched.
5) Idle pose.

ROW 3, skill "Shower of sparks": a burst of sparks blinds the enemies around him.
1) Idle pose of the reference.
2) He spins the staff fast in front of him.
3) Peak: he slams the staff on the ground: a round flat burst of neon yellow and white sparks all around him at waist height, like a firework ring.
4) The sparks scattering, fewer and smaller.
5) Idle pose, a few sparks on the ground.

ROW 4, skill "Hook": his hooked staff pulls an enemy toward him.
1) Idle pose of the reference.
2) He swings the staff forward, the hooked blade leading.
3) Peak: the staff thrust out toward the bottom-right at full length, the hooked blade trailing a flat neon yellow fire arc, his body leaning back as he pulls.
4) He pulls the staff back to him with both hands.
5) Idle pose.

ROW 5, skill "Flame leap": he leaps over everything and lands in a ring of fire.
1) Idle pose of the reference.
2) A deep crouch, the small flames at his hands growing bigger.
3) Peak: he leaps high, the staff over his head in both hands, a trail of flat neon yellow fire tongues below him.
4) Landing crouched, the staff slammed down, a ring of flat neon yellow flames on the ground around him.
5) Idle pose, a few small flames dying on the ground.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference image, nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no
texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every pool, smoke, spark, slash, ribbon, beam or plate is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (his hands or weapon, the ground right
around him, the air just in front of or above him) and never reach into another cell. Only black ink, smoky grey,
fluorescent neon yellow (like #E8FF1A), gold and bronze for the effects: never use pink, magenta, violet or purple. A
pool of shadow is a flat puddle of black ink with a ragged free-form edge and a few neon yellow glints, never a filled
diamond or square.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. Within a row, the feet
rest on the same invisible horizontal line in all five frames; a frame caught in a leap stays above that line. Size
the character so that he fills most of the height of a row, leaving room above for the effects. Every figure entirely
visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 7. Palang — le léopard à la lance <a id="palang"></a>

Image à joindre aux trois planches : [palang-se.png](../src/assets/heroes/shado/palang-se.png).

**Installées** le 19 décembre 2026 : poses, sélection et compétences, découpées avec `--sans-rose` ; planche de compétences coupée en cinq bandes, une par compétence.

### Poses de combat <a id="palang-poses"></a>

```bash
python3 scripts/pose-sheet.py <planche> shado palang
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row. Use the attached image
as the exact character reference.

Palang, the spear warrior of the Shado: a tall, athletic black leopard-like cat, his dark fur covered with darker
rosette spots barely visible, a long ringed tail curling high behind him with a dark red ribbon tied near the tip.
Black and neon yellow cloth ribbons are tied at the base of his ears and stream behind his head. He wears a long dark
wrap skirt open at the front, decorated with large gold and neon yellow geometric diamond patterns like a Persian
tile, a dark red sash knotted at the waist with hanging tails, a gold armband on each upper arm and thin gold anklets.
He holds a long Persian spear planted upright beside him, its shaft wrapped with cloth, its long leaf-shaped blade
above his head. He stands sideways, chest open, looking over his shoulder, proud and ready.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio. From left to
right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out. 1) Idle: exactly the pose of the
reference image. 2) Attack wind-up: He lowers the spear horizontally and draws it back at his hip, his weight on the
back leg, the blade pointing toward the bottom-right. 3) Attack release: A long lunge toward the bottom-right, the
spear thrust out at full length, his ear ribbons and sash tails streaming behind him. 4) Hurt: Pushed backward toward
the upper-left, his body bent, his head turned away, the spear held across his body. 5) Knocked out: Fallen on his
side, the spear lying beside him, his ribbons limp, his tail stretched on the ground.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions, same outfit, same colors, same weapon and accessories as the reference, nothing
added, nothing removed. He always keeps his long Persian spear in his hands. Same art style as the reference: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a tail or a coat tail. All five poses drawn at exactly the same scale. In the upright poses, the feet rest on
the same invisible horizontal line; a figure caught in a leap stays above that line; the knocked-out pose lies on that
same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a margin,
nothing cropped by the edges of the image. Same camera for all five: 3/4 view seen from slightly above, turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no glow, no light rays, no sparks, no magic, no smoke, no shadow pools, no motion lines, no
speed streaks, no impact stars, no dust, nothing floating other than what the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet in the effects or
the background details.
```

### Animation de sélection <a id="palang-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> shado palang --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference.

Palang, the spear warrior of the Shado: a tall, athletic black leopard-like cat, his dark fur covered with darker
rosette spots barely visible, a long ringed tail curling high behind him with a dark red ribbon tied near the tip.
Black and neon yellow cloth ribbons are tied at the base of his ears and stream behind his head. He wears a long dark
wrap skirt open at the front, decorated with large gold and neon yellow geometric diamond patterns like a Persian
tile, a dark red sash knotted at the waist with hanging tails, a gold armband on each upper arm and thin gold anklets.
He holds a long Persian spear planted upright beside him, its shaft wrapped with cloth, its long leaf-shaped blade
above his head. He stands sideways, chest open, looking over his shoulder, proud and ready.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Draw this same character five times, as the five keyframes of a short "the proud leopard" animation, from left to
right: 1) Exactly the pose of the reference image, unchanged. 2) He lifts the spear from the ground and spins it
behind his back. 3) Climax: he raises the spear high above his head, held level in his right hand, his left arm
stretched forward, his mouth open in a roar showing his fangs, his tail raised high. 4) The spear lowered halfway, his
mouth closing. 5) Almost the reference pose again, the spear planted upright.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference, nothing added, nothing removed. He always keeps his long Persian spear in his hands. Same art style as the
reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left. Crisp sharp edges, no
blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot: his feet
stay at the same place in all five (the character does not travel); a pose caught in a jump stays above that place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a tail or a coat tail; all five drawn at exactly the same scale and
as large as possible; the feet on the same invisible horizontal line in all five; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
shadow pools, no extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes
(effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="palang-competences"></a>

Ordre des lignes : Rosettes · Regard du léopard · Fer de lune · Garde perse · Bond du léopard.

```bash
python3 scripts/skill-sheet.py <planche> shado "palang:Rosettes" "palang:Regard du léopard" "palang:Fer de lune" "palang:Garde perse" "palang:Bond du léopard"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Palang, using his five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Palang, the spear warrior of the Shado: a tall, athletic black leopard-like cat, his dark fur covered with darker
rosette spots barely visible, a long ringed tail curling high behind him with a dark red ribbon tied near the tip.
Black and neon yellow cloth ribbons are tied at the base of his ears and stream behind his head. He wears a long dark
wrap skirt open at the front, decorated with large gold and neon yellow geometric diamond patterns like a Persian
tile, a dark red sash knotted at the waist with hanging tails, a gold armband on each upper arm and thin gold anklets.
He holds a long Persian spear planted upright beside him, its shaft wrapped with cloth, its long leaf-shaped blade
above his head. He stands sideways, chest open, looking over his shoulder, proud and ready.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character. He always keeps his long Persian spear in his hands.

ROW 1, skill "Rosettes": a pool of shadow spreads under him at the start of each activation.
1) Idle pose of the reference.
2) He crouches slightly, his eyes closed.
3) Peak: the rosette spots on his fur glow neon yellow, and a wide flat black ink pool with a ragged edge and neon yellow glints spreads on the ground under his feet.
4) The rosettes dim, the pool still under him.
5) Idle pose, standing in a small black ink pool.

ROW 2, skill "Leopard's gaze": the enemy he attacked cannot leave his reach.
1) Idle pose of the reference.
2) He turns his head toward the bottom-right, eyes narrowed.
3) Peak: he points his spear toward the bottom-right, his eyes wide; a large flat neon yellow leopard eye with a black slit pupil floats just above the spear blade.
4) The eye smaller, half closed.
5) Idle pose.

ROW 3, skill "Moon blade": his spear strikes two cells in a line.
1) Idle pose of the reference.
2) He draws the spear back with both hands.
3) Peak: he thrusts forward toward the bottom-right; along the spear and beyond its blade, a long flat neon yellow crescent-moon-shaped slash.
4) The crescent breaking into pieces.
5) Idle pose.

ROW 4, skill "Persian guard": he strikes the first enemy who stops within his reach.
1) Idle pose of the reference.
2) He plants his feet wide, the spear held diagonally across his body.
3) Peak: a low guard stance, the spear point forward and low; on the ground in front of him lies a flat half-ring of bronze and neon yellow Persian tile pattern marking his reach.
4) The half-ring fading into separate tiles.
5) Idle pose.

ROW 5, skill "Leopard's leap": he pounces on an enemy and strikes hard.
1) Idle pose of the reference.
2) A deep crouch, the spear drawn back, his tail low.
3) Peak: he leaps in the air toward the bottom-right, the spear raised in both hands, point down, his body stretched like a pouncing leopard.
4) Landing, the spear driven down, a flat neon yellow starburst at its point.
5) Idle pose.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference image, nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no
texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every pool, smoke, spark, slash, ribbon, beam or plate is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (his hands or weapon, the ground right
around him, the air just in front of or above him) and never reach into another cell. Only black ink, smoky grey,
fluorescent neon yellow (like #E8FF1A), gold and bronze for the effects: never use pink, magenta, violet or purple. A
pool of shadow is a flat puddle of black ink with a ragged free-form edge and a few neon yellow glints, never a filled
diamond or square.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. Within a row, the feet
rest on the same invisible horizontal line in all five frames; a frame caught in a leap stays above that line. Size
the character so that he fills most of the height of a row, leaving room above for the effects. Every figure entirely
visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 8. Sayeh — la mage aux deux ombres <a id="sayeh"></a>

Image à joindre aux trois planches : [sayeh-se.png](../src/assets/heroes/shado/sayeh-se.png).

**Installées** le 19 décembre 2026 : poses, sélection et compétences, découpées avec `--sans-rose` (l'ombre translucide derrière elle ressort gris lilas) ; planche de compétences coupée en cinq bandes, une par compétence.

### Poses de combat <a id="sayeh-poses"></a>

```bash
python3 scripts/pose-sheet.py <planche> shado sayeh
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row. Use the attached image
as the exact character reference.

Sayeh, the shadow mage of the Shado: a slim, pitch-black cat whose body is almost a pure black silhouette, very tall
pointed ears with long white tufts, glowing neon yellow eyes. A loose cream-colored turban wraps her head and one
shoulder, its long end draped over her back. She wears a short sand-colored vest, a wide saffron sash with a golden
ring and long hanging ends, very wide dark brown sirwal trousers gathered at the ankle, a gold bracelet on each wrist.
One hand is raised to her face, fingers spread in a casting gesture; the other is held out at her side, fingers
curled, pulling a thin neon yellow thread of magic. Behind her floats her shadow double: a large spectral cat sitting
upright, with one single glowing neon yellow eye, slightly offset like a shadow cast by a light; in this sheet the
double is drawn in solid flat smoky grey tones, opaque, never transparent. She is caught in a light dancing step.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio. From left to
right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out. 1) Idle: exactly the pose of the
reference image. 2) Attack wind-up: She draws both hands back toward her face; behind her the shadow double rises
taller, its single eye wide open. 3) Attack release: She flings both hands forward toward the bottom-right, fingers
spread; the shadow double leans forward over her, one front paw raised. 4) Hurt: Thrown backward toward the
upper-left, her body bent, her head turned away, an arm raised in front of her eyes; the shadow double bends away
behind her. 5) Knocked out: Lying on her side, her turban half unrolled, the shadow double collapsed beside her into a
flat smoky grey heap, its eye dim.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions, same outfit, same colors, same weapon and accessories as the reference, nothing
added, nothing removed. Her shadow double always stays with her, just behind her, in solid flat smoky grey. Same art
style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per
material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of a
blade, a tail or a coat tail. All five poses drawn at exactly the same scale. In the upright poses, the feet rest on
the same invisible horizontal line; a figure caught in a leap stays above that line; the knocked-out pose lies on that
same line. The upright poses fill most of the height of the image. Every figure entirely visible, with a margin,
nothing cropped by the edges of the image. Same camera for all five: 3/4 view seen from slightly above, turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no glow, no light rays, no sparks, no magic, no smoke, no shadow pools, no motion lines, no
speed streaks, no impact stars, no dust, nothing floating other than what the character has in the reference (effects
are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. No pink, no purple, no violet in the effects or
the background details.
```

### Animation de sélection <a id="sayeh-selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> shado sayeh --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference.

Sayeh, the shadow mage of the Shado: a slim, pitch-black cat whose body is almost a pure black silhouette, very tall
pointed ears with long white tufts, glowing neon yellow eyes. A loose cream-colored turban wraps her head and one
shoulder, its long end draped over her back. She wears a short sand-colored vest, a wide saffron sash with a golden
ring and long hanging ends, very wide dark brown sirwal trousers gathered at the ankle, a gold bracelet on each wrist.
One hand is raised to her face, fingers spread in a casting gesture; the other is held out at her side, fingers
curled, pulling a thin neon yellow thread of magic. Behind her floats her shadow double: a large spectral cat sitting
upright, with one single glowing neon yellow eye, slightly offset like a shadow cast by a light; in this sheet the
double is drawn in solid flat smoky grey tones, opaque, never transparent. She is caught in a light dancing step.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character.

Draw this same character five times, as the five keyframes of a short "the two shadows" animation, from left to right:
1) Exactly the pose of the reference image, unchanged. 2) She turns her head back toward her double, which turns its
head toward her. 3) Climax: she raises both arms high; the shadow double stands tall behind her, mirroring her pose
with both front paws raised, its single eye bright. 4) Both lower their arms halfway. 5) Almost the reference pose
again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference, nothing added, nothing removed. Her shadow double always stays with her, just behind her, in solid flat
smoky grey. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2
or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper
left. Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot: her feet
stay at the same place in all five (the character does not travel); a pose caught in a jump stays above that place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the tip of a blade, a tail or a coat tail; all five drawn at exactly the same scale and
as large as possible; the feet on the same invisible horizontal line in all five; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No added visual effects: no glowing circle, no light rays, no motion lines, no speed streaks, no sparks, no smoke, no
shadow pools, no extra floating symbols; only what is described in each pose, drawn as solid flat faceted shapes
(effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Compétences (5 lignes × 5 colonnes) <a id="sayeh-competences"></a>

Ordre des lignes : Ombre longue · L'ombre d'abord · Fil d'ombre · Faux-semblant · La nuit tombe.

```bash
python3 scripts/skill-sheet.py <planche> shado "sayeh:Ombre longue" "sayeh:L'ombre d'abord" "sayeh:Fil d'ombre" "sayeh:Faux-semblant" "sayeh:La nuit tombe"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Sayeh, using her five skills, one skill
per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the character in
every frame.

Sayeh, the shadow mage of the Shado: a slim, pitch-black cat whose body is almost a pure black silhouette, very tall
pointed ears with long white tufts, glowing neon yellow eyes. A loose cream-colored turban wraps her head and one
shoulder, its long end draped over her back. She wears a short sand-colored vest, a wide saffron sash with a golden
ring and long hanging ends, very wide dark brown sirwal trousers gathered at the ankle, a gold bracelet on each wrist.
One hand is raised to her face, fingers spread in a casting gesture; the other is held out at her side, fingers
curled, pulling a thin neon yellow thread of magic. Behind her floats her shadow double: a large spectral cat sitting
upright, with one single glowing neon yellow eye, slightly offset like a shadow cast by a light; in this sheet the
double is drawn in solid flat smoky grey tones, opaque, never transparent. She is caught in a light dancing step.

Faction look (the Shado, the shadow cat-folk of an ancient Persian world of domes, lanterns and desert nights): a cat
standing upright on two legs like a human, with human-like arms and hands ending in dark clawed fingers, the cat's
head, fur, digitigrade feet and long tail; dark fur; glowing fluorescent neon yellow eyes with thin slit pupils, the
only bright point of the face; Persian clothing (wide sirwal trousers, saffron or ochre sashes with tassels,
embroidered vests, hoods, turbans or veils, thin gold bracelets) with thin neon yellow embroidery of arabesque scrolls
and eight-pointed stars; weapons and tools in dark steel, bronze and old wood. Never any pink or magenta on the
character. Her shadow double always stays with her, just behind her, in solid flat smoky grey.

ROW 1, skill "Long shadow": each of her spells leaves a pool of shadow under its target.
1) Idle pose of the reference.
2) She points down at the ground in front of her with her raised hand.
3) Peak: a long flat black ink shadow stretches from her feet along the ground toward the bottom-right, ending in a pool with a ragged edge and neon yellow glints.
4) The long shadow shorter.
5) Idle pose, a black ink stain in front of her.

ROW 2, skill "Shadow first": she casts her spells from any pool of shadow.
1) Idle pose of the reference.
2) Her shadow double steps out in front of her.
3) Peak: the double stands in a black ink pool in front of her, one paw raised in a casting gesture; a thin flat neon yellow thread joins her fingers to its single eye.
4) The double going back behind her, the thread breaking.
5) Idle pose.

ROW 3, skill "Shadow thread": a lash of shadow hurts an enemy.
1) Idle pose of the reference.
2) She pulls the neon yellow thread taut between her two hands.
3) Peak: she whips it forward: a long flat black ribbon edged with neon yellow lashes out toward the bottom-right like a whip.
4) The ribbon falling in loose loops.
5) Idle pose, a small loop of yellow thread in her hand.

ROW 4, skill "Feint": an enemy strikes the wrong hero.
1) Idle pose of the reference.
2) Her shadow double slides beside her.
3) Peak: she and her double stand side by side in the same casting pose, the double now shaped exactly like her, in solid smoky grey, a flat neon yellow swirl turning between them.
4) The double drifting back behind her, its cat shape returning.
5) Idle pose.

ROW 5, skill "Night falls": the night deepens for every Shado and blinds the enemies around her.
1) Idle pose of the reference.
2) She raises both arms; her double rises tall behind her.
3) Peak: the double grows huge behind her, its body spread above her like a piece of night sky, its single eye blazing; a thin flat neon yellow crescent moon above her head and a wide black ink pool spreading on the ground around her.
4) The double shrinking back, the pool smaller.
5) Idle pose.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same head, same fur and markings,
same eyes, same body proportions and size, same outfit, same colors, same weapon and accessories as the attached
reference image, nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no
texture, soft light from the upper left.

The skill effects ARE drawn, in the same faceted style: every pool, smoke, spark, slash, ribbon, beam or plate is a
solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion
blur, no transparency, no gradient. The effects stay attached to the character (her hands or weapon, the ground right
around her, the air just in front of or above her) and never reach into another cell. Only black ink, smoky grey,
fluorescent neon yellow (like #E8FF1A), gold and bronze for the effects: never use pink, magenta, violet or purple. A
pool of shadow is a flat puddle of black ink with a ragged free-form edge and a few neon yellow glints, never a filled
diamond or square.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the five
moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3)
peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames. Within a row, the feet
rest on the same invisible horizontal line in all five frames; a frame caught in a leap stays above that line. Size
the character so that she fills most of the height of a row, leaving room above for the effects. Every figure entirely
visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```
