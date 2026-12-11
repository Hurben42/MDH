# Animations de course et de marche

Le jeu joue la **course** quand le héros a pris l'action Course, la **marche** pour un déplacement simple (à défaut
de marche, la course sert aux deux). Une planche par faction et par allure : les cinq héros d'un coup, une ligne par
héros, cinq images par ligne qui forment un cycle en boucle (1 → 5 → 1…). Le héros avance vers le bas à droite, comme
il regarde sur son image `-se` ; le jeu retourne l'image quand il va vers la gauche.

## Où on en est

| Faction | Course | Marche | Comment elle se déplace |
|---|---|---|---|
| Scribs | ✅ en jeu | ✅ en jeu | à pied |
| Nalga | ✅ en jeu | à générer (+ Tavaké) | **rampe** sur sa queue ; Vanatü se hisse sur ses poings |
| Nains | ✅ en jeu | ✅ en jeu | à pied, foulées courtes et lourdes |
| Kawap | ✅ en jeu | ✅ en jeu | à pied ; Séí flotte sur son tourbillon de sable |
| Gnomes | ✅ en jeu | ✅ en jeu | à pied ; Brumin dans sa machine, Groum bondit sur ses ressorts |
| Elfes | ✅ en jeu | ✅ en jeu | à pied ; Galmir **galope** (4 pattes), le loup d'Elowen court à côté d'elle, Wyrn sautille |
| Drakko | ✅ en jeu | ✅ en jeu | **vole**, tous : ne touche jamais le sol |
| Dévian | à générer | à générer (+ Ymir) | à pied ; Ymir n'a pas de course |
| Nécro | à générer (+ Ernest) | à générer (+ Ernest) | à pied ; Alfred flotte sur sa colonne d'ectoplasme |
| Hexapoda | à générer (+ Hotaru) | à générer (+ Hotaru) | à pied ; Wagu ondule sur son corps de mille-pattes, Hotaru glisse dans son kimono |

## Méthode

- Joindre la planche de référence de la faction, `docs/references-animations/<faction>.png` (héros numérotés de
  gauche à droite, tailles relatives respectées). Les planches qui ont un **sixième héros** (les nouveaux : Tavaké,
  Ymir, Ernest, Hotaru) demandent aussi son image `-se.png`, en seconde pièce jointe, et passent en format **2:3**
  (portrait) pour six lignes.
- Coller le prompt tel quel. Format **1:1**, résolution maximale (cinq lignes : chaque image reste petite, il faut
  tous les pixels possibles).
- Une planche reçue : me l'envoyer, je la découpe, la détoure et l'installe (`src/assets/heroes/<faction>/run/`) :
  `python3 scripts/skill-sheet.py --allure --sans-rose <planche> <faction> "<héros>:course" …` (une entrée par ligne,
  de haut en bas ; `:marche` pour une planche de marche).
- Les cinq images d'un cycle à pied :
  1. pied droit posé devant, jambe gauche tendue derrière ;
  2. le poids sur la jambe droite, le corps au plus bas ;
  3. la jambe gauche passe devant, le corps au plus haut ;
  4. pied gauche posé devant (le miroir de l'image 1) ;
  5. la jambe droite passe devant, le corps au plus haut.

  Pour qui rampe, vole ou flotte, le prompt donne ses propres cinq temps, avec le même rythme : 1 et 4 les deux
  extrêmes opposés, 2 le point bas, 3 et 5 les points hauts.

Les prompts des 9 nouvelles factions corrigent les défauts de la course des Scribs : ils exigent la vue de 3/4 (jamais
de profil pur), cinq poses nettement différentes et des bords francs sans rose.

## Scribs

### Scribs : course

<img src="references-animations/scribs.png" alt="Planche de référence des Scribs" height="220">

Joindre `docs/references-animations/scribs.png`. Lignes de haut en bas : Sukel, Kujom, Koav, Blac, Oka.

```text
Running animation sheet for a fantasy tactics video game: five characters, five frames each, 25 figures in total.
Use the attached image as the exact character reference: it shows the five characters numbered from left to right,
1. Sukel, 2. Kujom, 3. Koav, 4. Blac, 5. Oka. Ignore its light background, its title and its name labels.

Layout: a strict grid of 5 rows and 5 columns on a square image. Row 1 (top) = Sukel, row 2 = Kujom, row 3 = Koav,
row 4 = Blac, row 5 (bottom) = Oka. Each row shows the same character five times, as one looping run cycle. The five
columns are the same five frames for every row, from left to right:
1) Contact: right foot planted in front, left leg stretched behind, arms swinging opposite to the legs.
2) Down: the weight on the bent right leg, body at its lowest point, the left leg passing under the body.
3) Push-off: the right leg pushing off behind, the left knee raised in front, both feet off the ground, body at its
   highest point.
4) Contact: left foot planted in front, right leg stretched behind (the mirror of frame 1).
5) Push-off: the left leg pushing off behind, the right knee raised in front, both feet off the ground.
Frame 5 must flow back naturally into frame 1. Every character runs toward the bottom-right of the image, torso
leaning forward, in the same 3/4 view as its reference.

ROW 1, Sukel: skeletal bird-skull shaman with a huge crest of white and red feathers, a tall twisted wooden staff
topped with a black feather blade, a parchment scroll in his other hand, scroll cases at his belt, red loincloth,
feathered ankles. He runs holding the staff diagonally in front of him and the scroll tucked against his side. The
ring of burning green rune ribbons keeps floating above his head in every frame, unchanged.

ROW 2, Kujom: skeletal bird-skull archer with an orange and brown feather crest, a quiver of arrows on his back, a
bone longbow with an arrow in one hand, a white eagle perched on his other gloved fist, scroll cases at his belt,
feathered legs. He runs holding the bow low at his side; the eagle stays perched on his raised forearm in every
frame, its wings half open for balance.

ROW 3, Koav: hunched skeletal bird-skull hunter with a crest of black spiky feathers, a fanged beak, long clawed
hands, a black snake coiled around one arm, green poison vials and scroll cases at his belt, red loincloth. He runs
low and hunched like a predator, head forward, both clawed hands reaching ahead, always on two legs, the snake still
coiled around his arm.

ROW 4, Blac: short scribe in a black feather cloak with a pale bird skull, carrying an enormous wooden backpack
stacked with rolled scrolls and hanging written pages, an open book and a black quill in his hands, a leather satchel
of arrows and green vials at his belt. He runs with short heavy strides, bent under the weight of the backpack, the
book held against his chest, the backpack bouncing but never changing shape.

ROW 5, Oka: tall slender assassin with a pale owl-like skull, a long cloak of cream feathers falling to the ground,
bandaged arms, a written tag on the chest, a red and black loincloth, a long curved sword with a glowing green edge.
She sprints fast, leaning far forward, the sword held low behind her, the feather cloak streaming back.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: not the feather crests, the
staff, the bow, the eagle, the backpack, the sword, the cloak or the rune ribbons. Within a row, all five frames are
drawn at exactly the same scale, and the planted feet of frames 1, 2 and 4 rest on the same invisible horizontal
ground line. Keep the relative sizes of the reference between the characters, as large as possible within their
rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects at all: no motion lines, no speed streaks, no dust clouds, no footprints, no sparks, no magic
(except Sukel's floating rune ribbons, which belong to the character). Keep the glowing eyes.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### Scribs : marche

Joindre `docs/references-animations/scribs.png`. Lignes de haut en bas : Sukel, Kujom, Koav, Blac, Oka.

```text
Walking animation sheet for a fantasy tactics video game: five characters, five frames each, 25 figures in total.
Use the attached image as the exact character reference: it shows the five characters numbered from left to right,
1. Sukel, 2. Kujom, 3. Koav, 4. Blac, 5. Oka. Ignore its light background, its title and its name labels.

Layout: a strict grid of 5 rows and 5 columns on a square image. Row 1 (top) = Sukel, row 2 = Kujom, row 3 = Koav,
row 4 = Blac, row 5 (bottom) = Oka. Each row shows the same character five times, as one looping walk cycle: a calm,
steady walk, not a run. At least one foot always touches the ground, the torso stays almost upright, the arms swing
gently. The five columns are the same five frames for every row, from left to right:
1) Contact: right foot stepping forward, heel touching the ground, left foot behind on its toes, a long stride.
2) Down: the weight on the right leg, knee slightly bent, body at its lowest point, the left foot leaving the ground.
3) Passing: the right leg straight under the body, the left knee passing forward, body at its highest point.
4) Contact: left foot stepping forward, heel touching the ground, right foot behind on its toes (the mirror of
   frame 1).
