# Lirièn, la mage blanche des Elfes — fiche et prompts

Lirièn est la huitième Elfe et leur **première mage** : une blairelle (femelle blaireau) humanoïde, mage blanche, qui
soigne et purifie les siens, aveugle l'ennemi et lui reprend sa vie par la lumière.

La fiche est **dans le jeu** (données, moteur, IA, tests), avec son portrait et ses cinq icônes. Il reste ses poses,
son animation de sélection et ses animations de compétences (sections 4 à 6).

## 1. Fiche <a id="fiche"></a>

PV 13 · ARMURE 0 · DEF 3 · MOUV 5 · ATT 3 · SORT 4 · allonge 1 · portée 4. Rôle : Mage.

| Compétence | Rang · coût | Effet |
|---|---|---|
| Aura étincelante | Passif | Elle **ignore l'aveuglement**. Les alliés sur une **case voisine** de la sienne, diagonales comprises, l'ignorent aussi tant qu'ils y restent. |
| Drain de lumière | I · 2 PE | Un ennemi et un allié, chacun à **4 cases** ou moins d'elle (elle-même compte). **3 dés** : chaque **4+** retire 1 PV à l'ennemi et le rend à l'allié. |
| Éclat d'aube | I · 2 PE | Un ennemi **à portée** subit la condition **aveuglement**. |
| Prisme | II · 3 PE | Sur un ennemi **à portée** : **autant de dés qu'il porte d'états**, bonus et malus compris. Chaque **5+** lui retire 1 PV. |
| Aube blanche | III · 4 PE | Autour d'elle, sur **2 cases** : elle et ses alliés regagnent **+2 PV** et sont **purifiés** de toutes leurs conditions ; les ennemis sont **aveuglés**. |

**Ce que tu as fixé** : blairelle, mage blanche ; les caractéristiques ; le Drain (ennemi et allié à 4 cases, 3 dés,
4+) ; l'attaque aux dés par état, sur 5+ ; le passif contre l'aveuglement, pour elle toujours et pour ses voisins.

**Ce que j'ai fixé et que tu peux changer** :

- **Les noms des compétences.**
- **Les coûts**, donc les rangs : le rang suit le coût (3 PE = rang II, 4 PE = rang III).
- **Prisme en rang II, Aube blanche en rang III.** L'Aube porte le soin et la purification que tu demandais.
- **Éclat d'aube** : l'aveuglement simple, sans dégâts. Il donne aussi un premier état à briser pour le Prisme.
- **Ce qui compte comme un état pour le Prisme** : chaque condition active (poison, brûlure, aveuglement…), plus
  chaque bonus et chaque malus de caractéristique en cours, une fois par caractéristique et par sens. Les états
  d'affichage qui ne sont ni l'un ni l'autre (« Imposant », « Engagé », « Couvert »…) ne comptent pas. Une cible sans
  état ne peut pas être visée.
- **Le Drain et le Prisme retirent des PV directs**, sans passer par l'armure, comme les autres compétences.
- **Le passif sur les alliés** : la condition reste posée et reprend s'ils s'éloignent d'elle, comme la Lanterne
  d'Oktav.

## 2. Image du héros <a id="image"></a>

Joindre, dans cet ordre :

1. [elowen-se.png](../src/assets/heroes/elfe/elowen-se.png) : « use this image only as a reference for the art style
   and the faction look (leaf clothing), not for the character ».
2. Ta photo du blaireau : « reference for the head: the white face with two black stripes running over the eyes, the
   small round white-tipped ears, the black nose ».

Taille voulue : celle de Nerdaël, plus trapue.

Fond magenta comme les autres héros. Tout son costume est blanc : si le découpage mord dans les blancs, relancer avec
`--plein`.

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/elfe lirien-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the first attached reference): flat 2D vector illustration in a low-poly
faceted style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no
line art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone,
a darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork;
soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions, a simple bold
readable silhouette with few large shapes; fur drawn as jagged triangular tufts, leaves as flat angular shards; eyes
as bright flat shapes.

