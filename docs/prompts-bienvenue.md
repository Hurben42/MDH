# Illustration de bienvenue (nouveau compte)

Affichée en grand pendant 5 secondes juste après le choix du pseudo. Même famille que les images de victoire
(`src/assets/ui/victoire-*.webp`) : un héros triomphant au centre, un **ruban de parchemin vide** en haut sur lequel
le jeu écrit « Bienvenue, <pseudo> ! ». Le héros : **Oka** (Scribs), qui brandit son sabre vers le ciel.

| Point | Attendu |
|---|---|
| Format | **Paysage 16:9**, environ 2000 × 1125 px |
| Ruban | Parchemin **vide**, centré, dans le haut de l'image (vers 12 % de la hauteur), environ 60 % de la largeur |
| Héros | Au centre, en pied, sabre levé ; la tête sous le ruban, sans le toucher |
| Bas de l'image | Plus calme et plus sombre : le jeu y affiche une ligne de texte et la barre des 5 secondes |
| Fichier | `src/assets/ui/bienvenue.webp` (ou `.png` / `.jpg`) : le jeu la prend toute seule |
| Références à joindre | `src/assets/heroes/scribs/oka-se.png` (le héros) et `src/assets/ui/victoire-1.webp` (le style) |

Si le ruban n'est pas à la bonne hauteur, la position du titre se règle avec `--wl-banner-y` dans
`src/components/account.css`.

## Prompt

```text
Wide 16:9 landscape splash illustration for a fantasy tactics video game, welcoming a new player into the arena.
Use the attached character sheet as the exact design of the hero: same mask, colors, feathers and outfit.
Use the attached victory illustration as the style reference.

Hero: Oka, a tall slender owl-skull assassin: a bone-white owl skull mask with glowing green eyes,
a huge mane and cloak of long cream-white feathers ending in dark tips, wrapped arms with grey-green skin,
a parchment tablet with ink runes hanging on the chest, a round golden seal on the belt with two small scroll cases,
a dark red cloth skirt with black feather tassels, feathered shins and taloned bird feet.
Pose: standing in the exact center on a carved stone pedestal, full body visible, one foot forward, heroic low angle;
he raises his long curved single-edged saber high above his head with the right arm, the blade glowing acid green
and catching a flash of light at its tip; the left hand is open toward the viewer in a welcoming gesture;
the feather cloak spreads wide behind him like wings, lifted by the wind.

Composition: at the top center, a wide empty ornamental title banner: a horizontal ribbon of aged parchment with
folded swallow-tail ends, about 60 percent of the image width, completely blank, no text, no letters, no symbols.
The hero's raised blade points up toward the banner but does not cover it.
Behind the hero, a huge burst of golden light rays radiating from the center, sparks and drifting paper scraps and
feathers in the air. Setting: inside a grand sunlit fighting arena, stone arches and tiers of cheering silhouetted
crowd on both sides, colorful faction pennants and banners hanging from tall poles, two flaming braziers framing
the hero left and right, piles of gold coins and parchment scrolls at the foot of the pedestal.
The bottom sixth of the image is darker and simple (shadowed sand and the pedestal base), with no important detail.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material
separated by hard edges; exaggerated chunky cartoon proportions; warm golden palette with the saber's acid green
glow and the cream feathers as accents. Epic, triumphant, welcoming mood.

No text anywhere, no letters, no logo, no watermark, no signature, no frame, no border.
```

### Variantes utiles

- Si le générateur écrit sur le ruban : ajouter en tête « The banner is intentionally left empty. ».
- Si Oka ne ressemble pas au modèle : « keep the owl skull mask and the cream feather cloak exactly as in the reference ».
- Si le sabre sort de l'image : « the whole saber stays inside the frame, below the banner ».
