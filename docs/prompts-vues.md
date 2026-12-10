# Quatre vues : tous les prompts, prêts à copier

**Un bloc = une image à générer.** Pour chaque bloc : toucher les liens « Joindre » pour enregistrer les images,
les joindre **dans l'ordre**, puis copier le prompt (bouton de copie en haut à droite du bloc) et le coller tel quel :
il n'y a rien à modifier. M'envoyer ensuite l'image obtenue : je la découpe, je l'installe et je vérifie en jeu.

Le jeu prend chaque image dès qu'elle est installée : on peut avancer dans l'ordre qu'on veut, et s'arrêter n'importe
où. Ordre conseillé : **décors de priorité haute** (§ 1), puis **plateaux** (§ 2), arène par arène.

Réglages du générateur, pour tout : **la plus haute définition proposée** (2K ou 4K). Sinon, passer l'image obtenue
dans une IA d'agrandissement ×2 (bouton « Upscale » du générateur, ou un logiciel comme Upscayl) avant de me
l'envoyer. Le but : rester net jusqu'au zoom 200 %.

Si une image part de travers (mauvaise forme, mauvais angle), la refaire une fois ; si ça recommence, me l'envoyer
quand même : je sais en redresser beaucoup.

## 1. Décors : nouveau style + 4 vues

Chaque planche redessine le décor dans le style et le rendu des héros et des plateaux (4 images à joindre : le
gabarit, le décor, un héros de la faction, le plateau de l'arène ; moins de petits détails, formes plus franches) et le montre
sous les angles qui manquent. Le gabarit vert pose le décor pile sur sa case, sous l'angle du plateau.
« Style seulement » : le décor se ressemble sous tous les angles, seule la vue de face est redessinée.

### 1.1 · Mines de mithril · statue (4 vues, priorité haute)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [statue](../src/assets/tiles/nain/statue.png) · 3) [baldur](../src/assets/heroes/nain/baldur-se.png) · 4) [plateau](../src/assets/tiles/nain/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a dwarf king statue of grey stone with a long braided beard, on a square stone plinth trimmed with gold. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.2 · Mines de mithril · colosse (4 vues, priorité haute)

Joindre : 1) [decor-2x2-vues.png](gabarits/decor-2x2-vues.png) · 2) [colosse](../src/assets/tiles/nain/colosse.png) · 3) [baldur](../src/assets/heroes/nain/baldur-se.png) · 4) [plateau](../src/assets/tiles/nain/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a colossal seated dwarf king statue on a wide square stone throne-plinth trimmed with gold, with a few mithril crystals at its base. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (a square of 2 × 2 floor cells), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.3 · Désert aride · tipi (4 vues, priorité haute)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [tipi](../src/assets/tiles/kawap/tipi.png) · 3) [bawal](../src/assets/heroes/kawap/bawal-se.png) · 4) [plateau](../src/assets/tiles/kawap/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a painted hide tipi with wooden poles crossing at the top and an entrance flap at the front. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.4 · Désert aride · totem (4 vues, priorité haute)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [totem](../src/assets/tiles/kawap/totem.png) · 3) [bawal](../src/assets/heroes/kawap/bawal-se.png) · 4) [plateau](../src/assets/tiles/kawap/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a carved and painted wooden totem pole with spread wings at the top, on a small stone base. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.5 · Clairière des saisons · statue (4 vues, priorité haute)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [statue](../src/assets/tiles/elfe/statue.png) · 3) [elowen](../src/assets/heroes/elfe/elowen-se.png) · 4) [plateau](../src/assets/tiles/elfe/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a white marble statue of an elf archer on a small plinth, wrapped in vines with pink spring blossoms. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.6 · Clairière des saisons · statue-ete (4 vues, priorité haute)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [statue-ete](../src/assets/tiles/elfe/statue-ete.png) · 3) [elowen](../src/assets/heroes/elfe/elowen-se.png) · 4) [plateau](../src/assets/tiles/elfe/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a white marble statue of an elf archer on a small plinth, wrapped in vines with lush green summer leaves. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.7 · Clairière des saisons · statue-automne (4 vues, priorité haute)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [statue-automne](../src/assets/tiles/elfe/statue-automne.png) · 3) [elowen](../src/assets/heroes/elfe/elowen-se.png) · 4) [plateau](../src/assets/tiles/elfe/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a white marble statue of an elf archer on a small plinth, wrapped in vines with red and orange autumn leaves. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.8 · Clairière des saisons · statue-hiver (4 vues, priorité haute)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [statue-hiver](../src/assets/tiles/elfe/statue-hiver.png) · 3) [elowen](../src/assets/heroes/elfe/elowen-se.png) · 4) [plateau](../src/assets/tiles/elfe/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a white marble statue of an elf archer on a small plinth, covered in frost and snow, bare vines. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.9 · Atelier à vapeur · machine (4 vues, priorité haute)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [machine](../src/assets/tiles/gnome/machine.png) · 3) [berim](../src/assets/heroes/gnome/berim-se.png) · 4) [plateau](../src/assets/tiles/gnome/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a brass and copper steam machine with a round boiler, gauges, a glowing firebox and a big cog on one side. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.10 · Atelier à vapeur · tuyaux (4 vues, priorité haute)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [tuyaux](../src/assets/tiles/gnome/tuyaux.png) · 3) [berim](../src/assets/heroes/gnome/berim-se.png) · 4) [plateau](../src/assets/tiles/gnome/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a cluster of copper steam pipes lying on the ground with valves, a handwheel, a pressure gauge and a small puff of steam. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.11 · Aire des augures · menhir (4 vues, priorité haute)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [menhir](../src/assets/tiles/scribs/menhir.png) · 3) [koav](../src/assets/heroes/scribs/koav-se.png) · 4) [plateau](../src/assets/tiles/scribs/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a standing stone carved with a golden eagle glyph, a red cloth band wrapped around it. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.12 · Ossuaire des âmes · mausolee (4 vues, priorité haute)

Joindre : 1) [decor-2x2-vues.png](gabarits/decor-2x2-vues.png) · 2) [mausolee](../src/assets/tiles/necro/mausolee.png) · 3) [alfred](../src/assets/heroes/necro/alfred-se.png) · 4) [plateau](../src/assets/tiles/necro/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a small gothic stone mausoleum with a purple slate roof, little spires and a glowing cyan doorway. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (a square of 2 × 2 floor cells), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.13 · Ruche d'ambre · obelisque (4 vues, priorité haute)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [obelisque](../src/assets/tiles/hexapoda/obelisque.png) · 3) [akito](../src/assets/heroes/hexapoda/akito-se.png) · 4) [plateau](../src/assets/tiles/hexapoda/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a sandstone obelisk carved with an insect emblem, amber resin dripping down its sides. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.14 · Ruche d'ambre · ruche (4 vues, priorité haute)

Joindre : 1) [decor-2x2-vues.png](gabarits/decor-2x2-vues.png) · 2) [ruche](../src/assets/tiles/hexapoda/ruche.png) · 3) [akito](../src/assets/heroes/hexapoda/akito-se.png) · 4) [plateau](../src/assets/tiles/hexapoda/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a large clay beehive shaped like a small Japanese pagoda, with honeycomb windows glowing amber. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (a square of 2 × 2 floor cells), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.15 · Atelier à vapeur · poteau (4 vues, priorité moyenne)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [poteau](../src/assets/tiles/gnome/poteau.png) · 3) [berim](../src/assets/heroes/gnome/berim-se.png) · 4) [plateau](../src/assets/tiles/gnome/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a brass street lamp post with a glowing lantern on top and a small cog and valve on the pole. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.16 · Marécage des profondeurs · souche (4 vues, priorité moyenne)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [souche](../src/assets/tiles/nalga/souche.png) · 3) [aata](../src/assets/heroes/nalga/aata-se.png) · 4) [plateau](../src/assets/tiles/nalga/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a mossy rotten tree stump covered in seaweed, shells and small purple corals. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.17 · Mines de mithril · gisement (style seulement, priorité style)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [gisement](../src/assets/tiles/nain/gisement.png) · 3) [baldur](../src/assets/heroes/nain/baldur-se.png) · 4) [plateau](../src/assets/tiles/nain/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a mithril deposit: a heap of brown rocks with a few tall pale blue crystals. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view only: the object faces the viewer, as in the second attached image, redrawn in the style below;
2), 3) and 4): leave these columns EMPTY, nothing painted.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.18 · Aire des augures · nid (style seulement, priorité style)

