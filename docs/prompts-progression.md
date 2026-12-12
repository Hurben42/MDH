# Icônes de progression : rangs et hauts faits

Le jeu dessine déjà un écu (rangs) et une étoile (hauts faits) à leur place : chaque image déposée remplace la sienne,
sans autre changement. Liste et conditions : `src/ui/feats.js`.

| Point | Rangs | Hauts faits |
|---|---|---|
| Nombre | 6 | 36 (dont 3 « à venir ») |
| Format | médaillon ou écu **détouré**, fond transparent | médaillon rond **détouré**, fond transparent |
| Taille | 256 × 256 px chacun | 256 × 256 px chacun |
| Fichiers | `src/assets/icons/rangs/<id>.png` | `src/assets/icons/hauts-faits/<id>.png` |
| Affichage | 22 px (accueil) à 44 px (page du compte), le niveau écrit par-dessus au centre | 40 px, grisé tant qu'il n'est pas obtenu |

Le **centre de l'emblème de rang reste dégagé** : le jeu y écrit le niveau du joueur. Les hauts faits ne portent ni
chiffre ni texte (le nom est écrit à côté).

Découpage d'une planche (comme les autres icônes, `docs/prompts-icones.md`) :

```bash
python3 scripts/slice-sheet.py <planche> src/assets/icons/rangs recrue ecuyer chevalier champion heros legende
```

## 1. Les six rangs

| id | Rang | Niveaux | Matière et symbole |
|---|---|---|---|
| `recrue` | Recrue | 1 à 4 | cuir clouté et bois, une simple épée courte |
| `ecuyer` | Écuyer | 5 à 9 | fer brut, deux épées croisées |
| `chevalier` | Chevalier | 10 à 19 | acier poli bleuté, heaume de chevalier |
| `champion` | Champion | 20 à 34 | acier et rubis, lauriers de bronze |
| `heros` | Héros | 35 à 49 | argent et améthyste, ailes déployées |
| `legende` | Légende | 50 et + | or massif et flammes dorées, couronne de lauriers d'or, petits joyaux |

```text
A sprite sheet of 6 heraldic rank emblems for a fantasy tactics video game, arranged in a single row on a plain
flat magenta background (#FF00FF), evenly spaced, each emblem fully separated from the others, same size, front view.
Each emblem is a heater shield shape with a raised rim, its center left as a smooth flat plate (no symbol in the
middle third: the game writes the player's level number there), decorations only around the rim and behind the shield.
The six ranks, from left to right, showing a clear progression in richness:
1. Recruit: studded brown leather over wood, a plain short sword hanging behind, worn and simple.
2. Squire: rough grey iron with rivets, two crossed swords behind the shield.
3. Knight: polished bluish steel, a knight's helm crest on top, blue enamel band.
4. Champion: steel with deep red enamel and ruby studs, bronze laurel branches around the sides.
5. Hero: silver with violet amethyst gems, a pair of spread silver wings behind the shield.
6. Legend: solid gold with glowing golden flames rising behind, a golden laurel crown on top, small sparkling jewels.
Art style: flat 2D vector game icons in a low-poly faceted style, built from large angular polygonal facets, no outlines,
2 or 3 flat tones per material separated by hard edges, warm muted palette, readable at 24 pixels.
No text, no letters, no numbers, no watermark, no frame, no shadow on the background.
```

## 2. Les hauts faits

Un médaillon rond, le même pour tous (bord de bronze patiné), et **un seul symbole** au centre qui dit l'exploit.
La couleur du fond du médaillon dit la catégorie :

| Catégorie | Fond du médaillon |
|---|---|
| Apprentissage | parchemin crème |
| Duels contre l'IA | bleu nuit |
| Exploits | cramoisi profond |
| Factions | la couleur de la faction (voir la ligne) |
| À venir | ardoise |

Une planche par catégorie (6 à 11 médaillons), en une ou deux rangées, dans l'ordre du tableau.

| id | Haut fait | Symbole |
|---|---|---|
| `lecon-but` | Bienvenue dans l'arène | une porte d'arène ouverte |
| `lecon-deplacement` | Premiers pas | une empreinte de botte et une flèche |
| `lecon-cac` | Premier sang | une épée avec une goutte rouge |
| `lecon-distance` | Œil de lynx | un œil de félin et une flèche |
| `lecon-competences` | Maître des arcanes | un livre ouvert d'où jaillit une étincelle |
| `lecon-tour` | Stratège | un sablier sur une carte |
| `premiere-victoire` | Baptême du feu | une flamme dans une coupe |
| `victoire-facile` | Échauffement | un mannequin d'entraînement en paille |
| `victoire-normal` | À armes égales | deux épées croisées de même taille |
| `victoire-difficile` | Briseur de machines | un rouage brisé en deux |
| `duels-10` | Habitué de l'arène | des gradins d'arène |
| `victoires-10` | Vétéran | une épée ébréchée et un bouclier cabossé |
| `victoires-50` | Champion de l'arène | une coupe de vainqueur |
| `victoires-100` | Légende vivante | une statue de héros sur un socle |
| `sans-egratignure` | Sans une égratignure | un bouclier intact qui brille |
| `dernier-debout` | Dernier debout | un seul guerrier debout, l'épée plantée |
| `tour-de-force` | Tour de force | trois crânes en triangle |
| `massacre` | Fléau de l'arène | une hache sanglante |
| `ange-gardien` | Ange gardien | une aile blanche autour d'un cœur |
| `eclair` | Éclair | un éclair doré |
| `aux-points` | Aux points | une balance penchée |
| `porte-etendard` | Porte-étendard | une bannière plantée |
| `faction-devian` … `faction-scribs` | Fierté (faction) | l'emblème de la faction, sur sa couleur |
| `grand-voyageur` | Grand voyageur | une boussole entourée de dix petits joyaux de couleur |
| `en-ligne-1` | Premier adversaire | deux silhouettes face à face |
| `en-ligne-victoire` | Gloire publique | une couronne de lauriers et des rayons |
| `campagne` | Conquérant | un drapeau planté sur une montagne |

```text
A sprite sheet of <N> round achievement medallions for a fantasy tactics video game, arranged in <rows> evenly spaced
on a plain flat magenta background (#FF00FF), each medallion fully separated from the others, same size, front view.
Every medallion has the same frame: a thick round rim of aged bronze with small rivets, and a flat <category color>
enamel center. Inside the center, one single bold symbol, centered, large and readable at 32 pixels:
1. <symbol 1>
2. <symbol 2>
...
Art style: flat 2D vector game icons in a low-poly faceted style, built from large angular polygonal facets, no outlines,
2 or 3 flat tones per material separated by hard edges, warm muted palette, a soft inner glow on the symbol only.
No text, no letters, no numbers, no watermark, no shadow on the background.
```

Remplacer `<N>`, `<rows>` (« a single row » jusqu'à 6, sinon « two rows »), `<category color>` (tableau des
catégories, en anglais : cream parchment, midnight blue, deep crimson, slate grey) et la liste des symboles (traduits
en anglais) par ceux de la planche. Pour les factions, joindre la planche des emblèmes de faction comme référence.
