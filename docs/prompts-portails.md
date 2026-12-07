# Portails de téléportation : portes debout, une par arène

Deux planches :

1. **Les 10 portes** (`src/assets/tiles/<arène>/portail.png`) : une arche debout au style de chaque arène, fixe, son
   ouverture laissée vide (magenta).
2. **Le tourbillon** (`src/assets/tiles/commun/portail-vortex.png`) : la nappe d'énergie animée qui remplit
   l'ouverture, 5 étapes, en turquoise (paire A-B) et en rose (paire C-D). Commune à toutes les arènes : le jeu la
   dessine derrière l'arche, à la taille de l'ouverture.

Le halo lumineux est ajouté par le jeu. Aucune image à joindre. Ordre des arènes : nain, kawap, devian, elfe, gnome /
drakko, nalga, scribs, necro, hexapoda.

## 1. Les 10 portes

```text
Sprite sheet for a fantasy tactics board game: 10 monumental standing portal gates, one per arena, 10 drawings.
Stylised hand-painted game art: faceted shapes with crisp edges, chunky readable shapes, gentle highlights, soft
light from the upper left. Each gate must look like it was built by the people of its own arena: its materials,
colours and ornaments come from that arena.

Layout: a strict grid of 2 rows and 5 columns of equal portrait cells (each cell 1 wide by 1.6 tall). Image format:
landscape, 3:2. Row 1: arenas 1 to 5. Row 2: arenas 6 to 10.

Camera: the same 3/4 view from above as an isometric game board. Each gate stands upright on a low flat plinth whose
footprint is one floor tile: a flat diamond shape exactly twice as wide as it is tall, at the bottom of the cell. The
gate rises from the back half of the plinth and faces the viewer squarely (its face parallel to the picture). Every
gate has the same overall size: as wide as the plinth and about 1.5 times as tall as it is wide, centred in its cell,
its plinth at exactly the same height in all 10 cells.
Every gate has the same opening: a tall rounded arch whose inner width is two thirds of the gate's width and whose
inner height is three quarters of the gate's height, its bottom on the plinth. The opening is completely EMPTY: fill
it with the flat magenta background, nothing inside it, no energy, no light, no wall behind it.
The gate is a heavy, ancient, imposing frame: two massive pillars, a thick lintel or crown on top, and the arch
between them. Original designs only.

The 10 arenas, in order:
1) Mithril mines (dwarves): massive dark cut stone banded with hammered steel and gold, angular runes, rivets, two
   small lanterns, mithril crystals at the base.
2) Arid desert (savannah beast tribe): sun-baked sandstone and big curved bone tusks forming the arch, braided rope,
   turquoise beads, a sun disc on top.
3) Frozen lake (northern giants): grey granite pillars sheathed in blue-white ice, icicles hanging from the lintel,
   norse knotwork, a horned crown.
4) Glade of the ancients (elves): two living twisted tree trunks whose branches meet in a pointed arch, moss, leaves,
   thin silver filigree and a pale moonstone at the top.
5) Steam workshop (gnomes): a brass and copper frame with a big cog arch, rivets, pipes, a pressure gauge, a small
   chimney puffing.
6) Lava lands (dragon folk): black basalt with glowing orange cracks, the arch shaped as two dragon horns meeting,
   red scales.
7) Deep swamp (sea folk): wet green stone covered in barnacles, coral and shells, hanging seaweed, a wave crest on top.
8) Great library (scribes): dark polished wood and gilded brass framing a doorway of stacked giant books, ink glyphs,
   a quill and a hanging scroll.
9) Ossuary of souls (undead): pillars of stacked bones and skulls, a ribcage arch, cobwebs, sickly green tint in the
   cracks, a skull keystone.
10) Amber hive (insect samurai): pale clay and sandstone carved with honeycomb, amber resin drips, a red lacquer
   Japanese torii-like crossbeam with a rope knot and white paper strips.

Opaque shapes with clean edges: no soft glow, no halo, no blur, no transparency, no cast shadow, no characters. Wide
empty gaps between the cells; nothing touches or crosses into another cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

## 2. Le tourbillon

```text
Animation sprite sheet for a fantasy tactics board game: 1 upright swirling portal energy in 2 colours, five animation
frames each, 10 drawings in all. Stylised hand-painted game art: crisp edges, chunky readable shapes.

Layout: a strict grid of 2 rows and 5 columns of equal portrait cells (each cell 1 wide by 1.5 tall). Image format:
landscape, 3:2. Each row is one colour; its five columns are the five steps of the same animation, from left to right,
and the row plays in a loop, so frame 5 leads back into frame 1.
Row 1: TURQUOISE (main colour #2dd4bf, highlights #ccfbf1, deep tone #0f766e).
Row 2: PINK, the same drawing (main colour #f472b6, highlights #fce7f3, deep tone #9d174d).

The subject: a standing sheet of magical energy shaped as a tall rounded arch (flat bottom, round top), facing the
viewer squarely, filling the cell's width with a small margin, exactly the same outline, size and place in the 10
cells. Inside it, a deep whirlpool seen face-on: broad curved bands of light and deep colour spiralling into a dark
centre placed slightly above the middle, like looking down a tunnel, with a few small bright flecks drifting inward.
The outline never moves. Only the inside changes:
1) Spiral bands in their starting position, flecks near the rim.
2) Bands turned one fifth of a turn clockwise, flecks a little closer to the centre.
3) Bands turned two fifths, the centre at its brightest, flecks halfway in.
4) Bands turned three fifths, flecks close to the centre and smaller.
5) Bands turned four fifths, new flecks appear near the rim.
No frame, no stone, no arch, no ground, no character: only the energy shape.

Opaque shapes with clean edges: brightness is painted with lighter flat colours, not with glow. No soft glow, no halo,
no blur, no transparency, no cast shadow. Wide empty gaps between the cells; nothing touches or crosses into another
cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```
