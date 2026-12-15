# Emblèmes des factions (médaillons)

Nouvelle version des dix emblèmes, dans le style des médaillons apparus sur l'illustration de la Campagne : un **disque
de couleur dans un cercle de bronze clouté**, avec **un seul symbole plat et lisible** au centre. Les symboles
reprennent ceux des emblèmes actuels, simplifiés.

Avantage : les dix médaillons ont **la même forme et la même taille**, donc plus d'emblème qui déborde (Nécro, Drakko).

| Point | Attendu |
|---|---|
| Planche | Une seule image, **10 médaillons en 2 rangées de 5**, sur fond magenta uni (#FF00FF) |
| Format | Paysage, environ 2500 × 1000 px ; chaque médaillon bien séparé des autres, tous de la même taille |
| Ordre | Rangée 1 : Scribs, Nalga, Nain, Kawap, Gnome. Rangée 2 : Elfe, Drakko, Dévian, Nécro, Hexapoda |
| Fichiers | `src/assets/factions/emblems/<faction>.png` (les noms actuels : `scribs`, `nalga`, `nain`, `kawap`, `gnome`, `elfe`, `drakko`, `devian`, `necro`, `hexapoda`) |
| Références à joindre | Le recadrage des médaillons de l'illustration de la Campagne (le style) et la planche des emblèmes actuels (les symboles) |

| Faction | Symbole | Fond du disque | Symbole en |
|---|---|---|---|
| Scribs | Une plume d'écriture posée en travers d'un rouleau de parchemin | Brun sépia | Crème et vert pâle |
| Nalga | Une vague qui s'enroule | Bleu-vert profond | Turquoise clair |
| Nain | Une montagne à trois pics | Brun-rouge sombre | Orange de forge |
| Kawap | Une tête de reptile de profil, crête dressée | Violet sombre | Or |
| Gnome | Un engrenage avec une goutte au centre | Bleu acier | Laiton |
| Elfe | Un arbre stylisé à trois feuilles | Vert forêt sombre | Vert tendre |
| Drakko | Une flamme à deux cornes | Rouge sombre | Orange et jaune |
| Dévian | Un flocon à six branches, en éclats de glace | Bleu nuit | Bleu glacier et blanc |
| Nécro | Un crâne dans une flamme spectrale | Violet très sombre | Vert d'eau pâle |
| Hexapoda | Un scarabée vu de dessus, élytres fermés | Brun ambré | Ambre et noir laqué |

## Prompt

```text
A sprite sheet of 10 round faction emblem medallions for a fantasy tactics video game, arranged in 2 rows of 5 on a
plain flat solid magenta background (#FF00FF), evenly spaced, each medallion fully separated from the others, all
exactly the same size, seen straight from the front. Use the first attached image as the exact style reference for the
medallions, and the second attached image only as a reference for which symbol belongs to which tribe.

Every medallion is built the same way: a thick round rim of warm bronze with a lighter bevel on top and a darker
bevel below, eight small round studs evenly spaced around the rim; inside, a flat dark colored disc with a soft
lighter glow in its center; on the disc, one single bold symbol with a strong simple silhouette, drawn in 2 or 3
flat bright tones, filling about two thirds of the disc and perfectly centered. Same rim, same studs and same
proportions on all ten; only the disc color and the symbol change.

Row 1, left to right:
1) Scribs: a writing quill feather lying diagonally across a rolled parchment scroll; cream and pale green symbol on
a sepia brown disc.
2) Nalga: a single curling ocean wave with a spiral crest; light turquoise symbol on a deep teal disc.
3) Dwarves: a mountain with three sharp peaks, the middle one tallest; forge orange symbol on a dark red-brown disc.
4) Kawap: the head of a crested reptile in profile, facing right, mouth slightly open, a sharp eye, a tall spiky
crest; gold symbol on a dark violet disc.
5) Gnomes: a cogwheel with a single drop in its center; brass symbol on a steel blue disc.

Row 2, left to right:
6) Elves: a classic stylized tree with a short trunk and a crown of three pointed leaves; fresh green symbol on a
dark forest green disc.
7) Drakko: a flame with two curved horns rising from its sides; orange and yellow symbol on a dark red disc.
8) Devian: a six-branched snowflake made of sharp ice shards; glacier blue and white symbol on a night blue disc.
9) Necro: a simple skull inside a ghostly flame; pale sea-green symbol on a very dark purple disc.
10) Hexapoda: a scarab beetle seen from above, wing cases closed, short legs spread; amber and lacquered black symbol
on an amber brown disc.

Art style: flat 2D vector illustration in a low-poly faceted style, forms built from a few large angular facets; no
outlines, shapes defined only by color, 2 or 3 flat tones per material separated by hard edges; clean, bold and
readable even at very small size (40 pixels).

No garland, no ribbon and no rope between the medallions, no hanging pennants, no glow or halo spilling outside the
rims, no drop shadow on the background, no text, no letters, no labels, no names, no numbers, no watermark, no frame.
```

## Zamba (11ᵉ faction, 1 médaillon)

Symbole revu le 13 décembre 2026 : le tambour de guerre est remplacé par le **bouclier ovale Maasai**, plus
emblématique, devant les deux lances croisées (gardées).

Un seul médaillon, à ajouter aux dix autres. Joindre un médaillon existant, par exemple
[kawap.png](../src/assets/factions/emblems/kawap.png), comme référence exacte du style, du cercle et de la taille.

| Faction | Symbole | Fond du disque | Symbole en |
|---|---|---|---|
| Zamba | Un grand bouclier ovale Maasai, peint, devant deux lances croisées | Terre cuite sombre | Blanc d'os et rouge Maasai |

```bash
python3 scripts/slice-sheet.py <image> src/assets/factions/emblems zamba
```

```text
One single round faction emblem medallion for a fantasy tactics video game, alone and centered on a plain flat solid
magenta background (#FF00FF), seen straight from the front. Use the attached image as the exact style reference: same
rim, same studs, same proportions, same level of detail; only the disc color and the symbol change.

The medallion: a thick round rim of warm bronze with a lighter bevel on top and a darker bevel below, eight small
round studs evenly spaced around the rim; inside, a flat dark terracotta disc (burnt red-brown earth) with a soft
lighter glow in its center; on the disc, one single bold symbol with a strong simple silhouette, drawn in 2 or 3
flat bright tones, filling about two thirds of the disc and perfectly centered.

The symbol (Zamba, beast-folk warriors of the savanna): a tall pointed-oval Maasai war shield seen from the front,
standing upright in the center, in front of two long crossed spears whose wide leaf-shaped blades point up and stick
out above the shield on both sides. The shield is bone white with a bold symmetrical painted pattern in Maasai red and
black: one vertical red spine down its middle, a red and black curved crescent on each side of the spine, and a small
row of triangles at the top and at the bottom. The spear shafts are dark, the blades bone white. No drum, no animal,
no face on the shield.

Art style: flat 2D vector illustration in a low-poly faceted style, forms built from a few large angular facets; no
outlines, shapes defined only by color, 2 or 3 flat tones per material separated by hard edges; clean, bold and
readable even at very small size (40 pixels).

No garland, no ribbon, no rope, no hanging pennants, no glow or halo spilling outside the rim, no drop shadow on the
background, no text, no letters, no labels, no names, no numbers, no watermark, no frame.
```

Si le symbole est trop chargé pour être lu en petit, remplacer la phrase du symbole par : « a tall oval hide shield
with a vertical band of diamonds, in front of two crossed spears ».

## Kawap : nouvel emblème (13 décembre 2026)

La planète violette à anneau ne dit rien des Kawaps. Nouvel emblème : un **totem de tête de reptile, coiffé de plumes**,
dans le style des emblèmes en jeu (objet facetté, sans cercle ni cadre, comme le Nain ou le Drakko). Couleurs de la
faction : **jaune d'or et blanc d'os**, avec des touches de turquoise. Les éléments sont portés par les quatre plumes.

Joindre deux emblèmes en jeu comme référence exacte du style, par exemple
[nain.png](../src/assets/factions/emblems/nain.png) et [drakko.png](../src/assets/factions/emblems/drakko.png).

```bash
python3 scripts/slice-sheet.py <image> src/assets/factions/emblems kawap
```

```text
One single faction emblem for a fantasy tactics video game, alone and centered on a plain flat solid magenta
background (#FF00FF), seen straight from the front. Use the attached images as the exact style reference: same
low-poly faceted rendering, same glossy gem-like material, same level of detail, same size in the frame. It is a
free-standing object with its own silhouette: no medallion, no circle, no rim, no frame around it.

The emblem (Kawap, a tribe of proud reptile-folk warriors and shamans inspired by Native American Plains culture): a
carved totem mask of a reptile head seen from the front, perfectly symmetrical. A broad wedge-shaped lizard head with a
strong brow ridge, two slanted eyes, flared nostrils at the tip of a short blunt snout, and a row of small pointed
scales along each jaw. The head is made of faceted golden-yellow stone, warm yellow on the lit facets and deep amber in
the shadowed ones, with thin glowing cracks of white-gold light between the facets. The eyes are two bright turquoise
gems. Across the forehead, a band of bone-white and turquoise beads with a small diamond-shaped turquoise stone in its
center.

Above the head, a fan-shaped war bonnet of exactly four large upright feathers, spread like the rays of a rising sun.
The feathers are bone white with colored tips, one color for each element, from left to right: blue (water), green
(earth), red-orange (fire), pale sky white-blue (wind). Under the jaw, two short leather cords hang down, each ending
in one small white feather.

Overall silhouette: a bold compact shape, wider at the top (the feather fan) and pointed at the bottom (the snout),
readable as "feathered reptile totem" even at very small size (40 pixels). Dominant colors: golden yellow and bone
white, with small turquoise accents. No purple, no planet, no ring.

Art style: 2D illustration in a low-poly faceted style, forms built from a few large angular facets like a cut gem;
no outlines, shapes defined only by color, 2 or 3 tones per material separated by hard edges, a few small white
specular highlights, a soft inner glow in the cracks only.

No text, no letters, no numbers, no watermark, no background scenery, no drop shadow on the background, no glow or
halo spilling onto the magenta, no body, no hands, no weapon.
```

Deux autres pistes, en remplaçant le paragraphe « The emblem » et celui des plumes :

- **Le lézard-soleil** : « a faceted golden-yellow lizard seen from above, curled into an almost closed ring, its tail
  meeting its snout, around a bright white-gold sun disc with eight short pointed rays; four small feathers hang from
  the ring, tipped blue, green, red-orange and pale sky blue ».
- **La griffe et le capteur de rêves** : « a round dreamcatcher hoop wrapped in leather, its web replaced by a faceted
  golden reptile eye with a vertical slit pupil; three curved reptile claws grip the hoop from above; four bone-white
  feathers hang below, tipped blue, green, red-orange and pale sky blue ».

Une fois l'emblème retenu, vérifier les autres images des Kawaps qui montreraient encore la planète (bannière
peinte, fond de cadre) pour les accorder.

