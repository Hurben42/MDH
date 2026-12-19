# Bannières (capture de bannière)

Sur les arènes qui ont des bases, chaque équipe a une bannière **au style de sa faction**, la même sur toutes les
arènes : ambre pour les Hexapoda, os pour les Nécro, lave pour les Drakko, glace pour les Dévian, enclume pour les
Nains, engrenages pour les Gnomes, branches pour les Elfes, bois flotté pour les Kawap, corail pour les Nalga,
parchemins pour les Scribs. L'étoffe est **bleue** pour le joueur 1, **rouge** pour le joueur 2, avec l'emblème de la
faction.

Chaque bannière existe en deux versions : **plantée** (debout sur sa base, ou chez l'adversaire qui l'a capturée) et
**portée** (plus petite, à sangles, posée par le jeu dans le dos du porteur : aucun héros n'est à redessiner).

| Visuel | Joueur 1 | Joueur 2 |
|---|---|---|
| Plantée | `src/assets/banners/<faction>-bleu.png` | `src/assets/banners/<faction>-rouge.png` |
| Portée | `src/assets/banners/<faction>-bleu-portee.png` | `src/assets/banners/<faction>-rouge-portee.png` |

**Fait** : les 10 factions (40 images). Sans image, le jeu dessine la bannière lui-même.

Le jeu sait aussi prendre un jeu de bannières propre à une arène (`src/assets/banners/<arène>/<faction>-…`), qui
passe alors devant celui de la faction. Aucune arène n'en a : partout, la bannière suit la faction.

## Refaire la planche

Une seule image : les 10 factions, 40 bannières. Joindre la planche des emblèmes (les 10, avec leur nom).

```text
Game asset sheet for a fantasy tactics video game: exactly 40 war banners arranged in a strict grid of 10 columns and
4 rows, all separated by clear empty gaps: no banner touches or overlaps another one, not even the blue and the red
of the same faction. Every banner entirely visible, nothing cropped, all seen in a 3/4 view from slightly above.

The ten factions, in this order, five per row, each as a pair (blue banner first, then red banner):
rows 1 and 3: Hexapoda, Necro, Drakko, Devian, Nain; rows 2 and 4: Gnome, Elfe, Kawap, Nalga, Scribs.
Rows 1 and 2 are the PLANTED banners (large). Rows 3 and 4 are the CARRIED banners (about two thirds of the size).

Art style: stylized low-poly game asset, large clean facets, 2 or 3 flat tones per material, crisp edges, no outlines,
no gradients, no glow; soft light from the upper left.

The banner, the same design for all 40: a tall vertical hanging war banner, not a flag. A long rectangular cloth hangs
straight down from an ornate horizontal crossbar; the cloth ends in two points (swallowtail), with a wide pale gold
trim, a row of small gold studs under the crossbar and two gold tassels. In the middle of the cloth, the faction
emblem taken from the attached emblem sheet (use the emblem labelled with the faction's name), redrawn flat in pale
gold and ivory, large and centered. Blue banners: royal blue cloth (#3b82f6). Red banners: red cloth (#e0493c).
A blue banner and its red twin are identical except for the cloth color.

PLANTED: the crossbar sits on a slender pole that ends in a small round carved stone foot.
CARRIED: the same cloth and crossbar on a short back mount with two leather straps; no pole below, no stone foot.

Faction style: the crossbar, the pole, the finials and the foot of each pair are dressed in the materials of ITS
faction (the cloth, the trim and the layout stay the same for all): Hexapoda: lacquered dark wood, straw rope, amber
beads. Necro: pale bones, a small skull on top, dark slate foot. Drakko: charred black wood with glowing orange
cracks, two curved horns on top, basalt foot. Devian: pale birch wrapped in grey fur, snow and icicles, ice foot.
Nain: dark oak with iron bands, a small anvil on top, blue crystals in the foot. Gnome: riveted steel and brass,
small gears at the ends. Elfe: a living branch with leaves and a twisting vine, mossy stone foot. Kawap: pale
driftwood with feathers and bone charms. Nalga: wet wood crusted with shells, a coral branch on top. Scribs: dark
reeds tied with red cord, small paper scrolls hanging.

No characters, no ground, no text, no letters, no labels, no numbers, no signature, no watermark, no frame, no grid lines.
Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

## Zamba (11ᵉ faction, 4 bannières)

Les Zamba n'ont pas encore de bannière : sans image, le jeu la dessine lui-même. Une planche de 4 bannières, à
joindre avec le médaillon Zamba ([zamba.png](../src/assets/factions/emblems/zamba.png)) et, pour le style et les
proportions, une bannière déjà faite ([kawap-bleu.png](../src/assets/banners/kawap-bleu.png)).

Fichiers : `src/assets/banners/zamba-bleu.png`, `zamba-rouge.png`, `zamba-bleu-portee.png`, `zamba-rouge-portee.png`.

```bash
python3 scripts/slice-sheet.py <planche> src/assets/banners zamba-bleu zamba-rouge zamba-bleu-portee zamba-rouge-portee
```

```text
Game asset sheet for a fantasy tactics video game: exactly 4 war banners in a single row, all separated by wide empty
gaps: no banner touches or overlaps another one. Every banner entirely visible, nothing cropped, all seen in a 3/4
view from slightly above. From left to right: 1) blue PLANTED banner, 2) red PLANTED banner, 3) blue CARRIED banner,
4) red CARRIED banner. The two planted banners are large; the two carried banners are about two thirds of their size.
Use the attached banner as the exact reference for the shape, the proportions and the rendering.

