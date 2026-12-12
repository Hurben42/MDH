# Bannière du didacticiel

Affichée en haut de la liste des leçons (page Didacticiel), entre le titre et la barre de progression. L'idée : un
clin d'œil. **Bawal** (Kawap), en pause, est assis devant un **ordinateur** vu de trois quarts, la tête penchée, curieux
et captivé ; sur l'écran, le **didacticiel du jeu** lui-même (le plateau d'entraînement, la grille, des petits héros).
Le héros apprend à jouer… à son propre jeu.

| Point | Attendu |
|---|---|
| Format | **Bandeau large**, environ 2400 × 720 px (10:3) |
| Héros | **Bawal** seul, à gauche du centre, en buste ou assis, vu de trois quarts, tourné vers l'écran |
| Ordinateur | À droite du héros, de trois quarts : on voit l'écran de face et assez grand pour lire le dessin |
| Écran | Le plateau du didacticiel dessiné en petit : grille en losange vue de dessus, cases bleues de déplacement, deux ou trois petits héros, une coche verte ; **aucun texte** |
| Bords | Gauche et droite plus calmes : le jeu peut rogner un peu le bandeau sur un écran étroit |
| Fichier | `src/assets/ui/didacticiel-banniere.webp` (ou `.png` / `.jpg`) : le jeu la prend toute seule |
| Références à joindre | `src/assets/heroes/kawap/bawal-se.png` (le héros) et `src/assets/ui/victoire-1.webp` (le style) |

## Prompt

```text
Wide 10:3 banner illustration for a fantasy tactics video game, for the tutorial page. A funny, warm wink:
a fantasy hero on his break, learning to play the very game he lives in, on a computer.
Use the attached character sheet as the exact design of the hero: same scales, crest, outfit and colors.
Use the attached victory illustration as the style reference.

Hero: Bawal, a lean wiry lizard man with sandy yellow scales, a spiky crest of turquoise fins along his head and neck,
glowing amber eyes, a teal sleeveless tunic, segmented brown leather armor plates with brass rivets on the shoulders,
a red belt with a brass horn flask and gold coins, a long whip-like tail. His two round ring-blades are off duty:
hung on the back of his chair, the lightning gone, just a tiny spark left.
Pose: sitting on a rough wooden stool, seen in three-quarter view from behind his shoulder, leaning toward the screen,
head tilted, eyes wide open, a curious and fascinated half-smile showing small sharp teeth; one clawed hand on a
chunky mouse, the other scratching his crest in concentration; his tail curled happily around the stool leg.

The computer, on a sturdy wooden camp table to the right of the hero, in three-quarter view so its screen is clearly
visible and large: a chunky retro computer monitor carved in wood and brass, as if made by fantasy craftsmen, with a
glowing screen. ON THE SCREEN, drawn in the same low-poly style: a small fantasy tactics game board seen from above at
an isometric angle, a diamond-shaped grid of sandy tiles, a few tiles highlighted in soft blue, three tiny heroes on the
grid, one with a small yellow selection ring, a round green check mark badge in a corner. The screen glow lights the
hero's face in a soft cool light.

Setting: a cozy training camp tent at the edge of a sunny wooden arena: a canvas wall with a pinned parchment map,
a wooden training dummy, a mug of steaming tea and a half-eaten fruit next to the keyboard, a pile of scrolls and two
practice wooden swords leaning in the corner; warm afternoon light coming from the left.

Composition: the hero left of center, the computer right of center, both large; the left and right ends of the banner
are calmer and simpler (tent canvas, soft shadows) so they can be cropped.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; warm golden palette with the turquoise crest and the cool blue
screen glow as accents. Light-hearted, curious, cozy mood.

No text anywhere, no letters, no numbers, no logo, no watermark, no signature, no frame, no border; nothing written on
the screen.
```

### Variantes utiles

- Avec les trois héros du didacticiel : « Behind him, slightly blurred, Kaliana and Gramdah lean over his shoulders
  to look at the screen too » (joindre aussi `kaliana-se.png` et `gramdah-se.png`).
- Si l'écran est trop petit : « the monitor screen takes about a third of the banner height ».
- Si le générateur écrit sur l'écran : ajouter en tête « The screen shows only a drawing, no text, no interface
  labels. ».