## Variantes utiles

- Si les médaillons sont reliés par une guirlande, comme sur l'illustration : « each medallion floats alone, nothing
  links them ».
- Si un symbole est trop détaillé pour être lu en petit : « simplify the symbol to one bold silhouette, like an app icon ».
- Pour une version « sélectionnée » (rayons dorés autour du cercle), demander une seconde planche avec : « same ten
  medallions, each with a bright golden rim and a crown of short golden rays around it ».

## Installation

```bash
python3 scripts/slice-sheet.py <planche> src/assets/factions/emblems scribs nalga nain kawap gnome elfe drakko devian necro hexapoda
```

Les bannières peintes reprennent les emblèmes actuels (voir [prompts-bannieres.md](prompts-bannieres.md)) : si les
symboles changent, elles seront à refaire pour rester cohérentes.

---

## Tous les emblèmes en médaillon rond (15 décembre 2026) <a id="medaillons-ronds"></a>

Les douze emblèmes passent au format des deux derniers (Zamba, Kosmo) : un disque de la couleur de la faction, le
symbole au centre, et un **anneau de même largeur pour tous**, dont seule la matière change d'une faction à l'autre.
Les symboles existants sont **repris tels quels**, sauf deux : les **Kawaps** (nouveau symbole : reptiliens
amérindiens qui maîtrisent les éléments) et les **Zamba** (même bouclier, nouvel anneau). Les **Kosmo ne changent
pas** : leur médaillon actuel sert de modèle de format.