Art style: stylized low-poly game asset, large clean facets, 2 or 3 flat tones per material, crisp edges, no outlines,
no gradients, no glow; soft light from the upper left.

The banner, the same design for all 4: a tall vertical hanging war banner, not a flag. A long rectangular cloth hangs
straight down from an ornate horizontal crossbar; the cloth ends in two points (swallowtail), with a wide pale gold
trim, a row of small gold studs under the crossbar and two gold tassels. In the middle of the cloth, the Zamba emblem
taken from the attached medallion (a tall pointed-oval Maasai shield in front of two crossed spears), redrawn flat in
pale gold and ivory, large and centered. Blue banners: royal blue cloth (#3b82f6). Red banners: red cloth (#e0493c).
A blue banner and its red twin are identical except for the cloth color.

PLANTED: the crossbar sits on a slender pole that ends in a small round foot.
CARRIED: the same cloth and crossbar on a short back mount with two leather straps; no pole below, no foot.

Faction style (Zamba, beast-folk warriors of the savanna): the crossbar is a dark carved wooden spear shaft with a
wide leaf-shaped iron spear blade at each end; the pole is dark wood wrapped with bands of red, white and blue Maasai
beads; two short curved ivory tusks rise from the top of the pole; a small strip of red checked cloth is tied under
the crossbar; the foot of the planted banner is a round base of fired terracotta painted with a band of white
triangles.

No characters, no ground, no text, no letters, no labels, no numbers, no signature, no watermark, no frame, no grid lines.
Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

## Kosmo (12ᵉ faction, 4 bannières)

Les Kosmo n'ont pas encore de bannière : sans image, le jeu la dessine lui-même. Une planche de 4 bannières, à
joindre avec le médaillon Kosmo ([kosmo.png](../src/assets/factions/emblems/kosmo.png)) et, pour le style et les
proportions, une bannière déjà faite ([devian-bleu.png](../src/assets/banners/devian-bleu.png)).

Fichiers : `src/assets/banners/kosmo-bleu.png`, `kosmo-rouge.png`, `kosmo-bleu-portee.png`, `kosmo-rouge-portee.png`.

```bash
python3 scripts/slice-sheet.py <planche> src/assets/banners kosmo-bleu kosmo-rouge kosmo-bleu-portee kosmo-rouge-portee
```

```text
Game asset sheet for a fantasy tactics video game: exactly 4 war banners in a single row, all separated by wide empty
gaps: no banner touches or overlaps another one. Every banner entirely visible, nothing cropped, all seen in a 3/4
view from slightly above. From left to right: 1) blue PLANTED banner, 2) red PLANTED banner, 3) blue CARRIED banner,
4) red CARRIED banner. The two planted banners are large; the two carried banners are about two thirds of their size.
Use the attached banner as the exact reference for the shape, the proportions and the rendering.

Art style: stylized low-poly game asset, large clean facets, 2 or 3 flat tones per material, crisp edges, no outlines,
no gradients, no glow; soft light from the upper left.

The banner, the same design for all 4: a tall vertical hanging war banner, not a flag. A long rectangular cloth hangs
straight down from an ornate horizontal crossbar; the cloth ends in two points (swallowtail), with a wide pale gold
trim, a row of small gold studs under the crossbar and two gold tassels. In the middle of the cloth, the Kosmo emblem
taken from the attached medallion, redrawn flat in pale gold and off-white, large and centered. Blue banners: royal
blue cloth (#3b82f6). Red banners: red cloth (#e0493c). A blue banner and its red twin are identical except for the
cloth color.

PLANTED: the crossbar sits on a slender pole that ends in a small round foot.
CARRIED: the same cloth and crossbar on a short back mount with two leather straps; no pole below, no foot.

Faction style (Kosmo, a people made of starry night, astronomers' instruments of gold): the crossbar is a straight
bar of polished gold with sharp angular ends, a small off-white four-pointed star standing at each end; the pole is
smooth midnight blue, almost black, marked with a thin regular grid of pale straight lines like a star chart, with
three thin gold rings along it; on top of the pole, a small gold armillary sphere made of two thin crossed gold rings
around one off-white four-pointed star; a narrow band of off-white square tiles hangs under the crossbar on each
side of the cloth; the foot of the planted banner is a round flat midnight blue disc ringed with gold, engraved with
a thin gold circle and four small off-white dots. No pink, no purple, no violet anywhere.

No characters, no ground, no text, no letters, no labels, no numbers, no signature, no watermark, no frame, no grid lines.
Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

## Shado (14ᵉ faction, 4 bannières) <a id="shado"></a>

**Installées** (planche découpée, ramenée à la taille des autres : 300 px plantée, 190 px portée). Une planche de 4 bannières, à
joindre avec le médaillon Shado ([shado.png](../src/assets/factions/emblems/shado.png)) et, pour le style et les
proportions, une bannière déjà faite ([kosmo-bleu.png](../src/assets/banners/kosmo-bleu.png)).

Fichiers : `src/assets/banners/shado-bleu.png`, `shado-rouge.png`, `shado-bleu-portee.png`, `shado-rouge-portee.png`.

```bash
python3 scripts/slice-sheet.py <planche> src/assets/banners shado-bleu shado-rouge shado-bleu-portee shado-rouge-portee
```

```text
Game asset sheet for a fantasy tactics video game: exactly 4 war banners in a single row, all separated by wide empty
gaps: no banner touches or overlaps another one. Every banner entirely visible, nothing cropped, all seen in a 3/4
view from slightly above. From left to right: 1) blue PLANTED banner, 2) red PLANTED banner, 3) blue CARRIED banner,
4) red CARRIED banner. The two planted banners are large; the two carried banners are about two thirds of their size.
Use the attached banner as the exact reference for the shape, the proportions and the rendering.