Joindre : 1) [decor-2x2-vues.png](gabarits/decor-2x2-vues.png) · 2) [nid](../src/assets/tiles/scribs/nid.png) · 3) [koav](../src/assets/heroes/scribs/koav-se.png) · 4) [plateau](../src/assets/tiles/scribs/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a huge round nest of twigs and red cloth strips holding a golden egg. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (a square of 2 × 2 floor cells), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view only: the object faces the viewer, as in the second attached image, redrawn in the style below;
2), 3) and 4): leave these columns EMPTY, nothing painted.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.19 · Mines de mithril · decor-chariot (4 vues, priorité basse)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [decor-chariot](../src/assets/tiles/nain/decor-chariot.png) · 3) [baldur](../src/assets/heroes/nain/baldur-se.png) · 4) [plateau](../src/assets/tiles/nain/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a small wooden mine cart tipped over, spilling gold ore. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.20 · Mines de mithril · decor-outils (4 vues, priorité basse)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [decor-outils](../src/assets/tiles/nain/decor-outils.png) · 3) [baldur](../src/assets/heroes/nain/baldur-se.png) · 4) [plateau](../src/assets/tiles/nain/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a pickaxe and a shovel leaning against a rock next to a small lantern. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.21 · Désert aride · decor-squelette (4 vues, priorité basse)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [decor-squelette](../src/assets/tiles/kawap/decor-squelette.png) · 3) [bawal](../src/assets/heroes/kawap/bawal-se.png) · 4) [plateau](../src/assets/tiles/kawap/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a bleached bull skull with long curved horns lying on the sand. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.22 · Terres de lave · decor-os (4 vues, priorité basse)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [decor-os](../src/assets/tiles/drakko/decor-os.png) · 3) [brakkar](../src/assets/heroes/drakko/brakkar-se.png) · 4) [plateau](../src/assets/tiles/drakko/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: the curved ribs of a giant skeleton half buried in the ground. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.23 · Aire des augures · ossements (4 vues, priorité basse)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [ossements](../src/assets/tiles/scribs/ossements.png) · 3) [koav](../src/assets/heroes/scribs/koav-se.png) · 4) [plateau](../src/assets/tiles/scribs/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a pile of bones, a bird skull and a few feathers. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.24 · Aire des augures · decor-crane (4 vues, priorité basse)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [decor-crane](../src/assets/tiles/scribs/decor-crane.png) · 3) [koav](../src/assets/heroes/scribs/koav-se.png) · 4) [plateau](../src/assets/tiles/scribs/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a large bird skull lying on the ground. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

### 1.25 · Ruche d'ambre · decor-mue (4 vues, priorité basse)

Joindre : 1) [decor-1x1-vues.png](gabarits/decor-1x1-vues.png) · 2) [decor-mue](../src/assets/tiles/hexapoda/decor-mue.png) · 3) [akito](../src/assets/heroes/hexapoda/akito-se.png) · 4) [plateau](../src/assets/tiles/hexapoda/plateau.webp)

