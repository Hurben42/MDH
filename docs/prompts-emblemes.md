# Emblèmes de faction

Un symbole par faction, dans le style des planches « éléments » de référence : **objet-symbole en cristal / pierre à facettes**,
peint à la main, sans cadre ni texte, qui se lit en petit (sélection des factions, cartes d'équipe, fiche héros).

| Faction | Emblème | Référence |
|---|---|---|
| Drakko | flamme de cristal orange-rouge | planche 1 : *Fire* |
| Dévian | eau gelée : spirale de glace bleu clair | planche 1 : *Water*, en version glacée |
| Elfe | cristal vert jaillissant de racines et de terre | planche 1 : *Earth* |
| Kawap | orbe cosmique violet avec son anneau | planche 2 : *Cosmic* |
| Gnome | croissant d'acier au-dessus d'un cristal bleu | planche 2 : *Silver* |
| Scribs | éclats de pierre ambre-orangé | planche 2 : *Gold* |
| Nain | roches de fer sombre autour d'un cœur de feu | planche 3 : *Metal* |
| Nalga | **proposition** : vague des abysses en cristal sarcelle, perle lumineuse | (pas de référence donnée) |

**Deux planches de 4**, chacune sur un fond qu'aucun de ses emblèmes n'utilise : l'orbe violet-rose des Kawap
serait effacé sur du magenta, et le cristal vert des Elfes sur du vert.

Fichiers : `src/assets/factions/emblems/<faction>.png`.

## Style commun

```text
Emblem sheet for a fantasy tactics video game: exactly four faction emblems arranged in a 2 by 2 grid with very wide empty gaps,
all the same size, each emblem centered in its own cell, nothing touching or overlapping.
Each emblem is a single stylized symbol object made of glossy faceted crystal, stone or metal, hand-painted game art style:
bold readable silhouette, large clean facets with soft painted shading inside each facet, bright light edges and a soft inner glow,
subtle white highlights on the upper facets, light coming from the upper left; vivid saturated colors;
no frame, no border, no circle behind it, no base, no text, no letters, no labels, no signature, no watermark.
Readable even when shrunk to 32 pixels.
```

## Planche A : Drakko, Dévian, Elfe, Nalga — fond magenta

```text
[STYLE COMMUN]

Top left: Drakko — a tall flame made of faceted orange and red crystal, licking upward with a hooked tip like a dragon claw,
a hollow notch in its center, bright yellow inner glow.
Top right: Dévian — a swirl of frozen water: a curling wave of pale icy blue crystal spiralling into itself,
frosty white edges and a few small ice shards breaking off.
Bottom left: Elfe — a teardrop-shaped green crystal rising out of dark brown soil and twisted roots,
thin golden veins of light running through the soil, a soft green glow.
Bottom right: Nalga — a dark teal and deep sea-green crystal shaped like a crashing wave curling over,
its crest sharp like a shark fin, a small glowing white pearl nested at its heart, a few tiny bubbles.

Background: plain flat solid magenta (#FF00FF), no gradient, no shadow on the background.
```

Découpe :

```bash
python3 scripts/slice-sheet.py <planche-A> src/assets/factions/emblems drakko devian elfe nalga
```

## Planche B : Kawap, Gnome, Scribs, Nain — fond vert

```text
[STYLE COMMUN]

Top left: Kawap — a cosmic orb: a glossy deep violet sphere filled with a starry nebula and a few cracks,
circled by a tilted glowing lavender ring like a planet.
Top right: Gnome — a polished silver steel crescent blade curving above a faceted bright blue crystal,
small silver wing-like spikes on each side, a little blue gem hanging below.
Bottom left: Scribs — chunky faceted amber-orange stone shards fitted together into a curved hook shape,
like a broken golden rune, warm orange glow in the cracks.
Bottom right: Nain — dark iron-grey rock plates arranged around a glowing molten core of orange fire and white heat,
small embers escaping between the plates.

Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

Découpe :

```bash
python3 scripts/slice-sheet.py <planche-B> src/assets/factions/emblems kawap gnome scribs nain
```

Les emblèmes sont lus ligne par ligne, de gauche à droite (haut gauche, haut droite, bas gauche, bas droite).

## Gnome, version mécanique (11 décembre)

Même style que les autres emblèmes (objet-symbole facetté, peint à la main), mais mécanique et steampunk : un écrou
hexagonal de laiton et d'acier, traversé par un boulon, autour du cristal bleu de la faction. Une seule image.

```text
A single faction emblem for a fantasy tactics video game, centered, alone in the image with wide empty space around it.
A single stylized symbol object, hand-painted game art style: bold readable silhouette, large clean facets with soft
painted shading inside each facet, bright light edges and a soft inner glow, subtle white highlights on the upper
facets, light coming from the upper left; vivid saturated colors; readable even when shrunk to 32 pixels.

Gnome (steampunk tinkerers): a thick HEXAGONAL NUT of polished brass, seen from the front, its six faces bevelled and
faceted, a ring of small steel rivets on its face and a thin brass cog-tooth rim around it. Through its round center
hole, a faceted bright blue crystal glows like an energy core. A heavy steel BOLT crosses the nut diagonally from
lower left to upper right, its hexagonal head on one side and its threaded tip on the other, catching sharp white
highlights. Two tiny copper pipes curl from the sides of the nut, and a small puff of white steam escapes from one of
them. Palette: warm brass and gold, cool polished steel and silver, bright electric blue crystal, touches of copper.

No frame, no border, no circle behind it, no base, no text, no letters, no labels, no signature, no watermark.
Background: plain flat solid magenta (#FF00FF), no gradient, no shadow on the background.
```

Découpe (l'ancien est rangé dans `docs/archives/`) :

```bash
python3 scripts/slice-sheet.py <image> src/assets/factions/emblems gnome
```
