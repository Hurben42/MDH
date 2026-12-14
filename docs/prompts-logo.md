# Logo : Medieval Heroes Arena

**Logo retenu** : un blason. « MEDIEVAL HEROES » en grandes capitales dorées, « ARENA » en petit dessous, dans un
cadre de métal à pointes dont le pourtour porte les matières des **neuf factions** (écailles de dragon, glace, vague
et corail, os et chaîne, parchemin et plume, engrenages et cristal bleu, plumes de totem, lierre et cristal vert,
gemmes violettes). Il est en place : `src/assets/ui/logo.png`, 1237 × 933.

Le générateur n'a pas suivi le brief ci-dessous, qui demandait les factions **dans les lettres d'ARENA** ; le
résultat a été gardé tel quel. Le brief reste ici comme piste, si le logo est refait un jour.

## Nouveau logo : le titre seul, décoré par les sept classes (12 décembre 2026)

But : une identité de marque dans le style des illustrations de l'accueil : **low-poly à facettes**, sans contour.

Premier essai (bouclier, épée et marteau croisés, couronne) : le style est le bon, mais l'ensemble est **trop
classique**. On garde les lettres d'or, le ruban « ARENA » et les deux tabards bleu et rouge. On enlève tout ce qui
est derrière. À la place, **les lettres elles-mêmes sont décorées** : chacune des sept classes du jeu a laissé sa
marque sur une lettre.

| Classe | Marque | Lettre |
|---|---|---|
| Tank | Une plaque d'acier rivetée et un petit bouclier rond boulonnés sur la lettre | le M de MEDIEVAL |
| Archer | Deux flèches plantées dans la lettre, empennage rouge | le D |
| Soutien | Une pousse verte et un petit cristal de soin qui brillent dans le creux de la lettre | le A de MEDIEVAL |
| Guerrier | Une grande hache plantée dans le haut de la lettre, qui l'a fendue | le H |
| Chasseur | Trois griffures profondes en travers de la lettre, un croc et une plume pendus à une cordelette | le R |
| Mage | La lettre est remplacée par un orbe violet qui flotte, entouré d'éclats | le O |
| Assassin | Une dague plantée dans la lettre, un lambeau de capuche sombre accroché | le S final |