Onze médaillons, en deux planches pour garder la fidélité des symboles (six, puis cinq).

**Les deux planches sont installées (15 décembre 2026).**

Joindre aux deux planches, dans cet ordre :

1. [kosmo.png](../src/assets/factions/emblems/kosmo.png) : « exact reference for the medallion format: the size of
   the disc, the width of the ring, the rendering ».
2. [emblemes-actuels.png](references-emblemes/emblemes-actuels.png) : « reference for the symbols: copy each named
   symbol faithfully, same shape, same colors ». Ordre sur cette image : Scribs, Nalga, Nain, (ancien Kawap), Gnome,
   Elfe, puis Drakko, Dévian, Nécro, Hexapoda, Zamba, Kosmo.

| Faction | Symbole | Disque | Anneau |
|---|---|---|---|
| Scribs | repris (croissant de roche fendue) | violet sombre | bois sombre gravé de petits glyphes clairs |
| Nalga | repris (vague et perle) | bleu profond | nacre et corail pâle |
| Nain | repris (roc à cœur de forge) | brun sombre | fer forgé martelé |
| Kawap | **nouveau** : masque de reptile à coiffe de quatre plumes | violet sombre | cuir tressé et perles turquoise |
| Gnome | repris (engrenage à lentille) | ocre sombre | laiton à boulons |
| Elfe | repris (arbre à gemme) | vert forêt | branche tressée |
| Drakko | repris (flamme) | rouge braise sombre | roche volcanique à fissures de lave |
| Dévian | repris (vague de glace) | bleu nuit | glace taillée |
| Nécro | repris (crâne à flamme) | vert sarcelle très sombre | os |
| Hexapoda | repris (casque à mandibules) | brun ambré | alvéoles de ruche |
| Zamba | repris (bouclier et lances) | rouge terre | terre cuite peinte |

