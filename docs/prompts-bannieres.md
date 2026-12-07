# Bannières (capture de bannière)

Sur les arènes qui ont des bases, chaque équipe a une bannière : **bleue** pour le joueur 1, **rouge** pour le
joueur 2, frappée de l'emblème de sa faction. Deux visuels par couleur :

- **plantée** : la bannière debout sur sa base, ou plantée chez l'adversaire qui l'a capturée ;
- **portée** : la même en plus petit, fichée dans le dos du héros qui la porte. C'est une image posée par le jeu
  derrière le porteur : elle sert à tous les héros, aucun n'est à redessiner.

Tant qu'une image manque, le jeu dessine la bannière lui-même (une étoffe à deux pointes de la couleur de l'équipe,
sous une traverse dorée, avec l'emblème de la faction) ; sans image « portée », il réduit l'image « plantée ».

Fichiers, avec le slug de la faction (`scribs`, `nalga`, `nain`, `kawap`, `gnome`, `elfe`, `drakko`, `devian`,
`necro`, `hexapoda`) :

| Visuel | Joueur 1 | Joueur 2 |
|---|---|---|
| Plantée | `src/assets/banners/<faction>-bleu.png` | `src/assets/banners/<faction>-rouge.png` |
| Portée | `src/assets/banners/<faction>-bleu-portee.png` | `src/assets/banners/<faction>-rouge-portee.png` |

Une planche par faction : les quatre bannières, plantées en haut, portées en bas. Joindre **l'emblème de la faction**
(`src/assets/factions/emblems/<faction>.png`), qui sert de motif, et une planche de héros déjà validée pour le style.

```bash
python3 scripts/slice-sheet.py <planche> src/assets/banners <faction>-bleu <faction>-rouge <faction>-bleu-portee <faction>-rouge-portee
```

Fond **vert** : le magenta mangerait le rouge de l'étoffe. Pour les Elfes (emblème vert), garder le fond magenta et
demander « deep crimson red » pour les bannières rouges.

```text
Game asset sheet for a fantasy tactics video game: exactly four war banners in a grid of 2 columns and 2 rows, with
very wide empty gaps, nothing touching or overlapping, each banner entirely visible, nothing cropped, all seen in a
3/4 view from slightly above, turned toward the bottom-right of the image.

Art style, to follow exactly (same as the attached character sheet): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets; no outlines at all, shapes defined only by color; each
material painted with only 2 or 3 flat tones separated by hard straight edges; no gradients, no texture, no glow;
soft light from the upper left.

The banner, the same design for all four: a tall vertical hanging war banner, not a flag. A long rectangular cloth
hangs straight down from an ornate horizontal crossbar of dark wood capped with a golden finial at each end; the cloth
ends in two points (swallowtail) at the bottom, with a wide pale gold trim along its edges, a row of small gold studs
under the crossbar and two gold tassels at the points. In the middle of the cloth, the emblem from the attached emblem
image, redrawn flat in pale gold and ivory, large and centered, readable at small size. The cloth is the main shape:
it is wide and takes up most of the height.

Top row, the two PLANTED banners, large: the crossbar is carried by a slender, elegant standard pole no thicker than
the gold trim, almost hidden behind the cloth, which ends below the cloth in a short iron spike driven into a small
round carved stone foot. Left: the cloth is a strong royal blue (#3b82f6) with a darker blue shadow facet. Right:
exactly the same banner with a strong red cloth (#e0493c) with a darker red shadow facet.

Bottom row, the two CARRIED banners, about two thirds of the size of the top ones: the same cloth and crossbar,
mounted on a short thin back pole with two leather straps and a small bracket at its lower end, as worn on a warrior's
back; no stone foot, no spike. Left: royal blue cloth. Right: red cloth.

Within a row the two banners are identical except for the cloth color. Same emblem on all four.
No characters, no ground, no text, no letters, no numbers, no signature, no watermark, no frame.
Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

Sans hampe du tout (l'étoffe flotte, comme dans le dessin de secours) : remplacer le paragraphe « Top row » par
`Top row, the two PLANTED banners, large: no pole at all, the crossbar and its cloth float upright by magic above a
small round carved stone foot, with three tiny golden sparks under the cloth.` et garder le reste.

## Faction par faction

Ajouter une ligne au prompt, après le paragraphe « The banner », pour accorder la traverse, la hampe et les
ornements à la faction :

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