Faction look (forest elves, animal folk of the deep woods): clothes made of layered leaves like the attached
reference, bark and wood accessories, small charms hanging from cords.

Lirièn, the white mage: a female humanoid European badger standing upright on two legs, stocky and short-legged, with
a calm, kind and solemn bearing, like an old wise white wizard of the forest. Head of a badger (as in the attached
photo): white face with two bold black stripes running from the nose over each eye to the small round ears, ears
tipped with white, black nose, small warm golden eyes. Grey fur on the back of the head and on the forearms, black
fur on the hands and feet, strong digging claws.
No hat and no hood: above her head floats a thin flat ring of pale gold light, a simple halo, drawn as a flat faceted
band with no glow.
She wears a long white wizard robe with wide sleeves and a long white cloak falling to her feet, both made of
overlapping white and ivory leaves instead of cloth, the leaves larger on the shoulders like a mantle; shadows of the
white drawn in pale blue-grey facets. A simple belt of pale birch bark with a small silver leaf clasp at the collar
of the cloak. A long, soft tuft of white fur under her chin, like a short pointed beard.
In her right hand she holds a tall white staff, taller than her, planted on the ground: carved from white stag
antler and ivory, smooth and straight, ending at the top in an openwork cage of antler tines that curve inward and
meet at a point, like a closed bud; small white ivory leaves and three white flowers are carved around the base of
the cage, all in solid white ivory, no green. Inside the cage sits a small faceted pale gold light.
Her left hand is raised, palm open toward the viewer, with a small flat star-shaped spark of pale gold light above
it.
Palette: white, ivory and pale blue-grey shadows everywhere; black and grey only for the badger fur; pale gold only
for the halo, the staff light and the eyes. No green, no red, no brown leaves, no pink, no purple.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no logo, no signature, no watermark, no frame.
```

## 3. Icônes des compétences (5 icônes) <a id="icones"></a>

Joindre deux icônes d'Elfes existantes comme référence de style (par exemple
[elowen-1.png](../src/assets/icons/elfe/elowen-1.png) et [elyth-2.png](../src/assets/icons/elfe/elyth-2.png)).
Les cinq icônes sont ses compétences, dans l'ordre du jeu.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/elfe lirien-1 lirien-2 lirien-3 lirien-4 lirien-5
```

```bash
sips -Z 160 src/assets/icons/elfe/lirien-*.png
```

```text
Game ability icon sheet: exactly 5 square icons in a single row, read left to right, all the same size, perfectly
aligned, separated by wide pure black (#000000) gutters, nothing touching or overlapping. Image format: wide
landscape 3:1, the row centered, pure black above and below.

Icon style, identical for every icon (same as the attached icons): modern flat vector game UI icon, a square with a
solid rich colored background (the color given for each icon) with a very subtle radial lighter glow behind the
symbol and a slight darker vignette at the edges; one single bold, simple, centered symbol with a strong readable
silhouette that clearly shows what the ability does; flat shapes with 2 or 3 tones and crisp edges; light, bright
symbol on a darker background; readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no
border except where a thin gold frame is asked. Icon backgrounds are rich mid-tone colors, never pure black.

Shared palette for this sheet (a white badger mage of the forest elves, magic of light): pure white and ivory, pale
gold light, a white antler staff ending in an openwork cage of tines, white leaves, the black and white striped face
of a badger.

1) Lirièn – Aura étincelante (passive: she is never blinded, and the allies standing next to her are not either): the
   white striped face of a badger seen from the front, eyes wide open and golden, under a thin gold halo, surrounded
   by a ring of small four-pointed sparks; deep forest green background with a thin gold frame.
2) Lirièn – Drain de lumière (she takes life from an enemy and gives it to an ally): a ribbon of pale gold light
   flowing in an arc from a dark red cracked heart on the left to a bright white whole heart on the right; deep
   emerald green background.
3) Lirièn – Éclat d'aube (a white flash that blinds one enemy): a blazing white four-pointed star bursting in front
   of a closed eye crossed out by the rays; dark indigo blue background.
4) Lirièn – Prisme (her light breaks on an enemy: one die for each status he carries): a white beam entering a
   faceted crystal prism from the left and leaving it as five sharp pale gold shards striking to the right; dark
   teal background.
5) Lirièn – Aube blanche (dawn rises around her: allies healed and cleansed, enemies blinded): a white rising sun
   half above a horizon line with wide flat rays, a white leaf and a small bright green cross in front of it; warm
   amber gold background.

Frames: ONLY icon 1 has a thin gold frame. Icons 2, 3, 4 and 5 have NO frame, NO border and NO gold outline at all:
their colored background runs straight to the edge of the square.

No pink, no purple, no violet anywhere.
```

