# Case à orbes : un socle par arène

## Version 3 : marques au sol, sans socle (pavés, empreintes)

Plus de dalle posée sur la case : la zone d'orbe est dessinée à même le sol, presque sans épaisseur ni relief et sans
bordure. Ce sont des pavés incrustés, des empreintes, des gravures, qui tiennent dans le losange de la case. Même
planche et même découpe que les versions précédentes (`scripts/orb-sheet.py`).

Aucune image à joindre.

```text
Sprite sheet for a fantasy tactics board game: 10 small "orb spot" ground markings, one per arena, each drawn in 2
states (dormant and charged), 20 drawings in all. Stylised hand-painted game art: crisp edges, chunky readable shapes,
gentle highlights, soft light from the upper left. Each marking must look like it belongs to the ground of its own
arena: its materials, colours and motifs come from that arena.

Layout: a strict grid of 4 rows and 5 columns of equal square cells. Image format: landscape, 5:4.
Row 1: arenas 1 to 5, DORMANT. Row 2: the same arenas 1 to 5, CHARGED, each directly under its dormant version.
Row 3: arenas 6 to 10, DORMANT. Row 4: the same arenas 6 to 10, CHARGED, each directly under its dormant version.

Shape and camera: true 2:1 isometric projection, seen from above like one floor tile of an isometric game board. This
is NOT an object and NOT a slab: it is a pattern set flush into the ground, almost flat, with no visible thickness, no
side faces, no raised rim, no frame and no border line. It is made of a few separate pieces with small gaps of empty
background between them: inlaid paving stones, footprints or claw prints, carved glyphs, small inlaid tiles or
pebbles, arranged around a central round mark where a magic orb will sit. All the pieces are flattened by the
isometric view (twice as wide as tall) and together they fill a diamond (rhombus) area exactly twice as wide as it is
tall, reaching close to its four corners (up, down, left, right), about four fifths of the width of the cell, centred,
at exactly the same place, size and angle in the 20 cells. Nothing stands up and nothing hangs: no pillar, no orb, no
flame, no cloth, no plants sticking out, no character. Do not draw the floor around the pieces.

The two states of one arena are the SAME drawing, same pieces, same outline, pixel for pixel; only the light changes:
- DORMANT: the central mark is dark and empty, the pieces are unlit, colours slightly dull.
- CHARGED: the central mark shines bright violet (#8b5cf6) with a white star facet, the carved lines of the pieces are
  lit in pale lilac (#efe5ff), and five tiny violet sparks float just above the central mark.

The 10 arenas, in order:
1) Mithril mines (dwarves): dark hexagonal paving stones with veins of pale blue-silver mithril and angular dwarven
   runes carved in them.
2) Arid desert (savannah beast tribe): cracked sun-baked sandstone flagstones with big paw prints pressed into them and
   a few bone and turquoise bead inlays.
3) Frozen lake (northern giants): slabs of blue-white ice cut into the frozen surface, giant boot prints, norse
   knotwork carved in the ice.
4) Glade of the ancients (elves): flat round stepping stones half covered in moss, with fallen leaves and thin silver
   elven glyphs inlaid in them.
5) Steam workshop (gnomes): riveted brass and copper floor plates set flush in the floor, a flat cog engraved in the
   middle, small bolt heads.
6) Lava lands (dragon folk): black basalt flagstones with glowing orange lava cracks and large dragon claw prints.
7) Deep swamp (sea folk): wet dark-green flat stones with barnacles, small shells and webbed footprints, a wave
   spiral carved around the central mark.
8) Augurs' eyrie (bird shamans, sky islands): sun-bleached sandstone flagstones painted with orange shamanic sun-eye
   glyphs, big three-toed bird footprints between them.
9) Ossuary of souls (undead): cracked grey tombstone tiles set in the ground with carved skulls and a sickly green
   tint in the cracks.
10) Amber hive (insect samurai): a few hexagonal honeycomb tiles in pale clay filled with amber resin, set flush in the
   ground, with small insect leg prints.

Opaque shapes with clean edges: brightness is painted with lighter flat colours, not with glow. No soft glow, no halo,
no blur, no transparency, no cast shadow. Wide empty gaps between the cells; nothing touches or crosses into another
cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

## Complément : Zamba et Kosmo (14 décembre)

Les deux arènes arrivées après la planche des dix : la **Savane du grand acacia** (Zamba) et la **Verrière des
constellations** (Kosmo). Même style « marques au sol » que la version 3, sur une petite planche de 2 colonnes
× 2 lignes : colonne 1 = Zamba, colonne 2 = Kosmo ; ligne 1 = éteinte, ligne 2 = chargée. À découper en
`src/assets/tiles/zamba/orbe.png` et `src/assets/tiles/kosmo/orbe.png` :
`python3 scripts/orb-sheet.py --ordre=zamba,kosmo --cols=2 <planche>`. Installé le 14 décembre.

Aucune image à joindre.

```text
Sprite sheet for a fantasy tactics board game: 2 small "orb spot" ground markings, one per arena, each drawn in 2
states (dormant and charged), 4 drawings in all. Stylised hand-painted game art: crisp edges, chunky readable shapes,
gentle highlights, soft light from the upper left. Each marking must look like it belongs to the ground of its own
arena: its materials, colours and motifs come from that arena.

