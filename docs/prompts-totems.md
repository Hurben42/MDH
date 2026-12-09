# Totems de Kaliana : illustrations de carte

Fenêtre de choix de **Planté totémique** (Kaliana, Kawap) : une carte par totem, avec son bonus. Tant que les
illustrations manquent, chaque carte montre l'image du totem en jeu (`src/assets/tiles/totems/totem-<type>.png`, voir
`docs/prompts-arenes.md`, § Totems de Kaliana) sur un fond à la couleur de l'élément.

Les illustrations vont dans `src/assets/ui/totems/carte-<type>.webp` (`feu`, `eau`, `foudre`, `terre`) : dès qu'un
fichier est là, le jeu l'affiche sur la carte à la place de l'image du totem. Rien d'autre à coder.

**Référence à joindre** : les quatre images des totems en jeu (`src/assets/tiles/totems/totem-*.png`), pour que
l'illustration montre exactement le même totem (même poteau sculpté, même visage d'oiseau, mêmes plumes, mêmes bandes
peintes). Une seule planche, les quatre cartes côte à côte : le style reste le même d'une carte à l'autre.

## Installation

Planche reçue : je la découpe en quatre (une carte par quart, de gauche à droite : feu, eau, foudre, terre), je
retire les marges et j'enregistre chaque carte en WebP de 400 px de large dans `src/assets/ui/totems/`.

## Prompt (planche des quatre cartes)

```text
Four vertical card illustrations for a fantasy tactics board game, side by side on a single landscape image with a
16:9 aspect ratio, each card with a 3:4 portrait aspect ratio, the four cards evenly spaced with a thin gap of plain
black between them. Hand-painted stylized illustration in exactly the same style as the reference images: soft
painterly brushwork, chunky readable shapes, warm gentle highlights, rich saturated colors, a polished mobile strategy
game look. No text, no letters, no numbers, no frame, no border, no card UI: only the painted scene filling each card.

Each card shows one shamanic tribal totem pole, exactly the same totem as in the reference images: a carved wooden
pole with a stylized bird-of-prey face with glowing eyes, wooden wings or horns on its head, pale feathers hanging on
its sides and a painted cloth band with a diamond pattern, planted in a small mound of earth, stones and dry grass. The
totem stands in the lower middle of the card, seen from slightly below so that it looks proud and powerful, filling
about two thirds of the card height. Its elemental spirit rises from the top of the pole and its element fills the
atmosphere around it. The bottom quarter of each card fades into a dark shadowed ground, simple and calm (text will be
written over it in the game).

From left to right:
1) Fire totem: a roaring flame bursting from the top of the pole, orange and red painted bands, glowing orange eyes;
   background of a dusk red desert sky with drifting embers and heat haze, warm orange light on the wood.
2) Water totem: a curling wave of clear blue water spiralling from the top of the pole with floating droplets,
   turquoise and blue bands, glowing cyan eyes; background of a misty blue oasis at night with soft reflections.
3) Lightning totem: crackling yellow lightning bolts and sparks arcing around the top of the pole, golden yellow
   bands, glowing yellow eyes; background of a dark storm sky with bright forks of lightning in the distance.
4) Earth totem: floating rock fragments and green leafy vines rising from the top of the pole, green and ochre bands,
   glowing green eyes; background of red sandstone cliffs and green sagebrush under a calm golden light.

Same camera, same scale, same lighting direction and same composition on all four cards: only the element, its
colors and the background change.
```

## Retouche (un totem ne ressemble pas à celui du jeu)

```text
Keep the composition, the background and the element of this card exactly as they are. Repaint only the totem pole so
that it matches the reference image exactly: same carved bird-of-prey face, same wooden wings on its head, same pale
feathers on its sides, same painted cloth band with a diamond pattern, same mound of earth and stones at its base.
```