```text
Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: a shed insect exoskeleton lying on the sand. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground (one floor cell), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned.

Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board.

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size.
```

Pas de planche pour les décors ronds (rochers, buissons, coraux, glaçons…) : ils se ressemblent sous tous les
angles. Les décors posés à plat (rune et épave du Lac givré, pics des Terres de lave) attendent leur tour.

## 2. Plateaux : vues 90, 180 et 270

Pour chaque plateau, trois images : la vue tournée d'un quart de tour à droite (90), la vue opposée (180), la vue
tournée d'un quart de tour à gauche (270). Joindre le **gabarit de la vue**, puis le **plateau actuel**.

### Mines de mithril · plateau

#### 2.1 · Mines de mithril · plateau, vue 90

Joindre : 1) [plateau-nain-90.png](gabarits/plateau-nain-90.png) · 2) [plateau](../src/assets/tiles/nain/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the great hexagonal hall of a dwarven mithril mine: a floor of packed brown mine rock with gold flecks and a flat gold octagonal dais in the middle, a low wall of cut stone banded with gold and lanterns all around, mine-cart rails, crates, picks and blue mithril crystals between the floor and the wall; below, a wedge of rock veined with glowing mithril, wooden beams and a hanging mine cart), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.2 · Mines de mithril · plateau, vue 180

Joindre : 1) [plateau-nain-180.png](gabarits/plateau-nain-180.png) · 2) [plateau](../src/assets/tiles/nain/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the great hexagonal hall of a dwarven mithril mine: a floor of packed brown mine rock with gold flecks and a flat gold octagonal dais in the middle, a low wall of cut stone banded with gold and lanterns all around, mine-cart rails, crates, picks and blue mithril crystals between the floor and the wall; below, a wedge of rock veined with glowing mithril, wooden beams and a hanging mine cart), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.3 · Mines de mithril · plateau, vue 270

Joindre : 1) [plateau-nain-270.png](gabarits/plateau-nain-270.png) · 2) [plateau](../src/assets/tiles/nain/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the great hexagonal hall of a dwarven mithril mine: a floor of packed brown mine rock with gold flecks and a flat gold octagonal dais in the middle, a low wall of cut stone banded with gold and lanterns all around, mine-cart rails, crates, picks and blue mithril crystals between the floor and the wall; below, a wedge of rock veined with glowing mithril, wooden beams and a hanging mine cart), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Désert aride · plateau

#### 2.4 · Désert aride · plateau, vue 90

