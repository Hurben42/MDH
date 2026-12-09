# Atelier à vapeur (Gnomes) : ce qu'il reste à générer

Tout ce qui concerne les images de l'Atelier est ici, et seulement ici.

## Où on en est

| Image | État | Fichier en jeu |
|---|---|---|
| Étage 0 · Les Chaudières | ✅ installée | `src/assets/tiles/gnome/plateau.webp` |
| Étage 1 · L'Atelier | ✅ installée (bois = jouable) | `plateau-etage-1.webp` |
| Étage 2 · L'Entrepôt | ✅ installée (bois = jouable) | `plateau-etage-2.webp` |
| Étage 3 · Le Toit | ✅ installée | `plateau-etage-3.webp` |
| Tuyaux au sol | ✅ installée | `tuyaux.png` |
| Fond du toit (ciel) | ✅ installée | `fond-etage-3.webp` |
| Fond des étages 0 à 2 | ❌ **à générer** (le jeu met un dégradé sombre) | `fond.webp` |

Quand une image est prête : me l'envoyer. Je mesure ses coins, je la détoure, je l'installe et je vérifie en jeu.

## Pourquoi les étages 1 et 2 ont échoué jusqu'ici

Le générateur ne respecte jamais l'emplacement exact : ce n'est pas grave, je recale l'image sur la grille après coup
(c'est ce qui a marché pour l'étage 0). Ce qu'il **doit** respecter, ce sont les **proportions** : les paliers font
**3 cases** de profondeur et **toute la largeur** de la plate-forme (11 cases). Avec l'ancien gabarit (un dessin à plat),
il redessinait des passerelles de 5 à 6 cases, plus étroites : impossible à recaler.

Les nouveaux gabarits sont des **maquettes en volume** : le bloc exact de l'étage, déjà en 3D, qu'il n'a plus qu'à
habiller. On lui demande d'habiller, pas de dessiner.

**Règle du sol (tous les étages) : bois = case jouable, tôle = non jouable.** Chaque case jouable est une dalle de bois
bien découpée ; la tôle grise n'existe qu'en bordure, entre les cases et le garde-corps. Les maquettes le montrent :
dalles de bois case par case, fine bordure grise autour.

---

## 1. Étage 1 · L'Atelier

**Joindre une seule image :** [`docs/gabarits/atelier-etage-1.png`](gabarits/atelier-etage-1.png)

```text
Repaint the attached 3D block-out as a finished hand-painted game board. It is an exact massing model: keep its
silhouette, proportions and position EXACTLY — every edge, corner and step of the top surface stays on the same pixels.
Do not move, resize, rotate, extend or shorten anything. Do not add any part that is not in the block-out.

What each part of the block-out is:
- THE RULE OF THE FLOOR — wood = playable, metal = not playable. Every playable square is ONE square wooden floor
  tile: studded oak planks framed by a thin dark iron seam, so that each square reads clearly as a game cell. Alternate
  light oak and dark walnut tiles in a checker pattern, exactly one tile per cell of the block-out. Count them: the
  block-out shows every cell, paint exactly the same cells, no more, no fewer.
- The gold line = a thin riveted brass trim that frames the central 11 x 11 lift platform. Inside and outside it, the
  cells are the same wooden tiles.
- The two strips of cells on its upper-left and lower-right sides = two landings, 3 cells deep and as long as the
  platform, covered with the same wooden tiles.
- The two orange discs = round riveted brass floor grates sitting on a wooden tile, faint warm glow below the bars.
- The narrow grey border all around the cells = NOT playable: a thin strip of grey riveted diamond-plate steel
  between the last row of wooden tiles and the railing. Steel ONLY there; no steel plate anywhere on the cells.
- The light band along the outer edge of that steel strip = a low ornate wrought-iron railing with brass posts and
  small cogwheels. There is NO railing between the platform and the landings.
- The red-brown block under the top = the tower floor below, same footprint, straight walls: red-brown riveted iron
  girders, lattice cross-bracing and riveted arches in the spirit of the Eiffel Tower. Through the arches: a gnome
  WORKSHOP — workbenches, tool racks with wrenches, big brass cogwheels, warm hanging lamps — in front of the dark
  riveted inner wall of the tower. CLOSED: no window, no opening, no sky, nothing seen through it.

The top is bare floor only: no crate, no machine, no prop, no character on it.
Style: hand-painted steampunk fantasy strategy game, painterly brushwork, isometric view, warm light from the upper left.
Background: pure flat magenta (#FF00FF) everywhere around the structure. No sky, no clouds, no city, no haze.
SHARPNESS: highest resolution, crisp everywhere. No text, no frame, no watermark.
```