5) Passing: the left leg straight under the body, the right knee passing forward, body at its highest point.
Frame 5 must flow back naturally into frame 1. Every character walks toward the bottom-right of the image, in the
same 3/4 view as its reference.

ROW 1, Sukel: skeletal bird-skull shaman with a huge crest of white and red feathers, a tall twisted wooden staff
topped with a black feather blade, a parchment scroll in his other hand, scroll cases at his belt, red loincloth,
feathered ankles. He walks like a solemn elder, planting the staff on the ground in rhythm with his steps, the scroll
held up beside him. The ring of burning green rune ribbons keeps floating above his head in every frame, unchanged.

ROW 2, Kujom: skeletal bird-skull archer with an orange and brown feather crest, a quiver of arrows on his back, a
bone longbow with an arrow in one hand, a white eagle perched on his other gloved fist, scroll cases at his belt,
feathered legs. He walks alert like a hunter, the bow held low at his side; the eagle stays perched on his raised
forearm in every frame, wings folded.

ROW 3, Koav: hunched skeletal bird-skull hunter with a crest of black spiky feathers, a fanged beak, long clawed
hands, a black snake coiled around one arm, green poison vials and scroll cases at his belt, red loincloth. He prowls
slowly, hunched, head low and forward, clawed hands hanging in front of him, always on two legs, the snake still
coiled around his arm.

ROW 4, Blac: short scribe in a black feather cloak with a pale bird skull, carrying an enormous wooden backpack
stacked with rolled scrolls and hanging written pages, an open book and a black quill in his hands, a leather satchel
of arrows and green vials at his belt. He shuffles forward with short steps, bent under the backpack, reading the
open book as he walks, the backpack never changing shape.

ROW 5, Oka: tall slender assassin with a pale owl-like skull, a long cloak of cream feathers falling to the ground,
bandaged arms, a written tag on the chest, a red and black loincloth, a long curved sword with a glowing green edge.
She walks silently with long gliding steps, upright, the sword held low along her leg, the feather cloak swaying.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: not the feather crests, the
staff, the bow, the eagle, the backpack, the sword, the cloak or the rune ribbons. Within a row, all five frames are
drawn at exactly the same scale and the feet touching the ground rest on the same invisible horizontal ground line.
Keep the relative sizes of the reference between the characters, as large as possible within their rows. Every
figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects at all: no motion lines, no dust, no footprints, no sparks, no magic (except Sukel's floating rune
ribbons, which belong to the character). Keep the glowing eyes.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## Nalga

### Nalga : course

Joindre `docs/references-animations/nalga.png`. Lignes de haut en bas : Aata, Hunapo, Marama, Kraama, Vanatü.

```text
Crawling animation sheet for a fantasy tactics video game: five characters, five frames each, 25 figures in total.
Use the attached image as the exact character reference: it shows the five characters numbered from left to right,
1. Aata, 2. Hunapo, 3. Marama, 4. Kraama, 5. Vanatü. Ignore its light background, its title and its name labels.

Layout: a strict grid of 5 rows and 5 columns on a square image. Row 1 (top) = Aata, row 2 = Hunapo, row 3 = Marama,
row 4 = Kraama, row 5 (bottom) = Vanatü.
Each row shows the same character five times, as one looping crawl cycle: a fast crawl. All five are sea creatures who
move on their fish or serpent tail, never on legs.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
These characters have NO legs: they crawl on their fish or serpent tail like a snake surging forward, the
belly of the tail sliding on the ground, the torso raised and leaning forward. The five frames of the crawl:
1) The tail bent in a wide curve to the left side, the torso stretched forward.
2) The tail gathered in a tight S under the body, the torso at its lowest point.
3) The tail pushing straight back, the torso surging forward and up, at its highest point.
4) The tail bent in a wide curve to the right side (the mirror of frame 1).
5) The tail pushing straight back again, the torso at its highest point.

ROW 1, Aata: old giant merman with a long green seaweed beard, an iron crown with streaming white sea foam, spiked
shell pauldrons, a purple sash, a long dark trident with a purple ribbon, a broad dark green fish tail. He surges
forward like a heavy sea king, the trident held diagonally in front of him, his huge fist pushing on the ground at the
lowest frame.

ROW 2, Hunapo: hammerhead shark-man with iron pauldrons, leather bracers, a red and purple torn loincloth, a long
trident, a grey shark tail. He charges like a shark on the attack, hunched forward, the trident thrust ahead with both
hands, the hammer head low.

ROW 3, Marama: naga woman with long black dreadlocks with gold rings, a pearl necklace, a purple top and torn purple
skirt, two pale curved coral blades, a long green serpent tail. She darts forward like a striking snake, the torso
low, both coral blades held back along her arms, the dreadlocks streaming behind.

ROW 4, Kraama: red lizard-eel with a crest fin and an eye patch, a big shell pauldron, two spiked black bombs at the
belt, two huge curved bone blades, a red and cream striped eel tail. He slithers fast and low like an eel, the two
bone blades held out wide at his sides, the head forward.

ROW 5, Vanatü: hulking reef colossus covered in barnacles and shells, orange coral antlers, seaweed hair, a chain
belt, enormous stone fists, a grey shark tail. He is the exception: he hauls his huge body forward like a gorilla,
swinging on his two enormous fists, the shark tail dragging and pushing behind; frames 2 and 4 = both fists planted,
the body swinging between them.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### Nalga : marche

Joindre **deux images** : `docs/references-animations/nalga.png` puis [tavake-se.png](../src/assets/heroes/nalga/tavake-se.png). Lignes de haut en bas : Aata, Hunapo, Marama, Kraama, Vanatü, Tavaké.

```text
Crawling animation sheet for a fantasy tactics video game: six characters, five frames each, 30 figures in total.
Use the first attached image as the exact reference for the first five characters, numbered from left to right,
1. Aata, 2. Hunapo, 3. Marama, 4. Kraama, 5. Vanatü. Ignore its light background, its title and its name labels. The second attached image is the exact reference for the sixth character, Tavaké.

Layout: a strict grid of 6 rows and 5 columns on a portrait image with a 2:3 aspect ratio. Row 1 (top) = Aata, row 2 = Hunapo, row 3 = Marama,
row 4 = Kraama, row 5 = Vanatü, row 6 (bottom) = Tavaké.
Each row shows the same character five times, as one looping crawl cycle: a slow, calm crawl. All six are sea
creatures who move on their fish or serpent tail, never on legs.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
These characters have NO legs: they crawl slowly on their fish or serpent tail like a snake, the belly of the
tail sliding on the ground, the torso held upright and calm. The five frames of the slow crawl:
1) The tail bent in a gentle curve to the left side.
2) The tail gathered in a soft S under the body, the torso slightly lower.
3) The tail stretched back, the torso gliding forward, at its highest point.
4) The tail bent in a gentle curve to the right side (the mirror of frame 1).
5) The tail stretched back again, the torso at its highest point.

ROW 1, Aata: old giant merman with a long green seaweed beard, an iron crown with streaming white sea foam, spiked
shell pauldrons, a purple sash, a long dark trident with a purple ribbon, a broad dark green fish tail. He glides
forward majestically, upright, the trident planted beside him in rhythm with the tail.

ROW 2, Hunapo: hammerhead shark-man with iron pauldrons, leather bracers, a red and purple torn loincloth, a long
trident, a grey shark tail. He prowls forward, the trident held across his body with both hands, the hammer head
turning slightly.

ROW 3, Marama: naga woman with long black dreadlocks with gold rings, a pearl necklace, a purple top and torn purple
skirt, two pale curved coral blades, a long green serpent tail. She glides forward gracefully, upright, the two blades
held low at her sides, the dreadlocks swaying.

ROW 4, Kraama: red lizard-eel with a crest fin and an eye patch, a big shell pauldron, two spiked black bombs at the
belt, two huge curved bone blades, a red and cream striped eel tail. He slithers forward warily, the blades held in
front of him, the head turning slightly.