| Point | Attendu |
|---|---|
| Format | Large, 2:1, environ 2048 × 1024, sur fond magenta uni (#FF00FF) |
| Silhouette | Le titre seul : rien derrière, rien qui flotte autour |
| Fichier | `src/assets/ui/logo.png` (remplace l'actuel ; garder une copie de l'ancien) |
| Références à joindre | Le premier essai (les lettres, le ruban, les tabards, le style) et `src/assets/ui/duel.webp` (le style) |

```text
Game logo for a fantasy tactics video game: the title alone, "MEDIEVAL HEROES" with "ARENA" under it, in a flat
low-poly faceted style. Use the attached logo as the reference for the golden letters, the crimson "ARENA" ribbon and
the two small hanging banners, and keep exactly that art style. REMOVE everything that was behind the title: no
shield, no crown, no sword, no hammer, no gems, no light rays. Nothing stands behind the letters.

The title, on one line, very large: "MEDIEVAL HEROES" in massive, heavy, wide capital letters carved like blocks of
golden stone, each letter built from flat facets in three tones of gold (pale gold on top, rich gold in front, dark
bronze underneath), sharp chiseled edges, with real thickness. The line is slightly arched, the first M and the
last S taller than the others.

Under it, centered: "ARENA" in pale ivory faceted capitals, widely spaced, on a dark crimson ribbon with pointed
ends. From the far left end of the title hangs a small torn deep blue war banner, from the far right end a small
torn deep red one, each with a tiny golden crown.

The letters themselves are decorated: each of the seven hero classes of the game has left its mark on one letter.
Every mark is small, bold and sits ON its letter, without hiding its shape:
- the first M (Tank): a riveted dark steel plate and a small round shield bolted onto the letter;
- the D (Archer): two arrows stuck deep into the letter, with red feather fletching;
- the A of MEDIEVAL (Support): a small green sprout and a glowing green healing crystal growing in the hollow of
  the letter;
- the H (Warrior): a big battle axe buried in the top of the letter, which is cracked and chipped around the blade;
- the R (Hunter): three deep claw slashes across the letter, and a fang and a feather hanging from it on a thin cord;
- the O (Mage): the letter is replaced by a floating violet arcane orb, the same size as the letter, with a few
  small crystal shards orbiting around it;
- the last S (Assassin): a dark dagger stuck into the letter, with a scrap of dark hooded cloth caught on it.
The other letters stay plain gold, with only a few chips and notches from battle.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; bold, heroic, highly readable at small size; one clean, compact silhouette.

The text must read exactly "MEDIEVAL HEROES" and "ARENA", correctly spelled, with no other words.
Isolated on a plain flat solid magenta (#FF00FF) background: no scenery, no ground, no smoke, no glow or halo
spilling outside the silhouette, no drop shadow, no characters, no faces, no watermark, no signature, no frame.
```

Variantes utiles :

- Si le bouclier ou les armes croisées reviennent : « only the letters, the ribbon and the two banners; the
  background behind the letters is empty ».
- Si les marques cachent les lettres : « the decorations are small accents, every letter stays perfectly readable ».
- Si le texte est mal orthographié : « spell the title letter by letter: M-E-D-I-E-V-A-L H-E-R-O-E-S, A-R-E-N-A ».
- Pour une version sur deux lignes (plus compacte) : « "MEDIEVAL" on the first line, "HEROES" larger on the second
  line, "ARENA" on the ribbon below ».

Découpe : `python3 scripts/slice-sheet.py --plein <image> src/assets/ui logo` (le violet de l'orbe est proche du
magenta, voir ci-dessous).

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

## Icône du jeu : le diamant violet d'expérience

L'icône de l'application (mobile, tablette, ordinateur, onglet du navigateur) : le diamant violet de l'XP, celui qui
fait évoluer et éveiller les compétences, dans le style de l'orbe du logo. **Joindre deux images** : la première
version de l'icône (l'orbe violet et ses éclats sur fond nuit) pour le style, et l'icône d'XP du jeu
(`src/assets/icons/stats/xp.png`) pour la forme du diamant.

```text
App icon for a fantasy tactics game, square, 1024 x 1024. Two reference images are attached.
Image 1 (purple faceted orb with crystal shards on a dark violet background) is the STYLE reference: keep exactly
its low-poly faceted painted look, its violet and pink-lilac palette, its soft glow, its white sparkle, its flying
crystal shards and its dark faceted background.
Image 2 (small purple gem) is the SHAPE reference for the main subject.

Subject: replace the round orb with one large cut diamond, seen from the front, perfectly centered: the classic
brilliant-cut gem silhouette of image 2, a flat table on top, a wide slanted crown with a sharp girdle at its widest
point, then a pavilion narrowing down to a single point at the bottom. It is wider than tall, about 5 wide for 4
high. Clean triangular and trapezoid facets: deep violet in the shadows, bright purple and pink-lilac on the lit
facets of the crown and the upper left, one white four-point sparkle on the upper left edge of the table.

Around it, the same four sharp violet crystal shards as in image 1, flying outward along a loose spiral: two on the
upper left, two on the lower right, kept close to the diamond. A soft violet glow right behind the diamond only.

The diamond and its shards stay inside the central 70 % of the square: nothing important near the edges or the
corners, because phones crop the icon to a rounded square or a circle.

Background: the same as image 1, full-bleed, edge to edge, no transparency: deep indigo-violet at the center fading
to near black in the corners, with a faint tone-on-tone pattern of large faceted triangles, barely visible. No
frame, no border, no rounded corners drawn in the image.

Bold, simple, instantly readable when shrunk to 48 pixels: one big shape, strong contrast.
No dark outline around the gem, no golden setting, no ring, no text, no letters, no numbers, no character, no
watermark, no signature.
```

Fichier : `src/assets/ui/icone-jeu.png` (carré, sans transparence). Les tailles de l'application installable
(`public/icons/`) en sont tirées par `scripts/make-icons.mjs`.