Joindre : 1) [plateau-kawap-90-extension-sol.png](gabarits/plateau-kawap-90-extension-sol.png) · 2) [plateau](../src/assets/tiles/kawap/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (a sun-baked desert mesa: a flat floor of orange sandstone slabs with a red sun emblem in the middle, red rock cliffs and arches with painted hands around it, small cacti, tipis and a distant desert; below, layered orange sandstone cliffs), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.5 · Désert aride · plateau, vue 180

Joindre : 1) [plateau-kawap-180-extension-sol.png](gabarits/plateau-kawap-180-extension-sol.png) · 2) [plateau](../src/assets/tiles/kawap/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (a sun-baked desert mesa: a flat floor of orange sandstone slabs with a red sun emblem in the middle, red rock cliffs and arches with painted hands around it, small cacti, tipis and a distant desert; below, layered orange sandstone cliffs), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.6 · Désert aride · plateau, vue 270

Joindre : 1) [plateau-kawap-270-extension-sol.png](gabarits/plateau-kawap-270-extension-sol.png) · 2) [plateau](../src/assets/tiles/kawap/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (a sun-baked desert mesa: a flat floor of orange sandstone slabs with a red sun emblem in the middle, red rock cliffs and arches with painted hands around it, small cacti, tipis and a distant desert; below, layered orange sandstone cliffs), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Lac givré · plateau

#### 2.7 · Lac givré · plateau, vue 90

Joindre : 1) [plateau-devian-90-extension.png](gabarits/plateau-devian-90-extension.png) · 2) [plateau](../src/assets/tiles/devian/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. The playing grid is completely EMPTY: one single continuous sheet of clear blue ice with soft cracks and light
   reflections, and absolutely nothing on it: no rune stones, no boat, no ice blocks, no snow mounds, no rocks, no
   bubble holes, no orange or coloured patches, no runes, no dais, no props of any kind, even if the second image
   shows some. Ignore the coloured cells of the guide: paint them as the same plain ice.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (a frozen lake of the northern giants: a floor of clear blue ice, a rim of snowy ice blocks, a rune gate carved in an ice mountain, ice crystals; below, a mass of blue ice with long icicles), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous, perfectly plain ice sheet from edge to edge: no tiles,
no square pattern, no grid lines (the game draws its own grid on top), no flat details, evenly lit, no characters.
No colour of the guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.8 · Lac givré · plateau, vue 180

Joindre : 1) [plateau-devian-180-extension.png](gabarits/plateau-devian-180-extension.png) · 2) [plateau](../src/assets/tiles/devian/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. The playing grid is completely EMPTY: one single continuous sheet of clear blue ice with soft cracks and light
   reflections, and absolutely nothing on it: no rune stones, no boat, no ice blocks, no snow mounds, no rocks, no
   bubble holes, no orange or coloured patches, no runes, no dais, no props of any kind, even if the second image
   shows some. Ignore the coloured cells of the guide: paint them as the same plain ice.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (a frozen lake of the northern giants: a floor of clear blue ice, a rim of snowy ice blocks, a rune gate carved in an ice mountain, ice crystals; below, a mass of blue ice with long icicles), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous, perfectly plain ice sheet from edge to edge: no tiles,
no square pattern, no grid lines (the game draws its own grid on top), no flat details, evenly lit, no characters.
No colour of the guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.9 · Lac givré · plateau, vue 270

Joindre : 1) [plateau-devian-270-extension.png](gabarits/plateau-devian-270-extension.png) · 2) [plateau](../src/assets/tiles/devian/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. The playing grid is completely EMPTY: one single continuous sheet of clear blue ice with soft cracks and light
   reflections, and absolutely nothing on it: no rune stones, no boat, no ice blocks, no snow mounds, no rocks, no
   bubble holes, no orange or coloured patches, no runes, no dais, no props of any kind, even if the second image
   shows some. Ignore the coloured cells of the guide: paint them as the same plain ice.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (a frozen lake of the northern giants: a floor of clear blue ice, a rim of snowy ice blocks, a rune gate carved in an ice mountain, ice crystals; below, a mass of blue ice with long icicles), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous, perfectly plain ice sheet from edge to edge: no tiles,
no square pattern, no grid lines (the game draws its own grid on top), no flat details, evenly lit, no characters.
No colour of the guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Clairière des saisons · plateau

#### 2.10 · Clairière des saisons · plateau, vue 90

Joindre : 1) [plateau-elfe-90-extension-sol.png](gabarits/plateau-elfe-90-extension-sol.png) · 2) [plateau](../src/assets/tiles/elfe/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the glade of the ancients in SPRING: a flat floor of fresh green grass with a few pale stones, a white marble colonnade of arches, great trees with twisted pale roots and pink blossoms; below, a cliff of pale stone wrapped in roots with small waterfalls), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.11 · Clairière des saisons · plateau, vue 180

Joindre : 1) [plateau-elfe-180-extension-sol.png](gabarits/plateau-elfe-180-extension-sol.png) · 2) [plateau](../src/assets/tiles/elfe/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the glade of the ancients in SPRING: a flat floor of fresh green grass with a few pale stones, a white marble colonnade of arches, great trees with twisted pale roots and pink blossoms; below, a cliff of pale stone wrapped in roots with small waterfalls), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.12 · Clairière des saisons · plateau, vue 270

Joindre : 1) [plateau-elfe-270-extension-sol.png](gabarits/plateau-elfe-270-extension-sol.png) · 2) [plateau](../src/assets/tiles/elfe/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the glade of the ancients in SPRING: a flat floor of fresh green grass with a few pale stones, a white marble colonnade of arches, great trees with twisted pale roots and pink blossoms; below, a cliff of pale stone wrapped in roots with small waterfalls), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Clairière des saisons · plateau-ete

#### 2.13 · Clairière des saisons · plateau-ete, vue 90

Joindre : 1) [plateau-elfe-90-extension-sol.png](gabarits/plateau-elfe-90-extension-sol.png) · 2) [plateau-ete](../src/assets/tiles/elfe/plateau-ete.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the glade of the ancients in SUMMER: a flat floor of golden summer grass, a white marble colonnade of arches, great trees with twisted pale roots and lush green leaves; below, a cliff of pale stone wrapped in roots with small waterfalls), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.14 · Clairière des saisons · plateau-ete, vue 180

