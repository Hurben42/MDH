# Bannières (capture de bannière)

Sur les arènes qui ont des bases, chaque équipe a une bannière. Trois choses la définissent :

- le **cadre** (traverse, hampe, ornements) suit **l'arène** : ambre et paille sur la Ruche, glace sur le Lac givré… ;
- l'**emblème** sur l'étoffe suit **la faction de l'équipe** ;
- la **couleur** de l'étoffe suit le joueur : **bleue** pour le joueur 1, **rouge** pour le joueur 2.

Chaque bannière existe en deux versions : **plantée** (debout sur sa base, ou chez l'adversaire qui l'a capturée) et
**portée** (plus petite, à sangles, posée par le jeu dans le dos du porteur : aucun héros n'est à redessiner).

Fichiers, avec les slugs de l'arène et de la faction (`scribs`, `nalga`, `nain`, `kawap`, `gnome`, `elfe`, `drakko`,
`devian`, `necro`, `hexapoda`) :

| Visuel | Joueur 1 | Joueur 2 |
|---|---|---|
| Plantée | `src/assets/banners/<arène>/<faction>-bleu.png` | `src/assets/banners/<arène>/<faction>-rouge.png` |
| Portée | `src/assets/banners/<arène>/<faction>-bleu-portee.png` | `src/assets/banners/<arène>/<faction>-rouge-portee.png` |

Le jeu cherche d'abord la bannière de l'arène, puis une bannière générique de la faction
(`src/assets/banners/<faction>-bleu.png`), et sinon la dessine lui-même (étoffe à deux pointes de la couleur de
l'équipe, sous une traverse dorée, avec l'emblème de la faction). Sans image « portée », il réduit la « plantée ».

**Fait** : la Ruche d'ambre (`src/assets/banners/hexapoda/`), les 10 factions.

## Une planche par arène

Les 10 factions sur une seule image : 40 bannières. Joindre la planche des emblèmes (les 10, avec leur nom) et
l'image de l'arène pour l'ambiance. Ne pas demander plusieurs arènes sur la même image : les bannières deviennent
trop petites et le générateur en oublie.

```bash
python3 scripts/slice-sheet.py <planche> src/assets/banners/<arène> \
  hexapoda-bleu hexapoda-rouge necro-bleu necro-rouge drakko-bleu drakko-rouge devian-bleu devian-rouge nain-bleu nain-rouge \
  gnome-bleu gnome-rouge elfe-bleu elfe-rouge kawap-bleu kawap-rouge nalga-bleu nalga-rouge scribs-bleu scribs-rouge \
  hexapoda-bleu-portee hexapoda-rouge-portee necro-bleu-portee necro-rouge-portee drakko-bleu-portee drakko-rouge-portee devian-bleu-portee devian-rouge-portee nain-bleu-portee nain-rouge-portee \
  gnome-bleu-portee gnome-rouge-portee elfe-bleu-portee elfe-rouge-portee kawap-bleu-portee kawap-rouge-portee nalga-bleu-portee nalga-rouge-portee scribs-bleu-portee scribs-rouge-portee
```

La découpe compte 40 éléments séparés : si une bleue et sa rouge se touchent, elles sortent en une seule image. Le
prompt demande donc un écart net entre toutes les bannières, y compris à l'intérieur d'une paire.

```text
Game asset sheet for a fantasy tactics video game: exactly 40 war banners arranged in a strict grid of 10 columns and
4 rows, all separated by clear empty gaps: no banner touches or overlaps another one, not even the blue and the red
of the same faction. Every banner entirely visible, nothing cropped, all seen in a 3/4 view from slightly above.

The ten factions, in this order, five per row, each as a pair (blue banner first, then red banner):
rows 1 and 3: Hexapoda, Necro, Drakko, Devian, Nain; rows 2 and 4: Gnome, Elfe, Kawap, Nalga, Scribs.
Rows 1 and 2 are the PLANTED banners (large). Rows 3 and 4 are the CARRIED banners (about two thirds of the size).

Art style: stylized low-poly game asset, large clean facets, 2 or 3 flat tones per material, crisp edges, no outlines,
no gradients, no glow; soft light from the upper left.

The banner, the same design for all 40: a tall vertical hanging war banner, not a flag. A long rectangular cloth hangs
straight down from an ornate horizontal crossbar; the cloth ends in two points (swallowtail), with a wide pale gold
trim, a row of small gold studs under the crossbar and two gold tassels. In the middle of the cloth, the faction
emblem taken from the attached emblem sheet (use the emblem labelled with the faction's name), redrawn flat in pale
gold and ivory, large and centered. Blue banners: royal blue cloth (#3b82f6). Red banners: red cloth (#e0493c).
A blue banner and its red twin are identical except for the cloth color.

PLANTED: the crossbar sits on a slender pole that ends in a small round carved stone foot.
CARRIED: the same cloth and crossbar on a short back mount with two leather straps; no pole below, no stone foot.

Arena style, for the crossbar, the pole, the finials and the foot of ALL 40 banners (the cloth and the emblems do not
change): <LIGNE DE L'ARÈNE>

No characters, no ground, no text, no letters, no labels, no numbers, no signature, no watermark, no frame, no grid lines.
Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

## Arène par arène

Ligne à mettre à la place de `<LIGNE DE L'ARÈNE>` :

| Arène | Ligne |
|---|---|
| Ruche d'ambre (`hexapoda`) | `The pole is lacquered dark brown wood bound with pale straw rope, the finials are small amber beads.` |
| Ossuaire des âmes (`necro`) | `The pole is made of pale bone segments bound with rusty iron rings, the cloth edges are a little tattered.` |
| Terres de lave (`drakko`) | `The pole is charred black wood with a small dragon claw as the top finial.` |
| Lac givré (`devian`) | `The pole is pale birch wood wrapped in grey fur, with small icicles hanging from the crossbar.` |
| Mines de mithril (`nain`) | `The pole is thick dark oak with riveted iron bands and a small anvil-shaped finial.` |
| Atelier à vapeur (`gnome`) | `The pole is riveted grey steel with small brass gears at the ends of the crossbar.` |
| Clairière des anciens (`elfe`) | `The pole is a living branch with a few small leaves and a vine twisting around it.` |
| Désert aride (`kawap`) | `The pole is pale driftwood with feathers and small bone charms hanging from the crossbar.` |
| Marécage des profondeurs (`nalga`) | `The pole is dark wet wood crusted with small shells and a coral branch as the top finial.` |
| Grande bibliothèque (`scribs`) | `The pole is a bundle of dark reeds tied with red cord, with small paper scrolls hanging from the crossbar.` |