Layout: a strict grid of 2 rows and 2 columns of equal square cells. Image format: square, 1:1.
Row 1: arena 1 then arena 2, DORMANT. Row 2: the same arena 1 then arena 2, CHARGED, each directly under its
dormant version.

Shape and camera: true 2:1 isometric projection, seen from above like one floor tile of an isometric game board. This
is NOT an object and NOT a slab: it is a pattern set flush into the ground, almost flat, with no visible thickness, no
side faces, no raised rim, no frame and no border line. It is made of a few separate pieces with small gaps of empty
background between them, arranged around a central round mark where a magic orb will sit. All the pieces are
flattened by the isometric view (twice as wide as tall) and together they fill a diamond (rhombus) area exactly twice
as wide as it is tall, reaching close to its four corners (up, down, left, right), about four fifths of the width of
the cell, centred, at exactly the same place, size and angle in the 4 cells. Nothing stands up and nothing hangs: no
pillar, no orb, no flame, no cloth, no plants sticking out, no character. Do not draw the floor around the pieces.

The two states of one arena are the SAME drawing, same pieces, same outline, pixel for pixel; only the light changes:
- DORMANT: the central mark is dark and empty, the pieces are unlit, colours slightly dull.
- CHARGED: the central mark shines bright violet (#8b5cf6) with a white star facet, the carved lines of the pieces are
  lit in pale lilac (#efe5ff), and five tiny violet sparks float just above the central mark.

The 2 arenas, in order:
1) Savanna of the great acacia (humanoid savanna animals, Maasai-inspired): a ring of flat red-ochre earth tiles
   and smooth river pebbles pressed into the ground, with big hoof prints and paw prints between them, a circle of
   small white, red and blue beads laid flat around the central mark, and white clay dots and short dashes painted
   on the tiles.
2) Glass observatory of the constellations (beings of starry night): flat inlays of polished gold and off-white set
   flush in dark midnight-blue glass: a thin gold ring around the central mark, four small gold triangles pointing
   up, down, left and right like a compass rose, and between them four tiny off-white four-pointed stars joined to
   the ring by thin gold lines, like a small constellation.

Opaque shapes with clean edges: brightness is painted with lighter flat colours, not with glow. No soft glow, no halo,
no blur, no transparency, no cast shadow. Wide empty gaps between the cells; nothing touches or crosses into another
cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

## Version 2 : socles carrés (losange de la case), plus fins (remplacée)

