# Fonds de cadre de faction

Une **matière peinte par faction**, qui sert de fond aux cadres de l'interface du joueur qui la joue. Aujourd'hui :
le cartouche du héros actif dans la barre d'actions (nom, PE, mouvement, PV, armure). La même image pourra habiller
d'autres cadres (infobulle des compétences, cartes d'équipe) sans nouvelle génération.

Ce n'est **pas un décor** (les décors de faction existent déjà dans `src/assets/factions/`) : c'est une plaque, une
matière travaillée par la faction, vue de face, sur laquelle on pose du texte.

## Ce que le jeu fait tout seul

- **Bordure, filet de couleur et coins arrondis** : dessinés en CSS, à la couleur de la faction. L'image n'a donc
  **ni bordure ni cadre peint**, sinon elle serait rognée n'importe où selon la taille du cadre.
- **Assombrissement** : seulement un voile léger (5 % en haut, 30 % en bas). C'est donc l'image qui doit être sombre
  et calme au centre, comme les neuf fonds en place ; une image lumineuse rendrait le texte illisible.
- **Recadrage** : l'image est étirée pour couvrir le cadre (`cover`), centrée. Le cartouche fait environ 270 × 95 px :
  presque toute l'image y tient, mais seuls les grands motifs survivent, les détails fins disparaissent.
- **Repli** : tant qu'une faction n'a pas son fond de cadre, le jeu prend son décor (`src/assets/factions/`).

## Fichiers

Une image par faction, **1536 × 640** (paysage, environ 12:5), sans découpe ni fond à détourer :

`src/assets/ui/cadres/<faction>.webp` (`.png` et `.jpg` sont acceptés), avec pour `<faction>` :
`drakko`, `devian`, `elfe`, `gnome`, `kawap`, `nain`, `nalga`, `scribs`, `necro`.

Il suffit de déposer le fichier : le jeu le prend au rechargement, sans toucher au code.

Conseil : générer d'abord **une seule faction** (les Nécro, par exemple), la déposer et regarder le cartouche en
partie ; j'ajusterai le style commun selon ce que le générateur aura respecté avant de lancer les huit autres.
Joindre un héros de la faction comme **référence de style uniquement** (palette, matières), pas pour le dessiner.

## Style commun

```text
Background plate for a user-interface panel in a fantasy tactics video game: one wide horizontal slab of crafted
material seen straight from the front, flat on, filling the whole image edge to edge. Hand-painted game art style
matching the reference character: soft painted shading, clean chunky shapes, a few bright rim highlights,
light coming from the upper left.
Composition: the middle of the image is calm, darker and almost empty, with only a subtle large-scale texture,
because text and numbers will be written over it. The ornaments are large and simple and are gathered along the left
and right ends and in the four corners, fading toward the center. A soft dark vignette all around.
Low overall contrast, rich but muted colors, one accent color used sparingly as a glow.
It is a surface, not a scene: no horizon, no sky, no landscape, no perspective, no depth.
No characters, no creatures, no faces, no weapons lying on it, no frame, no border, no rounded corners, no banner,
no buttons, no icons, no text, no letters, no numbers, no runes that look like writing, no signature, no watermark.
Aspect ratio 12:5, 1536 x 640.
```

## Une faction par image

Chaque prompt : `[STYLE COMMUN]` suivi du bloc de la faction.

### Drakko : `drakko` (accent `#f97316`)

```text
Material: a slab of black volcanic obsidian plated with overlapping dark red dragon scales at both ends.
Thin cracks of glowing orange lava run in from the corners and die out before the center.
A few embers and a faint heat haze near the edges. Accent glow: molten orange (#f97316).
```

### Dévian : `devian` (accent `#e8f1fa`)

```text
Material: weathered dark grey-blue longship planks, held by iron nails, half covered in frost.
Thick pale ice and hoarfrost creep in from the corners, with a few large angular ice crystals at both ends.
Faint knotwork carved into the wood near the edges, worn smooth. Accent glow: icy white-blue (#e8f1fa).
```

### Elfe : `elfe` (accent `#22c55e`)

```text
Material: ancient mossy grey stone, smooth and dark in the center.
Living roots and curling vines with broad leaves grow in from both ends and from the corners,
with thin veins of golden light inlaid in the stone along them. A few tiny glowing spores. Accent glow: fresh green (#22c55e).
```

### Gnome : `gnome` (accent `#eab308`)

```text
Material: riveted plates of dark oiled steel with a brushed finish in the center.
At both ends, polished brass fittings: large rivets, the arc of two or three cogwheels half sunk into the plate,
and a short copper pipe with a valve. A wisp of steam in one corner. Accent glow: warm brass yellow (#eab308).
```

### Kawap : `kawap` (accent `#9b5cf6`)

```text
Material: dark tanned hide stretched tight and laced with leather cord along both ends, sand-worn.
Large simple painted tribal shapes in ochre and bone white near the ends: concentric circles, a sun, zigzag bands.
A few feathers and bone beads tied in the corners, and a soft violet starry shimmer rising behind them.
Accent glow: cosmic violet (#9b5cf6).
```

### Nain : `nain` (accent `#a16207`)

```text
Material: dark hewn mountain stone, chiseled flat in the center.
Both ends are bound with heavy forged iron bands and square studs, with bold geometric angular knot patterns
hammered into the metal. Thin veins of pale blue mithril ore glint in the stone near the corners.
Accent glow: forge amber (#a16207), with cold blue mithril sparks.
```

### Nalga : `nalga` (accent `#2f8fe0`)

```text
Material: dark waterlogged driftwood planks, slick and deep teal-brown in the center.
Both ends are overgrown with large barnacles, branching coral and broad ribbons of kelp,
with a band of overlapping blue-green fish scales along the corners. A few bubbles and a glowing pearl.
Accent glow: deep sea blue (#2f8fe0).
```

### Scribs : `scribs` (accent `#a78bfa`)

```text
Material: the cover of an old grimoire in dark plum leather, smooth and worn in the center.
Both ends carry gilded corner pieces and a tooled illuminated border of large scrolling leaf shapes,
with a strip of aged parchment showing along one edge and a small amethyst cabochon set in each corner.
Accent glow: soft arcane lilac (#a78bfa).
```

### Nécro : `necro` (accent `#2dd4bf`)

```text
Material: a slab of dark slate from a crypt, cold blue-grey and worn smooth in the center.
Both ends are stacked with large pale bones and a few skulls set into the stone like an ossuary wall,
held by rusted iron bands, with dead moss in the cracks.
A faint spectral teal mist seeps out between the bones and drifts toward the center. Accent glow: ghostly teal (#2dd4bf).
```

## Si le résultat ne convient pas

- **Texte illisible en jeu** : le milieu est trop chargé. Ajouter `the center third of the image is a plain dark
  surface with no ornament at all`.
- **Le générateur dessine un cadre ou un bouton** : ajouter `this is only the material texture, not a UI element`.
- **Motifs invisibles en petit** : ajouter `only five or six very large ornaments, nothing small`.
- **Trop éloigné des héros** : rejoindre l'image du héros et insister sur `same palette and brushwork as the reference`.
