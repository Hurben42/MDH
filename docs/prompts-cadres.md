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

Les Scribs ne sont plus des scribes de bibliothèque : ce sont des **chamanes à crâne d'oiseau** de l'Aire des augures
(sommet sacré au-dessus des nuages, aigles, nids, pierres levées, runes vertes griffonnées).

Premier essai (8 décembre, `scribs.png`, 1600 × 511) : le générateur a peint **une plaque détourée** (bords de pierre
irréguliers, poteaux qui dépassent, nuages sous la plaque) **sur un fond noir**, au format 3:1. En jeu, le fond noir et
les découpes laissent du vide dans le cadre. D'où les règles strictes en tête du prompt : la matière doit remplir
l'image jusqu'aux quatre bords, sans contour.

```text
STRICT RULES (most important): the stone fills the ENTIRE image, every pixel, right up to all four edges and corners.
It is NOT an object, NOT a plaque, NOT a sign, NOT a cut-out shape: there is no outline, no silhouette, no broken or
irregular edge, no background around it, nothing black or empty anywhere, no clouds or mist outside it. Imagine a
close-up photo cropped INSIDE a big flat stone wall: the stone simply continues beyond the image borders on all sides.
The ornaments are carved or painted ON the stone surface and cut by the image edges; nothing sticks out.
Exactly 1536 x 640 pixels (12:5).

Material: a flat wall of warm ochre sandstone from a sacred mountain top, weathered and smooth, darker, calm and almost
empty in the center. At both ends, in low relief on the stone: the spread wing of a great eagle carved in the rock,
its feathers fanning toward the corners, crossed dark wooden poles wrapped in rope and dark red cloth lying flat
against the stone, bunches of white, brown and black eagle feathers and a small bleached bird skull tied to them.
Thin scribbled glyphs, like a child's scrawl, are scratched into the stone near the corners and glow acid green,
fading out before the center. Soft dark vignette all around, inside the stone.
Accent glow: acid green (#a3e635), used sparingly in the glyphs only.
```

### Nécro : `necro` (accent `#2dd4bf`)

```text
Material: a slab of dark slate from a crypt, cold blue-grey and worn smooth in the center.
Both ends are stacked with large pale bones and a few skulls set into the stone like an ossuary wall,
held by rusted iron bands, with dead moss in the cracks.
A faint spectral teal mist seeps out between the bones and drifts toward the center. Accent glow: ghostly teal (#2dd4bf).
```

### Hexapoda : `hexapoda` (accent `#f59e0b`)

Faction arrivée après la première série : son fond manquait (le jeu prenait son décor à la place). Même règle stricte
que les Scribs : la matière remplit toute l'image, sans plaque détourée.

```text
STRICT RULES (most important): the material fills the ENTIRE image, every pixel, right up to all four edges and
corners. It is NOT an object, NOT a plaque, NOT a cut-out shape: no outline, no silhouette, no background around it,
nothing black or empty anywhere. The ornaments are part of the surface and cut by the image edges; nothing sticks out.
Exactly 1536 x 640 pixels (12:5).

Material: lacquered red-black samurai wood panels, deep and calm in the center, with a faint hexagonal honeycomb
pattern barely visible in the lacquer. At both ends, large overlapping plates of dark insect chitin with a polished
amber sheen, edged with thin gold trim, and a band of honeycomb cells filled with glowing amber resin in the corners.
One large drop of amber with a tiny trapped insect set into each end. Accent glow: warm amber (#f59e0b), used sparingly
in the resin and the amber drops.
```

## Décor de faction des Scribs (à refaire aussi)

Le décor de faction (`src/assets/factions/scribs.webp` : écran de sélection, initiative, fond des cartes d'équipe et
de la fiche) montre encore l'ancienne forêt des scribes. Nouveau décor, **en portrait 9:16**, à enregistrer à la
même place (le jeu le prend tout seul). Joindre un décor existant (par ex. `src/assets/factions/devian.webp`) comme
référence de style, et un héros Scribs pour la palette.

```text
Vertical 9:16 background illustration for a fantasy tactics video game, in exactly the same style as the reference
image: digital painting built from large angular faceted shapes, crisp edges, strong light and shadow, atmospheric
depth, cinematic composition.
Scene: the sacred eyrie of the bird-skull shamans, on the top of a mountain far above a sea of clouds at dawn.
Tall ochre sandstone peaks rise out of the clouds, linked by long rope-and-plank bridges; on the nearest peak, a ring
of leaning standing stones covered in scribbled glyphs glowing acid green, tall wooden perch poles wrapped in dark red
cloth with feathers and small bird skulls hanging from them, and a huge round nest of woven branches with a pale egg
marked with green glyphs. A great golden eagle soars in the middle of the sky with its wings fully spread, two smaller
eagles circling farther away; long trails of acid-green glyphs drift in the wind like smoke from a shaman's brazier.
The sun rises behind the peaks and lights the clouds in warm gold; the foreground is a dark rocky ledge with
feathers, bones and a small fire bowl, leaving the center open.
Palette: warm ochre and sand, bleached bone, cream, brown and black feathers, dark red cloth, pale blue sky and
golden light, acid green (#a3e635) glyph glow as the accent.
No characters in the foreground, no people, no text, no signature, no watermark, no frame.
```

## Si le résultat ne convient pas

- **Texte illisible en jeu** : le milieu est trop chargé. Ajouter `the center third of the image is a plain dark
  surface with no ornament at all`.