## 4. Poses de combat (5 poses) <a id="poses"></a>

Joindre à chaque planche de cette page : [lirien-se.png](../src/assets/heroes/elfe/lirien-se.png), jamais une planche
de faction. Son costume est blanc : si un découpage mord dans les blancs, le relancer avec `--plein`.

```bash
python3 scripts/pose-sheet.py <planche> elfe lirien
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Lirièn, a female humanoid European badger standing upright on two short legs, stocky, calm and solemn, an old wise
white mage of the forest. Badger head: white face with two bold black stripes running from the black nose over each
eye to the small round white-tipped ears, small warm golden eyes, a tuft of white fur under the chin; grey fur on the
back of the head and on the forearms; black hands and black feet with long ivory claws. A thin flat ring of pale gold
floats above her head: her halo. She wears a long robe and a long cloak made entirely of overlapping white and ivory
leaves, with pale blue-grey shadow facets, and a wide mantle of larger white leaves on her shoulders closed by a
small silver leaf clasp; a pale birch bark belt with a white leaf buckle, from which hang two white leaves and three
small ivory beads on short cords. In her right hand (on the left of the image) she holds a tall white staff, taller
than her, planted on the ground: carved from white stag antler, ending in an openwork cage of antler tines curving
inward to a point, with a faceted pale gold crystal inside the cage and three white flowers and white leaves carved
just below it. Her only colors are white, ivory, pale blue-grey, the black and grey of her fur and pale gold.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image, but her raised left hand is empty: no star above it.
2) Attack wind-up: she lifts the staff off the ground with both hands and draws it back over her right shoulder, the
   cage pointing up and behind her, her body leaning back, her eyes fixed toward the bottom-right, her cloak swinging.
3) Attack release: she steps forward and thrusts the staff toward the bottom-right, both arms extended, the cage
   pointing at the target, her cloak and the leaves of her robe thrown backward, her halo tilted forward.
4) Hurt: pushed half a step backward toward the upper-left, her head turned away with one eye shut, her free arm
   raised in front of her face, the staff held tight against her chest, her halo knocked askew, two white leaves
   detached from her cloak.
5) Knocked out: lying on her side on the ground, eyes closed, the cloak spread around her like fallen leaves, the
   staff lying on the ground beside her, the halo resting flat on the ground near her head.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same body proportions,
same outfit, same colors, same staff, same halo and accessories as the reference, nothing added, nothing removed;
same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat
tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the tip of the
staff or a leaf of the cloak. All five poses drawn at exactly the same scale, resting on the same invisible
horizontal ground line, the standing poses filling most of the height of the image. Every figure entirely visible,
with a margin, nothing cropped by the edges of the image: the staff is tall, leave room above it.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no light rays, no sparks, no stars, no motion lines, no speed streaks, no impact stars, no
dust, no floating symbols (effects are added later by the game engine). The crystal in the staff stays a plain flat
pale gold facet, with no glow.

No pink, no purple, no violet anywhere on the character. On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
```