## 2. Étage 2 · L'Entrepôt

**Joindre une seule image :** [`docs/gabarits/atelier-etage-2.png`](gabarits/atelier-etage-2.png)

```text
Repaint the attached 3D block-out as a finished hand-painted game board. It is an exact massing model: keep its
silhouette, proportions and position EXACTLY — every edge, corner and step of the top surface stays on the same pixels.
Do not move, resize, rotate, extend or shorten anything. Do not add any part that is not in the block-out.

What each part of the block-out is:
- THE RULE OF THE FLOOR — wood = playable, metal = not playable. Every playable square is ONE square wooden floor
  tile: studded oak planks framed by a thin dark iron seam, so that each square reads clearly as a game cell. Alternate
  light oak and dark walnut tiles in a checker pattern, exactly one tile per cell of the block-out. Count them: the
  block-out shows every cell, paint exactly the same cells, no more, no fewer.
- The gold line = a thin riveted brass trim that frames the central 11 x 11 lift platform. Inside and outside it, the
  cells are the same wooden tiles.
- The four strips of cells, one on each side, forming a cross = four landings, 3 cells deep and as long as the
  platform, covered with the same wooden tiles. The four corners of the cross are EMPTY (magenta).
- The two orange discs = round riveted brass floor grates sitting on a wooden tile, faint warm glow below the bars.
- The narrow grey border all around the cells = NOT playable: a thin strip of grey riveted diamond-plate steel
  between the last row of wooden tiles and the railing. Steel ONLY there; no steel plate anywhere on the cells.
- The light band along the outer edge of that steel strip = a low ornate wrought-iron railing with brass posts and
  small cogwheels. There is NO railing between the platform and the landings.
- The red-brown block under the top = the tower floor below, same cross-shaped footprint, straight walls: red-brown
  riveted iron girders, lattice cross-bracing and riveted arches in the spirit of the Eiffel Tower. Through the
  arches: a gnome WAREHOUSE — storage racks with crates, pulleys, chains and hooks, cargo nets, warm hanging lamps —
  in front of the dark riveted inner wall of the tower. CLOSED: no window, no opening, no sky, nothing seen through it.

The top is bare floor only: no crate, no machine, no prop, no character on it.
Style: hand-painted steampunk fantasy strategy game, painterly brushwork, isometric view, warm light from the upper left.
Background: pure flat magenta (#FF00FF) everywhere around the structure. No sky, no clouds, no city, no haze.
SHARPNESS: highest resolution, crisp everywhere. No text, no frame, no watermark.
```

**Si le style s'éloigne trop de l'étage 0** : refaire en joignant aussi, en **deuxième** image, l'étage 0
(« Plateforme élévatrice steampunk en lévitation.png »), et ajouter au prompt :
`The SECOND image is only a style reference (materials, colors, brushwork). Do NOT copy its shape.`

## 3. Fond des étages 0 à 2 (`fond.webp`)

**Aucune image à joindre.**

```text
Wide game background, 16:9, hand-painted steampunk fantasy style, to sit BEHIND an isometric game board placed in the
middle of the screen. The inside of a colossal wrought-iron tower in the spirit of the Eiffel Tower, seen from within:
dark red-brown lattice girders and riveted arches receding into shadow, the lift shaft's guide rails and cables,
a few warm brass lamps, faint drifting steam, distant glints of cogwheels. Dark and low-contrast overall (deep browns,
warm blacks), darker toward the edges, with a calm empty area in the centre where the board will sit.
No floor in the foreground, no characters, no text, no frame, no watermark.
```

---

## Pour moi : refaire les maquettes

```bash
node scripts/atelier-maquette.mjs 1
```

```bash
node scripts/atelier-maquette.mjs 2
```

Coins de la grille 17 × 17 dans les maquettes : haut 768,140 · gauche 128,460 · droite 1408,460 (image 1536 px).
