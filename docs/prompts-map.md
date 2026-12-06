# Génération des décors de la map (tiles isométriques)

> Remplacé par [prompts-arenes.md](prompts-arenes.md) : une arène par faction, tuiles rangées par arène dans
> `src/assets/tiles/<arène>/`. Ce document garde l'historique des deux cartes de bêta.

## Map bêta v2 : terres volcaniques (décor `src/assets/backgrounds/arena-volcan.webp`)

Le plateau est posé au milieu du décor peint (dalles de pierre poussiéreuses, fissures de lave, rochers déchiquetés,
branches mortes aux braises, os, poteau à chaîne). Les tiles reprennent ces éléments, **mêmes noms de fichiers** qu'avant :
le jeu les branche sans changement de code.

| Fichier | Élément | Rôle |
|---|---|---|
| `floor-3` | dalles de pierre nues, poussière, touffe d'herbe sèche | sol par défaut |
| `floor-1` | mêmes dalles avec quelques fines veines de lave | bord des taches |
| `floor-2` | dalles fendues, larges fissures de lave rougeoyantes | cœur des taches (décoratif, sans effet de jeu) |
| `plant` | arbre mort calciné aux bourgeons de braise (~1,5 case) | obstacle haut |
| `crate` | poteau de bois à pointes avec lourde chaîne, sur un tas de pierres | obstacle |
| `rock` | amas de rochers volcaniques déchirés, lueur de lave à la base | obstacle |
| `sprout` | côtes blanchies et touffe d'herbe sèche | décor au sol |

Joins le décor comme **référence de style** ; découpe ensuite avec
`python3 scripts/slice-sheet.py <planche> src/assets/tiles floor-1 floor-2 floor-3 plant crate rock sprout`.

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same hand-painted style, palette and mood
as the reference background image: soft stylized painterly brushwork, dusty warm grey-brown stone, dusky purple shadows,
glowing orange lava light, charred wood, bleached bones, soft light from the upper left; consistent scale and camera angle.
All assets are separate, evenly spaced in a clean grid with generous empty space between them, nothing overlapping.

Row 1, three floor tiles, each a thin square slab in true 2:1 isometric projection
(the top face is a diamond exactly twice as wide as it is tall; the two front side faces show a thin rocky edge,
about one tenth of the tile width), all three exactly the same size and orientation so they tile seamlessly together:
1) dusty warm grey-brown flagstones with soft rounded cracks and a few thin glowing orange lava seams in the cracks,
2) the same flagstones broken apart by wide glowing orange lava cracks with dark charred edges,
3) the same flagstones plain and dusty, with a little ash and one small tuft of dry grass.

Row 2, three obstacles, each standing on an area the size of one floor tile, same isometric angle:
4) a charred dead tree with twisted bare branches and small glowing ember buds, about one and a half tiles tall,
5) a weathered wooden stake post with sharp spikes and a heavy iron chain wrapped around it, planted in a small pile of dark stones, about one and a half tiles tall,
6) a cluster of jagged dark volcanic rock shards with a faint orange lava glow at their base, about one tile tall.

Row 3, one small decoration:
7) a few bleached rib bones sticking out of the ground with a small tuft of dry grass, about a quarter of a tile tall.