Joindre : 1) [plateau-elfe-180-extension-sol.png](gabarits/plateau-elfe-180-extension-sol.png) · 2) [plateau-ete](../src/assets/tiles/elfe/plateau-ete.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the glade of the ancients in SUMMER: a flat floor of golden summer grass, a white marble colonnade of arches, great trees with twisted pale roots and lush green leaves; below, a cliff of pale stone wrapped in roots with small waterfalls), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.15 · Clairière des saisons · plateau-ete, vue 270

Joindre : 1) [plateau-elfe-270-extension-sol.png](gabarits/plateau-elfe-270-extension-sol.png) · 2) [plateau-ete](../src/assets/tiles/elfe/plateau-ete.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the glade of the ancients in SUMMER: a flat floor of golden summer grass, a white marble colonnade of arches, great trees with twisted pale roots and lush green leaves; below, a cliff of pale stone wrapped in roots with small waterfalls), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Clairière des saisons · plateau-automne

#### 2.16 · Clairière des saisons · plateau-automne, vue 90

Joindre : 1) [plateau-elfe-90-extension-sol.png](gabarits/plateau-elfe-90-extension-sol.png) · 2) [plateau-automne](../src/assets/tiles/elfe/plateau-automne.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the glade of the ancients in AUTUMN: a flat floor of grass covered in red and orange leaves, a white marble colonnade of arches, great trees with twisted pale roots and red-orange foliage; below, a cliff of pale stone wrapped in roots with small waterfalls), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.17 · Clairière des saisons · plateau-automne, vue 180

Joindre : 1) [plateau-elfe-180-extension-sol.png](gabarits/plateau-elfe-180-extension-sol.png) · 2) [plateau-automne](../src/assets/tiles/elfe/plateau-automne.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the glade of the ancients in AUTUMN: a flat floor of grass covered in red and orange leaves, a white marble colonnade of arches, great trees with twisted pale roots and red-orange foliage; below, a cliff of pale stone wrapped in roots with small waterfalls), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.18 · Clairière des saisons · plateau-automne, vue 270

Joindre : 1) [plateau-elfe-270-extension-sol.png](gabarits/plateau-elfe-270-extension-sol.png) · 2) [plateau-automne](../src/assets/tiles/elfe/plateau-automne.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the glade of the ancients in AUTUMN: a flat floor of grass covered in red and orange leaves, a white marble colonnade of arches, great trees with twisted pale roots and red-orange foliage; below, a cliff of pale stone wrapped in roots with small waterfalls), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Clairière des saisons · plateau-hiver

#### 2.19 · Clairière des saisons · plateau-hiver, vue 90

Joindre : 1) [plateau-elfe-90-extension-sol.png](gabarits/plateau-elfe-90-extension-sol.png) · 2) [plateau-hiver](../src/assets/tiles/elfe/plateau-hiver.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the glade of the ancients in WINTER: a flat floor of snow and frost, a white marble colonnade of arches, great bare frosted trees with twisted pale roots; below, a cliff of pale stone wrapped in roots with frozen waterfalls), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.20 · Clairière des saisons · plateau-hiver, vue 180

Joindre : 1) [plateau-elfe-180-extension-sol.png](gabarits/plateau-elfe-180-extension-sol.png) · 2) [plateau-hiver](../src/assets/tiles/elfe/plateau-hiver.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the glade of the ancients in WINTER: a flat floor of snow and frost, a white marble colonnade of arches, great bare frosted trees with twisted pale roots; below, a cliff of pale stone wrapped in roots with frozen waterfalls), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.21 · Clairière des saisons · plateau-hiver, vue 270

Joindre : 1) [plateau-elfe-270-extension-sol.png](gabarits/plateau-elfe-270-extension-sol.png) · 2) [plateau-hiver](../src/assets/tiles/elfe/plateau-hiver.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the glade of the ancients in WINTER: a flat floor of snow and frost, a white marble colonnade of arches, great bare frosted trees with twisted pale roots; below, a cliff of pale stone wrapped in roots with frozen waterfalls), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Atelier à vapeur · plateau

#### 2.22 · Atelier à vapeur · plateau, vue 90