Même planche et même découpe que la version 1 (ci-dessous), mais chaque socle suit la forme d'une case isométrique
(un losange deux fois plus large que haut) et il est beaucoup plus fin. Une fois découpés, le jeu les pose plus grands
(environ 80 % de la case) : `ORB_SEAL` dans `src/components/IsoBoard.jsx`.

Aucune image à joindre.

```text
Sprite sheet for a fantasy tactics board game: 10 small "orb pedestal" ground details, one per arena, each drawn in 2
states (dormant and charged), 20 drawings in all. Stylised hand-painted game art: faceted shapes with crisp edges,
chunky readable shapes, gentle highlights, soft light from the upper left. Each pedestal must look like it was cut from
the ground of its own arena: its materials, colours and ornaments come from that arena, not from a common grey stone.

Layout: a strict grid of 4 rows and 5 columns of equal square cells. Image format: landscape, 5:4.
Row 1: arenas 1 to 5, DORMANT. Row 2: the same arenas 1 to 5, CHARGED, each directly under its dormant version.
Row 3: arenas 6 to 10, DORMANT. Row 4: the same arenas 6 to 10, CHARGED, each directly under its dormant version.

Shape and camera: every pedestal is a SQUARE slab seen in true 2:1 isometric projection, exactly like one floor tile of
an isometric game board: its top face is a diamond (rhombus) exactly twice as wide as it is tall, with sharp corners
pointing up, down, left and right; NOT round, NOT an ellipse, NOT a circle. It is very thin: the two visible front
side faces are only a sliver, about one twentieth of the slab width. The diamond fills about four fifths of the width of
its cell, centred, at exactly the same place, size and angle in the 20 cells. In its middle, a shallow round socket
where a magic orb will sit, with ornaments laid flat around it following the diamond shape (corner motifs, a border
running parallel to the four edges). Nothing stands up from the slab: no pillar, no orb, no flame, no character.
Do not draw any floor tile under it.

The two states of one arena are the SAME drawing, same shapes, same outline, pixel for pixel; only the light changes:
- DORMANT: the socket is dark and empty, the ornaments are unlit, colours slightly dull.
- CHARGED: the socket shines bright violet (#8b5cf6) with a white star facet, the ornaments are lit in pale lilac
  (#efe5ff), and five tiny violet sparks float just above the slab.

The 10 arenas, in order:
1) Mithril mines (dwarves): dark rock slab bound with a hammered steel border and rivets, veins of pale blue-silver
   mithril, angular dwarven runes.
2) Arid desert (savannah beast tribe): sun-baked sandstone slab, cracked, with a braided rope border, bone and
   turquoise bead inlays, tribal sun pattern.
3) Frozen lake (northern giants): slab of blue-white ice set in a border of grey granite, frost crystals on the edges,
   norse knotwork carved in the ice.
4) Glade of the ancients (elves): slab of pale wood with growth rings, moss, small leaves and a thin border of silver
   elven filigree.
5) Steam workshop (gnomes): brass and copper plate with a cog-toothed border, bolts, a small pressure gauge and two
   short pipes laid flat.
6) Lava lands (dragon folk): black basalt slab with glowing orange lava cracks and a border of small red dragon scales.
7) Deep swamp (sea folk): wet dark-green stone covered in barnacles, a border of shells and coral, seaweed, a wave
   spiral carved around the socket.
8) Augurs' eyrie (bird shamans, sky islands): sun-bleached sandstone slab painted with orange shamanic sun-eye
   glyphs, a border of small white feathers and red cloth strips, tiny bird bones at the corners.
9) Ossuary of souls (undead): border of pale bones and small skulls around a slab of grey tombstone, cobwebs,
   sickly green tint in the cracks.
10) Amber hive (insect samurai): hexagonal honeycomb pattern in pale clay and sandstone, cells filled with amber
   resin, a thin red lacquer border with a Japanese rope knot.

Opaque shapes with clean edges: brightness is painted with lighter flat colours, not with glow. No soft glow, no halo,
no blur, no transparency, no cast shadow. Wide empty gaps between the cells; nothing touches or crosses into another
cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

## Version 1 : socles ronds (remplacée)

Une seule planche pour les 10 arènes, à découper en `src/assets/tiles/<arène>/orbe.png` (2 vignettes : vide, chargée).
4 lignes × 5 colonnes : lignes 1 et 3 = socle vide, lignes 2 et 4 = le même avec une orbe. Ordre : nain, kawap, devian,
elfe, gnome / drakko, nalga, scribs, necro, hexapoda. L'animation (respiration, halo, étincelles) est faite par le jeu.

Aucune image à joindre.

```text
Sprite sheet for a fantasy tactics board game: 10 small "orb pedestal" ground details, one per arena, each drawn in 2
states (dormant and charged), 20 drawings in all. Stylised hand-painted game art: faceted shapes with crisp edges,
chunky readable shapes, gentle highlights, soft light from the upper left. Each pedestal must look like it was cut from
the ground of its own arena: its materials, colours and ornaments come from that arena, not from a common grey stone.