ROW 5, Vanatü: hulking reef colossus covered in barnacles and shells, orange coral antlers, seaweed hair, a chain
belt, enormous stone fists, a grey shark tail. He drags himself forward slowly on his two enormous fists, the shark
tail sliding behind; one fist planted in frame 1, the other in frame 4.

ROW 6, Tavaké: humanoid beluga with smooth pearly white skin, a big round bulging forehead, small dark eyes and a calm
smile, three or four small flat pale cyan symbols floating around his head, white shell and pearl necklaces, a dark
ribbed shell shoulder plate, a muted violet sash, a short driftwood staff topped with a big pearl, a thick white
beluga tail with a wide flat fluke. He glides forward slowly and calmly in soft undulations of his tail, upright, the
pearl staff used like a walking stick, the cyan symbols floating calmly around his head.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```


## Nains

### Nains : course

Joindre `docs/references-animations/nain.png`. Lignes de haut en bas : Faria, Baldur, Thorak, Frym, Merlo.

```text
Running animation sheet for a fantasy tactics video game: five characters, five frames each, 25 figures in total.
Use the attached image as the exact character reference: it shows the five characters numbered from left to right,
1. Faria, 2. Baldur, 3. Thorak, 4. Frym, 5. Merlo. Ignore its light background, its title and its name labels.

Layout: a strict grid of 5 rows and 5 columns on a square image. Row 1 (top) = Faria, row 2 = Baldur, row 3 = Thorak,
row 4 = Frym, row 5 (bottom) = Merlo.
Each row shows the same character five times, as one looping run cycle: a fast run. All five are stout, broad dwarves:
short legs, short heavy strides, they keep their short, heavy proportions in every frame.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
1) Contact: right foot planted in front, left leg stretched behind, arms swinging opposite to the legs.
2) Down: the weight on the bent right leg, body at its lowest point, the left leg passing under the body.
3) Push-off: the right leg pushing off behind, the left knee raised in front, both feet off the ground, body at its
   highest point.
4) Contact: left foot planted in front, right leg stretched behind (the mirror of frame 1).
5) Push-off: the left leg pushing off behind, the right knee raised in front, both feet off the ground.

ROW 1, Faria: dwarf woman under a brown bear pelt with the bear head as a hood, blond braids, ivory and gold armor, a
big square stone warhammer with a glowing teal rune, a golden scepter with a blue crystal. She charges, the stone
hammer dragged behind her in one hand, the scepter raised in the other, the bear pelt flapping.

ROW 2, Baldur: dwarf with a round iron helmet and brass goggles, a big braided brown beard, a fur collar, a bedroll on
his back, a huge brass hand cannon held in both arms, black bombs at his belt. He runs heavily, the hand cannon held
across his chest in both arms, the bombs bouncing at his belt.

ROW 3, Thorak: bare-chested tattooed dwarf with a huge orange braided beard and an orange crest of hair, a giant stone
cleaver axe with a blue rune, carried on his shoulder. He charges like a berserker, the giant axe held high on his
shoulder, the beard flying, the mouth open in a shout.

ROW 4, Frym: grey-skinned dwarf with two huge flaming bull horns, a white braided beard, spiked iron armor, a red eye
medallion, a double axe with orange runes. He charges head down, the horns forward like a bull, the double axe held in
one hand at his side.

ROW 5, Merlo: big bald dwarf with a teal braided beard and moustache, tattooed bare chest, wine barrels tied on his
back with a rope, an iron hook for a left hand, a wine bottle at his belt. He runs with a waddling gait, the barrels
bouncing on his back, the hook swinging, slightly tipsy.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### Nains : marche

Joindre `docs/references-animations/nain.png`. Lignes de haut en bas : Faria, Baldur, Thorak, Frym, Merlo.

```text
Walking animation sheet for a fantasy tactics video game: five characters, five frames each, 25 figures in total.
Use the attached image as the exact character reference: it shows the five characters numbered from left to right,
1. Faria, 2. Baldur, 3. Thorak, 4. Frym, 5. Merlo. Ignore its light background, its title and its name labels.

Layout: a strict grid of 5 rows and 5 columns on a square image. Row 1 (top) = Faria, row 2 = Baldur, row 3 = Thorak,
row 4 = Frym, row 5 (bottom) = Merlo.
Each row shows the same character five times, as one looping walk cycle: a calm, steady walk, not a run. All five are
stout, broad dwarves: short legs, short heavy strides, they keep their short, heavy proportions in every frame.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
1) Contact: right foot stepping forward, heel touching the ground, left foot behind on its toes, a long stride.
2) Down: the weight on the right leg, knee slightly bent, body at its lowest point, the left foot leaving the ground.
3) Passing: the right leg straight under the body, the left knee passing forward, body at its highest point.
4) Contact: left foot stepping forward, heel touching the ground, right foot behind on its toes (the mirror of
   frame 1).
5) Passing: the left leg straight under the body, the right knee passing forward, body at its highest point.

ROW 1, Faria: dwarf woman under a brown bear pelt with the bear head as a hood, blond braids, ivory and gold armor, a
big square stone warhammer with a glowing teal rune, a golden scepter with a blue crystal. She marches like a queen,
the hammer resting on her shoulder, the scepter held upright before her.

ROW 2, Baldur: dwarf with a round iron helmet and brass goggles, a big braided brown beard, a fur collar, a bedroll on
his back, a huge brass hand cannon held in both arms, black bombs at his belt. He walks steadily, the hand cannon
resting on his shoulder.

ROW 3, Thorak: bare-chested tattooed dwarf with a huge orange braided beard and an orange crest of hair, a giant stone
cleaver axe with a blue rune, carried on his shoulder. He walks with a swagger, the giant axe on his shoulder, his
free fist swinging.

ROW 4, Frym: grey-skinned dwarf with two huge flaming bull horns, a white braided beard, spiked iron armor, a red eye
medallion, a double axe with orange runes. He stomps forward, the double axe held upright beside him like a standard.

ROW 5, Merlo: big bald dwarf with a teal braided beard and moustache, tattooed bare chest, wine barrels tied on his
back with a rope, an iron hook for a left hand, a wine bottle at his belt. He saunters along, slightly swaying like a
cheerful drunkard, the barrels on his back, the hook hand on his belly.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```


## Kawap

### Kawap : course

Joindre `docs/references-animations/kawap.png`. Lignes de haut en bas : Gramdah, Kaliana, Bawal, Krimah, Séí.

```text
Running animation sheet for a fantasy tactics video game: five characters, five frames each, 25 figures in total.
Use the attached image as the exact character reference: it shows the five characters numbered from left to right,
1. Gramdah, 2. Kaliana, 3. Bawal, 4. Krimah, 5. Séí. Ignore its light background, its title and its name labels.

Layout: a strict grid of 5 rows and 5 columns on a square image. Row 1 (top) = Gramdah, row 2 = Kaliana, row 3 =
Bawal, row 4 = Krimah, row 5 (bottom) = Séí.
Each row shows the same character five times, as one looping run cycle: a fast run. All five are sandy yellow reptiles
with turquoise markings; their tails stay close to the body, swinging gently, so they never touch the next cell.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
1) Contact: right foot planted in front, left leg stretched behind, arms swinging opposite to the legs.
2) Down: the weight on the bent right leg, body at its lowest point, the left leg passing under the body.
3) Push-off: the right leg pushing off behind, the left knee raised in front, both feet off the ground, body at its
   highest point.
4) Contact: left foot planted in front, right leg stretched behind (the mirror of frame 1).
5) Push-off: the left leg pushing off behind, the right knee raised in front, both feet off the ground.

ROW 1, Gramdah: hunched old cobra witch in a green hooded rag cloak, a bundle of skulls and horns tied on her back, a
crooked wooden staff with brass bells, a pouch at her belt. She scurries fast, bent forward, the crooked staff thrust
ahead, the skull bundle bouncing on her back.

ROW 2, Kaliana: slender cobra shaman with a cobra hood, feather shoulder pads, turquoise gems, a long purple layered
skirt, one hand raised with turquoise wisps of magic. She runs lightly, the long purple skirt flowing behind, one hand
raised with its turquoise wisps.

ROW 3, Bawal: wiry lizard with turquoise fins and crest, leather armor, baggy dark trousers, two round steel chakram
blades crackling with light blue sparks. He sprints low and fast, crouched forward, a chakram in each hand held back
along his arms.

ROW 4, Krimah: tall lizard warrior with a horned skull headdress and a mane of red feathers, a tribal tunic with
zigzag patterns, a huge serrated stone greatsword. He runs with long powerful strides, the greatsword held in both
hands across his body, the red feathers streaming.

ROW 5, Séí: golem of sand with a horned mask, huge round fists, turquoise gem bracers, a medallion on a chain, and no
legs: his body ends in a swirling vortex of sand. He has NO legs and never walks: he glides forward on his whirling
sand vortex, leaning forward, the fists swung back. His five frames are a looping bob: 1) highest, 2) dipping, 3)
lowest, 4) rising, 5) almost highest; the vortex twisting a little further each frame and trailing back.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### Kawap : marche

Joindre `docs/references-animations/kawap.png`. Lignes de haut en bas : Gramdah, Kaliana, Bawal, Krimah, Séí.

```text
Walking animation sheet for a fantasy tactics video game: five characters, five frames each, 25 figures in total.
Use the attached image as the exact character reference: it shows the five characters numbered from left to right,
1. Gramdah, 2. Kaliana, 3. Bawal, 4. Krimah, 5. Séí. Ignore its light background, its title and its name labels.

