# Illustration de l'échange d'orbes

Une image d'en-tête pour la fenêtre « Échange d'orbes » : plusieurs héros de factions différentes rassemblés devant
une grande orbe lumineuse qui flotte, avec une **bannière de titre vide** en haut. Le jeu écrit lui-même
« Échange d'orbes » sur la bannière (le texte généré par les IA est rarement propre).

| Point | Attendu |
|---|---|
| Format | **Paysage 8:3**, environ 1600 × 600 px (PNG, WebP ou JPG) |
| Bannière | Ruban de parchemin / tissu **vide**, centré, dans le quart supérieur de l'image, à peu près 45 % de la largeur |
| Orbe | Au centre, juste sous la bannière ; c'est la source de lumière principale |
| Bas de l'image | Plus sombre et calme : il se fond dans le bois de la fenêtre |
| Fichier | `src/assets/ui/orb-shop.webp` (ou `.png` / `.jpg`) : la fenêtre l'affiche entière, en 8:3 |

Si la bannière n'est pas à la bonne hauteur, la position du titre se règle avec `--orb-banner-y` dans
`src/components/orbshop.css`.

## Prompt

```text
Wide landscape header illustration for a fantasy tactics video game menu, 8:3 aspect ratio.

Composition: in the exact center, a large glowing magic orb floats in the air above a small carved stone pedestal,
swirling violet, magenta and deep blue cosmic energy inside a glossy crystal sphere, bright white core,
soft purple light rays and small sparkling motes spiraling around it; it is the main light source of the scene.
At the top center, above the orb, a wide empty ornamental title banner: a horizontal ribbon of aged parchment
with folded swallow-tail ends and thin gold trim, about 45 percent of the image width, completely blank,
no text, no letters, no symbols on it.

Around the orb, in a loose half circle on both sides, five heroes from different fantasy factions gaze up at it,
seen from slightly below, full upper bodies visible, nobody hiding the orb:
far left, a stocky bearded dwarf warrior with a huge rune-carved hammer and dark iron armor;
left, a slender elf archer in moss green leather with a longbow, leaves in the hair;
right, a dragon-headed humanoid warrior with orange scales, small horns and a flaming sword;
far right, a small clever gnome engineer with brass goggles, a backpack of pipes and a wrench;
behind the orb, slightly smaller, a hooded masked shaman with a feathered staff and glowing violet tattoos.
The heroes' faces and armor catch the purple glow on the side facing the orb, with warm torchlight from behind.

Setting: the inside of an ancient arcane vault at night, carved stone arches and pillars fading into darkness,
a few floating smaller orbs, scattered gold coins and gems at the base of the pedestal.
The bottom fifth of the image is darker and simple (shadowed stone floor), with no important detail.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal facets
like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated by hard edges;
exaggerated chunky cartoon proportions; muted warm earthy palette with the orb's violet glow as the strong saturated accent;
the orb itself may glow softly. Epic, inviting, treasure-shop mood.

No text anywhere, no letters, no logo, no watermark, no signature, no frame, no border.
```

### Variantes utiles

- Plus de factions : remplacer un héros par « a tall pale vampire warrior with very long arms and a spear » (Nalga)
  ou « a giant frost-bearded northern colossus wrapped in fur with an ice axe » (Dévian).
- Si le générateur écrit du texte sur la bannière : ajouter en tête « The banner is intentionally left empty. ».
- Si l'orbe est trop petite : « the orb is large, about one quarter of the image height ».
