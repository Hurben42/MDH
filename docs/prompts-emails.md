# Illustrations des e-mails du compte

Une image d'en-tête épique pour chacun des deux e-mails (`docs/emails/`), dans le même style que les illustrations
du jeu (victoire, échange d'orbes) : low-poly à facettes, couleurs chaudes, lumière dorée.

| Point | Attendu |
|---|---|
| Format | **Paysage 2:1**, environ 1200 × 600 px ; affichée à 520 px de large dans l'e-mail |
| Texte | **Aucun** : le titre est écrit par l'e-mail lui-même, sous l'image |
| Bas de l'image | Plus sombre, il se fond dans le fond de l'e-mail (`#1c140c`) |
| Poids | Moins de 150 Ko (JPG qualité 80) : les messageries chargent mal les images lourdes |
| Fichiers | `public/emails/confirmation.jpg` et `public/emails/mot-de-passe.jpg` |

Les messageries n'affichent une image que si elle est **en ligne** : l'image ne sera visible qu'une fois le jeu
déployé (adresse du type `https://<domaine>/emails/confirmation.jpg`). La ligne `<img>` est prête, en commentaire,
en tête de chaque modèle : la décommenter et y mettre la bonne adresse.

## 1. Confirmation d'inscription — « Bienvenue dans l'arène ! »

Les portes de l'arène s'ouvrent devant le nouveau joueur ; ses futurs héros l'attendent.

```text
Wide landscape header illustration for a fantasy tactics video game welcome email, 2:1 aspect ratio.

Composition: seen from inside a dark stone tunnel looking out, two massive wooden arena gates reinforced with
iron bands swing wide open toward the viewer, revealing a sunlit circular battle arena beyond, warm golden light
and dust motes pouring through the opening onto the tunnel floor; this bright opening is in the exact center
and is the main light source.
In the light of the gateway, small in the distance but clearly readable as silhouettes with colored highlights,
a group of five heroes from different fantasy factions turns toward the viewer as if welcoming a new recruit:
a stocky bearded dwarf raising a rune hammer, a slender elf archer with a longbow, a dragon-headed warrior with
orange scales and a flaming sword, a small gnome engineer with brass goggles waving, and a hooded feathered shaman
with a glowing staff.
Above the arena, colorful faction banners and pennants flutter on tall poles; confetti of gold sparks in the air.
The left and right thirds show the dark tunnel walls with lit torches in iron sconces.
The bottom fifth of the image is dark and simple (shadowed stone floor of the tunnel), with no important detail.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material
separated by hard edges; exaggerated chunky cartoon proportions; muted warm earthy palette with strong golden light
as the accent. Epic, triumphant, welcoming mood.

No text anywhere, no letters, no logo, no watermark, no signature, no frame, no border.
```

## 2. Mot de passe oublié — « Un nouveau mot de passe ? »

Une clé ancienne et lumineuse posée devant un coffre scellé : on retrouve l'accès à son trésor.

```text
Wide landscape header illustration for a fantasy tactics video game email about recovering a lost password,
2:1 aspect ratio.

Composition: in the exact center, an ornate ancient golden key floats in the air, slowly turning, glowing with
warm magical light, small runes shimmering along its shaft; it is the main light source.
Below and behind it, a heavy treasure chest of dark wood and iron sits on a stone pedestal, its big padlock
glowing faintly in answer to the key, a thin line of golden light leaking from under the lid.
Around the chest: scattered gold coins, a rolled parchment map, a small hourglass, and two hero weapons leaning
against it (a rune hammer and a longbow) as if left by their owners.
Setting: a quiet stone vault at night, carved arches fading into darkness, a single torch on each side.
The bottom fifth of the image is dark and simple (shadowed stone floor), with no important detail.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material
separated by hard edges; exaggerated chunky cartoon proportions; muted warm earthy palette with the key's golden
glow as the strong accent. Mysterious, reassuring, precious mood.

No text anywhere, no letters, no logo, no watermark, no signature, no frame, no border.
```

### Variantes utiles

- Pour coller aux images de victoire, joindre une de `src/assets/ui/victoire-*.webp` comme référence de style.
- Si les héros sont trop petits : « the heroes occupy the middle third of the image height ».
- Si le générateur ajoute du texte : ajouter en tête « The image contains no text at all. ».
- Une fois l'image prête : la réduire à 1040 × 520 px (deux fois la largeur affichée, net sur écran Retina).
