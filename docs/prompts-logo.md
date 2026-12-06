# Logo : Medieval Heroes Arena

**Logo retenu** : un blason. « MEDIEVAL HEROES » en grandes capitales dorées, « ARENA » en petit dessous, dans un
cadre de métal à pointes dont le pourtour porte les matières des **neuf factions** (écailles de dragon, glace, vague
et corail, os et chaîne, parchemin et plume, engrenages et cristal bleu, plumes de totem, lierre et cristal vert,
gemmes violettes). Il est en place : `src/assets/ui/logo.png`, 1237 × 933.

Le générateur n'a pas suivi le brief ci-dessous, qui demandait les factions **dans les lettres d'ARENA** ; le
résultat a été gardé tel quel. Le brief reste ici comme piste, si le logo est refait un jour.

## Découpe du logo retenu

L'image contient du violet proche du fond magenta (gemmes, pointes des plumes) : la découpe ordinaire les perce.
L'option `--plein` ne retire que le fond relié au bord et les poches collées au contour :

```bash
python3 scripts/slice-sheet.py --plein <image> src/assets/ui logo
```

## Piste des lettres : neuf factions sur cinq lettres

Un logo-titre dans la veine de ceux de *Diablo IV* ou de *World of Warcraft* : des capitales massives, sculptées et
biseautées, « MEDIEVAL HEROES » en petit au-dessus, « ARENA » en très grand dessous. La particularité : les cinq
lettres d'ARENA sont taillées dans les matières des neuf factions.

ARENA n'a que cinq lettres pour neuf factions : les quatre lettres des bords en portent deux chacune (une par
moitié), et le E central est aux Scribs, ceux qui écrivent. Les paires vont par affinité de matière.

| Lettre | Faction(s) | Matière |
|---|---|---|
| **A** | Drakko · Nain | jambe gauche en obsidienne et écailles de dragon fissurées de lave ; jambe droite en fer forgé riveté de mithril ; la barre est une bande de fer chauffée à blanc, là où le feu rencontre la forge |
| **R** | Elfe · Kawap | fût en bois vivant, racines et feuilles ; la boucle est un anneau de grès du désert qui enserre l'orbe cosmique violet des Kawap ; la jambe en grès sculpté, plumes de totem |
| **E** | Scribs | marbre blanc veiné et or ; la barre du milieu est un rouleau de parchemin, une plume d'or posée dessus |
| **N** | Dévian · Nalga | fût gauche en glace bleu pâle givrée ; fût droit en corail et roche des abysses, algues ; la diagonale est une vague qui gèle en passant de l'un à l'autre |
| **A** | Gnome · Nécro | jambe gauche en laiton et acier, engrenages, tuyau, cristal bleu ; jambe droite en os, flamme spectrale sarcelle ; la barre est une chaîne tendue |

Si le générateur s'emmêle (matières mélangées, lettre en trop), le plus fiable est de garder l'image et de corriger
**une lettre à la fois** : « keep everything exactly as it is, only repaint the letter N as… ».

## Ce que le jeu fait tout seul

- **Lueur et braises** : le halo derrière le logo, les particules et l'animation sont ajoutés en CSS sur la page
  d'accueil. L'image doit donc avoir une **silhouette nette**, sans fumée ni lueur qui déborde sur le fond (elles
  seraient mangées à la découpe).
- **Repli** : sans fichier, la page d'accueil écrit le titre en lettres dorées, ARENA aux couleurs des factions.
- **Taille** : le logo occupe au plus 38 % de la hauteur de l'écran ; n'importe quel format passe (3:2, 4:3, carré).

## Fichier

`src/assets/ui/logo.png` (`.webp` accepté), fond transparent. Il suffit de le déposer : la page d'accueil le prend au
rechargement, sans toucher au code.

Générer en **3:2, 1536 × 1024**, sur fond magenta, puis découper :

```bash
python3 scripts/slice-sheet.py <image> src/assets/ui logo
```