Le disque des Kawaps reprend le violet de la faction dans le jeu ; pour un autre fond, changer seulement « deep
violet » dans la ligne 4.

### Planche A : Scribs, Nalga, Nain, Kawap, Gnome, Elfe

```bash
python3 scripts/slice-sheet.py --plein <planche> src/assets/factions/emblems scribs nalga nain kawap gnome elfe
```

```text
A sheet of 6 round faction emblem medallions for a fantasy tactics video game, arranged in 2 rows of 3 on a plain
flat solid magenta background (#FF00FF), evenly spaced with wide gaps, each medallion fully separated from the others,
all exactly the same size, seen straight from the front. Image format: landscape 3:2, highest resolution available.

Medallion format, identical for all six (exactly as in the first attached reference): a perfect circle; a flat disc
filled with one deep color, slightly lighter at the center and darker toward the edge; one symbol centered on the
disc, filling about 70 % of its diameter and never touching the ring; around the disc, a ring whose width is exactly
the same on all six medallions and the same as in the reference (about one tenth of the medallion's diameter). Only
the MATERIAL of the ring changes from one medallion to the next. Keep every ring simple and light: one material, 2 or
3 flat tones, at most eight small evenly spaced details, never spikes, never anything sticking out of the circle.

Symbols: for medallions 1, 2, 3, 5 and 6, copy the symbol of the same faction from the second attached reference
faithfully (same shape, same colors, same faceted gem-like rendering); do not redesign it, only place it on the disc.
Medallion 4 is a new symbol, described below.

Row 1, left to right:
1) Scribs: the cracked orange rock crescent of the reference, on a deep violet disc. Ring: dark carved wood with a
   row of small pale scribbled glyph marks.
2) Nalga: the teal wave curling around a white pearl of the reference, on a deep ocean blue disc. Ring: pale
   mother-of-pearl with eight small coral pink beads.
3) Dwarves: the dark faceted rock with a glowing forge core of the reference, on a dark earth brown disc. Ring:
   hammered dark forged iron with eight round rivets.

Row 2, left to right:
4) Kawap (NEW symbol; a tribe of reptile-folk inspired by Native American Plains culture, masters of the four
   elements): a carved totem mask of a reptile head seen from the front, perfectly symmetrical: a broad wedge-shaped
   lizard head in faceted golden-yellow stone, strong brow ridge, two slanted turquoise gem eyes, flared nostrils on a
   short blunt snout, a band of bone-white and turquoise beads across the forehead. Above the head, a fan of exactly
   four upright bone-white feathers spread like sun rays, their tips colored, from left to right: blue (water), green
   (earth), red-orange (fire), pale sky blue (wind). On a deep violet disc. Ring: braided tan leather with eight small
   turquoise beads. No planet, no orbit ring.
5) Gnomes: the brass hexagonal cogwheel with a blue lens of the reference, without its smoke, on a dark ochre disc.
   Ring: polished brass with eight small bolts.
6) Elves: the tree holding a green gem with small leaves of the reference, on a dark forest green disc. Ring: a
   braided living branch of brown wood with a few tiny green leaves lying flat on it.

Art style: 2D illustration in a low-poly faceted style, forms built from a few large angular facets; no outlines,
shapes defined only by color, 2 or 3 tones per material separated by hard edges, a few small white highlights.
Each symbol must stay readable when the medallion is shrunk to 40 pixels.

No text, no letters, no numbers, no watermark, no scenery, no drop shadow on the background, no glow or halo spilling
onto the magenta, nothing linking the medallions together.
```