Layout: a strict grid of 5 rows and 5 columns on a square image. Row 1 (top) = Gramdah, row 2 = Kaliana, row 3 =
Bawal, row 4 = Krimah, row 5 (bottom) = Séí.
Each row shows the same character five times, as one looping walk cycle: a calm, steady walk, not a run. All five are
sandy yellow reptiles with turquoise markings; their tails stay close to the body, swinging gently, so they never
touch the next cell.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
1) Contact: right foot stepping forward, heel touching the ground, left foot behind on its toes, a long stride.
2) Down: the weight on the right leg, knee slightly bent, body at its lowest point, the left foot leaving the ground.
3) Passing: the right leg straight under the body, the left knee passing forward, body at its highest point.
4) Contact: left foot stepping forward, heel touching the ground, right foot behind on its toes (the mirror of
   frame 1).
5) Passing: the left leg straight under the body, the right knee passing forward, body at its highest point.

ROW 1, Gramdah: hunched old cobra witch in a green hooded rag cloak, a bundle of skulls and horns tied on her back, a
crooked wooden staff with brass bells, a pouch at her belt. She hobbles along like an old witch, leaning on the
crooked staff in rhythm with her steps.

ROW 2, Kaliana: slender cobra shaman with a cobra hood, feather shoulder pads, turquoise gems, a long purple layered
skirt, one hand raised with turquoise wisps of magic. She walks gracefully and proud, upright, the skirt swaying, one
hand raised with its turquoise wisps.

ROW 3, Bawal: wiry lizard with turquoise fins and crest, leather armor, baggy dark trousers, two round steel chakram
blades crackling with light blue sparks. He prowls crouched like a fighter on guard, a chakram in each hand.

ROW 4, Krimah: tall lizard warrior with a horned skull headdress and a mane of red feathers, a tribal tunic with
zigzag patterns, a huge serrated stone greatsword. He walks proudly, the greatsword resting on his shoulder.

ROW 5, Séí: golem of sand with a horned mask, huge round fists, turquoise gem bracers, a medallion on a chain, and no
legs: his body ends in a swirling vortex of sand. He has NO legs and never walks: he floats slowly forward on his sand
vortex, upright, the fists hanging. His five frames are a gentle looping bob: 1) highest, 2) dipping, 3) lowest, 4)
rising, 5) almost highest; the vortex turning slowly.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```


## Gnomes

### Gnomes : course

Joindre `docs/references-animations/gnome.png`. Lignes de haut en bas : Muryn, Berim, Duna, Brumin, Groum.

```text
Running animation sheet for a fantasy tactics video game: five characters, five frames each, 25 figures in total.
Use the attached image as the exact character reference: it shows the five characters numbered from left to right,
1. Muryn, 2. Berim, 3. Duna, 4. Brumin, 5. Groum. Ignore its light background, its title and its name labels.

Layout: a strict grid of 5 rows and 5 columns on a square image. Row 1 (top) = Muryn, row 2 = Berim, row 3 = Duna, row
4 = Brumin, row 5 (bottom) = Groum.
Each row shows the same character five times, as one looping run cycle: a fast run. All five are small gnome engineers
with long noses and brass and gunmetal gear: short legs, quick little steps, they keep their small size in every
frame.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
1) Contact: right foot planted in front, left leg stretched behind, arms swinging opposite to the legs.
2) Down: the weight on the bent right leg, body at its lowest point, the left leg passing under the body.
3) Push-off: the right leg pushing off behind, the left knee raised in front, both feet off the ground, body at its
   highest point.
4) Contact: left foot planted in front, right leg stretched behind (the mirror of frame 1).
5) Push-off: the left leg pushing off behind, the right knee raised in front, both feet off the ground.

ROW 1, Muryn: gnome with a purple hat with a brass gear, a white beard, a blue monocle, armor with orange glowing
vents, a heavy rifle-launcher with a blue glowing muzzle, brass grenades at his belt. He trots fast, the heavy
rifle-launcher held across his chest in both hands, the hat bouncing.

ROW 2, Berim: taller half-gnome with an iron helm and a purple hat, a grey beard, heavy plate armor, a wooden shield
carved like a stag head, a chain with a grappling hook in the other hand. He charges behind his raised stag shield,
the grappling hook chain swinging in his other hand.

ROW 3, Duna: old gnome with a very long white beard, a tall bent purple hat with brass goggles, a purple cape, a tall
steel staff with a mechanical claw and a blue crystal, a wrench at his belt. He hurries along, holding the tall staff
diagonally, the long beard and the hat flapping.

ROW 4, Brumin: tiny gnome inside a huge armored steam mech with chimneys, a rotary gatling gun for a right arm and a
big steel fist with a blue crystal for a left arm, short heavy mech legs. The mech runs with heavy stomping strides,
leaning forward, the gatling arm and the steel fist swinging; the little gnome stays in the cockpit.

ROW 5, Groum: wild gnome with spiky white hair, brass goggles, a big tank of green slime on his back with a hose, a
slime sprayer gun, brass springs around his legs. He bounds forward on his spring legs, big springy hops, the slime
tank sloshing on his back, the sprayer held ahead, a crazy grin.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### Gnomes : marche

Joindre `docs/references-animations/gnome.png`. Lignes de haut en bas : Muryn, Berim, Duna, Brumin, Groum.

```text
Walking animation sheet for a fantasy tactics video game: five characters, five frames each, 25 figures in total.
Use the attached image as the exact character reference: it shows the five characters numbered from left to right,
1. Muryn, 2. Berim, 3. Duna, 4. Brumin, 5. Groum. Ignore its light background, its title and its name labels.

Layout: a strict grid of 5 rows and 5 columns on a square image. Row 1 (top) = Muryn, row 2 = Berim, row 3 = Duna, row
4 = Brumin, row 5 (bottom) = Groum.
Each row shows the same character five times, as one looping walk cycle: a calm, steady walk, not a run. All five are
small gnome engineers with long noses and brass and gunmetal gear: short legs, quick little steps, they keep their
small size in every frame.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
1) Contact: right foot stepping forward, heel touching the ground, left foot behind on its toes, a long stride.
2) Down: the weight on the right leg, knee slightly bent, body at its lowest point, the left foot leaving the ground.
3) Passing: the right leg straight under the body, the left knee passing forward, body at its highest point.
4) Contact: left foot stepping forward, heel touching the ground, right foot behind on its toes (the mirror of
   frame 1).
5) Passing: the left leg straight under the body, the right knee passing forward, body at its highest point.

ROW 1, Muryn: gnome with a purple hat with a brass gear, a white beard, a blue monocle, armor with orange glowing
vents, a heavy rifle-launcher with a blue glowing muzzle, brass grenades at his belt. He walks with short steps, the
rifle-launcher resting on his shoulder.

ROW 2, Berim: taller half-gnome with an iron helm and a purple hat, a grey beard, heavy plate armor, a wooden shield
carved like a stag head, a chain with a grappling hook in the other hand. He marches like a guard, the shield on his
arm, the chain hanging from his fist.

ROW 3, Duna: old gnome with a very long white beard, a tall bent purple hat with brass goggles, a purple cape, a tall
steel staff with a mechanical claw and a blue crystal, a wrench at his belt. He walks like an old sage, planting the
tall staff on the ground in rhythm with his steps.

ROW 4, Brumin: tiny gnome inside a huge armored steam mech with chimneys, a rotary gatling gun for a right arm and a
big steel fist with a blue crystal for a left arm, short heavy mech legs. The mech walks with slow heavy steps,
rocking from side to side; the little gnome stays in the cockpit.

ROW 5, Groum: wild gnome with spiky white hair, brass goggles, a big tank of green slime on his back with a hose, a
slime sprayer gun, brass springs around his legs. He walks with a bouncy springy step, the sprayer held low, the slime
tank on his back.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```