## 5. Animation de sélection (5 images) <a id="selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> elfe lirien --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Lirièn, a female humanoid European badger standing upright on two short legs, stocky, calm and solemn, an old wise
white mage of the forest. Badger head: white face with two bold black stripes running from the black nose over each
eye to the small round white-tipped ears, small warm golden eyes, a tuft of white fur under the chin; grey fur on the
back of the head and on the forearms; black hands and black feet with long ivory claws. A thin flat ring of pale gold
floats above her head: her halo. She wears a long robe and a long cloak made entirely of overlapping white and ivory
leaves, with pale blue-grey shadow facets, and a wide mantle of larger white leaves on her shoulders closed by a
small silver leaf clasp; a pale birch bark belt with a white leaf buckle, from which hang two white leaves and three
small ivory beads on short cords. In her right hand (on the left of the image) she holds a tall white staff, taller
than her, planted on the ground: carved from white stag antler, ending in an openwork cage of antler tines curving
inward to a point, with a faceted pale gold crystal inside the cage and three white flowers and white leaves carved
just below it. Her only colors are white, ivory, pale blue-grey, the black and grey of her fur and pale gold.
Draw this same character five times, as the five keyframes of a short "blessing of light" animation, from left to
right:
1) Exactly the pose of the reference image, unchanged, the small pale gold four-pointed star above her open left hand.
2) She closes her left hand around the star and bows her head, eyes closed, the staff pulled a little closer to her
   body.
3) Climax: she raises the staff high above her head with her right arm, the cage at the top of the image, and opens
   her left arm wide; the crystal in the cage is surrounded by eight short flat pale gold ray shards like a small
   sun; her head is lifted, eyes open, her cloak lifted and spread by the gesture, her halo a little larger.
4) The staff comes back down to the ground, four ray shards left around the crystal, her left hand opening again
   with the star above it, her cloak settling.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same head, same body proportions
and size, same outfit, same colors, same staff, same halo and accessories as the attached reference, nothing added,
nothing removed; same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left. Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot.

Layout: the five poses in a single horizontal row, evenly spaced, with very wide empty gaps between them so that
nothing touches or overlaps, not even the cloak at its widest; all five drawn at exactly the same scale, sized so
that the raised staff of pose 3 stays entirely inside the image; all of them resting on the same invisible
horizontal ground line; every pose entirely visible, nothing cropped by the edges of the image. Same camera for all
five: the 3/4 view of the reference, seen from slightly above, the character always turned toward the bottom-right of
the image.

The only effects drawn are the star and the ray shards described above: solid opaque flat pale gold facets with
sharp edges, no soft glow, no halo of light, no blur, no transparency. No motion lines, no speed streaks, no dust.

No pink, no purple, no violet anywhere. On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
Image format 3:1, highest resolution available.
```

## 6. Compétences (4 lignes × 5 colonnes) <a id="competences"></a>

Ordre des lignes : Drain de lumière · Éclat d'aube · Prisme · Aube blanche. L'Aura étincelante, permanente, n'a pas
d'animation.

```bash
python3 scripts/skill-sheet.py <planche> elfe "lirien:Drain de lumière" "lirien:Éclat d'aube" "lirien:Prisme" "lirien:Aube blanche"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Lirièn, using her four skills, one
skill per row, five frames per skill, 20 figures in total. The attached image is the exact reference for the
character in every frame.

