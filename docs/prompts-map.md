# Génération des décors de la map (tiles isométriques)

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