## Elfes

### Elfes : course

Joindre `docs/references-animations/elfe.png`. Lignes de haut en bas : Malfuri, Nerdaël, Galmir, Wyrn, Elowen.

```text
Running animation sheet for a fantasy tactics video game: five characters, five frames each, 25 figures in total.
Use the attached image as the exact character reference: it shows the five characters numbered from left to right,
1. Malfuri, 2. Nerdaël, 3. Galmir, 4. Wyrn, 5. Elowen. Ignore its light background, its title and its name labels.

Layout: a strict grid of 5 rows and 5 columns on a square image. Row 1 (top) = Malfuri, row 2 = Nerdaël, row 3 =
Galmir, row 4 = Wyrn, row 5 (bottom) = Elowen.
Each row shows the same character five times, as one looping run cycle: a fast run. All five are forest beings made of
fur, leaves, bark and vines.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
1) Contact: right foot planted in front, left leg stretched behind, arms swinging opposite to the legs.
2) Down: the weight on the bent right leg, body at its lowest point, the left leg passing under the body.
3) Push-off: the right leg pushing off behind, the left knee raised in front, both feet off the ground, body at its
   highest point.
4) Contact: left foot planted in front, right leg stretched behind (the mirror of frame 1).
5) Push-off: the left leg pushing off behind, the right knee raised in front, both feet off the ground.

ROW 1, Malfuri: huge bear druid with cream fur covered in moss and leaves, branches growing from his head like
antlers, a bear face, green crystal claws, vines around his legs. He lumbers forward on two legs like a charging bear,
hunched, the crystal claws swinging.

ROW 2, Nerdaël: slender plant woman with pale green skin, a mane of red leaves, a long leaf cloak, a tall twisted
branch staff topped with a crescent and a glowing water drop. She runs lightly, the staff held diagonally, the leaf
mane and cloak streaming behind.

ROW 3, Galmir: deer centaur archer: the body of a spotted deer with four slender legs and hooves, the torso of a young
man with antlers and red hair, a quiver of arrows, a long branch bow. He has FOUR legs and gallops like a deer instead
of the two-leg cycle: 1) front legs reaching forward, hind legs stretched back; 2) front hooves landing, the hind legs
swinging forward; 3) all four legs gathered under the body; 4) the hind legs pushing off, the front legs lifting; 5)
all four hooves in the air, the body stretched. He holds the bow in one hand at his side.

ROW 4, Wyrn: round leafy moth creature with a green pointed hood, glowing green eyes, little mushrooms on the
shoulders, big brown moth wings with green eye patterns wrapped around his round body, small clawed feet. He scurries
forward with quick little hops on his small feet, the moth wings half opening and fluttering to help each hop.

ROW 5, Elowen: hooded hunter covered in leaves, antlers with hanging charms, glowing green eyes, a crossbow, a quiver
at her hip, with a white and grey wolf right beside her. She runs with the crossbow held in both hands, and the wolf
gallops beside her in every frame, always on the same side, legs moving in its own gallop.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### Elfes : marche

Joindre `docs/references-animations/elfe.png`. Lignes de haut en bas : Malfuri, Nerdaël, Galmir, Wyrn, Elowen.

```text
Walking animation sheet for a fantasy tactics video game: five characters, five frames each, 25 figures in total.
Use the attached image as the exact character reference: it shows the five characters numbered from left to right,
1. Malfuri, 2. Nerdaël, 3. Galmir, 4. Wyrn, 5. Elowen. Ignore its light background, its title and its name labels.

Layout: a strict grid of 5 rows and 5 columns on a square image. Row 1 (top) = Malfuri, row 2 = Nerdaël, row 3 =
Galmir, row 4 = Wyrn, row 5 (bottom) = Elowen.
Each row shows the same character five times, as one looping walk cycle: a calm, steady walk, not a run. All five are
forest beings made of fur, leaves, bark and vines.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
1) Contact: right foot stepping forward, heel touching the ground, left foot behind on its toes, a long stride.
2) Down: the weight on the right leg, knee slightly bent, body at its lowest point, the left foot leaving the ground.
3) Passing: the right leg straight under the body, the left knee passing forward, body at its highest point.
4) Contact: left foot stepping forward, heel touching the ground, right foot behind on its toes (the mirror of
   frame 1).
5) Passing: the left leg straight under the body, the right knee passing forward, body at its highest point.

ROW 1, Malfuri: huge bear druid with cream fur covered in moss and leaves, branches growing from his head like
antlers, a bear face, green crystal claws, vines around his legs. He walks heavily on two legs, swaying from side to
side, the arms hanging.

ROW 2, Nerdaël: slender plant woman with pale green skin, a mane of red leaves, a long leaf cloak, a tall twisted
branch staff topped with a crescent and a glowing water drop. She walks gracefully, planting the tall staff beside her
in rhythm with her steps.

ROW 3, Galmir: deer centaur archer: the body of a spotted deer with four slender legs and hooves, the torso of a young
man with antlers and red hair, a quiver of arrows, a long branch bow. He has FOUR legs and walks like a deer instead
of the two-leg cycle, one hoof lifted at a time, the bow held in one hand: 1) right front leg forward; 2) left hind
leg forward; 3) left front leg forward; 4) right hind leg forward; 5) legs passing under the body.

ROW 4, Wyrn: round leafy moth creature with a green pointed hood, glowing green eyes, little mushrooms on the
shoulders, big brown moth wings with green eye patterns wrapped around his round body, small clawed feet. He waddles
forward on his small feet, the round body rocking from side to side, the wings wrapped around him.

ROW 5, Elowen: hooded hunter covered in leaves, antlers with hanging charms, glowing green eyes, a crossbow, a quiver
at her hip, with a white and grey wolf right beside her. She walks with the crossbow held low, and the wolf trots
beside her in every frame, always on the same side.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```


## Drakko

### Drakko : course

Joindre `docs/references-animations/drakko.png`. Lignes de haut en bas : Trakna, Jikh, Brakkar, Kalha, Flink.

```text
Flying animation sheet for a fantasy tactics video game: five characters, five frames each, 25 figures in total.
Use the attached image as the exact character reference: it shows the five characters numbered from left to right,
1. Trakna, 2. Jikh, 3. Brakkar, 4. Kalha, 5. Flink. Ignore its light background, its title and its name labels.

Layout: a strict grid of 5 rows and 5 columns on a square image. Row 1 (top) = Trakna, row 2 = Jikh, row 3 = Brakkar,
row 4 = Kalha, row 5 (bottom) = Flink.
Each row shows the same character five times, as one looping flight cycle: a fast flight. All five are winged
dragonkin and they all fly.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
ALL five characters FLY: they never touch the ground, not even with the tip of a foot. They dash forward in a fast
low flight, the body leaning far forward, almost horizontal, legs and tail trailing behind, powerful wing beats.
The five frames are five moments of one wing beat:
1) Wings raised high above the back, fully open.
2) Wings sweeping down, the body dipping to its lowest point.
3) Wings fully down under the body, the body lifted to its highest point.
4) Wings rising, half folded.
5) Wings nearly raised again, opening.
The body floats at the same height in every frame, give or take a small bob: the lowest point of the figure stays
well above the invisible ground line, the same distance as in the references.

ROW 1, Trakna: dragon woman with flaming yellow hair, ram horns, burning orange wings, a red dress, a ball of fire in
each hand. She streaks forward, the burning wings beating hard, the fireballs held back in her hands, the flaming hair
and dress streaming behind.

