# Critiques aux couleurs de chaque faction : une seule planche pour toutes les factions

Idée du 13 décembre : après l'éclat violet et le bouclier Maasai des Zamba, chaque faction a ses propres marques de
critique sur les dés. **Un seul prompt, une seule planche** : 11 factions, 2 icônes chacune.

- **critique d'attaque** : la face « critique » du dé d'attaque ;
- **défense critique** : la face « défense critique » du dé de défense.

Le « critique subi » (bouclier fendu) ne sert qu'au compteur du Chant de la terre des Zamba : il existe déjà, il
n'est pas sur cette planche.

Fichiers attendus : `src/assets/icons/<faction>/crit.png` et `def-crit.png`. Pas encore branché par faction :
aujourd'hui l'éclat des Zamba sert de critique d'attaque à tous les dés (`src/assets/icons/dice/crit.png`). Le
branchement se fera à la réception de la planche.

## Le prompt

Joindre la planche des Zamba déjà faite (`~/Downloads/Éclat critique et bouclier fissuré.png`) pour le style.
Demander le **plus grand format carré possible** : 22 icônes tiennent sur l'image, elles doivent rester nettes.

```text
Game icon sheet for a fantasy tactics video game. One square image, a strict grid of 4 columns and 6 rows, 24 equal
square cells. One icon per cell, centered, filling about 75% of its cell, nothing cropped, nothing touching the
neighbouring icons, wide empty margins between cells. No grid lines, no labels, no text.

The attached image shows the style to copy exactly (flat low-poly faceted vector icons): same level of detail, same
light, same kind of shapes.

Each row holds TWO factions. A faction takes two cells side by side:
- left cell of the pair = CRITICAL HIT: the faction's burst alone, a sharp eight-pointed impact, four long points
  and four short ones, white-hot core, a few small shards of the same matter flying outward. Nothing else.
- right cell of the pair = CRITICAL DEFENSE: the faction's shield seen from the front, whole and proud, with the
  same small eight-pointed spark shining at its center and a thin bright rim, as if the blow had been stopped dead.

Columns 1-2 are the first faction of the row, columns 3-4 the second one.

ROW 1, columns 1-2: FROZEN NORTH WARRIORS. Colors ice blue and pale cyan. Burst made of shards of ice and frost
crystals. Shield: a round wooden Norse shield with an iron boss, rimmed with frost.
ROW 1, columns 3-4: DRAGON-FOLK OF THE LAVA LANDS. Colors orange and deep red. Burst made of tongues of flame and
glowing embers. Shield: large dark red dragon scales with glowing cracks.

ROW 2, columns 1-2: FOREST ELVES. Colors leaf green and gold. Burst made of pointed leaves and golden light.
Shield: a leaf-shaped wooden shield bound with vines.
ROW 2, columns 3-4: STEAMPUNK GNOMES. Colors brass and copper. Burst: a toothed cogwheel throwing sparks and
rivets. Shield: a riveted brass plate with a small pressure gauge.

ROW 3, columns 1-2: INSECT SAMURAI OF THE AMBER HIVE. Colors amber and dark lacquer red. Burst made of hexagonal
amber shards. Shield: a lacquered samurai guard shaped like a beetle wing case.
ROW 3, columns 3-4: SHAMANS OF THE GREAT PLAINS. Colors violet and turquoise. Burst: a feathered sun, its rays
ending in feather tips. Shield: a round stretched-hide shield with a painted bison and hanging feathers.

ROW 4, columns 1-2: UNDEAD OF THE OSSUARY. Colors sickly green and bone white. Burst made of bone splinters and
wisps of green soul-fire. Shield: a coffin lid framed with ribs.
ROW 4, columns 3-4: DWARVES OF THE MITHRIL MINES. Colors silver-blue and gold. Burst made of anvil sparks and
mithril splinters. Shield: a heavy round iron shield with runes and a gold rim.

ROW 5, columns 1-2: WARRIORS OF THE MARSH AND THE ABYSS. Colors deep teal and sea blue. Burst: a crown of splashing
water with droplets. Shield: a giant shell edged with coral.
ROW 5, columns 3-4: VOODOO SORCERER-SCRIBES. Colors violet and ink black. Burst made of ink splashes and torn
strips of parchment. Shield: a carved wooden spirit mask held as a ward, with parchment seals.

ROW 6, columns 1-2: BEAST-FOLK WARRIORS OF THE SAVANNA. Colors red earth and cream. Burst: a plain eight-pointed
star, bright violet and lilac. Shield: a tall pointed-oval Maasai shield, cream, red and dark brown.
ROW 6, columns 3-4: leave these two cells completely EMPTY.

All 22 icons are one family: the same eight-pointed burst shape everywhere, only the matter and the colors change;
all shields the same size.
Style: flat 2D vector game icon, low-poly faceted, no outlines, 2 or 3 flat tones per color separated by hard
straight edges, light from the upper left, very readable at 24 px. No text, no letters, no numbers, no frames, no
borders, no background plates, no drop shadows.
Background: plain flat pure white (#FFFFFF) everywhere, no gradient.
```

Le fond est **blanc** : sur une planche qui mêle du vert (Elfes, Nécro) et du violet (Kawap, Scribs, Zamba), ni le
rose ni le vert ne conviennent comme fond à détourer. Je découpe à la main par remplissage depuis les bords, comme
pour la planche des Zamba.

## Ordre de la grille (pour l'installation)

| Rangée | Colonnes 1-2 | Colonnes 3-4 |
|---|---|---|
| 1 | Dévian | Drakko |
| 2 | Elfe | Gnome |
| 3 | Hexapoda | Kawap |
| 4 | Nécro | Nain |
| 5 | Nalga | Scribs |
| 6 | Zamba | (vide) |

Si l'image sort trop petite ou brouillonne à 22 icônes, la solution de repli est de la couper en deux planches
(rangées 1 à 3, puis 4 à 6) avec le même texte.
