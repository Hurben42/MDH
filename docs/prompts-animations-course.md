# Animations de course et de marche

Le jeu joue la **course** quand le héros a pris l'action Course, la **marche** pour un déplacement simple (à défaut
de marche, la course sert aux deux). Une planche par faction et par allure : les cinq héros d'un coup, une ligne par héros, cinq images par ligne qui forment un cycle
de course en boucle (1 → 5 → 1…). Le héros court vers le bas à droite, comme il regarde sur son image `-se` ; le jeu
retourne l'image quand il court vers la gauche.

Méthode :

- Joindre la planche de référence de la faction : `docs/references-animations/<faction>.png` (héros numérotés de
  gauche à droite, tailles relatives respectées).
- Coller le prompt de la faction tel quel. Format **1:1**, résolution maximale (cinq lignes : chaque image reste
  petite, il faut tous les pixels possibles).
- Les cinq images du cycle :
  1. pied droit posé devant, jambe gauche tendue derrière ;
  2. réception : le poids sur la jambe droite fléchie, le corps au plus bas, la jambe gauche passe dessous ;
  3. poussée : la jambe droite pousse derrière, le genou gauche monte devant, les deux pieds en l'air ;
  4. pied gauche posé devant, jambe droite tendue derrière (le miroir de l'image 1) ;
  5. poussée : la jambe gauche pousse derrière, le genou droit monte devant, les deux pieds en l'air.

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