ROW 2, Jikh: lean dragon woman with a charcoal head and curved horns, a red scarf, a green tattered skirt, bandaged
legs, a harness of round bombs, a lit bomb in her hand. She darts forward, the wings beating fast, the lit bomb held
ready in her raised hand, the scarf and skirt flapping.

ROW 3, Brakkar: hulking dragon with a skull helm and horns, grey-green wings, studded armor, a purple fur coat, a red
scarf, a curved bone cleaver. He charges through the air, heavy and powerful, the wings beating wide, the bone cleaver
held low and ready.

ROW 4, Kalha: round red dragon ogre with a big belly, small red wings, spiked bracers, a skull belt, a big mace topped
with a dragon head. He flies forward clumsily, his small wings flapping frantically to carry his round body, the
dragon mace held high, the tongue out.

ROW 5, Flink: slender red winged devil with a flaming horn, big red bat wings, dark armor, a long red rune sword, fire
in his other hand, a long tail with an arrow tip. He swoops forward like a hunting bat, the big wings beating, the
rune sword held low behind him, the fire blazing in his other hand.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### Drakko : marche

Joindre `docs/references-animations/drakko.png`. Lignes de haut en bas : Trakna, Jikh, Brakkar, Kalha, Flink.

```text
Flying animation sheet for a fantasy tactics video game: five characters, five frames each, 25 figures in total.
Use the attached image as the exact character reference: it shows the five characters numbered from left to right,
1. Trakna, 2. Jikh, 3. Brakkar, 4. Kalha, 5. Flink. Ignore its light background, its title and its name labels.

Layout: a strict grid of 5 rows and 5 columns on a square image. Row 1 (top) = Trakna, row 2 = Jikh, row 3 = Brakkar,
row 4 = Kalha, row 5 (bottom) = Flink.
Each row shows the same character five times, as one looping flight cycle: a slow, calm hovering flight. All five are
winged dragonkin and they all fly.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
ALL five characters FLY: they never touch the ground, not even with the tip of a foot. They hover slowly
forward, the body almost upright, the legs dangling below, calm and small wing beats. The five frames are five
moments of one slow wing beat:
1) Wings raised, open.
2) Wings halfway down, the body dipping slightly.
3) Wings down, the body at its highest point.
4) Wings rising, half folded.
5) Wings nearly raised again.
The body floats at the same height in every frame, give or take a small bob: the lowest point of the figure stays
well above the invisible ground line, the same distance as in the references.

ROW 1, Trakna: dragon woman with flaming yellow hair, ram horns, burning orange wings, a red dress, a ball of fire in
each hand. She hovers forward gracefully, the burning wings beating slowly, the fireballs in her open hands.

ROW 2, Jikh: lean dragon woman with a charcoal head and curved horns, a red scarf, a green tattered skirt, bandaged
legs, a harness of round bombs, a lit bomb in her hand. She hovers forward, tossing the lit bomb up and down in her
hand.

ROW 3, Brakkar: hulking dragon with a skull helm and horns, grey-green wings, studded armor, a purple fur coat, a red
scarf, a curved bone cleaver. He hovers forward heavily, slow wing beats, the cleaver hanging from his hand.

ROW 4, Kalha: round red dragon ogre with a big belly, small red wings, spiked bracers, a skull belt, a big mace topped
with a dragon head. He bobs forward, the small wings flapping busily, the mace resting on his shoulder.

ROW 5, Flink: slender red winged devil with a flaming horn, big red bat wings, dark armor, a long red rune sword, fire
in his other hand, a long tail with an arrow tip. He glides forward slowly, the wings beating calmly, the rune sword
resting on his shoulder.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```


## Dévian

### Dévian : course

Joindre `docs/references-animations/devian.png`. Lignes de haut en bas : Hönur, Virgil, Frigg, Ulf, Stig.

```text
Running animation sheet for a fantasy tactics video game: five characters, five frames each, 25 figures in total.
Use the attached image as the exact character reference: it shows the five characters numbered from left to right,
1. Hönur, 2. Virgil, 3. Frigg, 4. Ulf, 5. Stig. Ignore its light background, its title and its name labels.

Layout: a strict grid of 5 rows and 5 columns on a square image. Row 1 (top) = Hönur, row 2 = Virgil, row 3 = Frigg,
row 4 = Ulf, row 5 (bottom) = Stig.
Each row shows the same character five times, as one looping run cycle: a fast run. All five are warriors of the
frozen North, with fur, iron and ice.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
1) Contact: right foot planted in front, left leg stretched behind, arms swinging opposite to the legs.
2) Down: the weight on the bent right leg, body at its lowest point, the left leg passing under the body.
3) Push-off: the right leg pushing off behind, the left knee raised in front, both feet off the ground, body at its
   highest point.
4) Contact: left foot planted in front, right leg stretched behind (the mirror of frame 1).
5) Push-off: the left leg pushing off behind, the right knee raised in front, both feet off the ground.

ROW 1, Hönur: colossal grey giant in white wolf fur, an iron helm with a glowing T visor, huge iron gauntlets, a war
banner with a blue spiral on his back. He runs with heavy pounding strides, the huge fists swinging, the war banner on
his back swaying.

ROW 2, Virgil: muscular red-haired viking with a scarred face and chest, a dark fur cloak, a big stone hammer with a
glowing rune. He charges with the stone hammer held in both hands across his body, the fur cloak flying.

ROW 3, Frigg: blond seeress with long braids, a blue war-paint band over her eyes, a dark fur cloak, a scale tunic, a
crooked staff topped with a bird skull, cyan runes floating above her open hand. She runs, the staff held diagonally,
the braids and cloak flying, the cyan runes still floating above her hand.

ROW 4, Ulf: grey werewolf with an ox skull pauldron, a monocle, icy fists, a pocket watch on a chain, teal trousers.
He runs on two legs like a hunting wolf, hunched forward, the icy fists pumping, the pocket watch swinging.

ROW 5, Stig: tall antlered rider in a long tattered fur cloak, an iron helm with icicles, a huge ice scythe. He runs
with long strides, the ice scythe held in both hands across his body, the cloak streaming.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### Dévian : marche

Joindre **deux images** : `docs/references-animations/devian.png` puis [ymir-se.png](../src/assets/heroes/devian/ymir-se.png). Lignes de haut en bas : Hönur, Virgil, Frigg, Ulf, Stig, Ymir.

```text
Walking animation sheet for a fantasy tactics video game: six characters, five frames each, 30 figures in total.
Use the first attached image as the exact reference for the first five characters, numbered from left to right,
1. Hönur, 2. Virgil, 3. Frigg, 4. Ulf, 5. Stig. Ignore its light background, its title and its name labels. The second attached image is the exact reference for the sixth character, Ymir.

Layout: a strict grid of 6 rows and 5 columns on a portrait image with a 2:3 aspect ratio. Row 1 (top) = Hönur, row 2 = Virgil, row 3 = Frigg,
row 4 = Ulf, row 5 = Stig, row 6 (bottom) = Ymir.
Each row shows the same character five times, as one looping walk cycle: a calm, steady walk, not a run. All six are
warriors of the frozen North, with fur, iron and ice.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
1) Contact: right foot stepping forward, heel touching the ground, left foot behind on its toes, a long stride.
2) Down: the weight on the right leg, knee slightly bent, body at its lowest point, the left foot leaving the ground.
3) Passing: the right leg straight under the body, the left knee passing forward, body at its highest point.
4) Contact: left foot stepping forward, heel touching the ground, right foot behind on its toes (the mirror of
   frame 1).
5) Passing: the left leg straight under the body, the right knee passing forward, body at its highest point.

ROW 1, Hönur: colossal grey giant in white wolf fur, an iron helm with a glowing T visor, huge iron gauntlets, a war
banner with a blue spiral on his back. He marches slowly like a walking fortress, the huge fists swinging, the banner
upright on his back.

ROW 2, Virgil: muscular red-haired viking with a scarred face and chest, a dark fur cloak, a big stone hammer with a
glowing rune. He walks with the stone hammer resting on his shoulder.

ROW 3, Frigg: blond seeress with long braids, a blue war-paint band over her eyes, a dark fur cloak, a scale tunic, a
crooked staff topped with a bird skull, cyan runes floating above her open hand. She walks solemnly, planting the
bird-skull staff in rhythm with her steps, the cyan runes above her hand.