Joindre : 1) [atelier-etage-0-90.png](gabarits/atelier-etage-0-90.png) · 2) [plateau](../src/assets/tiles/gnome/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (floor 0 of the gnome steam workshop tower, the boiler room: a deck of wooden planks and dark metal plates with round steam vents, brass railings; below, a block of riveted red iron girders with glowing furnace windows, gauges and copper pipes), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.23 · Atelier à vapeur · plateau, vue 180

Joindre : 1) [atelier-etage-0-180.png](gabarits/atelier-etage-0-180.png) · 2) [plateau](../src/assets/tiles/gnome/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (floor 0 of the gnome steam workshop tower, the boiler room: a deck of wooden planks and dark metal plates with round steam vents, brass railings; below, a block of riveted red iron girders with glowing furnace windows, gauges and copper pipes), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.24 · Atelier à vapeur · plateau, vue 270

Joindre : 1) [atelier-etage-0-270.png](gabarits/atelier-etage-0-270.png) · 2) [plateau](../src/assets/tiles/gnome/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (floor 0 of the gnome steam workshop tower, the boiler room: a deck of wooden planks and dark metal plates with round steam vents, brass railings; below, a block of riveted red iron girders with glowing furnace windows, gauges and copper pipes), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Atelier à vapeur · plateau-etage-1

#### 2.25 · Atelier à vapeur · plateau-etage-1, vue 90

Joindre : 1) [atelier-etage-1-90.png](gabarits/atelier-etage-1-90.png) · 2) [plateau-etage-1](../src/assets/tiles/gnome/plateau-etage-1.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (floor 1 of the gnome steam workshop tower, the workshop: a deck of wooden planks (each walkable cell a clear wooden slab, grey metal only on the narrow border), brass railings; below, a block of riveted red iron girders opening onto arched workshops with workbenches, tools and cogs), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.26 · Atelier à vapeur · plateau-etage-1, vue 180

Joindre : 1) [atelier-etage-1-180.png](gabarits/atelier-etage-1-180.png) · 2) [plateau-etage-1](../src/assets/tiles/gnome/plateau-etage-1.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (floor 1 of the gnome steam workshop tower, the workshop: a deck of wooden planks (each walkable cell a clear wooden slab, grey metal only on the narrow border), brass railings; below, a block of riveted red iron girders opening onto arched workshops with workbenches, tools and cogs), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.27 · Atelier à vapeur · plateau-etage-1, vue 270

Joindre : 1) [atelier-etage-1-270.png](gabarits/atelier-etage-1-270.png) · 2) [plateau-etage-1](../src/assets/tiles/gnome/plateau-etage-1.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (floor 1 of the gnome steam workshop tower, the workshop: a deck of wooden planks (each walkable cell a clear wooden slab, grey metal only on the narrow border), brass railings; below, a block of riveted red iron girders opening onto arched workshops with workbenches, tools and cogs), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Atelier à vapeur · plateau-etage-2

#### 2.28 · Atelier à vapeur · plateau-etage-2, vue 90

Joindre : 1) [atelier-etage-2-90.png](gabarits/atelier-etage-2-90.png) · 2) [plateau-etage-2](../src/assets/tiles/gnome/plateau-etage-2.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (floor 2 of the gnome steam workshop tower, the warehouse: a deck of wooden planks (each walkable cell a clear wooden slab, grey metal only on the narrow border), brass railings; below, a block of riveted red iron girders opening onto shelves of crates, sacks and barrels), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.29 · Atelier à vapeur · plateau-etage-2, vue 180

Joindre : 1) [atelier-etage-2-180.png](gabarits/atelier-etage-2-180.png) · 2) [plateau-etage-2](../src/assets/tiles/gnome/plateau-etage-2.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (floor 2 of the gnome steam workshop tower, the warehouse: a deck of wooden planks (each walkable cell a clear wooden slab, grey metal only on the narrow border), brass railings; below, a block of riveted red iron girders opening onto shelves of crates, sacks and barrels), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.30 · Atelier à vapeur · plateau-etage-2, vue 270

Joindre : 1) [atelier-etage-2-270.png](gabarits/atelier-etage-2-270.png) · 2) [plateau-etage-2](../src/assets/tiles/gnome/plateau-etage-2.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (floor 2 of the gnome steam workshop tower, the warehouse: a deck of wooden planks (each walkable cell a clear wooden slab, grey metal only on the narrow border), brass railings; below, a block of riveted red iron girders opening onto shelves of crates, sacks and barrels), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Atelier à vapeur · plateau-etage-3

#### 2.31 · Atelier à vapeur · plateau-etage-3, vue 90

Joindre : 1) [atelier-etage-3-90.png](gabarits/atelier-etage-3-90.png) · 2) [plateau-etage-3](../src/assets/tiles/gnome/plateau-etage-3.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the roof of the gnome steam workshop tower: a deck of dark metal plates and wooden planks with round vents, ornate brass railings with small red flags; below, the thin deck edge on top of a tall tower of red iron girders), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.32 · Atelier à vapeur · plateau-etage-3, vue 180

Joindre : 1) [atelier-etage-3-180.png](gabarits/atelier-etage-3-180.png) · 2) [plateau-etage-3](../src/assets/tiles/gnome/plateau-etage-3.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the roof of the gnome steam workshop tower: a deck of dark metal plates and wooden planks with round vents, ornate brass railings with small red flags; below, the thin deck edge on top of a tall tower of red iron girders), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.33 · Atelier à vapeur · plateau-etage-3, vue 270

Joindre : 1) [atelier-etage-3-270.png](gabarits/atelier-etage-3-270.png) · 2) [plateau-etage-3](../src/assets/tiles/gnome/plateau-etage-3.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the roof of the gnome steam workshop tower: a deck of dark metal plates and wooden planks with round vents, ornate brass railings with small red flags; below, the thin deck edge on top of a tall tower of red iron girders), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Terres de lave · plateau