Lirièn, a female humanoid European badger standing upright on two short legs, stocky, calm and solemn, an old wise
white mage of the forest. Badger head: white face with two bold black stripes running from the black nose over each
eye to the small round white-tipped ears, small warm golden eyes, a tuft of white fur under the chin; grey fur on the
back of the head and on the forearms; black hands and black feet with long ivory claws. A thin flat ring of pale gold
floats above her head: her halo. She wears a long robe and a long cloak made entirely of overlapping white and ivory
leaves, with pale blue-grey shadow facets, and a wide mantle of larger white leaves on her shoulders closed by a
small silver leaf clasp; a pale birch bark belt with a white leaf buckle, from which hang two white leaves and three
small ivory beads on short cords. In her right hand (on the left of the image) she holds a tall white staff, taller
than her, planted on the ground: carved from white stag antler, ending in an openwork cage of antler tines curving
inward to a point, with a faceted pale gold crystal inside the cage and three white flowers and white leaves carved
just below it. Her only colors are white, ivory, pale blue-grey, the black and grey of her fur and pale gold.
She is calm, kind and solemn in every frame, and she never lets go of her staff.

ROW 1, skill "Drain of light": she pulls the life out of an enemy and pours it into an ally.
1) Idle pose of the reference.
2) She points the cage of her staff toward the bottom-right, her left hand open and held low on the other side.
3) Peak: a ribbon of pale gold faceted shards flows from the bottom-right into the crystal of the staff, with three
   small dark red shards caught in it; the crystal is ringed by short gold ray shards.
4) She turns her open left hand upward: the ribbon now leaves the crystal and arcs over her head toward her left
   hand, where three small bright green faceted cross shapes rise.
5) Idle pose, one small green cross shape fading above her left hand.

ROW 2, skill "Flash of dawn": a white flash that blinds one enemy.
1) Idle pose of the reference.
2) She pulls the staff back against her shoulder and shuts her eyes, her left hand closing into a fist.
3) Peak: she thrusts the staff forward toward the bottom-right; a large four-pointed star of pure white and pale
   gold shards bursts from the cage, with long thin ray shards.
4) The star has shrunk to a few scattered white and gold shards drifting toward the bottom-right, the staff still
   extended, her eyes opening.
5) Idle pose, two small white shards falling in front of her.

ROW 3, skill "Prism": her light breaks on an enemy, one shard for each status he carries.
1) Idle pose of the reference.
2) She holds the staff upright in front of her with both hands, the cage at the height of her face.
3) Peak: a single straight white beam shard enters the cage from the upper left and leaves it toward the
   bottom-right split into five sharp diverging pale gold shards, like light through a prism.
4) The five shards have flown further and thinned, one hand leaving the staff, her cloak lifted by the recoil.
5) Idle pose, one small gold shard falling from the cage.

ROW 4, skill "White dawn": dawn rises around her, healing and cleansing her allies and blinding her enemies.
1) Idle pose of the reference.
2) She kneels on one knee and plants the staff firmly in front of her, head bowed, both hands on the staff.
3) Peak: she rises and lifts the staff high with both hands; behind her head a large half disc of white and pale
   gold shards like a rising sun, with wide flat rays, and her halo doubled in size.
4) The sun shards have spread and thinned into a wide ring around her, with four small bright green cross shapes
   and three white leaves floating in it; she lowers the staff.
5) Idle pose, one white leaf and one small green cross shape fading beside her.

Rules for the whole sheet. It must be exactly the same character in all 20 frames: same head, same body proportions
and size, same outfit, same colors, same staff, same halo and accessories as the attached reference image, nothing
added, nothing removed; same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left.

The skill effects ARE drawn, in the same faceted style: every ray, star, ribbon, leaf or cross is a solid opaque
faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo of light, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character and never reach into another cell. Effect
colors: pure white, ivory, pale gold, bright green for the crosses, dark red only for the three shards of row 1.
Never use pink, magenta, violet or purple.

Layout: a strict grid of 4 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio,
highest resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the
five moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm.

Spacing: very wide empty magenta gaps between the columns and a wide empty magenta band between the rows. The staff
is tall: size the character so that even with the staff raised high (rows 3 and 4) nothing touches another cell.
The character is drawn at exactly the same scale in all 20 frames, and within a row the five frames rest on the same
invisible horizontal ground line. Every figure entirely visible with a margin, nothing cropped by the edges of the
image.

Same camera for all 20 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```