ROW 4, Ulf: grey werewolf with an ox skull pauldron, a monocle, icy fists, a pocket watch on a chain, teal trousers.
He walks upright like a gentleman, one fist behind his back, the pocket watch swinging on its chain.

ROW 5, Stig: tall antlered rider in a long tattered fur cloak, an iron helm with icicles, a huge ice scythe. He walks
slowly like a reaper, the ice scythe held upright beside him, the cloak trailing.

ROW 6, Ymir: colossal ice viking whose whole body is solid blue-white ice, glowing icy cyan runes carved on his chest
and arms, a long braided beard of icicles, a dark teal loincloth, a wide leather belt, a short shaggy grey fur over
one shoulder, jagged ice spikes on his shoulders and back, huge fists. He is as tall as the tallest character of the
reference. He walks very slowly with enormous heavy steps, immovable, the huge fists hanging low, the ice spikes on
his back swaying slightly.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```


## Nécro

### Nécro : course

Joindre **deux images** : `docs/references-animations/necro.png` puis [ernest-se.png](../src/assets/heroes/necro/ernest-se.png). Lignes de haut en bas : Alfred, Herni, Slam, Philipp, Oktav, Ernest.

```text
Running animation sheet for a fantasy tactics video game: six characters, five frames each, 30 figures in total.
Use the first attached image as the exact reference for the first five characters, numbered from left to right,
1. Alfred, 2. Herni, 3. Slam, 4. Philipp, 5. Oktav. Ignore its light background, its title and its name labels. The second attached image is the exact reference for the sixth character, Ernest.

Layout: a strict grid of 6 rows and 5 columns on a portrait image with a 2:3 aspect ratio. Row 1 (top) = Alfred, row 2 = Herni, row 3 = Slam,
row 4 = Philipp, row 5 = Oktav, row 6 (bottom) = Ernest.
Each row shows the same character five times, as one looping run cycle: a fast run. All six are undead; their magic
is cyan-teal ectoplasm.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
1) Contact: right foot planted in front, left leg stretched behind, arms swinging opposite to the legs.
2) Down: the weight on the bent right leg, body at its lowest point, the left leg passing under the body.
3) Push-off: the right leg pushing off behind, the left knee raised in front, both feet off the ground, body at its
   highest point.
4) Contact: left foot planted in front, right leg stretched behind (the mirror of frame 1).
5) Push-off: the left leg pushing off behind, the right knee raised in front, both feet off the ground.

ROW 1, Alfred: four-armed lich with a red hood and horns, a cyan star sigil above his head, a staff with a crystal, a
red crystal dagger, a bell, and no legs: he floats on a column of teal ectoplasm. He has NO legs and never walks: he
glides forward on his ectoplasm column, the column bending back like a flame in the wind, the four arms spread. His
five frames are a looping bob: 1) highest, 2) dipping, 3) lowest, 4) rising, 5) almost highest.

ROW 2, Herni: bloated zombie with a gaping belly full of spectral teal arms, a chain around his neck, a rusty cleaver
in one hand, a chain with a hook in the other. He runs with a heavy waddle, the huge belly bouncing, the cleaver and
the hook chain swinging.

ROW 3, Slam: tall skeleton knight with a purple hood, shoulder armor, a long purple cloak, a huge rusty greatsword on
his shoulder. He runs with long bony strides, the greatsword held on his shoulder, the cloak streaming.

ROW 4, Philipp: robed specter with a high collar, a pale mask in a flaming teal ghost head, gloved hands, potions on a
chain at his belt, small teal ghost wisps around his hand. He hurries forward, gliding fast, the robe streaming
behind, the teal flames of his head blown back.

ROW 5, Oktav: gravedigger with a long black beard and a big stone tombstone cross on his back, a small blue ghost
sitting on top of it, a lantern with blue fire, a shovel. He runs bent under the tombstone, the lantern swinging, the
shovel held in the other hand, the little ghost clinging to the top.

ROW 6, Ernest: dwarf-sized rat creature standing on its hind legs, a skeleton of yellowed bone (a long rat skull with
big front incisors, a ribcage, a long bony tail) filled out by solid flat spectral teal ectoplasm, small glowing teal
eyes, rusty iron rings, a tattered dark violet scarf, two long curved bone blades on each hand. He is small, about the
size of a dwarf. He scurries fast like a rat on the run, hunched very low, short quick strides, the bone blades held
forward, the bony tail whipping behind, the scarf flying.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### Nécro : marche

Joindre **deux images** : `docs/references-animations/necro.png` puis [ernest-se.png](../src/assets/heroes/necro/ernest-se.png). Lignes de haut en bas : Alfred, Herni, Slam, Philipp, Oktav, Ernest.

```text
Walking animation sheet for a fantasy tactics video game: six characters, five frames each, 30 figures in total.
Use the first attached image as the exact reference for the first five characters, numbered from left to right,
1. Alfred, 2. Herni, 3. Slam, 4. Philipp, 5. Oktav. Ignore its light background, its title and its name labels. The second attached image is the exact reference for the sixth character, Ernest.

Layout: a strict grid of 6 rows and 5 columns on a portrait image with a 2:3 aspect ratio. Row 1 (top) = Alfred, row 2 = Herni, row 3 = Slam,
row 4 = Philipp, row 5 = Oktav, row 6 (bottom) = Ernest.
Each row shows the same character five times, as one looping walk cycle: a calm, steady walk, not a run. All six are
undead; their magic is cyan-teal ectoplasm.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
1) Contact: right foot stepping forward, heel touching the ground, left foot behind on its toes, a long stride.
2) Down: the weight on the right leg, knee slightly bent, body at its lowest point, the left foot leaving the ground.
3) Passing: the right leg straight under the body, the left knee passing forward, body at its highest point.
4) Contact: left foot stepping forward, heel touching the ground, right foot behind on its toes (the mirror of
   frame 1).
5) Passing: the left leg straight under the body, the right knee passing forward, body at its highest point.

ROW 1, Alfred: four-armed lich with a red hood and horns, a cyan star sigil above his head, a staff with a crystal, a
red crystal dagger, a bell, and no legs: he floats on a column of teal ectoplasm. He has NO legs and never walks: he
floats slowly forward on his ectoplasm column, upright, the four arms calm. His five frames are a gentle looping bob:
1) highest, 2) dipping, 3) lowest, 4) rising, 5) almost highest.

ROW 2, Herni: bloated zombie with a gaping belly full of spectral teal arms, a chain around his neck, a rusty cleaver
in one hand, a chain with a hook in the other. He shambles forward with a slow waddle, the belly swaying, the hook
chain dragging.

ROW 3, Slam: tall skeleton knight with a purple hood, shoulder armor, a long purple cloak, a huge rusty greatsword on
his shoulder. He walks with a stiff, bony gait, the greatsword on his shoulder.

ROW 4, Philipp: robed specter with a high collar, a pale mask in a flaming teal ghost head, gloved hands, potions on a
chain at his belt, small teal ghost wisps around his hand. He walks slowly with silent steps, the robe swaying, the
gloved hands held before him.

ROW 5, Oktav: gravedigger with a long black beard and a big stone tombstone cross on his back, a small blue ghost
sitting on top of it, a lantern with blue fire, a shovel. He trudges along under the tombstone, the lantern held out
in front of him, the shovel on his shoulder.

ROW 6, Ernest: dwarf-sized rat creature standing on its hind legs, a skeleton of yellowed bone (a long rat skull with
big front incisors, a ribcage, a long bony tail) filled out by solid flat spectral teal ectoplasm, small glowing teal
eyes, rusty iron rings, a tattered dark violet scarf, two long curved bone blades on each hand. He is small, about the
size of a dwarf. He walks twitchy and cautious, hunched, short sneaky steps, the bone blades held close to his chest,
the bony tail swaying, the skull turning from side to side.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```


## Hexapoda

### Hexapoda : course

Joindre **deux images** : `docs/references-animations/hexapoda.png` puis [hotaru-se.png](../src/assets/heroes/hexapoda/hotaru-se.png). Lignes de haut en bas : Akito, Shinzu, Jindo, Wagu, Sono, Hotaru.