#### 2.34 · Terres de lave · plateau, vue 90

Joindre : 1) [plateau-drakko-90-sol.png](gabarits/plateau-drakko-90-sol.png) · 2) [plateau](../src/assets/tiles/drakko/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the lava lands of the dragon folk: floating platforms of dark red riveted metal and basalt joined by narrow bridges, glowing orange lava cracks and small molten pits; below, short blocks of dark rock dripping lava), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.35 · Terres de lave · plateau, vue 180

Joindre : 1) [plateau-drakko-180-sol.png](gabarits/plateau-drakko-180-sol.png) · 2) [plateau](../src/assets/tiles/drakko/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the lava lands of the dragon folk: floating platforms of dark red riveted metal and basalt joined by narrow bridges, glowing orange lava cracks and small molten pits; below, short blocks of dark rock dripping lava), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.36 · Terres de lave · plateau, vue 270

Joindre : 1) [plateau-drakko-270-sol.png](gabarits/plateau-drakko-270-sol.png) · 2) [plateau](../src/assets/tiles/drakko/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the lava lands of the dragon folk: floating platforms of dark red riveted metal and basalt joined by narrow bridges, glowing orange lava cracks and small molten pits; below, short blocks of dark rock dripping lava), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Marécage des profondeurs · plateau

#### 2.37 · Marécage des profondeurs · plateau, vue 90

Joindre : 1) [plateau-nalga-90-sans-socle.png](gabarits/plateau-nalga-90-sans-socle.png) · 2) [plateau](../src/assets/tiles/nalga/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the surface of a deep swamp: a flat floor of mossy marsh ground with puddles, lily pads, reeds and small stones; below, a translucent block of green-blue water seen from the side, with fish, seaweed and corals), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.38 · Marécage des profondeurs · plateau, vue 180

Joindre : 1) [plateau-nalga-180-sans-socle.png](gabarits/plateau-nalga-180-sans-socle.png) · 2) [plateau](../src/assets/tiles/nalga/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the surface of a deep swamp: a flat floor of mossy marsh ground with puddles, lily pads, reeds and small stones; below, a translucent block of green-blue water seen from the side, with fish, seaweed and corals), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.39 · Marécage des profondeurs · plateau, vue 270

Joindre : 1) [plateau-nalga-270-sans-socle.png](gabarits/plateau-nalga-270-sans-socle.png) · 2) [plateau](../src/assets/tiles/nalga/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the surface of a deep swamp: a flat floor of mossy marsh ground with puddles, lily pads, reeds and small stones; below, a translucent block of green-blue water seen from the side, with fish, seaweed and corals), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Marécage des profondeurs · plateau-bas

#### 2.40 · Marécage des profondeurs · plateau-bas, vue 90

Joindre : 1) [plateau-nalga-90-sans-socle.png](gabarits/plateau-nalga-90-sans-socle.png) · 2) [plateau-bas](../src/assets/tiles/nalga/plateau-bas.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the underwater lower level of a deep swamp: a flat floor of teal water with soft light ripples, rings of dark stones and purple sea anemones; no mass below, only the flat layer), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.41 · Marécage des profondeurs · plateau-bas, vue 180

Joindre : 1) [plateau-nalga-180-sans-socle.png](gabarits/plateau-nalga-180-sans-socle.png) · 2) [plateau-bas](../src/assets/tiles/nalga/plateau-bas.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the underwater lower level of a deep swamp: a flat floor of teal water with soft light ripples, rings of dark stones and purple sea anemones; no mass below, only the flat layer), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.42 · Marécage des profondeurs · plateau-bas, vue 270

Joindre : 1) [plateau-nalga-270-sans-socle.png](gabarits/plateau-nalga-270-sans-socle.png) · 2) [plateau-bas](../src/assets/tiles/nalga/plateau-bas.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the underwater lower level of a deep swamp: a flat floor of teal water with soft light ripples, rings of dark stones and purple sea anemones; no mass below, only the flat layer), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Aire des augures · plateau

#### 2.43 · Aire des augures · plateau, vue 90

Joindre : 1) [plateau-scribs-90-ebauche.png](gabarits/plateau-scribs-90-ebauche.png) · 2) [plateau](../src/assets/tiles/scribs/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the eyrie of the augurs high in the sky: flat platforms of sand-coloured stone with carved rune circles, joined by wooden rope bridges hung with red cloth, feathers here and there; below each platform a short floating rock with little clouds), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.44 · Aire des augures · plateau, vue 180

Joindre : 1) [plateau-scribs-180-ebauche.png](gabarits/plateau-scribs-180-ebauche.png) · 2) [plateau](../src/assets/tiles/scribs/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the eyrie of the augurs high in the sky: flat platforms of sand-coloured stone with carved rune circles, joined by wooden rope bridges hung with red cloth, feathers here and there; below each platform a short floating rock with little clouds), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.45 · Aire des augures · plateau, vue 270