Si le générateur sait produire un PNG transparent, demander directement « transparent background » à la place de la
dernière ligne du prompt, et déposer le fichier tel quel.

Joindre un ou deux héros du jeu comme **référence de style uniquement** (rendu peint, palette), pas pour les dessiner.

## Prompt

```text
Game title logo for a fantasy tactics video game, in the tradition of the great dark-fantasy and heroic-fantasy game
logos: massive sculpted capital letters, heavy and sharp, with chiseled bevels, pointed serifs like blade tips, worn
edges, as if forged and carved rather than typed. Seen straight from the front, perfectly horizontal, centered, with a
wide empty margin all around.

The logo has exactly two lines of text and nothing else written anywhere:
- top line, small, widely spaced capitals: MEDIEVAL HEROES (spelled M-E-D-I-E-V-A-L, then H-E-R-O-E-S)
- bottom line, very large, about four times taller: ARENA (spelled A-R-E-N-A, five letters)
Both lines are centered on each other. The first and last A of ARENA are slightly taller than the three letters
between them, and their points rise like spearheads.

Top line: all letters in the same aged antique gold with dark steel edges, simple and quiet, so that it reads as a
subtitle. A thin horizontal sword blade lies between the two lines as a separator, its point to the right.

Bottom line: the five letters of ARENA share the same letter shapes, the same height and the same dark steel outline,
so the word reads at once as a single word, but each letter is built from the materials of different peoples:
- First A: its left leg is black volcanic obsidian covered with dark red dragon scales, cracked with glowing orange
  lava; its right leg is dark forged iron plate with silver-white mithril rivets and hammer marks; the crossbar is a
  band of iron heated to yellow-white where the two meet.
- R: its vertical stem is living dark wood wrapped in roots, with small green leaves and a vein of green crystal; its
  bowl is a ring of pale desert sandstone holding a glossy deep blue-violet cosmic orb full of stars; its leg is carved
  sandstone with two small totem feathers tied to it.
- E: polished white marble with grey veins and gold inlay; its middle arm is a rolled parchment scroll, with a golden
  quill resting on it.
- N: its left stem is pale blue glacier ice, frosted white on the edges; its right stem is dark teal deep-sea rock
  grown with coral and a strand of seaweed; the diagonal is a wave of water that freezes into ice as it crosses from
  the right stem to the left.
- Last A: its left leg is polished brass and steel with two small gears, a short pipe and a faceted blue crystal;
  its right leg is pale carved bone lit by a cold teal ghostly flame; the crossbar is a taut iron chain.

Hand-painted game art style matching the reference character: soft painted shading, clean chunky shapes, a few bright
rim highlights, light coming from the upper left, rich saturated colors, strong contrast, readable when shrunk small.
Every letter is fully legible first and decorated second: the materials fill the letter shapes and never hide or bend
them.

Crisp, clean outer silhouette: no glow, no smoke, no sparks, no shadow and no light spilling onto the background.
No characters, no creatures, no faces, no shield or emblem behind the text, no frame, no banner, no ribbon,
no extra words, no small print, no tagline, no trademark sign, no signature, no watermark.
No pink and no magenta anywhere in the logo: the violet orb stays a deep blue-violet.
Background: plain flat solid magenta (#FF00FF), no gradient, no texture. Aspect ratio 3:2, 1536 x 1024.
```

## Variante courte

Pour l'icône du jeu, l'onglet du navigateur et les petits formats, où les deux lignes seraient illisibles :

```text
Same style, same materials and same lighting as the attached logo. A monogram made of the three capital letters
M, H and A, interlocked, heavy and chiseled, in aged antique gold with dark steel edges, inside nothing: no circle, no
shield, no frame. Crisp silhouette, no glow spilling out. No other text.
Background: plain flat solid magenta (#FF00FF). Square, 1024 x 1024.
```

Fichier : `src/assets/ui/logo-court.png`, découpé de la même façon.