```text
Running animation sheet for a fantasy tactics video game: six characters, five frames each, 30 figures in total.
Use the first attached image as the exact reference for the first five characters, numbered from left to right,
1. Akito, 2. Shinzu, 3. Jindo, 4. Wagu, 5. Sono. Ignore its light background, its title and its name labels. The second attached image is the exact reference for the sixth character, Hotaru.

Layout: a strict grid of 6 rows and 5 columns on a portrait image with a 2:3 aspect ratio. Row 1 (top) = Akito, row 2 = Shinzu, row 3 = Jindo,
row 4 = Wagu, row 5 = Sono, row 6 (bottom) = Hotaru.
Each row shows the same character five times, as one looping run cycle: a fast run. All six are insects; the five
samurai wear brown, rust and amber colors and straw sandals.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
1) Contact: right foot planted in front, left leg stretched behind, arms swinging opposite to the legs.
2) Down: the weight on the bent right leg, body at its lowest point, the left leg passing under the body.
3) Push-off: the right leg pushing off behind, the left knee raised in front, both feet off the ground, body at its
   highest point.
4) Contact: left foot planted in front, right leg stretched behind (the mirror of frame 1).
5) Push-off: the left leg pushing off behind, the right knee raised in front, both feet off the ground.

ROW 1, Akito: massive stag beetle sumo wrestler with huge mandible horns, a round red shell belly, a thick rope belt,
big pincer hands. He charges like a sumo wrestler, heavy stomping strides, head down, the horns forward.

ROW 2, Shinzu: wasp warrior woman with big amber eyes, a black topknot, translucent wings, red baggy trousers, a long
pole with a crescent blade. She runs fast, the pole held diagonally, the translucent wings buzzing open behind her.

ROW 3, Jindo: mantis swordsman with amber eyes, golden wing blades, a bead necklace, wide hakama trousers, two curved
katanas. He sprints low like a ninja, both katanas held back behind him.

ROW 4, Wagu: centipede ninja with a black hood and a straw hat, several arms holding a long nodachi sword, kunai, a
bomb and a rope, and a long segmented centipede body with many little legs instead of two legs. He does NOT run on two
legs: his segmented centipede body ripples forward in a wave, the many little legs moving in sequence; frames 1 and 4
= the body curved to one side then to the other, frames 3 and 5 = stretched forward. The nodachi held high.

ROW 5, Sono: moth mage with feathered antennae, a fur collar, a big amber moth wing cloak with eye patterns, a crooked
staff with a paper lantern, a fan in the other hand. He runs, the staff and lantern held ahead, the moth wing cloak
spreading open behind him.

ROW 6, Hotaru: tall slender firefly geisha with a small dark insect head, large round amber eyes, two long thin
antennae, a tall dark lacquered hairstyle with hairpins and white blossoms, a floor-length indigo-black kimono with
white cherry blossoms, a wide gold and dark red obi, dark lacquered wing covers behind her shoulders, a round firefly
abdomen glowing yellow-green, a folding fan in one hand, a round red-and-cream paper lantern on a short stick in the
other. She hurries with small quick gliding steps, the wing covers half open and fluttering to help her along, the fan
held closed, the lantern swinging. Her legs are hidden under the long kimono, so her row has its own five frames: 1)
the kimono hem flowing forward, the lantern swinging back; 2) the body slightly lowered, the hem gathered; 3) the body
lifted, the wing covers slightly open, the lantern swinging forward; 4) the hem flowing forward the other way (the
mirror of frame 1); 5) the body lifted again.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### Hexapoda : marche

Joindre **deux images** : `docs/references-animations/hexapoda.png` puis [hotaru-se.png](../src/assets/heroes/hexapoda/hotaru-se.png). Lignes de haut en bas : Akito, Shinzu, Jindo, Wagu, Sono, Hotaru.

```text
Walking animation sheet for a fantasy tactics video game: six characters, five frames each, 30 figures in total.
Use the first attached image as the exact reference for the first five characters, numbered from left to right,
1. Akito, 2. Shinzu, 3. Jindo, 4. Wagu, 5. Sono. Ignore its light background, its title and its name labels. The second attached image is the exact reference for the sixth character, Hotaru.

Layout: a strict grid of 6 rows and 5 columns on a portrait image with a 2:3 aspect ratio. Row 1 (top) = Akito, row 2 = Shinzu, row 3 = Jindo,
row 4 = Wagu, row 5 = Sono, row 6 (bottom) = Hotaru.
Each row shows the same character five times, as one looping walk cycle: a calm, steady walk, not a run. All six are
insects; the five samurai wear brown, rust and amber colors and straw sandals.
Every character moves toward the bottom-right of the image. Frame 5 must flow back naturally into frame 1.

The five columns are the same five frames for every row, from left to right, unless a row below describes its own:
1) Contact: right foot stepping forward, heel touching the ground, left foot behind on its toes, a long stride.
2) Down: the weight on the right leg, knee slightly bent, body at its lowest point, the left foot leaving the ground.
3) Passing: the right leg straight under the body, the left knee passing forward, body at its highest point.
4) Contact: left foot stepping forward, heel touching the ground, right foot behind on its toes (the mirror of
   frame 1).
5) Passing: the left leg straight under the body, the right knee passing forward, body at its highest point.

ROW 1, Akito: massive stag beetle sumo wrestler with huge mandible horns, a round red shell belly, a thick rope belt,
big pincer hands. He walks with the slow heavy sumo gait, swaying from side to side.

ROW 2, Shinzu: wasp warrior woman with big amber eyes, a black topknot, translucent wings, red baggy trousers, a long
pole with a crescent blade. She walks with the pole resting on her shoulders, the wings folded.

ROW 3, Jindo: mantis swordsman with amber eyes, golden wing blades, a bead necklace, wide hakama trousers, two curved
katanas. He walks with measured steps, the two katanas held low at his sides.

ROW 4, Wagu: centipede ninja with a black hood and a straw hat, several arms holding a long nodachi sword, kunai, a
bomb and a rope, and a long segmented centipede body with many little legs instead of two legs. He does NOT walk on
two legs: his segmented centipede body crawls slowly forward in a gentle wave, the many little legs moving in
sequence; frames 1 and 4 = the body curved to one side then to the other. The nodachi on his shoulder.

ROW 5, Sono: moth mage with feathered antennae, a fur collar, a big amber moth wing cloak with eye patterns, a crooked
staff with a paper lantern, a fan in the other hand. He walks calmly, the lantern staff swinging gently, the wing
cloak closed around him.

ROW 6, Hotaru: tall slender firefly geisha with a small dark insect head, large round amber eyes, two long thin
antennae, a tall dark lacquered hairstyle with hairpins and white blossoms, a floor-length indigo-black kimono with
white cherry blossoms, a wide gold and dark red obi, dark lacquered wing covers behind her shoulders, a round firefly
abdomen glowing yellow-green, a folding fan in one hand, a round red-and-cream paper lantern on a short stick in the
other. She glides forward slowly and gracefully with tiny steps, the fan half open in front of her face, the lantern
held still, the antennae swaying. Her legs are hidden under the long kimono, so her row has its own five frames: 1)
the kimono hem flowing forward, the lantern swinging back; 2) the body slightly lowered, the hem gathered; 3) the body
lifted, the wing covers slightly open, the lantern swinging forward; 4) the hem flowing forward the other way (the
mirror of frame 1); 5) the body lifted again.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the reference: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left. Crisp, sharp edges, no blur, no motion blur.

The five frames of a row must be clearly different: the legs (or tail, wings, body) are in visibly different
positions from one frame to the next, so that the cycle reads as movement. Never five nearly identical poses.

Camera: every frame in the same 3/4 view as the reference, the character turned toward the bottom-right of the image,
the chest and face partly toward the viewer. Never a pure side profile, never seen from behind, never mirrored toward
the left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: no weapon, wing, tail, horn,
cloak, banner or companion. Within a row, all five frames are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. Keep the relative sizes of the reference between the characters, as large as
possible within their rows. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.

No visual effects added: no motion lines, no speed streaks, no dust clouds, no footprints, no splashes. Only the
effects that belong to the character in its reference (flames, glowing runes, wisps, ectoplasm) stay, unchanged.
Never use pink, magenta or violet on the edges of the figures: every edge is a clean hard edge against the
background.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```