### Planche B : Drakko, Dévian, Nécro, Hexapoda, Zamba

```bash
python3 scripts/slice-sheet.py --plein <planche> src/assets/factions/emblems drakko devian necro hexapoda zamba
```

```text
A sheet of 5 round faction emblem medallions for a fantasy tactics video game, arranged in 2 rows (3 on the first
row, 2 centered on the second) on a plain flat solid magenta background (#FF00FF), evenly spaced with wide gaps, each
medallion fully separated from the others, all exactly the same size, seen straight from the front. Image format:
landscape 3:2, highest resolution available.

Medallion format, identical for all five (exactly as in the first attached reference): a perfect circle; a flat disc
filled with one deep color, slightly lighter at the center and darker toward the edge; one symbol centered on the
disc, filling about 70 % of its diameter and never touching the ring; around the disc, a ring whose width is exactly
the same on all five medallions and the same as in the reference (about one tenth of the medallion's diameter). Only
the MATERIAL of the ring changes from one medallion to the next. Keep every ring simple and light: one material, 2 or
3 flat tones, at most eight small evenly spaced details, never spikes, never anything sticking out of the circle.

Symbols: copy the symbol of the same faction from the second attached reference faithfully (same shape, same colors,
same faceted gem-like rendering); do not redesign it, only place it on the disc.

Row 1, left to right:
1) Drakko: the red and orange faceted flame of the reference, on a dark ember red disc. Ring: black volcanic rock
   with a few thin glowing orange lava cracks.
2) Devian: the curling wave of pale blue ice shards of the reference, on a night blue disc. Ring: cut pale blue ice
   in large clean facets.
3) Necro: the skull with teal eyes under a teal ghost flame of the reference, without its chains, on a very dark teal
   green disc. Ring: smooth pale bone, made of eight plain curved bone segments joined end to end.

Row 2, left to right:
4) Hexapoda: the samurai beetle helmet with amber mandible horns of the reference, on an amber brown disc. Ring: a
   single row of small hexagonal honeycomb cells in golden amber wax.
5) Zamba: the painted oval Maasai shield in front of two crossed spears of the reference, unchanged, on the same
   earth red disc. Ring: warm matte terracotta with a row of small painted cream triangles, no metal, no studs.

Art style: 2D illustration in a low-poly faceted style, forms built from a few large angular facets; no outlines,
shapes defined only by color, 2 or 3 tones per material separated by hard edges, a few small white highlights.
Each symbol must stay readable when the medallion is shrunk to 40 pixels.

No pink, no magenta, no purple inside the medallions. No text, no letters, no numbers, no watermark, no scenery, no
drop shadow on the background, no glow or halo spilling onto the magenta, nothing linking the medallions together.
```