On a plain flat solid magenta (#FF00FF) background, no ground plane around the assets, no cast shadows on the background,
no text, no labels, no signature, no watermark, no frame.
```

### Décor en 16:9 (pour les écrans larges)

Le décor actuel est en portrait : sur un écran d'ordinateur on ne voit que la bande de sol autour du plateau.
Avec le décor joint en référence :

```text
Recompose this exact background as a wide 16:9 landscape illustration, same scene, same hand-painted style, palette and lighting:
a large empty flat area of dusty cracked flagstones with thin glowing lava seams filling the center and lower middle of the image,
evenly lit and free of objects (a game board will be placed on it); behind it, the burning lava cave and jagged collapsed rocks
under a dusky purple sky with smoke; on the left, the dark wooden hut with the chained post; dark rocks and charred branches
with glowing embers in the bottom corners, kept small so they frame the scene without covering the center.
No characters, no text, no signature, no watermark, no frame.
```

---

## Map bêta v1 : plancher moussu (remplacée)

Thème de la map de bêta test : **plancher en bois envahi de mousse turquoise** + **plante aux feuilles orange**,
dans le style peint de la planche de référence (tiles épaisses, plantes peintes, lumière douce).

## Ce dont la map a besoin

La carte de bêta fait 12 × 12 cases, avec 7 obstacles de 3 types (aujourd'hui : rocher, arbre, caisse).

| # | Élément | Rôle dans le jeu | Remplace |
|---|---|---|---|
| 1 | Plancher moussu, mousse moyenne | sol principal | herbe |
| 2 | Plancher très moussu | variante de sol (taches) | terre |
| 3 | Plancher presque nu, bois usé | variante de sol (rare) | — |
| 4 | Grande plante aux feuilles orange | obstacle haut (bloque la vue) | arbre |
| 5 | Caisse en bois moussue | obstacle | caisse |
| 6 | Bloc de pierre moussu | obstacle | rocher |
| 7 | Petite pousse orange entre deux planches | décor au sol, sans effet | touffes d'herbe |

## Contraintes techniques

- **Projection isométrique 2:1** : le dessus d'une tile est un losange **deux fois plus large que haut**
  (c'est la grille du plateau). Épaisseur visible sur les deux faces avant ≈ 1/8 de la largeur.
- **Même angle et même lumière** pour tout : lumière venant du **haut-gauche**.
- **Fond blanc uni** (le jeu le retire tout seul), aucun sol ni ombre autour des éléments.
- Les 3 planchers doivent **se raccorder** entre eux (planches orientées pareil, mêmes bords).
- Les obstacles sont posés sur **une seule case** : leur base tient dans le losange d'une tile.

## Prompt recommandé : une planche unique

Une seule image pour tout garantit le même style, la même lumière et la même échelle.
Joins la **planche de référence** comme image de style si l'outil le permet. Je découperai la planche moi-même.

```text
Isometric game asset sheet for a fantasy tactics board game, hand-painted stylized look,
same art style as the reference image: soft painted textures, chunky readable shapes, gentle highlights,
soft light coming from the upper left, consistent scale and camera angle for every asset.
All assets are separate, evenly spaced in a clean grid with generous empty space between them, nothing overlapping,
on a plain pure white background, no cast shadows on the background, no text, no labels, no frame.

Row 1, three floor tiles, each a thick square slab in true 2:1 isometric projection
(the top face is a diamond exactly twice as wide as it is tall, the two front side faces show the slab thickness),
all three tiles the exact same size and orientation so they tile seamlessly together:
1) weathered brown wooden planks with patches of turquoise moss growing over about a third of the surface,
2) the same wooden planks almost fully covered in thick turquoise moss, only a few planks visible,
3) the same wooden planks, worn and bare, only tiny specks of turquoise moss in the cracks.

Row 2, three obstacles, each standing on an area the size of one floor tile, same isometric angle:
4) a tall lush plant with large orange and red leaves on a green stem, about one and a half tiles tall,
5) a sturdy wooden crate with iron corners, turquoise moss creeping on its top and sides, about one tile tall,
6) a squat mossy grey stone block with cracks and turquoise moss on top, about one tile tall.

Row 3, one small decoration:
7) a small sprout of orange leaves, ground decoration, about a quarter of a tile tall.
```

## Si l'outil mélange tout : un élément à la fois

Garde le début du prompt (jusqu'à « no frame. »), joins la référence **et la première tile réussie**,
puis remplace la fin par un seul élément, par exemple :

```text
Single asset: one thick square floor slab in true 2:1 isometric projection (top face is a diamond twice as wide as tall),
weathered brown wooden planks with patches of turquoise moss over about a third of the surface. Same style as the reference images.
```

## Découper une planche et la brancher

```bash
python3 scripts/slice-sheet.py <planche.webp> src/assets/tiles floor-1 floor-2 floor-3 plant crate rock sprout
```

Le script retire le fond, sépare les éléments et les nomme dans l'ordre de lecture (ligne par ligne, de gauche à droite).
Le plateau utilise automatiquement les fichiers présents dans `src/assets/tiles/` et garde le rendu dessiné pour ceux qui manquent :

| Fichier | Utilisation |
|---|---|
| `floor-1` | mousse moyenne : bord des taches de mousse, quelques cases isolées |
| `floor-2` | très moussu : cœur des taches |
| `floor-3` | bois nu : sol par défaut |
| `plant` | obstacle « arbre » |
| `crate` | obstacle « caisse » |
| `rock` | obstacle « rocher » |
| `sprout` | décor sur ~14 % des cases libres |

Réglages de taille et de position des obstacles : `OBSTACLE_TILES` dans `src/components/IsoBoard.jsx`.
