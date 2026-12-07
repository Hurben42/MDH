# Case à orbes : tuile animée au sol

Une seule planche, commune aux 10 arènes : `src/assets/tiles/commun/anim-orbe.png`.
Ligne 1 = case vide (lueur faible), ligne 2 = orbe présente (lueur vive). Le halo lumineux est ajouté par le jeu :
l'image ne contient que des formes nettes, sinon le détourage sur fond magenta bave.

Aucune image à joindre.

```text
Animation sprite sheet for a fantasy tactics board game: 1 small animated ground detail in 2 states, five animation
frames each. Stylised hand-painted game art: faceted shapes with crisp edges, chunky readable shapes, gentle
highlights, soft light from the upper left.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape, 5:2. Each row is one state; its
five columns are the five steps of the same animation, from left to right; each row plays in a loop, so frame 5 leads
back into frame 1.

Camera: the same 3/4 view from above as an isometric game board. The detail lies flat on the ground and is about two
thirds as wide as a floor tile; it is round, so it is drawn as a flat ellipse exactly twice as wide as it is tall. The
detail is drawn at exactly the same place, the same size and the same angle in the ten cells: only what is described
changes from one frame to the next. Do not draw any floor tile under it.

The detail: a shallow round rune seal carved in the ground. A thin outer ring of pale grey stone, an inner ring of
six small engraved runes, and a round crystal lens set flush in the centre. Magic colour: violet (#8b5cf6) with pale
lilac (#efe5ff) highlights. Nothing stands up from the ground: no pillar, no floating orb, no flame.

Row 1 - DORMANT (no orb on the cell), dim and quiet:
1) Stone ring grey, runes dark violet and unlit, centre lens dark purple with one small lilac facet.
2) One rune (top) lit pale violet, the others dark.
3) The lit rune is now the next one clockwise; the centre lens very slightly lighter.
4) The lit rune moves one more step clockwise.
5) All runes dark again, centre lens dark with its small facet.

Row 2 - CHARGED (an orb is on the cell), bright and lively:
1) All six runes lit bright lilac, centre lens bright violet with a white star-shaped facet.
2) A thin bright lilac ring leaves the lens, a third of the way to the runes; four tiny violet sparks just above.
3) The ring reaches the runes, which turn white; the sparks a little higher, the lens at its brightest.
4) The ring reaches the stone border and thins out; the sparks at their highest and smaller.
5) The ring gone, runes bright lilac, two tiny sparks left, lens bright violet.

Opaque shapes with clean edges: brightness is painted with lighter flat colours, not with glow. No soft glow, no halo,
no blur, no transparency. No character, no scenery, no cast shadow. Wide empty gaps between the cells; nothing touches
or crosses into another cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```
