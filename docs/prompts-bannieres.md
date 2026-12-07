# Bannières (capture de bannière)

Sur les arènes qui ont des bases, chaque équipe a une bannière : **bleue** pour le joueur 1, **rouge** pour le
joueur 2, frappée de l'emblème de sa faction. Il faut donc deux images par faction. Tant qu'elles manquent, le jeu
dessine la bannière lui-même (hampe, étoffe à deux pointes de la couleur de l'équipe, emblème de la faction).

Fichiers : `src/assets/banners/<faction>-bleu.png` et `src/assets/banners/<faction>-rouge.png`, avec le slug de la
faction (`scribs`, `nalga`, `nain`, `kawap`, `gnome`, `elfe`, `drakko`, `devian`, `necro`, `hexapoda`).

Une planche par faction : les deux bannières côte à côte. Joindre **l'emblème de la faction**
(`src/assets/factions/emblems/<faction>.png`) en précisant qu'il sert de motif, et une planche de héros déjà validée
pour le style.

```bash
python3 scripts/slice-sheet.py <planche> src/assets/banners <faction>-bleu <faction>-rouge
```

Fond **vert** : le magenta mangerait le rouge de l'étoffe. Pour les Elfes (emblème vert), garder le fond magenta et
demander « deep crimson red » pour la bannière rouge.

```text
Game asset sheet for a fantasy tactics video game: exactly two war banners standing side by side, evenly spaced with
a wide empty gap between them, same size and same ground line, both entirely visible, nothing cropped, seen in a 3/4
view from slightly above, turned toward the bottom-right of the image.

Art style, to follow exactly (same as the attached character sheet): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets; no outlines at all, shapes defined only by color; each
material painted with only 2 or 3 flat tones separated by hard straight edges; no gradients, no texture, no glow;
soft light from the upper left.

Each banner is a tall vertical hanging banner, not a flag: a dark wooden pole planted upright, a short horizontal
crossbar near the top with a small golden finial at each end and on the top of the pole, and a long rectangular cloth
hanging straight down from the crossbar, ending in two points (swallowtail) at the bottom, with a thin pale gold trim
along its edges and two short gold tassels. The cloth takes up about half of the pole's height. In the middle of the
cloth, the emblem from the attached emblem image, redrawn flat in pale gold and ivory, large and centered, readable
at small size. The foot of the pole ends in a short iron spike.

Left banner: the cloth is a strong royal blue (#3b82f6) with a darker blue shadow facet.
Right banner: exactly the same banner, the cloth is a strong red (#e0493c) with a darker red shadow facet.
Same pole, same emblem, same size and same pose for both: only the cloth color changes.

No characters, no ground, no base, no text, no letters, no numbers, no signature, no watermark, no frame.
Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

## Faction par faction

Ajouter une ligne au prompt pour accorder la hampe et les ornements à la faction :

| Faction | Ligne à ajouter |
|---|---|
| Hexapoda | `The pole is lacquered dark brown wood bound with pale straw rope, the finials are small amber beads.` |
| Nécro | `The pole is made of pale bone segments bound with rusty iron rings, the cloth edges are a little tattered.` |
| Drakko | `The pole is charred black wood with a small dragon claw as the top finial.` |
| Dévian | `The pole is pale birch wood wrapped in grey fur, with small icicles hanging from the crossbar.` |
| Nain | `The pole is thick dark oak with riveted iron bands and a small anvil-shaped finial.` |
| Gnome | `The pole is riveted grey steel with small brass gears at the ends of the crossbar.` |
| Elfe | `The pole is a living branch with a few small leaves and a vine twisting around it.` |
| Kawap | `The pole is pale driftwood with feathers and small bone charms hanging from the crossbar.` |
| Nalga | `The pole is dark wet wood crusted with small shells and a coral branch as the top finial.` |
| Scribs | `The pole is a bundle of dark reeds tied with red cord, with small paper scrolls hanging from the crossbar.` |