Joindre : 1) [plateau-scribs-270-ebauche.png](gabarits/plateau-scribs-270-ebauche.png) · 2) [plateau](../src/assets/tiles/scribs/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the eyrie of the augurs high in the sky: flat platforms of sand-coloured stone with carved rune circles, joined by wooden rope bridges hung with red cloth, feathers here and there; below each platform a short floating rock with little clouds), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Ossuaire des âmes · plateau

#### 2.46 · Ossuaire des âmes · plateau, vue 90

Joindre : 1) [plateau-necro-90-extension.png](gabarits/plateau-necro-90-extension.png) · 2) [plateau](../src/assets/tiles/necro/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the ossuary of souls: a floor of dark slate with scattered bones and glowing cyan runes, a gothic crypt chapel with a glowing cyan window, gravestones and iron railings around; below, dark stone walls set with skulls and glowing cyan falls), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.47 · Ossuaire des âmes · plateau, vue 180

Joindre : 1) [plateau-necro-180-extension.png](gabarits/plateau-necro-180-extension.png) · 2) [plateau](../src/assets/tiles/necro/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the ossuary of souls: a floor of dark slate with scattered bones and glowing cyan runes, a gothic crypt chapel with a glowing cyan window, gravestones and iron railings around; below, dark stone walls set with skulls and glowing cyan falls), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.48 · Ossuaire des âmes · plateau, vue 270

Joindre : 1) [plateau-necro-270-extension.png](gabarits/plateau-necro-270-extension.png) · 2) [plateau](../src/assets/tiles/necro/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the ossuary of souls: a floor of dark slate with scattered bones and glowing cyan runes, a gothic crypt chapel with a glowing cyan window, gravestones and iron railings around; below, dark stone walls set with skulls and glowing cyan falls), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

### Ruche d'ambre · plateau

#### 2.49 · Ruche d'ambre · plateau, vue 90

Joindre : 1) [plateau-hexapoda-90.png](gabarits/plateau-hexapoda-90.png) · 2) [plateau](../src/assets/tiles/hexapoda/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the RIGHT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the amber hive of the insect samurai: a hexagonal arena with a floor of fine golden sand, honeycomb motifs and pools of amber resin, a low rim of sandstone blocks; below, an insect hotel of clay, wood and hollow stems, rope and paper lanterns, amber resin dripping), seen after the camera
walked a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.50 · Ruche d'ambre · plateau, vue 180

Joindre : 1) [plateau-hexapoda-180.png](gabarits/plateau-hexapoda-180.png) · 2) [plateau](../src/assets/tiles/hexapoda/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now behind the viewer, out of the picture: leave it out entirely. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the amber hive of the insect samurai: a hexagonal arena with a floor of fine golden sand, honeycomb motifs and pools of amber resin, a low rim of sandstone blocks; below, an insect hotel of clay, wood and hollow stems, rope and paper lanterns, amber resin dripping), seen after the camera
walked half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

#### 2.51 · Ruche d'ambre · plateau, vue 270

Joindre : 1) [plateau-hexapoda-270.png](gabarits/plateau-hexapoda-270.png) · 2) [plateau](../src/assets/tiles/hexapoda/plateau.webp)

```text
STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. NOTHING stands on the playing grid: no rune stones, no statues, no ice blocks, no rocks, no boats, no snow
   mounds, no crates, no props of any kind, even if the second image shows some. The game places those itself.
   Only flat ground details are allowed, on the coloured cells of the guide.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now on the LEFT corner of the island, kept low so it never hides the playing grid. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image (the amber hive of the insect samurai: a hexagonal arena with a floor of fine golden sand, honeycomb motifs and pools of amber resin, a low rim of sandstone blocks; below, an insect hotel of clay, wood and hollow stems, rope and paper lanterns, amber resin dripping), seen after the camera
walked a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame.
```

## 3. Pour moi : installation

- Décor : `python3 scripts/vues-sheet.py --face <planche> <arène> <image>` (écrit `<image>-90/-180/-270.png` et
  remplace la vue de face, l'ancienne archivée dans `docs/archives/decors/`).
- Plateau : `python3 scripts/plateau-sheet.py --vue=<90|180|270> [--nom=<plateau-ete|plateau-bas|plateau-etage-2…>]
  [--x1] <image> <arène>` ; si le sol ne tombe pas pile sur la grille : `scripts/croix-coins.py` puis
  `scripts/croix-redresse.py`.
- Gabarits : `node scripts/plateau-gabarit.mjs <options> --vue=<angle> <arène>`, `node scripts/atelier-maquette.mjs
  <étage> <angle>`, `node scripts/decor-gabarit.mjs [--taille=2]`. Régénérer ce document :
  `python3 scripts/prompts-vues.py`.
- Le jeu : une image `<nom>-<angle>` est prise dès qu'elle existe ; un côté de décor manquant (90 ou 270) est le
  côté opposé en miroir ; sinon, l'image de face (et pour un plateau, le sol de face tourné).