Layout: a strict grid of 4 rows and 5 columns of equal square cells. Image format: landscape, 5:4.
Row 1: arenas 1 to 5, DORMANT. Row 2: the same arenas 1 to 5, CHARGED, each directly under its dormant version.
Row 3: arenas 6 to 10, DORMANT. Row 4: the same arenas 6 to 10, CHARGED, each directly under its dormant version.

Camera: the same 3/4 view from above as an isometric game board. Every pedestal is a low round slab lying flat on the
ground, about two thirds as wide as a floor tile and very thin; it is drawn as a flat ellipse exactly twice as wide as
it is tall, centred in its cell, at exactly the same place, size and angle in the 20 cells. In its middle, a shallow
round socket where a magic orb will sit. Nothing stands up from the slab: no pillar, no orb, no flame, no character.
Do not draw any floor tile under it.

The two states of one arena are the SAME drawing, same shapes, same outline, pixel for pixel; only the light changes:
- DORMANT: the socket is dark and empty, the ornaments are unlit, colours slightly dull.
- CHARGED: the socket shines bright violet (#8b5cf6) with a white star facet, the ornaments are lit in pale lilac
  (#efe5ff), and five tiny violet sparks float just above the slab.

The 10 arenas, in order:
1) Mithril mines (dwarves): dark rock slab bound with a hammered steel ring and rivets, veins of pale blue-silver
   mithril, angular dwarven runes.
2) Arid desert (savannah beast tribe): sun-baked sandstone disc, cracked, with a braided rope border, bone and
   turquoise bead inlays, tribal sun pattern.
3) Frozen lake (northern giants): disc of blue-white ice set in a ring of grey granite, frost crystals on the rim,
   norse knotwork carved in the ice.
4) Glade of the ancients (elves): cross-section of an old tree stump with growth rings, moss, small leaves and a
   thin ring of silver elven filigree.
5) Steam workshop (gnomes): round brass and copper plate with a big cog-toothed rim, bolts, a small pressure gauge
   and two short pipes.
6) Lava lands (dragon folk): black basalt slab with glowing orange lava cracks and a ring of small red dragon scales.
7) Deep swamp (sea folk): wet dark-green stone covered in barnacles, a ring of shells and coral, seaweed, a wave
   spiral carved around the socket.
8) Great library (scribes): polished dark wood disc with a gilded brass ring, inlaid parchment sectors covered in
   ink glyphs, a folded page corner on the rim.
9) Ossuary of souls (undead): ring of pale bones and small skulls around a slab of grey tombstone, cobwebs,
   sickly green tint in the cracks.
10) Amber hive (insect samurai): hexagonal honeycomb pattern in pale clay and sandstone, cells filled with amber
   resin, a thin red lacquer ring with a Japanese rope knot.

Opaque shapes with clean edges: brightness is painted with lighter flat colours, not with glow. No soft glow, no halo,
no blur, no transparency, no cast shadow. Wide empty gaps between the cells; nothing touches or crosses into another
cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```
