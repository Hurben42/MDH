# Écran des factions : l'illustration fantôme du camp vide

Tant qu'aucune faction n'est choisie, le camp affiche « Choisissez une faction » sur une image à peine visible. Jusqu'ici
c'était le décor d'une faction au hasard avec ses héros, en grisaille : on voyait le rectangle du décor. Cette image le
remplace : **un duel de deux héros, sans aucun décor**, que le jeu incruste en transparence dans le fond de l'écran.

| Point | Attendu |
|---|---|
| Format | **Paysage 16:9**, la plus haute résolution proposée |
| Fond | Magenta uni `#FF00FF` : je le retire, il ne reste que les deux héros |
| Couleurs | Normales : c'est le jeu qui passe l'image en grisaille et à environ 8 % d'opacité |
| Lisibilité | Deux silhouettes nettes et bien séparées, car à cette opacité on ne lit plus que les contours |
| Centre | Un vide entre les deux héros, au milieu : le jeu y écrit « Choisissez une faction » |

Joindre [oka-se.png](../src/assets/heroes/scribs/oka-se.png) et [thorak-se.png](../src/assets/heroes/nain/thorak-se.png)
en précisant : « the two attached images are the exact character references ». Pour un autre duel, joindre deux
autres héros et changer les deux courtes descriptions entre parenthèses dans le prompt.

Fichier attendu : `src/assets/ui/selection/fantome-duel.png` (je le détoure et je le branche à la place du décor).

## Prompt

```text
Illustration for a fantasy tactics video game: a duel between exactly two characters, with no scenery at all.
Use the two attached images as the exact character references: same faces, same body proportions, same outfits,
same colors, same weapons, nothing added, nothing removed. Image format: wide landscape 16:9.

Composition: the character of the first attached image (the small bird-headed assassin) stands on the
left third of the image, turned toward the right, crouched low and ready to leap, weapon drawn back. The character
of the second attached image (the stocky dwarf warrior) stands on the right third, turned toward the left, feet
planted wide, weapon raised in a guard. They face each other and stare each other down, just before the first blow.
Both are full-body, entirely visible from head to feet, drawn large, each one filling about three quarters of the
height of the image, at the correct relative size (the dwarf broader, the bird creature thinner). A wide empty gap
stays between them in the center of the image: nothing crosses it, not a weapon, not a cape, not a feather. They
stand on the same invisible horizontal ground line.

Each character must have a bold, simple, instantly readable silhouette, clearly separated from the other: the image
will be shown very faint, as a ghosted watermark, so the outer shapes matter more than the inner details.

Art style, same as the references: flat 2D vector illustration in a low-poly faceted style, every form built from
large angular polygonal facets like geometric papercraft; no outlines, no line art; each material painted with only
2 or 3 flat tones separated by hard straight edges; no gradients, no texture, no painterly brushwork, no glow halos;
soft light from the upper left.

No visual effects at all: no sparks, no slashes of light, no smoke, no dust, no motion lines, no magic, no floating
symbols.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no
contact shadow, no scenery, no sky, no text, no labels, no names, no logo, no signature, no watermark, no frame.
```