Art style: stylized low-poly game asset, large clean facets, 2 or 3 flat tones per material, crisp edges, no outlines,
no gradients, no glow; soft light from the upper left.

The banner, the same design for all 4: a tall vertical hanging war banner, not a flag. A long rectangular cloth hangs
straight down from an ornate horizontal crossbar; the cloth ends in two points (swallowtail), with a wide pale gold
trim, a row of small gold studs under the crossbar and two gold tassels. In the middle of the cloth, the Shado emblem
taken from the attached medallion (a pointed Persian onion arch framing one large cat eye with a narrow vertical
slit pupil), redrawn flat in pale gold, large and centered, the eye filled with fluorescent neon yellow (like
#E8FF1A). Blue banners: royal blue cloth (#3b82f6). Red banners: red cloth (#e0493c). A blue banner and its red twin
are identical except for the cloth color.

PLANTED: the crossbar sits on a slender pole that ends in a small round foot.
CARRIED: the same cloth and crossbar on a short back mount with two leather straps; no pole below, no foot.

Faction style (Shado, shadow cats of an ancient Persian world): the crossbar is dark ebony wood with pierced brass
caps at each end, each cap shaped like a small Persian lantern with star-shaped holes; the pole is dark ebony inlaid
with a thin spiral of brass arabesques; on top of the pole, a small brass eight-pointed star (two overlapping squares)
with a neon yellow center; two thin black silk cords with small brass bells hang from the crossbar on each side of
the cloth; the foot of the planted banner is a round low brass base pierced with a ring of small star-shaped holes.
Only one vivid color besides the cloth: the neon yellow of the eye and of the star center. No pink, no purple, no
violet anywhere.

No characters, no ground, no text, no letters, no labels, no numbers, no signature, no watermark, no frame, no grid lines.
Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```