- **Le générateur dessine un cadre ou un bouton** : ajouter `this is only the material texture, not a UI element`.
- **Motifs invisibles en petit** : ajouter `only five or six very large ornaments, nothing small`.
- **Trop éloigné des héros** : rejoindre l'image du héros et insister sur `same palette and brushwork as the reference`.

## Socles de faction (écran de sélection)

Le héros regardé se tient debout sur le socle de sa faction, au centre de l'écran de sélection. Fichier :
`src/assets/ui/socles/<faction>.webp` (même nom que les décors : `devian`, `necro`…). Le jeu le prend tout seul ;
sans fichier, il dessine un disque sombre. Livrer en 16:9 sur fond magenta pur, puis détourer avec
`python3 scripts/detoure.py --x1 <image> <sortie.png>` et convertir en WebP d'environ 900 px de large.

**Socle animé** (Dévian, volcanique) : une vidéo image-to-video du socle (MP4 1080p, caméra fixe, fond magenta, 3–4 s en boucle)
devient un WebP animé détouré à 15 images/s, 900 px de large, à la même place que le socle fixe. La hauteur des
pieds du héros sur chaque socle se règle dans `SOCLE_FEET` (src/components/sprites.js).

Faits en style héros (2026-12-08) : toutes les factions sauf Elfe (encore l'ancien socle peint). L'ancien socle
volcanique animé est mis de côté. Joindre l'un
d'eux à chaque génération comme référence d'angle et de proportions, avec un héros de la faction pour la palette.
Un socle runique (pierre grise, runes dorées, entrelacs, gemme violette) attend une faction ; il irait bien aux Nains.

Un prompt complet par faction, à copier tel quel. Joindre **deux images** : un socle déjà fait (référence d'angle et
de proportions) et un héros de la faction (`src/assets/heroes/<faction>/<héros>-se.png`, référence de **style** :
low-poly vectoriel en aplats, comme les personnages). Les premiers socles, peints et très détaillés, juraient avec les
héros : le style est désormais celui des personnages.

### Dévian

```text
Game UI asset: a wide, low, round hero pedestal seen from a 3/4 high angle, flat top surface where a character
will stand, same camera angle and proportions as the reference pedestal. Art style: exactly the same as the attached
hero image, flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, no painted details, soft light from the upper left.
Large simple shapes only: few big ornaments, no tiny details.
Design: a frozen Nordic war altar. Dark grey stone blocks covered in thick snow and blue glacier ice, sharp
icicles hanging from the rim, a rim of weathered wood bound with iron and wrapped in white wolf fur, two curved
mammoth tusks rising from the back corners, a pale cyan rune spiral glowing in the ice of the top surface, a glowing
ice-blue crystal set in a carved Viking shield on the front, a little frost mist at the base.
The center of the top surface stays mostly flat and empty, with a soft glow in the middle. One large ornament on the
front of the rim, nothing on the far side. Single object, centered, full pedestal visible, nothing cut off.
Background: pure flat magenta (#FF00FF), no gradient, no floor, no cast shadow on the background, no character, no
text, no watermark.
```

### Drakko

```text
Game UI asset: a wide, low, round hero pedestal seen from a 3/4 high angle, flat top surface where a character
will stand, same camera angle and proportions as the reference pedestal. Art style: exactly the same as the attached
hero image, flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, no painted details, soft light from the upper left.
Large simple shapes only: few big ornaments, no tiny details.
Design: a dragon's nest altar. Dark red-brown rock rimmed with polished black obsidian shards, a gold rim
engraved with dragon scales, two folded bronze dragon wings rising from the back corners, a few scattered gold
coins and dragon eggs at the base, a blood-red ruby held in a dragon's jaw on the front, a warm red glow on the top
surface.
The center of the top surface stays mostly flat and empty, with a soft glow in the middle. One large ornament on the
front of the rim, nothing on the far side. Single object, centered, full pedestal visible, nothing cut off.
Background: pure flat magenta (#FF00FF), no gradient, no floor, no cast shadow on the background, no character, no
text, no watermark.
```

### Elfe

```text
Game UI asset: a wide, low, round hero pedestal seen from a 3/4 high angle, flat top surface where a character
will stand, same camera angle and proportions as the reference pedestal. Art style: exactly the same as the attached
hero image, flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, no painted details, soft light from the upper left.
Large simple shapes only: few big ornaments, no tiny details.
Design: ancient pale stone overgrown with living roots and moss, a rim of carved silver-white wood with leaf and
vine engravings, two curved antler-like branches rising from the back corners, a few glowing mushrooms and ferns at
the base, an emerald green gem held by two curled leaves on the front, soft green light rising from the top surface.
The center of the top surface stays mostly flat and empty, with a soft glow in the middle. One large ornament on the
front of the rim, nothing on the far side. Single object, centered, full pedestal visible, nothing cut off.
Background: pure flat magenta (#FF00FF), no gradient, no floor, no cast shadow on the background, no character, no
text, no watermark.
```

### Elfe, de nuit (Elyth)

Le socle elfe en version nuit : le jeu le montre sous Elyth quand on bascule sur sa face de nuit. Fichier :
`src/assets/ui/socles/elfe-nuit.webp` (le jeu le prend tout seul ; sans lui, le socle de jour reste). Joindre
[elfe.webp](../src/assets/ui/socles/elfe.webp) en précisant : « exact reference: same pedestal, same shape, same
camera angle, same size in the image ». Il doit avoir exactement le même contour que celui de jour, pour que le
héros ne bouge pas quand on bascule.

```text
Game UI asset: the attached image is the exact reference. Redraw this very same hero pedestal, with exactly the
same shape, the same ornaments at the same places, the same camera angle (3/4 high angle), the same proportions and
the same size and position in the image, in the same art style. Change only the time of day: it is now deep night.

Night version: the pale stone becomes dark blue-grey, the moss and leaves become deep teal and dark blue-green, the
carved wood of the rim becomes dark cool brown with thin silver-blue highlights on its upper edges, as if lit by
the moon from the upper left. The gem on the front keeps its shape and glows bright spectral green. The mushrooms
at the base glow pale green-cyan. On the flat top surface, the soft warm glow is replaced by a pale silver-blue
moonlight glow with a thin crescent moon shape drawn in light in the middle. Four or five tiny pale green firefly
dots near the rim. No warm colors: no yellow, no orange, no red.

The center of the top surface stays flat and empty. Single object, centered, full pedestal visible, nothing cut
off. Never any pink, magenta, violet or purple on the pedestal.
Background: pure flat magenta (#FF00FF), no gradient, no floor, no cast shadow on the background, no character, no
text, no watermark. Image format: landscape 16:9.
```

### Gnome

```text
Game UI asset: a wide, low, round hero pedestal seen from a 3/4 high angle, flat top surface where a character
will stand, same camera angle and proportions as the reference pedestal. Art style: exactly the same as the attached
hero image, flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, no painted details, soft light from the upper left.
Large simple shapes only: few big ornaments, no tiny details.
Design: a round mechanical platform of riveted brass and copper plates, visible gears and pipes on the side,
small gauges and a steam valve, yellow and black hazard stripes on the rim, a glowing yellow lens in a cog-shaped
mount on the front, faint steam at the base.
The center of the top surface stays mostly flat and empty, with a soft glow in the middle. One large ornament on the
front of the rim, nothing on the far side. Single object, centered, full pedestal visible, nothing cut off.
Background: pure flat magenta (#FF00FF), no gradient, no floor, no cast shadow on the background, no character, no
text, no watermark.
```

### Kawap

```text
Game UI asset: a wide, low, round hero pedestal seen from a 3/4 high angle, flat top surface where a character
will stand, same camera angle and proportions as the reference pedestal. Art style: exactly the same as the attached
hero image, flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, no painted details, soft light from the upper left.
Large simple shapes only: few big ornaments, no tiny details.
Design: weathered sandstone carved with tribal spiral patterns, a rim of wooden totem posts with painted
feathers, crackling purple lightning running through grooves on the side, a purple storm crystal bound with leather
and feathers on the front, small swirls of wind and sand around the base.
The center of the top surface stays mostly flat and empty, with a soft glow in the middle. One large ornament on the
front of the rim, nothing on the far side. Single object, centered, full pedestal visible, nothing cut off.
Background: pure flat magenta (#FF00FF), no gradient, no floor, no cast shadow on the background, no character, no
text, no watermark.
```

### Nain

```text
Game UI asset: a wide, low, round hero pedestal seen from a 3/4 high angle, flat top surface where a character
will stand, same camera angle and proportions as the reference pedestal. Art style: exactly the same as the attached
hero image, flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, no painted details, soft light from the upper left.
Large simple shapes only: few big ornaments, no tiny details.
Design: heavy dark granite blocks bound with thick bronze bands, a forged anvil-shaped front piece with a
glowing amber rune, carved dwarven geometric knotwork, hammered metal studs, a few coals glowing in the joints, a
warm forge light on the top surface.
The center of the top surface stays mostly flat and empty, with a soft glow in the middle. One large ornament on the
front of the rim, nothing on the far side. Single object, centered, full pedestal visible, nothing cut off.
Background: pure flat magenta (#FF00FF), no gradient, no floor, no cast shadow on the background, no character, no
text, no watermark.
```

### Nalga

```text
Game UI asset: a wide, low, round hero pedestal seen from a 3/4 high angle, flat top surface where a character
will stand, same camera angle and proportions as the reference pedestal. Art style: exactly the same as the attached
hero image, flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, no painted details, soft light from the upper left.
Large simple shapes only: few big ornaments, no tiny details.
Design: encrusted coral and wet dark sea rock, barnacles and shells on the side, seaweed hanging from the
rim, a rim of pale bone and mother-of-pearl, a deep blue pearl held by a carved tentacle on the front, shallow water
puddles and bubbles on the top surface with a blue glow.
The center of the top surface stays mostly flat and empty, with a soft glow in the middle. One large ornament on the
front of the rim, nothing on the far side. Single object, centered, full pedestal visible, nothing cut off.
Background: pure flat magenta (#FF00FF), no gradient, no floor, no cast shadow on the background, no character, no
text, no watermark.
```

### Scribs

```text
Game UI asset: a wide, low, round hero pedestal seen from a 3/4 high angle, flat top surface where a character
will stand, same camera angle and proportions as the reference pedestal. Art style: exactly the same as the attached
hero image, flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, no painted details, soft light from the upper left.
Large simple shapes only: few big ornaments, no tiny details.
Design: an ochre sandstone slab covered in scribbled glyphs glowing acid green (#a3e635), a rim of bleached
bird bones and dark red cloth strips with hanging feathers, a small bird skull mounted on the front with a green
glowing gem in its eye, an ink-stained surface.
The center of the top surface stays mostly flat and empty, with a soft glow in the middle. One large ornament on the
front of the rim, nothing on the far side. Single object, centered, full pedestal visible, nothing cut off.
Background: pure flat magenta (#FF00FF), no gradient, no floor, no cast shadow on the background, no character, no
text, no watermark.
```

### Nécro

```text
Game UI asset: a wide, low, round hero pedestal seen from a 3/4 high angle, flat top surface where a character
will stand, same camera angle and proportions as the reference pedestal. Art style: exactly the same as the attached
hero image, flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, no painted details, soft light from the upper left.
Large simple shapes only: few big ornaments, no tiny details.
Design: cracked grey tombstone slabs, a rim of rusted iron with small skulls and broken chains, ghostly teal
(#2dd4bf) mist pouring over the edge, a teal soul gem in a coffin-shaped mount on the front, faint spectral runes on
the top surface.
The center of the top surface stays mostly flat and empty, with a soft glow in the middle. One large ornament on the
front of the rim, nothing on the far side. Single object, centered, full pedestal visible, nothing cut off.
Background: pure flat magenta (#FF00FF), no gradient, no floor, no cast shadow on the background, no character, no
text, no watermark.
```

### Hexapoda

```text
Game UI asset: a wide, low, round hero pedestal seen from a 3/4 high angle, flat top surface where a character
will stand, same camera angle and proportions as the reference pedestal. Art style: exactly the same as the attached
hero image, flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, no painted details, soft light from the upper left.
Large simple shapes only: few big ornaments, no tiny details.
Design: polished amber and dark chitin plates like an insect carapace, a hexagonal honeycomb pattern on
the top surface, a rim of lacquered red-black wood in a samurai style with gold trim, a glowing amber gem with a tiny
trapped insect in a mandible-shaped mount on the front.
The center of the top surface stays mostly flat and empty, with a soft glow in the middle. One large ornament on the
front of the rim, nothing on the far side. Single object, centered, full pedestal visible, nothing cut off.
Background: pure flat magenta (#FF00FF), no gradient, no floor, no cast shadow on the background, no character, no
text, no watermark.
```


### Zamba

Fichier : `src/assets/ui/socles/zamba.webp`. Joindre un socle déjà fait, par exemple
[kawap.webp](../src/assets/ui/socles/kawap.webp), et un héros Zamba (`src/assets/heroes/zamba/bogo-se.png`).

```text
Game UI asset: a wide, low, round hero pedestal seen from a 3/4 high angle, flat top surface where a character
will stand, same camera angle and proportions as the reference pedestal. Art style: exactly the same as the attached
hero image, flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, no painted details, soft light from the upper left.
Large simple shapes only: few big ornaments, no tiny details.
Design: a savanna war altar of fired terracotta. A thick round drum of burnt red-orange terracotta clay, like a huge
low clay pot, with one band of large bone-white painted triangles running around its side and a few big cracks in
the clay. A ring of short, thick ivory spikes, curved like small tusks, stands all around the rim pointing up and
slightly outward, with two much larger curved ivory tusks rising from the back corners. A Maasai shuka cloth is
draped over the left side of the pedestal like a blanket thrown over it: bright red cloth with wide dark blue and
black check stripes, hanging from the rim down to the base in a few large angular folds, its edge finished with a
row of big white and blue beads. On the front, a round beaded Maasai collar disc in red, white, blue and yellow
rings. A little dry golden grass and red dust at the base. A warm amber glow on the top surface.
The center of the top surface stays mostly flat and empty, with a soft glow in the middle. One large ornament on the
front of the rim, nothing on the far side. Single object, centered, full pedestal visible, nothing cut off.
Never any pink, magenta, violet or purple on the pedestal.
Background: pure flat magenta (#FF00FF), no gradient, no floor, no cast shadow on the background, no character, no
text, no watermark.
```

### Kosmo

Fichier : `src/assets/ui/socles/kosmo.webp`. Joindre un socle déjà fait, par exemple
[devian.webp](../src/assets/ui/socles/devian.webp), et un héros Kosmo (`src/assets/heroes/kosmo/vega-se.png`).
Les Kosmo flottent : le dessus du socle reste vide et lisse, ils sont dessinés un peu au-dessus.

```text
Game UI asset: a wide, low, round hero pedestal seen from a 3/4 high angle, flat top surface above which a floating
character will hover, same camera angle and proportions as the reference pedestal. Art style: exactly the same as the
attached hero image, flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per
material separated by hard straight edges, no gradients, no texture, no painted details, soft light from the upper
left. Large simple shapes only: few big ornaments, no tiny details.
Design: the dial of a night-sky observatory. A thick round drum of off-white stone built from large square tiles,
with one band of polished gold running around its side, engraved with a row of big tick marks like a compass dial.
The top surface is a disc of polished midnight blue glass, dark and smooth like a mirror, inlaid with two thin gold
concentric circles and four thin gold lines crossing at the center; on this disc, five small bright white
four-pointed stars joined by thin pale gold lines draw a simple constellation near the edge. A wide flat gold ring,
tilted, circles the whole pedestal like the ring of an armillary sphere, passing behind it at the back and in front
of it low on the front. Two slender off-white pillars rise from the back corners, each topped by a gold crescent
moon. On the front of the rim, one large bright white four-pointed star set in a gold diamond frame. A few small
midnight blue diamond shards float around the base. A cold pale blue glow on the top surface.
The center of the top surface stays flat and empty, with a soft glow in the middle. One large ornament on the
front of the rim, nothing on the far side. Single object, centered, full pedestal visible, nothing cut off.
Never any pink, magenta, violet or purple on the pedestal.
Background: pure flat magenta (#FF00FF), no gradient, no floor, no cast shadow on the background, no character, no
text, no watermark.
```

## Cadres de talents par faction (roue des caractéristiques, losange actif, rond passif)

Une planche par faction (3 cadres, bien espacés), à copier telle quelle. Joindre **les trois cadres dorés actuels**
(`src/assets/ui/selection/roue.webp`, `cadre-losange.webp`, `cadre-rond.webp`), référence de forme et de rendu. Découpe : trois
fichiers `src/assets/ui/talents/<faction>-roue.webp`, `<faction>-losange.webp`, `<faction>-rond.webp` ; sans eux, le
jeu garde les cadres dorés (`talentFrames` dans src/components/sprites.js).

### Toutes les factions sur une seule planche (déconseillé)

Essayé le 2026-12-08 : les 30 cadres sortent collés, trop petits, et la roue ne se distingue plus des médaillons.
Préférer les prompts par faction ci-dessous.

Un seul prompt, une seule image : 10 rangées (une par faction, dans l'ordre ci-dessous) de 3 cadres (roue, losange,
rond). Joindre les cadres dorés actuels (`roue.webp`, `cadre-losange.webp`, `cadre-rond.webp`) comme référence de
forme et de rendu. Si l'image sort trop petite ou si des rangées se mélangent, revenir aux prompts par faction
ci-dessous.

```text
Game UI asset sheet for a fantasy tactics game: a grid of 30 separate frame ornaments, 10 rows and 3 columns, every
element well spaced from its neighbours, all seen perfectly straight on (flat front view, no perspective, no tilt).
Rendering: exactly the same style, thickness and level of detail as the attached golden frames: polished bevelled
game UI ornaments, clean shapes, soft light from the upper left, crisp edges.
Columns, identical in every row:
1. Left: a perfectly round thin ring (stat wheel border) with a band of engraved symbols and 8 small pointed ornaments
   evenly spaced around it (one at the top), the big center completely empty.
2. Middle: a diamond-shaped frame (a square turned 45 degrees) with a pointed ornament on each tip, the center
   completely empty.
3. Right: a round medallion frame with 4 pointed ornaments (top, bottom, left, right), the center completely empty.
Rows, one theme per row, the three frames of a row sharing the same materials, colors and ornaments:
1. Frost Vikings: frost-covered dark iron and weathered wood, knotwork, small ice crystals, ice-blue gems.
2. Dragons: black obsidian and red dragon scales with gold trim, small curved horns and claws, blood-red rubies.
3. Elves: pale silver-white carved wood like living branches, green leaves and vines, glowing emeralds.
4. Gnome tinkerers: polished brass and copper, gears, bolts and rivets, glowing yellow lenses.
5. Arcane tribe: dark violet amethyst crystal and black rock, swirling purple magic, glowing purple gems.
6. Dwarves: grey carved stone bound with heavy bronze bands, angular gold runes, glowing amber rune gems.
7. Sea folk: sea-blue coral and mother-of-pearl, seaweed, small shells, glowing deep-blue pearls.
8. Swamp scribes: dark swamp wood and bone, parchment strips with ink scribbles, small feathers, glowing lilac gems.
9. Necromancers: dark bone and old black iron, small skulls, tattered cloth, glowing teal soul gems.
10. Insect samurai: polished amber and dark insect chitin, honeycomb pattern, lacquered red-black wood with gold trim,
    glowing amber gems.
Every empty center and all space around and between the frames is pure flat magenta (#FF00FF). No icon, no
character, no symbol inside the frames, no text, no labels, no numbers, no watermark, no shadow on the background,
nothing cut off.
```

Découpe : 30 éléments lus ligne par ligne, dans l'ordre devian, drakko, elfe, gnome, kawap, nain, nalga, scribs, necro,
hexapoda, et pour chacun roue, losange, rond.

### Dévian : `devian`

```text
Game UI asset sheet, wide landscape image: exactly three separate frame ornaments for a fantasy tactics game, side by
side in one row, with a very wide empty gap between them (at least half a frame width), none of them touching, all
seen perfectly straight on (flat front view, no perspective, no tilt). Same shapes, proportions and rendering as the
three attached golden frames (polished bevelled game UI ornaments, clean shapes, soft light from the upper left),
only the materials and colors change.
Theme (Dévian): frost-covered dark iron and weathered longship wood, iron rivets, small ice crystals, knotwork carved in the iron, a pale ice-blue gem (#e8f1fa glow).
1. Left, twice as large as the two others: the stat wheel, a very large and THIN perfectly round ring (its band
   about one tenth of its diameter) with a band of small engraved symbols and 8 small pointed star ornaments evenly
   spaced around it (one at the top), the huge center completely empty. Like the attached rune ring.
2. Middle: a diamond-shaped frame (a square turned 45 degrees) for an active skill icon, a medium bevelled border,
   one pointed ornament on each of its 4 tips, the center completely empty. Like the attached diamond frame.
3. Right: a round medallion frame for a passive skill icon, a medium bevelled border, 4 pointed ornaments (top,
   bottom, left, right), the center completely empty. Like the attached round frame.
Same materials, colors and ornaments on all three, so they read as one set. Every empty center and all space around
the frames is pure flat magenta (#FF00FF). No icon, no character, no symbol inside the frames, no text, no watermark,
no shadow on the background, nothing cut off.
```

### Drakko : `drakko`

```text
Game UI asset sheet, wide landscape image: exactly three separate frame ornaments for a fantasy tactics game, side by
side in one row, with a very wide empty gap between them (at least half a frame width), none of them touching, all
seen perfectly straight on (flat front view, no perspective, no tilt). Same shapes, proportions and rendering as the
three attached golden frames (polished bevelled game UI ornaments, clean shapes, soft light from the upper left),
only the materials and colors change.
Theme (Drakko): black obsidian and red-brown dragon scales with gold trim, small curved dragon horns and claws, a blood-red ruby (warm red glow).
1. Left, twice as large as the two others: the stat wheel, a very large and THIN perfectly round ring (its band
   about one tenth of its diameter) with a band of small engraved symbols and 8 small pointed star ornaments evenly
   spaced around it (one at the top), the huge center completely empty. Like the attached rune ring.
2. Middle: a diamond-shaped frame (a square turned 45 degrees) for an active skill icon, a medium bevelled border,
   one pointed ornament on each of its 4 tips, the center completely empty. Like the attached diamond frame.
3. Right: a round medallion frame for a passive skill icon, a medium bevelled border, 4 pointed ornaments (top,
   bottom, left, right), the center completely empty. Like the attached round frame.
Same materials, colors and ornaments on all three, so they read as one set. Every empty center and all space around
the frames is pure flat magenta (#FF00FF). No icon, no character, no symbol inside the frames, no text, no watermark,
no shadow on the background, nothing cut off.
```

### Elfe : `elfe`

```text
Game UI asset sheet, wide landscape image: exactly three separate frame ornaments for a fantasy tactics game, side by
side in one row, with a very wide empty gap between them (at least half a frame width), none of them touching, all
seen perfectly straight on (flat front view, no perspective, no tilt). Same shapes, proportions and rendering as the
three attached golden frames (polished bevelled game UI ornaments, clean shapes, soft light from the upper left),
only the materials and colors change.
Theme (Elfe): pale silver-white wood carved like living branches, broad green leaves and curling vines, a few small white flowers, a glowing emerald (#22c55e glow).
1. Left, twice as large as the two others: the stat wheel, a very large and THIN perfectly round ring (its band
   about one tenth of its diameter) with a band of small engraved symbols and 8 small pointed star ornaments evenly
   spaced around it (one at the top), the huge center completely empty. Like the attached rune ring.
2. Middle: a diamond-shaped frame (a square turned 45 degrees) for an active skill icon, a medium bevelled border,
   one pointed ornament on each of its 4 tips, the center completely empty. Like the attached diamond frame.
3. Right: a round medallion frame for a passive skill icon, a medium bevelled border, 4 pointed ornaments (top,
   bottom, left, right), the center completely empty. Like the attached round frame.
Same materials, colors and ornaments on all three, so they read as one set. Every empty center and all space around
the frames is pure flat magenta (#FF00FF). No icon, no character, no symbol inside the frames, no text, no watermark,
no shadow on the background, nothing cut off.
```

### Gnome : `gnome`

```text
Game UI asset sheet, wide landscape image: exactly three separate frame ornaments for a fantasy tactics game, side by
side in one row, with a very wide empty gap between them (at least half a frame width), none of them touching, all
seen perfectly straight on (flat front view, no perspective, no tilt). Same shapes, proportions and rendering as the
three attached golden frames (polished bevelled game UI ornaments, clean shapes, soft light from the upper left),
only the materials and colors change.
Theme (Gnome): polished brass and copper with gears, bolts and rivets, tiny pipes, a glowing yellow lens like a lamp (#eab308 glow).
1. Left, twice as large as the two others: the stat wheel, a very large and THIN perfectly round ring (its band
   about one tenth of its diameter) with a band of small engraved symbols and 8 small pointed star ornaments evenly
   spaced around it (one at the top), the huge center completely empty. Like the attached rune ring.
2. Middle: a diamond-shaped frame (a square turned 45 degrees) for an active skill icon, a medium bevelled border,
   one pointed ornament on each of its 4 tips, the center completely empty. Like the attached diamond frame.
3. Right: a round medallion frame for a passive skill icon, a medium bevelled border, 4 pointed ornaments (top,
   bottom, left, right), the center completely empty. Like the attached round frame.
Same materials, colors and ornaments on all three, so they read as one set. Every empty center and all space around
the frames is pure flat magenta (#FF00FF). No icon, no character, no symbol inside the frames, no text, no watermark,
no shadow on the background, nothing cut off.
```

### Kawap : `kawap`

```text
Game UI asset sheet, wide landscape image: exactly three separate frame ornaments for a fantasy tactics game, side by
side in one row, with a very wide empty gap between them (at least half a frame width), none of them touching, all
seen perfectly straight on (flat front view, no perspective, no tilt). Same shapes, proportions and rendering as the
three attached golden frames (polished bevelled game UI ornaments, clean shapes, soft light from the upper left),
only the materials and colors change.
Theme (Kawap): a desert tribe. Warm ochre sandstone blocks and carved light wood, painted dark-red spiral glyphs and cream zigzag patterns, wrapped red cloth bands, small curved ivory tusks, cream and purple feathers tied with red beads, a faceted glowing amethyst crystal set in each ornament (#9b5cf6 glow), a few wisps of golden sand. Warm sandy colors dominate, purple only on the crystals.
1. Left, twice as large as the two others: the stat wheel, a very large and THIN perfectly round ring (its band
   about one tenth of its diameter) with a band of small engraved symbols and 8 small pointed star ornaments evenly
   spaced around it (one at the top), the huge center completely empty. Like the attached rune ring.
2. Middle: a diamond-shaped frame (a square turned 45 degrees) for an active skill icon, a medium bevelled border,
   one pointed ornament on each of its 4 tips, the center completely empty. Like the attached diamond frame.
3. Right: a round medallion frame for a passive skill icon, a medium bevelled border, 4 pointed ornaments (top,
   bottom, left, right), the center completely empty. Like the attached round frame.
Same materials, colors and ornaments on all three, so they read as one set. Every empty center and all space around
the frames is pure flat green (#00FF00). No icon, no character, no symbol inside the frames, no text, no watermark,
no shadow on the background, nothing cut off.
```

### Nain : `nain`

```text
Game UI asset sheet, wide landscape image: exactly three separate frame ornaments for a fantasy tactics game, side by
side in one row, with a very wide empty gap between them (at least half a frame width), none of them touching, all
seen perfectly straight on (flat front view, no perspective, no tilt). Same shapes, proportions and rendering as the
three attached golden frames (polished bevelled game UI ornaments, clean shapes, soft light from the upper left),
only the materials and colors change.
Theme (Nain): grey carved stone bound with heavy bronze bands, angular dwarven runes in gold, hammered metal studs, a glowing amber rune gem (#a16207 glow).
1. Left, twice as large as the two others: the stat wheel, a very large and THIN perfectly round ring (its band
   about one tenth of its diameter) with a band of small engraved symbols and 8 small pointed star ornaments evenly
   spaced around it (one at the top), the huge center completely empty. Like the attached rune ring.
2. Middle: a diamond-shaped frame (a square turned 45 degrees) for an active skill icon, a medium bevelled border,
   one pointed ornament on each of its 4 tips, the center completely empty. Like the attached diamond frame.
3. Right: a round medallion frame for a passive skill icon, a medium bevelled border, 4 pointed ornaments (top,
   bottom, left, right), the center completely empty. Like the attached round frame.
Same materials, colors and ornaments on all three, so they read as one set. Every empty center and all space around
the frames is pure flat magenta (#FF00FF). No icon, no character, no symbol inside the frames, no text, no watermark,
no shadow on the background, nothing cut off.
```

### Nalga : `nalga`

```text
Game UI asset sheet, wide landscape image: exactly three separate frame ornaments for a fantasy tactics game, side by
side in one row, with a very wide empty gap between them (at least half a frame width), none of them touching, all
seen perfectly straight on (flat front view, no perspective, no tilt). Same shapes, proportions and rendering as the
three attached golden frames (polished bevelled game UI ornaments, clean shapes, soft light from the upper left),
only the materials and colors change.
Theme (Nalga): sea-blue coral and mother-of-pearl, wet seaweed, small shells and fish fins, a glowing deep-blue pearl (#2f8fe0 glow).
1. Left, twice as large as the two others: the stat wheel, a very large and THIN perfectly round ring (its band
   about one tenth of its diameter) with a band of small engraved symbols and 8 small pointed star ornaments evenly
   spaced around it (one at the top), the huge center completely empty. Like the attached rune ring.
2. Middle: a diamond-shaped frame (a square turned 45 degrees) for an active skill icon, a medium bevelled border,
   one pointed ornament on each of its 4 tips, the center completely empty. Like the attached diamond frame.
3. Right: a round medallion frame for a passive skill icon, a medium bevelled border, 4 pointed ornaments (top,
   bottom, left, right), the center completely empty. Like the attached round frame.
Same materials, colors and ornaments on all three, so they read as one set. Every empty center and all space around
the frames is pure flat magenta (#FF00FF). No icon, no character, no symbol inside the frames, no text, no watermark,
no shadow on the background, nothing cut off.
```

### Scribs : `scribs`

```text
Game UI asset sheet, wide landscape image: exactly three separate frame ornaments for a fantasy tactics game, side by
side in one row, with a very wide empty gap between them (at least half a frame width), none of them touching, all
seen perfectly straight on (flat front view, no perspective, no tilt). Same shapes, proportions and rendering as the
three attached golden frames (polished bevelled game UI ornaments, clean shapes, soft light from the upper left),
only the materials and colors change.
Theme (Scribs): dark weathered swamp wood and bone, rolled parchment strips with ink scribbles, small feathers and ink drops, a glowing lilac ink gem (#a78bfa glow).
1. Left, twice as large as the two others: the stat wheel, a very large and THIN perfectly round ring (its band
   about one tenth of its diameter) with a band of small engraved symbols and 8 small pointed star ornaments evenly
   spaced around it (one at the top), the huge center completely empty. Like the attached rune ring.
2. Middle: a diamond-shaped frame (a square turned 45 degrees) for an active skill icon, a medium bevelled border,
   one pointed ornament on each of its 4 tips, the center completely empty. Like the attached diamond frame.
3. Right: a round medallion frame for a passive skill icon, a medium bevelled border, 4 pointed ornaments (top,
   bottom, left, right), the center completely empty. Like the attached round frame.
Same materials, colors and ornaments on all three, so they read as one set. Every empty center and all space around
the frames is pure flat magenta (#FF00FF). No icon, no character, no symbol inside the frames, no text, no watermark,
no shadow on the background, nothing cut off.
```

### Nécro : `necro`

```text
Game UI asset sheet, wide landscape image: exactly three separate frame ornaments for a fantasy tactics game, side by
side in one row, with a very wide empty gap between them (at least half a frame width), none of them touching, all
seen perfectly straight on (flat front view, no perspective, no tilt). Same shapes, proportions and rendering as the
three attached golden frames (polished bevelled game UI ornaments, clean shapes, soft light from the upper left),
only the materials and colors change.
Theme (Nécro): dark bone and old black iron, small skulls and ribs, tattered dark cloth, a glowing teal soul gem (#2dd4bf glow).
1. Left, twice as large as the two others: the stat wheel, a very large and THIN perfectly round ring (its band
   about one tenth of its diameter) with a band of small engraved symbols and 8 small pointed star ornaments evenly
   spaced around it (one at the top), the huge center completely empty. Like the attached rune ring.
2. Middle: a diamond-shaped frame (a square turned 45 degrees) for an active skill icon, a medium bevelled border,
   one pointed ornament on each of its 4 tips, the center completely empty. Like the attached diamond frame.
3. Right: a round medallion frame for a passive skill icon, a medium bevelled border, 4 pointed ornaments (top,
   bottom, left, right), the center completely empty. Like the attached round frame.
Same materials, colors and ornaments on all three, so they read as one set. Every empty center and all space around
the frames is pure flat magenta (#FF00FF). No icon, no character, no symbol inside the frames, no text, no watermark,
no shadow on the background, nothing cut off.
```

### Hexapoda : `hexapoda`

```text
Game UI asset sheet, wide landscape image: exactly three separate frame ornaments for a fantasy tactics game, side by
side in one row, with a very wide empty gap between them (at least half a frame width), none of them touching, all
seen perfectly straight on (flat front view, no perspective, no tilt). Same shapes, proportions and rendering as the
three attached golden frames (polished bevelled game UI ornaments, clean shapes, soft light from the upper left),
only the materials and colors change.
Theme (Hexapoda): polished amber and dark insect chitin plates, hexagonal honeycomb pattern, lacquered red-black samurai wood with gold trim, a glowing amber gem.
1. Left, twice as large as the two others: the stat wheel, a very large and THIN perfectly round ring (its band
   about one tenth of its diameter) with a band of small engraved symbols and 8 small pointed star ornaments evenly
   spaced around it (one at the top), the huge center completely empty. Like the attached rune ring.
2. Middle: a diamond-shaped frame (a square turned 45 degrees) for an active skill icon, a medium bevelled border,
   one pointed ornament on each of its 4 tips, the center completely empty. Like the attached diamond frame.
3. Right: a round medallion frame for a passive skill icon, a medium bevelled border, 4 pointed ornaments (top,
   bottom, left, right), the center completely empty. Like the attached round frame.
Same materials, colors and ornaments on all three, so they read as one set. Every empty center and all space around
the frames is pure flat magenta (#FF00FF). No icon, no character, no symbol inside the frames, no text, no watermark,
no shadow on the background, nothing cut off.
```

## Barres de vie et d'armure de la barre d'action

La plaque du héros actif montre sa **vie** en barre de verre (liquide rouge qui baisse avec les PV, valeur au centre),
son **armure** en fine barre acier dessous, et son **mouvement** en pastille à droite du nom. Le jeu les dessine déjà
en CSS (tube sombre, liquide, reflet, filet doré) ; ces cadres peints remplacent le filet par un vrai sertissage. Le
**centre doit rester vide** : le jeu y dessine le liquide et la valeur.

Une planche, deux cadres l'un sous l'autre, bien espacés. Joindre `src/assets/ui/selection/cadre-rond.webp` comme
référence de rendu. Découpe : `src/assets/ui/vitals/barre-pv.webp` et `barre-armure.webp` (fond transparent, étirables
en largeur par leur milieu). Sans eux, le jeu garde le filet CSS.

```text
Game UI asset sheet for a fantasy tactics game: two separate horizontal bar frames, one above the other, widely
spaced so that nothing touches, seen perfectly straight on (flat front view, no perspective, no tilt). Rendering: the
same style, thickness and level of detail as the attached round golden frame: polished bevelled game UI ornaments,
clean shapes, soft light from the upper left, crisp edges, no blur.
1. Top, the larger: a life bar frame, a long thin capsule-shaped frame (about 9 times wider than tall) of dark bronze
   and gold, with a small ornate cap at each end (a tiny blood-red ruby on the left cap, a small curled thorn on the
   right cap) and a plain, thin, even middle section so that it can be stretched in width.
2. Bottom, about 60 % of the height of the first one, same length: an armor bar frame of dark riveted steel with a thin
   silver rim, a small shield emblem on the left cap and a small steel bolt on the right cap, plain even middle
   section.
The inside of both frames is completely empty and plain flat magenta like the background: no glass, no liquid, no
gem inside, no text, no number.
Plain flat solid magenta (#FF00FF) background, no shadow, no text, no labels, no watermark. Wide image (3:1), highest
resolution available.
```
