# Portails de téléportation : tuile animée au sol

Une seule planche, commune aux 10 arènes : `src/assets/tiles/commun/portail.png`.
2 lignes × 5 colonnes : ligne 1 = paire A-B (turquoise), ligne 2 = paire C-D (rose). Les 5 colonnes tournent en boucle.
Le halo lumineux est ajouté par le jeu : l'image ne contient que des formes nettes, sinon le détourage sur fond
magenta bave.

Aucune image à joindre.

```text
Animation sprite sheet for a fantasy tactics board game: 1 small animated ground portal in 2 colours, five animation
frames each, 10 drawings in all. Stylised hand-painted game art: faceted shapes with crisp edges, chunky readable
shapes, gentle highlights, soft light from the upper left.

Layout: a strict grid of 2 rows and 5 columns of equal square cells. Image format: landscape, 5:2. Each row is one
colour; its five columns are the five steps of the same animation, from left to right, and the row plays in a loop,
so frame 5 leads back into frame 1.
Row 1: TURQUOISE portal (main colour #2dd4bf, highlights #ccfbf1, deep tone #0f766e).
Row 2: PINK portal, the same drawing (main colour #f472b6, highlights #fce7f3, deep tone #9d174d).

Camera: the same 3/4 view from above as an isometric game board. The portal lies flat on the ground, about three
quarters as wide as a floor tile; it is round, so it is drawn as a flat ellipse exactly twice as wide as it is tall,
centred in its cell, at exactly the same place, size and angle in the 10 cells. Do not draw any floor tile under it.

The portal: a thin ring of dark rune-carved stone, flush with the ground, with four small crystal studs at the front,
back, left and right. Inside the ring, a deep swirling vortex sinking into the ground: three curved spiral arms of
light coloured bands turning around a dark centre, the centre a small hole of deep colour with one bright speck.
Above the vortex, three tiny diamond-shaped sparks.
The ring and its studs never move. Only the vortex and the sparks change:
1) Spiral arms in their starting position, sparks just above the vortex.
2) Spiral arms turned one fifth of a turn clockwise, sparks a little higher.
3) Spiral arms turned two fifths, the bright speck in the centre at its biggest, sparks higher and smaller.
4) Spiral arms turned three fifths, sparks at their highest and tiny.
5) Spiral arms turned four fifths, three new sparks appear just above the vortex.
Nothing stands up from the ground except the three tiny sparks: no arch, no gate, no pillar, no character.

Opaque shapes with clean edges: brightness is painted with lighter flat colours, not with glow. No soft glow, no halo,
no blur, no transparency, no cast shadow. Wide empty gaps between the cells; nothing touches or crosses into another
cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```
