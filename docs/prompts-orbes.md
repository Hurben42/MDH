# Case à orbes : un socle par arène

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
