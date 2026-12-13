# Chant de la terre (passif d'armée des Zamba) : illustrations de la fenêtre

La fenêtre du compteur de critiques (`SongModal` dans `src/components/Hud.jsx`) n'a aujourd'hui aucune image. Deux
pistes, qui se complètent :

1. **un bandeau illustré** en tête de fenêtre (recommandé : c'est ce qui donne l'ambiance) ;
2. **deux icônes peintes**, « critique fait » et « critique subi », à la place des marques actuelles.

Depuis le 13 décembre, la fenêtre et le compteur montrent le critique **comme sur les dés** (le même signe, violet
pour les critiques faits, rouge pour ceux qu'on subit). Si l'icône `src/assets/icons/dice/crit.png` existe, les dés
et la fenêtre la prennent tout seuls.

## 1. Bandeau de la fenêtre

Fichier attendu : `src/assets/ui/chant-de-la-terre.webp` (à brancher dans la fenêtre une fois l'image faite). Joindre
un héros Zamba (`src/assets/heroes/zamba/drill-se.png`) pour le style.

```text
Wide banner illustration for a fantasy tactics video game window, very wide format 3:1, no text: "the Song of the
Earth", the war chant of a tribe of beast-folk warriors of the African savanna. At dusk, in a circle of trampled red
earth among green savanna grass, three tall wooden war drums with stretched hide and rows of red, white and blue
Maasai beads are being beaten; around them, seen from behind and from the side as dark silhouettes, beast-folk
warriors (a buffalo, a rhinoceros, a lioness, a mandrill shaman with a staff) stamp the ground and raise their spears
and tall oval Maasai shields. From the ground under the drums, rings of warm golden light spread outward like sound
waves, lifting small stones, dust and blades of grass. Behind them, a huge orange and violet sunset sky and one
flat-topped umbrella acacia tree in silhouette.
Composition: the drums and the rings of light in the center; the left and right thirds calmer and darker; the bottom
edge fades to very dark brown, almost black, so that the picture melts into a dark window below it.
Style: flat 2D vector illustration in a low-poly faceted style, the same as the attached hero: no outlines, large
clean shapes, 2 or 3 flat tones per material, warm savanna palette (gold, orange, red earth, deep violet shadows,
touches of green). No text, no letters, no numbers, no frame, no watermark.
```

## 2. Icônes : critique fait, critique subi

Une planche de 2 icônes. Fichiers : `src/assets/icons/dice/crit.png` (critique fait : sert aussi aux dés) et
`src/assets/icons/zamba/critique-subi.png` (à brancher dans la fenêtre).

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/dice crit critique-subi
```

(puis déplacer `critique-subi.png` dans `src/assets/icons/zamba/`.)

```text
Game icon sheet for a fantasy tactics video game: exactly 2 square icons side by side, separated by a wide empty gap,
each centered in its own half, the same size, nothing cropped.
1) CRITICAL HIT DEALT: a sharp eight-pointed burst, like a spark of impact, bright violet and lilac with a white
   core, four long points and four short ones, a few tiny shards flying outward. It reads as "a critical strike that
   lands". Nothing else in the icon.
2) CRITICAL HIT TAKEN: the same eight-pointed burst, same size and same place, but red and orange, striking the
   front of a tall pointed-oval Maasai shield (cream, red and dark brown pattern) that is cracked from top to bottom
   by the blow. It reads as "a critical strike received".
Both icons share the same shape language so that they are clearly a pair: only the color and the cracked shield
differ.
Style: flat 2D vector game icon in a low-poly faceted style, no outlines, 2 or 3 flat tones per color separated by
hard straight edges, light from the upper left, very readable at 24 px. No text, no letters, no numbers, no frame,
no border, no background plate.
Background: plain flat magenta (#FF00FF), no gradient, no shadow.
```
