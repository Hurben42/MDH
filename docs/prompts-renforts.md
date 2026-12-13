# Renforts : deux nouveaux héros par faction

Chaque faction reçoit deux héros de plus. Ce document rassemble, faction par faction, **tout ce qu'il faut générer**
pour eux, dans l'ordre conseillé. Chaque bloc est complet : le copier tel quel dans le générateur d'images (prompts
en anglais). Les règles générales (style v4, cadrage, détourage) sont celles de `docs/prompts-personnages.md` et de
`docs/prompts-icones.md`.

Les illustrations d'inspiration fournies servent seulement à fixer **l'idée** de chaque héros (silhouette, arme,
caractère). Elles viennent d'autres artistes et d'autres jeux : ne pas les joindre au générateur. Les descriptions
ci-dessous redessinent chaque personnage dans le style et les codes de sa faction, et se suffisent à elles-mêmes.

---

# Gnomes : Brumin et Groum

Slug des fichiers : `gnome`. Rappel du look de faction : petits ingénieurs au long nez, oreilles pointues, barbes et
sourcils blancs, acier gris rivé comme de petites machines, tuniques vert sarcelle, cuir brun, laiton ; accents :
**cristal bleu** et **joints de chaleur orange**. Groum ajoute un troisième accent, le **vert acide** de son liquide.

| # | Image | Fichier(s) | Joindre comme référence |
|---|---|---|---|
| 1 | Planche des 2 héros | `src/assets/heroes/gnome/{brumin,groum}-se.png` | `gnome/muryn-se.png`, `gnome/berim-se.png`, `gnome/duna-se.png` (style et gabarit de la faction) |
| 2 | Planche de poses (2 × 5) | `src/assets/heroes/gnome/poses/` | les 2 images de l'étape 1 |
| 3 | Icônes des compétences (6 + 3) | `src/assets/icons/gnome/{brumin,groum}-<n>.png` | les icônes Gnomes existantes (ex. `icons/gnome/muryn-1.png` … `berim-5.png`) |
| 4 | Effets au sol (facultatif) | `src/assets/fx/{flaque-gluante,drain}.png` | une image de héros, style seulement |

## Fiches des deux héros

Ce qui est fixé aujourd'hui. Les noms de compétences marqués « provisoire » sont des propositions : une icône est
rangée par sa **position** sur la carte du héros (`brumin-2.png`), pas par son nom, on peut donc renommer sans
régénérer.

| | Brumin | Groum |
|---|---|---|
| Rôle | Tireur lourd, lent et inébranlable | Ingénieur-chimiste, soutien rapide et fragile |
| PV / Armure | 15 / 10 | 12 / 0 |
| Dés | 6D de tir, 3D d'attaque | 4D de tir, 1D d'attaque |
| Déplacement | lent (MOUV à fixer) | rapide (MOUV à fixer) |
| Armes | fusil rotatif (salves de tir), poing mécanique (corps à corps) | fusil à deux mains relié par un tuyau à une cuve de liquide vert |
| Passif | ignore les effets qui le repoussent, l'attirent ou le déplacent (« Inébranlable », provisoire) | ignore l'empoisonnement (« Immunisé », provisoire) |
| Compétences | « Salve rotative » et « Poing mécanique » (provisoires, si ce ne sont pas de simples attaques de base) | flaque qui immobilise, 50 % de chances d'empoisonner (« Flaque gluante », provisoire) ; **Drain mécanique** : +1 PV à tous les alliés sur une ligne de 1 × 4 cases |

Restent à définir avant d'entrer les héros dans le jeu : MOUV, DEF, CAC, DIST et PE de chacun, les coûts en PE, la
portée de la flaque, et les autres compétences (les héros actuels en ont 3 à 5). Chaque compétence ajoutée demandera
une ligne de plus dans la planche d'icônes.

---

## 1. Planche des deux héros (style v4 « low-poly vectoriel »)

De gauche à droite : **Brumin**, **Groum**. Joindre les trois héros Gnomes actuels en précisant « use the attached
images only as references for the art style and for the look of the faction ; do not draw these three characters ».

Découpe :

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/gnome brumin-se groum-se
```

```text
Character lineup sheet for a fantasy tactics video game: exactly two full-body characters of the Gnomes faction,
standing side by side in a single row, with a wide empty gap between them so that nothing touches or overlaps,
same scale and same ground line, each character entirely visible from head to feet, nothing cropped,
both characters in a 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from large angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard straight edges;
no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left, planes facing left are lighter;
exaggerated chunky cartoon proportions, simple bold readable silhouettes with few large shapes;
hair, beards and cloth drawn as jagged triangular shards, rust and stains as small scattered triangular chips; eyes as tiny bright dots;
muted slightly desaturated palette with warm earthy tones, plus one small saturated accent per character.

Faction look (Gnomes, ingenious mechanical engineers): small gnomes about three heads tall with long pointed ears, huge
long noses, bushy white eyebrows and white or grey beards drawn as jagged triangular shards; dark slate grey cloth hoods
and caps; dark gunmetal steel built like small machines, covered with big round rivets, hex bolts, little pistons and
cogs, with thin glowing orange heat seams between the plates; teal-green tunics and trousers, worn brown leather straps,
brass rings, goggles and lenses; palette of gunmetal grey, slate, teal green, brass and brown leather; small bright blue
crystal lenses and the orange heat seams as accents. No bright blue and no bright red dominating a costume, and no
pink, magenta or purple anywhere. The two characters have opposite silhouettes: one huge, wide and heavy, one thin,
light and restless.

From left to right:
1) Brumin, the heavy gunner, by far the widest and heaviest character: a small old gnome strapped into the middle of
   a huge steam-powered iron exo-harness, hunched forward, slow and immovable. His own head is small compared to the
   machine: a huge long nose, pointed ears, round brass goggles, a short white beard braided in two jagged tails, a
   small dark slate pointed hood. The harness is a barrel-shaped gunmetal torso frame twice as wide as he is, with
   thick riveted plates and thin orange heat seams; on its back a squat iron boiler with three short chimney stacks
   of different heights and a small round brass pressure gauge; two enormous round shoulder plates, one with a big
   brass cog bolted on it. His right arm is an enormous rotary gun: a thick short drum of six gun barrels bundled
   around a wider central barrel, held by two brass bands, the muzzle pointing down toward the bottom-right, with a
   belt of large brass shells running from the drum to an ammunition box on his back. His left arm is an oversized
   riveted iron mechanical fist, as big as his whole torso, with thick knuckle plates, a piston at the wrist and one
   small blue crystal lens on the back of the hand, hanging almost to the ground. Short, very thick mechanical legs
   with wide flat iron feet, each foot with three heavy anchor claws biting downward, as if bolted to the ground.
   A scrap of teal-green tunic and brown leather straps visible around his chest.
2) Groum, the mad chemist-engineer, thin, wiry and light, clearly shorter than Brumin (the top of his head at about
   four fifths of Brumin's height) and less than half as wide, leaning forward on bent springy legs as if about to
   dash: a very long pointed nose, big pointed ears, a huge crazed toothy grin, wild white hair standing up in tall
   jagged shards, a short singed white goatee, a brown leather cap with mismatched brass goggles (one very large
   round lens, one small one). He wears no armor at all: a teal-green tunic with rolled-up sleeves, a long stained
   brown leather apron, thick oversized dark rubber gloves, a belt of small corked glass vials, light boots with a
   brass coil spring under each heel. On his back, a tall glass cylinder tank banded with brass rings, filled with
   bright acid green liquid with a few large bubbles, topped by a small brass valve wheel. A thick ribbed dark hose
   runs from the bottom of the tank, loops under his arm and plugs into the long sprayer rifle he holds with both
   hands across his body: a brass and gunmetal barrel ending in a wide flared funnel nozzle with one thick green drop
   hanging from it, a wooden pump handle under the barrel, a small glass gauge tube half full of green liquid on top.
   The acid green liquid is his only saturated color, drawn as solid flat shapes, never as a blurry glow.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

À vérifier sur le résultat, réduit à 64 px de haut : on doit encore lire le **canon rotatif** et le **gros poing** de
Brumin, la **cuve verte** et le **tuyau** de Groum. Sinon, simplifier (moins de rivets, moins de fioles).

Tailles en jeu : sur une planche, le héros le plus grand prend la taille de base de la faction, les autres gardent
leur proportion. Brumin aura donc la hauteur de Berim, et Groum environ celle de Muryn s'il sort bien aux quatre
cinquièmes de Brumin. Pour corriger un seul héros : `HERO_SCALE['gnome/brumin']` dans `src/components/sprites.js`.

---

## 2. Planche de poses d'animation (2 héros × 5 poses)

Joindre **les deux images** de l'étape 1 : `gnome/brumin-se.png` et `gnome/groum-se.png`.

```bash
python3 scripts/pose-sheet.py <planche> gnome brumin groum
```

Brumin tire avec son canon rotatif (son poing reste armé contre lui), Groum arrose avec son fusil. Ne sont pas
redessinés : les balles, les flammes de bouche, le jet et les flaques de liquide (c'est le jeu qui les affiche).
Le canon de Brumin touche presque le sol : si son point d'appui sort faux, le corriger dans `poses.json` avec
`"manual": true`.

```text
Animation pose sheet for a fantasy tactics video game: two characters, five poses each, 10 figures in total.
Use the two attached images as the exact character references: Brumin (a small old gnome inside a huge iron
exo-harness, with a rotary gun as right arm, a giant mechanical fist as left arm and a boiler with three chimneys on
his back) and Groum (a thin grinning gnome engineer with wild white hair, a glass tank of green liquid on his back and
a two-handed sprayer rifle linked to it by a hose).

Layout: a strict grid of 2 rows and 5 columns. Image format: landscape with a 16:9 aspect ratio.
Top row = Brumin, bottom row = Groum. Each row shows the same character five times. The five columns are the same
five poses for both rows, from left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.

TOP ROW, Brumin: the huge barrel-shaped gunmetal harness, the boiler with its three chimney stacks and brass gauge, the
two round shoulder plates, the rotary gun of six barrels with its belt of brass shells, the giant riveted mechanical
fist, the short thick legs with clawed iron feet, his small head with the long nose, brass goggles, braided white
beard and slate hood. He is heavy and slow: his feet never leave the ground except when he is knocked out.
1) Idle: exactly the pose of his reference image, the rotary gun pointing down, the fist hanging low.
2) Shot wind-up: feet planted wide apart, the body leaning slightly back, the rotary gun raised and levelled toward
   the bottom-right, the mechanical fist braced under the drum to steady it, head lowered behind the gun.
3) Shot release: the whole body pushed back by the recoil but the feet still planted, the rotary gun fully extended
   toward the bottom-right, the drum of barrels rotated a notch, the belt of shells lifted and swinging, the fist
   pulled back against his chest, mouth open in a shout.
4) Hurt: the torso rocking backward toward the upper-left, head turned away, the gun arm dropped, the fist raised in
   front of his face as a guard, one shoulder plate knocked askew, both feet still on the ground.
5) Knocked out: the machine collapsed forward into a heap, sitting slumped on the ground, the gun and the fist lying
   flat on each side, the chimneys bent, the head hanging, goggles pushed up on the forehead.

BOTTOM ROW, Groum: thin and wiry, wild white hair in tall jagged shards, the leather cap with mismatched brass goggles,
the huge grin, the stained leather apron, the oversized dark rubber gloves, the spring-heeled boots, the tall glass
tank of acid green liquid on his back, the ribbed hose and the long sprayer rifle with its wide funnel nozzle.
The tank, the hose and the rifle are in every pose.
1) Idle: exactly the pose of his reference image, the sprayer rifle held across his body in both hands.
2) Spray wind-up: crouching low on his springy legs, body twisted away from the bottom-right, one hand pulling the
   pump handle all the way back, the rifle drawn against his hip, the hose bulging, the grin even wider.
3) Spray release: a long lunge toward the bottom-right, the rifle thrust out at arm's length with the nozzle pointing
   toward the bottom-right, the pump handle pushed in, the back leg stretched, the hair and the apron swept backward.
4) Hurt: knocked backward toward the upper-left, one foot off the ground, the goggles knocked crooked, the grin turned
   into a grimace, the rifle held in one hand, the other arm flung up, the tank tilted.
5) Knocked out: lying flat on his back on the ground, arms and legs spread, the rifle fallen flat beside him, the tank
   lying on its side with its liquid level low, the tongue sticking out.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing removed,
and no item borrowed from the other row. Same art style as the references: flat 2D vector illustration in a low-poly
faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture,
soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: not a chimney, the rotary gun, the
fist, the hose or the rifle. Within a row, all five poses are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. The two characters do not need to share the same scale: size each one so that its
standing poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing cropped by
the edges of the image.

Same camera for all 10 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no bullets, no muzzle flash, no shell casings flying, no steam, no smoke, no liquid jet, no
splashes, no puddles, no drops in the air, no motion lines, no speed streaks, no impact stars, no dust, no floating
symbols (effects are added later by the game engine). Keep only what is part of the characters: the thin orange heat
seams and the small blue lens of Brumin, the green liquid inside the tank and the gauge tube of Groum.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

---

## 3. Icônes des compétences (6 icônes)

Même style et même code couleur que les autres planches (`docs/prompts-icones.md`) : joindre quelques icônes Gnomes
existantes comme référence de style. L'ordre ci-dessous fixe la position de chaque compétence sur la carte du héros ;
pour changer l'ordre plus tard, il suffit de renommer les fichiers.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/gnome brumin-1 brumin-2 brumin-3 groum-1 groum-2 groum-3
```

```text
Game ability icon sheet: exactly 6 square icons arranged in a grid of 3 columns and 2 rows, read left to right and top
to bottom, all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Brumin – Inébranlable (passive: cannot be pushed, pulled or moved by enemies): a heavy iron boot with three anchor claws bolted into the ground, two pushing arrows breaking against it; charcoal slate background with a thin gold frame.
2) Brumin – Salve rotative (a burst of shots from a rotary gun): a drum of six gun barrels seen from the front, spitting a fan of bright bullets; deep crimson background.
3) Brumin – Poing mécanique (a heavy melee punch): a big riveted mechanical fist with a piston at the wrist, punching forward into a star-shaped impact burst; deep crimson background.
4) Groum – Flaque gluante (a sticky puddle that roots enemies in place and may poison them): a boot stuck in a thick acid green puddle with strands of slime pulling it down and one bubble; deep indigo background, acid green symbol.
5) Groum – Drain mécanique (heals every ally standing in a straight line): a brass funnel nozzle shooting a straight bright green stream through a row of four small hearts; emerald background.
6) Groum – Immunisé (passive: cannot be poisoned): a green poison drop splitting harmlessly on a small brass gas mask with round lenses; charcoal slate background with a thin gold frame.
```

Si « Salve rotative » et « Poing mécanique » restent de simples attaques de base (elles ont déjà leurs icônes
d'action), ne garder que `brumin-1`.

### Complément : les 3 icônes manquantes

Trois compétences ajoutées après la première planche : **Ancrage** (Brumin, 4ᵉ), **Bottes à ressort** (Groum, 4ᵉ) et
**Surpression** (Groum, 5ᵉ). Joindre la planche des 6 icônes ci-dessus comme référence de style.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/gnome brumin-4 groum-4 groum-5
```

```text
Game ability icon sheet: exactly 3 square icons arranged in a single row of 3 columns, read left to right,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.
Use the attached icon sheet as the exact style reference: same rendering, same symbol thickness, same lighting.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border, no gold frame.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Brumin – Ancrage (he anchors himself to the ground: much better defense, but he cannot move): a heavy riveted iron shield planted in the ground, held down by two thick chains bolted to the floor on each side; mustard ochre background.
2) Groum – Bottes à ressort (faster movement and a leap out of melee): a light leather boot bouncing upward on a big brass coil spring, two small speed arcs under it; teal background.
3) Groum – Surpression (a high-pressure jet of poison along a straight line): a brass funnel nozzle blasting a straight, narrow, violent jet of acid green liquid with small skull-shaped droplets flying off; dark olive background, acid green symbol.
```

---

## 4. Effets au sol (facultatif)

Le jeu a déjà de quoi montrer ces deux compétences : l'effet `poison` (flaque verte) pour la flaque, l'effet `eau`
(eau qui soigne) pour le Drain mécanique. Cette planche leur donne un effet propre : une flaque **collante** plutôt
que toxique, et un soin **vert**, de la couleur du liquide de Groum. Règles de `docs/prompts-personnages.md` § 7.
Joindre une illustration de héros (par ex. `gnome/groum-se.png`) comme référence de style uniquement.

```bash
python3 scripts/fx-sheet.py <planche> 5 flaque-gluante drain
```

Puis relier les compétences à leur effet dans `SKILL_FX` (`src/ui/skillFx.js`). Le Drain mécanique touche une ligne
de 4 cases : l'effet y sera étiré, vérifier en jeu qu'il reste lisible et régler `rx` dans `fx.json` au besoin.

```text
Visual effects sprite sheet for a fantasy tactics video game: two ground effects, five animation frames each, 10
images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 16:9 aspect ratio.
Each row is one effect. In every row the five columns are the five steps of the same animation, from left to right:
1) the very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect
happens on flat ground: its footprint on the ground is always a flat ellipse about twice as wide as it is tall, never
a full round circle seen from the top and never a side view. Everything that rises goes straight up from that
ellipse. In each cell the ellipse is centred, and its centre is at the same place in the five cells of a row, so that
the five frames line up when played one after the other. At its peak the effect fills about 80% of the width of its
cell. Same scale in all 10 cells.

ROW 1, sticky puddle: a thick gluey liquid that grabs the feet. The liquid is acid green and yellow-green, its
highlights pale lime, its thickest parts dark bottle green.
1) A fat blob of green liquid landing at the centre of the ellipse, a few drops flying off.
2) The blob flattening and spreading over half of the ellipse, its rim wavy, two thick bubbles swelling.
3) Peak: the puddle covering the whole ellipse, thick ropes and strands of slime stretching straight up from it like
   grabbing fingers, several bubbles, one bursting.
4) The strands sagging and falling back into the puddle, the rim shrinking inward, fewer bubbles.
5) A few small green stains and one last bubble on the ground.

ROW 2, mechanical drain: a restoring green fluid that heals. The fluid is bright spring green and pale mint, with
small white-yellow sparkles; a few small brass cog shapes.
1) A thin ring of bright green fluid drawn on the ground along the ellipse.
2) The ring filling inward, small plus-shaped sparkles and two tiny brass cogs rising from it.
3) Peak: the whole ellipse covered by a calm bright green pool, a wide low column of rising droplets, plus-shaped
   sparkles and small brass cogs lifting straight up from it.
4) The pool thinning into separate patches, the droplets and sparkles higher and smaller.
5) A faint broken green ring on the ground and two last sparkles.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze: liquid, bubbles and sparkles are drawn as solid opaque faceted shapes with sharp
edges. Light from the upper left.

Do not use any pink, magenta or purple color in the effects. No character, no creature, no weapon, no ground tiles, no
floor texture, no scenery and no cast shadow: only the effect itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no effect touches or crosses into another
cell, not even a drop, a bubble or a sparkle; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

---

# Nalga : Kraama et Vanatü

Slug des fichiers : `nalga` (`kraama`, `vanatu`). Rappel du look de faction : créatures des abysses dont le bas du
corps est une longue queue épaisse (poisson, requin ou serpent) enroulée sous elles ; peau gris ardoise et vert de mer
à taches pâles, nageoires et pointes d'os ; tissu violet éteint, fer sombre, os pâle, coquillages et perles ; petits
yeux jaunes ou orange ; quelques bulles et de l'écume blanche comme accents. Kraama fait exception par sa **peau
rouge brique** ; Vanatü par sa **taille** et sa carapace de **corail**.

| # | Image | Fichier(s) | Joindre comme référence |
|---|---|---|---|
| 1 | Planche des 2 héros | `src/assets/heroes/nalga/{kraama,vanatu}-se.png` | `nalga/aata-se.png`, `nalga/hunapo-se.png`, `nalga/marama-se.png` (style et gabarit de la faction) |
| 2 | Planche de poses (2 × 5) | `src/assets/heroes/nalga/poses/` | les 2 images de l'étape 1 |
| 3 | Icônes des compétences (9) | `src/assets/icons/nalga/{kraama,vanatu}-<n>.png` | les icônes Nalga existantes (ex. `icons/nalga/aata-1.png` … `marama-5.png`) |
| 4 | Effets au sol (facultatif) | `src/assets/fx/{pluie,vague}.png` | une image de héros, style seulement |

## Fiches des deux héros

En gras : ce qui a été demandé. Le reste est proposé, à ajuster avant d'entrer les héros dans le jeu.

| | Kraama (Assassin) | Vanatü (Tank) |
|---|---|---|
| Rôle | Assassin furtif, fragile, qui se soigne en frappant | Monstre des mers, très lent, énorme réserve de PV |
| PV / Armure | **10 / 0** | **25 / 0** |
| DEF / MOUV | **3** / 4 | 2 / 2 (**très lent, aucun bonus de mouvement**) |
| ATT / Allonge | **5** / **1** | 4 / **2** |
| TIR / Portée / SORT | 0 / 0 / 0 | 0 / 0 / 0 |
| PE | 3 | 4 |
| Attaque de base | griffes, sur un ennemi au contact | **frappe le sol : touche tous les ennemis à 2 cases autour de lui** |

**Kraama**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Regain victorieux | Passif | – | **+1 PV à chaque coup critique** (le passif des Nalga ; icône déjà existante) |
| 2 | Pas de l'ombre | 2 PE | I | Se téléporte sur une case libre à 3 cases au plus, même engagé au corps à corps |
| 3 | Bombe d'encre | 2 PE | I | **Petite bombe à 2 cases** : -1 PV et condition aveuglement |
| 4 | Lacération | 3 PE | II | Au corps à corps : -2 PV et condition saignement |
| 5 | Danse des abysses | **5 PE** | III | **Zone de 4 × 4 : se téléporte sur chaque ennemi de la zone et le frappe (-2 PV), l'un après l'autre, puis revient à son point de départ** |

**Vanatü**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Carapace de récif | Passif | – | **Ignore un tir sur 5+** |
| 2 | Force des marées | Passif | – | **Ignore toute condition sur 4+** |
| 3 | Lame de fond | 2 PE | I | Zone de 2 cases autour de lui : -1 PV et repousse les ennemis d'1 case |
| 4 | Pluie battante | 3 PE | II | Zone de 2 cases autour de lui : -1 PV et -2 MOUV aux ennemis |
| 5 | Donnant donnant | **4 PE** | **II** | **Frappe le sol, zone de 2 cases : -2 PV à chaque ennemi ; chaque allié dans la zone récupère autant de PV que de dégâts infligés** |

Points à trancher à l'entrée en jeu :

- « Donnant donnant » est demandé au **rang II pour 4 PE**, alors que le jeu classe aujourd'hui toute compétence à
  4 PE et plus au rang III : il faudra une exception pour cette compétence.
- « Donnant donnant » : le soin retenu est le **total** des dégâts infligés, rendu à chaque allié de la zone (plafonné
  à ses PV max). Autre lecture possible : le total réparti entre les alliés.
- La bombe de Kraama est une compétence (il n'a pas de dés de tir). Si elle doit être son attaque à distance de base,
  lui donner TIR 3 et Portée 2 et retirer « Bombe d'encre ».
- Taille : Vanatü fait **1,5 fois Aata**. Sur la planche, le plus grand héros prend la taille de base de la faction ;
  il faudra donc `HERO_SCALE['nalga/vanatu'] = 1.5`, et le même facteur pour Kraama s'il est dessiné à l'échelle
  (sa tête à un peu plus de la moitié de la hauteur de Vanatü), pour qu'il garde la taille de Marama.

---

## 1. Planche des deux héros (style v4 « low-poly vectoriel »)

De gauche à droite : **Kraama**, **Vanatü**. Joindre les trois héros Nalga actuels en précisant « use the attached
images only as references for the art style and for the look of the faction ; do not draw these three characters ».

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/nalga kraama-se vanatu-se
```

```text
Character lineup sheet for a fantasy tactics video game: exactly two full-body characters of the Nalga faction,
standing side by side in a single row, with a wide empty gap between them so that nothing touches or overlaps,
same scale and same ground line, each character entirely visible from head to tail, nothing cropped,
both characters in a 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from large angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard straight edges;
no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left, planes facing left are lighter;
exaggerated chunky cartoon proportions, simple bold readable silhouettes with few large shapes;
hair, fins, kelp and cloth drawn as jagged triangular shards; eyes as tiny bright dots;
muted slightly desaturated palette, plus one small saturated accent per character.

Faction look (Nalga, warriors of the abyss): sea-dwelling creatures whose lower body is a long thick tail instead of
legs (fish, shark or serpent), coiled under them so they stand upright on it; fins on the forearms and along the
spine, bony spikes; palette of slate grey, deep sea green, dark teal, muted violet cloth, worn dark iron, pale bone,
shells and pearls; tiny glowing yellow or orange eyes; a few small white water bubbles and sea-foam splashes as the
bright accents. No legs and no feet on either character. The two characters have opposite silhouettes: one small,
lean and stealthy, one colossal, wide and slow.

From left to right:
1) Kraama, the abyss assassin, small and lean, by far the smaller of the two (the top of his head at a little more
   than half of Vanatü's height): a wiry male Nalga with muted brick red skin and a pale sand-colored belly and
   underside of the tail, the red broken by a few darker crimson stripes on the shoulders and tail. Completely bald,
   smooth head with a low bony ridge and two small swept-back fins instead of ears, a narrow sly face with a thin
   mouth showing small sharp teeth, one tiny glowing yellow eye, the other eye covered by a dark leather pirate eye
   patch held by a strap across the bald head, an old pale scar running under the patch. Crouched low and leaning
   forward on his coiled tail, shoulders hunched, like a thief creeping out of the shadows. Each hand holds a huge
   curved claw blade carved from pale shark jawbone, as long as his forearm, with a serrated inner edge of shark
   teeth and a grip wrapped in dark leather: one claw raised in front of his chest, the other held low and back.
   Each shoulder covered by a large ridged scallop shell worn as a pauldron, pale cream with a muted violet inner
   side, tied by leather cords across the bare chest. A ragged muted violet sash around the waist, a belt carrying
   three small round black bombs made of sealed sea-urchin shells with short fuses, dark leather wraps on the
   forearms, one small gold ring through a fin. The long thin red tail ends in a sharp crescent shark fin.
2) Vanatü, the sea monster, colossal, about twice as tall and three times as wide as Kraama, slow and immovable: a
   hunched beast leaning forward on two enormous forearms like a gorilla, its fists resting on the ground, the body
   ending in a short, very thick whale-like tail with a wide fluke lying behind it. Thick slate grey hide with pale
   spots and a lighter grey-white belly. Its back and shoulders are a living reef: a domed carapace of dark rock
   crusted with barnacles, covered with pale orange and cream branching coral growing like antlers, clumps of deep
   green kelp hanging from it in jagged strips, a few open giant clam shells with a pearl inside. A small, low, wide
   head sunk between the shoulders: a heavy underbite jaw with two blunt tusks, a kelp beard, two tiny glowing orange
   eyes under a brow of coral, two large curved coral horns sweeping backward. The forearms are as thick as tree
   trunks, crusted with barnacles and rock plates, ending in huge club-like fists with four blunt stone knuckles,
   built for pounding the ground; a thick old anchor chain of worn dark iron wrapped around one wrist. Strips of
   muted violet cloth and a necklace of large pale shells and bones around the neck. A little white sea foam and
   three or four small bubbles around the fists.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no water, no text, no labels, no names, no signature, no watermark, no frame.
```

À vérifier sur le résultat, réduit à 64 px de haut : on doit encore lire les **deux griffes d'os**, le **bandeau** et
la **peau rouge** de Kraama ; les **poings massifs** et le **dos de corail** de Vanatü. Sinon, simplifier (moins de
coraux, moins d'accessoires à la ceinture).

---

## 2. Planche de poses d'animation (2 héros × 5 poses)

Joindre **les deux images** de l'étape 1 : `nalga/kraama-se.png` et `nalga/vanatu-se.png`.

```bash
python3 scripts/pose-sheet.py <planche> nalga kraama vanatu
```

Kraama frappe avec ses griffes, Vanatü abat ses deux poings sur le sol. Ne sont pas redessinés : les traînées de
griffes, la fumée de téléportation, l'eau, la pluie et les ondes de choc (c'est le jeu qui les affiche).

```text
Animation pose sheet for a fantasy tactics video game: two characters, five poses each, 10 figures in total.
Use the two attached images as the exact character references: Kraama (a small lean red-skinned sea creature with a
tail instead of legs, bald, with a pirate eye patch, scallop shell pauldrons and two huge shark-bone claw blades) and
Vanatü (a colossal grey sea monster leaning on two enormous fists, with a reef of coral, rock and kelp on its back,
coral horns and a short thick whale tail).

Layout: a strict grid of 2 rows and 5 columns. Image format: landscape with a 16:9 aspect ratio.
Top row = Kraama, bottom row = Vanatü. Each row shows the same character five times. The five columns are the same
five poses for both rows, from left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.

TOP ROW, Kraama: brick red skin with a pale belly, bald head with small swept-back fins, the dark eye patch and its
strap, the two scallop shell pauldrons, the violet sash, the belt with three small black urchin bombs, the long thin
red tail ending in a crescent fin, and the two curved shark-bone claw blades, one in each hand, in every pose.
1) Idle: exactly the pose of his reference image, crouched low on his coiled tail, one claw in front, one held back.
2) Slash wind-up: coiled even lower like a spring, the body twisted away from the bottom-right, both claws drawn back
   behind his shoulder on the same side, the head low, the eye fixed on the target.
3) Slash release: a long lunge toward the bottom-right, the tail stretched out straight behind him, the front claw
   swung all the way across the body and extended at arm's length, the other claw following, mouth open showing teeth.
4) Hurt: knocked backward toward the upper-left, the torso bent back, head turned away, one claw raised as a guard,
   the other arm flung out, the tail curling up.
5) Knocked out: lying flat on his side on the ground, the tail limp and uncoiled, both claw blades fallen flat beside
   him, the eye closed, the eye patch still on.

BOTTOM ROW, Vanatü: the slate grey spotted hide and pale belly, the domed reef carapace with its branching coral, kelp
strips and clam shells, the two coral horns, the heavy jaw with two blunt tusks and the kelp beard, the enormous
barnacle-crusted forearms and club fists, the anchor chain on one wrist, the short thick whale tail. He is extremely
heavy and slow: his tail never leaves the ground.
1) Idle: exactly the pose of its reference image, leaning forward on both fists.
2) Slam wind-up: the torso reared up as high as it can, both enormous fists lifted together above the head, the jaw
   open in a roar, the kelp and the chain swinging backward.
3) Slam release: both fists driven down flat onto the ground in front of it, toward the bottom-right, the whole body
   folded forward over them, the head low between the arms, the coral and kelp thrown forward by the impact.
4) Hurt: the torso rocking backward toward the upper-left, one fist lifted off the ground in front of the face as a
   guard, the head turned away, the eyes squeezed shut, a piece of coral snapped.
5) Knocked out: collapsed flat on its belly on the ground, the arms spread on each side, the chin on the ground, the
   eyes closed, the kelp spread around, the tail flat.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same colors, same weapons and accessories as its reference, nothing added, nothing removed, and no item
borrowed from the other row. Neither character has legs or feet in any pose. Same art style as the references: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: not a claw, a tail, a horn or a
branch of coral. Within a row, all five poses are drawn at exactly the same scale and rest on the same invisible
horizontal ground line. The two characters do not need to share the same scale: size each one so that its standing
poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing cropped by the edges
of the image.

Same camera for all 10 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no slash trails, no smoke, no shadow clouds, no water, no waves, no rain, no splashes, no
shockwaves, no cracks in the ground, no flying rocks, no motion lines, no speed streaks, no impact stars, no dust, no
floating symbols (effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

---

## 3. Icônes des compétences (9 icônes)

Même style et même code couleur que les autres planches (`docs/prompts-icones.md`) : joindre quelques icônes Nalga
existantes comme référence de style. « Regain victorieux » a déjà son icône : la copier au lieu de la régénérer.

```bash
cp src/assets/icons/nalga/marama-2.png src/assets/icons/nalga/kraama-1.png
```

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/nalga kraama-2 kraama-3 kraama-4 kraama-5 vanatu-1 vanatu-2 vanatu-3 vanatu-4 vanatu-5
```

```text
Game ability icon sheet: exactly 9 square icons arranged in a grid of 3 columns and 3 rows, read left to right and top
to bottom, all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Kraama – Pas de l'ombre (teleports to a nearby free spot, even out of melee): the silhouette of a crouching finned creature dissolving into shadow shards on the left and reappearing whole on the right, joined by a short dotted arc; teal background.
2) Kraama – Bombe d'encre (a small thrown bomb that hurts and blinds): a round black sea-urchin bomb with a lit fuse bursting into a splash of black ink that covers a wide-open eye; deep indigo background.
3) Kraama – Lacération (a melee strike that causes bleeding): two curved pale bone claw blades crossing in an X over three red slash marks with blood drops; deep crimson background.
4) Kraama – Danse des abysses (he teleports from enemy to enemy inside a square area, striking each one, then returns to where he started): a pale bone claw at the center of a square of four small enemy silhouettes, joined one to the next by a bright zigzag path that loops back to its starting point; deep crimson background with a faint darker square outline.
5) Vanatü – Carapace de récif (passive: may ignore ranged shots): an arrow snapping in two against a domed shell crusted with coral and barnacles; charcoal slate background with a thin gold frame.
6) Vanatü – Force des marées (passive: may shrug off any condition): a calm massive stone fist rising out of a wave, with three small broken status symbols (a poison drop, a chain link, a flame) falling away from it; charcoal slate background with a thin gold frame.
7) Vanatü – Lame de fond (a wave around him that hurts and pushes enemies away): a ring-shaped wave bursting outward from a central fist impact, with four small arrows pointing outward; deep crimson background, pale sea-foam symbol.
8) Vanatü – Pluie battante (heavy rain around him that hurts and slows enemies): a dark storm cloud pouring thick slanted rain onto a foot stuck in a puddle; deep indigo background.
9) Vanatü – Donnant donnant (he pounds the ground: enemies around him lose life, and his allies gain as much): a huge fist slamming the ground at the center, red broken hearts flying off on the left side and bright green hearts rising on the right side, joined by a curved arrow from red to green; emerald background.
```

---

## 4. Effets au sol (facultatif)

Le jeu a déjà de quoi montrer ces compétences : `ombre` et `taillade` pour Kraama, `fumee` pour sa bombe, `onde` et
`seisme` pour les frappes de Vanatü, `eau` pour le soin. Cette planche ajoute les deux effets qui manquent à son
thème : une **pluie battante** et une **vague** qui part du centre. Règles de `docs/prompts-personnages.md` § 7.
Joindre une illustration de héros (par ex. `nalga/aata-se.png`) comme référence de style uniquement.

```bash
python3 scripts/fx-sheet.py <planche> 5 pluie vague
```

Puis relier les compétences à leur effet dans `SKILL_FX` et donner une entrée `FX_STYLE` à chaque effet
(`src/ui/skillFx.js`).

```text
Visual effects sprite sheet for a fantasy tactics video game: two ground effects, five animation frames each, 10
images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 16:9 aspect ratio.
Each row is one effect. In every row the five columns are the five steps of the same animation, from left to right:
1) the very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect
happens on flat ground: its footprint on the ground is always a flat ellipse about twice as wide as it is tall, never
a full round circle seen from the top and never a side view. Everything that rises or falls moves straight up or
down above that ellipse. In each cell the ellipse is centred, and its centre is at the same place in the five cells
of a row, so that the five frames line up when played one after the other. At its peak the effect fills about 80% of
the width of its cell. Same scale in all 10 cells.

ROW 1, driving rain: a heavy sea storm falling on one spot. Rain drops are pale blue-grey and white, the puddle deep
teal, the cloud dark slate blue.
1) A small dark slate cloud forming above the ellipse, three first thick drops falling.
2) The cloud wider, a dozen long slanted drops, small ring-shaped splashes starting on the ground.
3) Peak: a wide low dark cloud above the whole ellipse, a dense curtain of thick slanted rain, the ellipse covered by
   a shallow teal puddle full of crown-shaped splashes.
4) The cloud breaking into two pieces, fewer drops, the puddle shrinking, the splashes smaller.
5) Two last drops and a few small teal wet patches on the ground.

ROW 2, ground wave: a wave of sea water thrown outward by a blow on the ground. Water is deep teal and sea green, its
crests white sea foam.
1) A small burst of white foam at the centre of the ellipse.
2) A low ring of water rising around the centre, covering a third of the ellipse, its crest edged with foam.
3) Peak: a tall ring-shaped wave at the rim of the ellipse, curling outward all around, foam crests and drops flying
   off outward, the centre left bare.
4) The ring collapsing into flat foam along the rim, a few drops in the air.
5) Thin broken arcs of foam along the rim and three small bubbles.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze: water, foam, drops and cloud are drawn as solid opaque faceted shapes with sharp
edges. Light from the upper left.

Do not use any pink, magenta or purple color in the effects. No character, no creature, no weapon, no ground tiles, no
floor texture, no scenery and no cast shadow: only the effect itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no effect touches or crosses into another
cell, not even a drop or a bubble; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

---

# Kawap : Krimah et Séí

Slug des fichiers : `kawap` (`krimah`, `sei`). Rappel du look de faction : peuple reptile élancé à longue queue, peau
écailleuse **jaune sable** au ventre crème, tête de lézard à petites cornes, yeux ambre, mains et pieds griffus ;
tissu bleu indigo, cuir brun, laiton et or, bandelettes rouge sang, os pâle ; accents **turquoise** (vent, gemmes) et
éclairs blanc-bleu. Krimah ajoute sa **crinière rouge feu** ; Séí n'est pas un reptile mais un **golem de sable**
habillé à la mode Kawap.

| # | Image | Fichier(s) | Joindre comme référence |
|---|---|---|---|
| 1 | Planche des 2 héros | `src/assets/heroes/kawap/{krimah,sei}-se.png` | `kawap/gramdah-se.png`, `kawap/kaliana-se.png`, `kawap/bawal-se.png` (style et gabarit de la faction) |
| 2 | Planche de poses (2 × 5) | `src/assets/heroes/kawap/poses/` | les 2 images de l'étape 1 |
| 3 | Icônes des compétences (6) | `src/assets/icons/kawap/{krimah,sei}-<n>.png` | les icônes Kawap existantes (ex. `icons/kawap/gramdah-1.png` … `bawal-4.png`) |
| 4 | Effets au sol : tempête de sable et dune | `src/assets/fx/{sable,dune}.png` | une image de héros, style seulement |

## Fiches des deux héros

En gras : ce qui a été demandé. Le reste est proposé, à ajuster avant d'entrer les héros dans le jeu.

| | Krimah (Tank) | Séí (Soutien) |
|---|---|---|
| Rôle | Bouclier vivant : protège ceux qui l'entourent, ne progresse jamais | Golem de sable : aveugle, bloque le terrain, se téléporte |
| PV / Armure | **15 / 0** | **14 / 5** |
| ATT / DEF | **5 / 4** | **4 / 3** |
| Allonge / MOUV | **2** / 3 | **2** / 4 |
| TIR / Portée / SORT | 0 / 0 / 0 | **0** / 0 / 0 |
| PE | 3 | 4 |

**Krimah**, dans l'ordre de sa carte (**aucun rang : ses deux compétences sont acquises dès le départ**) :

| # | Compétence | Coût | Effet |
|---|---|---|---|
| 1 | Bouclier vivant | **Passif** | **Chaque fois qu'un allié dans la zone de 3 × 3 autour de lui est visé par une attaque (corps à corps, tir ou sort), 1D6 : sur 5+, Krimah l'absorbe et l'attaque est annulée. Ne bloque pas les états.** |
| 2 | Brise-armure | 3 PE | **Retire toute l'armure d'un ennemi à 1 case autour de lui** |
| – | Sans gloire (défaut inné) | – | **Ne gagne jamais d'XP** et n'a aucune compétence à éveiller |

**Séí**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Corps de sable | Passif | – | **Se déplace en se téléportant** : ignore les obstacles et les héros sur son chemin |
| 2 | Dune | 2 PE | I | **Pose une dune sur une case libre** à 3 cases au plus. **La case devient bloquante ; la dune a 1 PV, ne bloque pas la vue, et reste toute la partie tant qu'une attaque ne l'a pas touchée. On ne la traverse pas à pied, on peut la survoler, on ne peut pas s'y poser.** |
| 3 | Tempête de sable | 3 PE | II | **Zone de 2 cases autour de lui : condition aveuglement à chaque ennemi** |
| 4 | Ensevelissement | 4 PE | III | Abat ses deux poings sur un ennemi à son allonge : -3 PV et condition immobilisation |
| – | Sablier fêlé (défaut inné) | – | – | **Une fois par tour, quand un ennemi lui inflige un coup critique, son équipe perd 1 orbe** |

Points à trancher à l'entrée en jeu :

- « Bouclier vivant » : l'attaque absorbée est **annulée**, Krimah ne prend pas les dégâts à la place de l'allié. Il
  protège ses alliés voisins, pas lui-même. Le jet se fait à **chaque** attaque, sans limite par tour.
- « Brise-armure » : coût proposé de 3 PE, parce qu'il vide d'un coup toute l'armure de la cible.
- « Dune » : « survoler » concerne les bonds et les téléportations (Séí lui-même, Kraama, Hunapo…). Une dune se
  détruit par une attaque de base au corps à corps ou à distance qui touche ; les compétences de zone ne la
  détruisent pas.
- « Sablier fêlé » : tout coup critique compte, au corps à corps comme à distance (le Fardeau maudit de Slam ne
  compte que le corps à corps).

---

## 1. Planche des deux héros (style v4 « low-poly vectoriel »)

De gauche à droite : **Krimah**, **Séí**. Joindre les trois héros Kawap actuels en précisant « use the attached
images only as references for the art style and for the look of the faction ; do not draw these three characters ».

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/kawap krimah-se sei-se
```

```text
Character lineup sheet for a fantasy tactics video game: exactly two full-body characters of the Kawap faction,
standing side by side in a single row, with a wide empty gap between them so that nothing touches or overlaps,
same scale and same ground line, each character entirely visible from head to feet, nothing cropped,
both characters in a 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from large angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard straight edges;
no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left, planes facing left are lighter;
exaggerated chunky cartoon proportions, simple bold readable silhouettes with few large shapes;
hair, feathers and cloth drawn as jagged triangular shards; eyes as tiny bright dots;
muted slightly desaturated palette with warm earthy tones, plus one small saturated accent per character.

Faction look (Kawap, reptilian shamans of wind and lightning): slender reptile people with long tails, sandy yellow
scaly skin (pale yellow-beige with darker ochre scale facets and a lighter cream belly), lizard heads with small horns
and scale ridges, tiny glowing amber eyes, clawed hands and feet; palette of sandy yellow, deep indigo blue cloth,
dark brown leather, brass and gold, blood-red wrappings and pale bone; clothes and armor decorated with bold
geometric tribal patterns (rows of triangles, zigzags, diamonds) in red, turquoise and yellow; turquoise gems and
turquoise wind magic drawn as flat jagged angular ribbons as the saturated accent. No pink, magenta or purple
anywhere. The two characters have very different silhouettes: one upright armored warrior behind a giant blade, one
massive legless golem of sand.

From left to right:
1) Krimah, the living shield, a tall, broad, proud Kawap warrior standing perfectly upright and still, chest out,
   chin raised, feet apart: a sandy yellow lizard man with a plain smooth lizard tail resting on the ground behind
   him. His head is covered by a helmet made of a pale horned beast skull, its upper jaw and fangs forming a visor
   above his muzzle, a crest of short black-tipped feathers along the top. From under the helmet bursts a huge mane
   of fire-red hair drawn as long jagged flame-like shards, falling over his back and shoulders: his saturated
   accent. On each shoulder, an enormous pauldron made of a whole pale beast skull, twice as wide as his head, with
   long backward-pointing bone spikes, painted with bold red and yellow zigzags and small turquoise triangles. A
   bone collar of fangs around the neck; a bare scaly chest with painted geometric markings; a cream sleeveless
   tunic and a long indigo and blood-red loincloth edged with rows of triangles and a short fringe; dark brown
   leather wraps on forearms and shins, turquoise diamond patterns on the shin wraps; clawed bare feet.
   His weapon is a colossal two-handed totem blade, taller than he is, planted vertically in the ground right in
   front of him, point down: a very wide, flat, dark slate-grey blade with one serrated edge of large teeth, a
   forked tip, a line of small red triangles painted along it, a long dark red wooden handle ending in a large ring
   pommel. Both his hands rest on top of the pommel, one over the other, arms straight, like a guardian at a gate.
2) Séí, the sand golem, a massive legless elemental as tall as Krimah and almost twice as wide: its body is made of
   pale golden sand drawn as big angular facets, a broad heavy torso narrowing downward into a tight whirling column
   of sand that touches the ground at a single point, with a few flat angular ribbons of sand and turquoise wind
   curling around its base. No legs and no feet. Two enormous fists of packed sand, each as big as its torso,
   hanging low on thick sand arms, the knuckles drawn as four blunt blocks. It wears only rough, minimal Kawap
   armor of worn bronze-brown plates: two heavy curved shoulder plates, two bracers each set with one large round
   turquoise gem, and a round chest plate hung on two short chains, engraved with a row of triangles; a strip of
   indigo cloth with a red and yellow zigzag border hangs under the chest plate, and three black-tipped feathers are
   tied to one shoulder plate. Its head is a low horned bronze mask sunk between the shoulders, with two curved
   horns and two narrow glowing turquoise eye slits, a tiny white-blue zigzag spark between them; no mouth.
   The turquoise of the eyes and gems is its only saturated color.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no dust cloud around the figures, no text, no labels, no names, no signature, no
watermark, no frame.
```

À vérifier sur le résultat, réduit à 64 px de haut : on doit encore lire la **lame plantée** tenue à deux mains, les
**épaulières-crânes** et la **crinière rouge** de Krimah ; les **deux poings**, les **yeux turquoise** et la
**colonne de sable** de Séí.

---

## 2. Planche de poses d'animation (2 héros × 5 poses)

Joindre **les deux images** de l'étape 1 : `kawap/krimah-se.png` et `kawap/sei-se.png`.

```bash
python3 scripts/pose-sheet.py <planche> kawap krimah sei
```

Krimah arrache sa lame du sol pour frapper, Séí abat ses poings. Ne sont pas redessinés : les traînées de lame, le
sable projeté, les tourbillons et les éclairs (c'est le jeu qui les affiche).

```text
Animation pose sheet for a fantasy tactics video game: two characters, five poses each, 10 figures in total.
Use the two attached images as the exact character references: Krimah (an upright sandy yellow lizard warrior with a
beast-skull helmet, a huge fire-red mane, two enormous painted skull pauldrons and a colossal two-handed totem blade)
and Séí (a massive legless golem of golden sand with two enormous sand fists, bronze shoulder plates, a horned bronze
mask with glowing turquoise eyes, its body ending in a whirling column of sand).

Layout: a strict grid of 2 rows and 5 columns. Image format: landscape with a 16:9 aspect ratio.
Top row = Krimah, bottom row = Séí. Each row shows the same character five times. The five columns are the same
five poses for both rows, from left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.

TOP ROW, Krimah: the skull helmet with its feather crest, the fire-red mane, the two huge painted skull pauldrons
with bone spikes, the fang collar, the cream tunic and the indigo and red patterned loincloth, the leather wraps, the
plain lizard tail, and the colossal slate-grey totem blade with its serrated edge, forked tip and ring pommel, in
every pose.
1) Idle: exactly the pose of his reference image, standing upright behind the blade planted point down in the ground,
   both hands on the pommel.
2) Strike wind-up: the blade pulled out of the ground and raised high over his right shoulder with both hands, the
   body twisted away from the bottom-right, knees bent, the mane thrown back, jaws open in a war cry.
3) Strike release: a wide two-handed downward diagonal swing, the blade extended toward the bottom-right with its
   tip near the ground, the front leg lunging, the torso leaning into the blow, the mane and loincloth swept backward.
4) Hurt: knocked backward toward the upper-left but still on his feet, the blade planted in front of him as a
   shield, one hand on the pommel, the other arm raised in front of his head, head turned away.
5) Knocked out: fallen on one knee and slumped forward, the head hanging, both hands slipping down the handle of the
   blade, which is still planted upright in the ground and holds him up.

BOTTOM ROW, Séí: the body of golden sand, the two enormous sand fists, the bronze shoulder plates with three feathers,
the bracers with turquoise gems, the chest plate on its chains with the indigo cloth, the horned bronze mask with two
glowing turquoise eye slits, and the whirling column of sand instead of legs, in every pose except the last.
1) Idle: exactly the pose of its reference image, the fists hanging low.
2) Slam wind-up: the torso reared back, both fists lifted high above the mask, the sand column stretched taller and
   thinner.
3) Slam release: both fists driven down toward the bottom-right, the torso folded forward over them, the sand column
   bent like a spring, the chest plate swinging forward.
4) Hurt: the torso knocked backward toward the upper-left, one fist raised in front of the mask, a chunk missing from
   one shoulder, the sand column leaning.
5) Knocked out: collapsed into a low heap of sand on the ground, the bronze shoulder plates, the bracers, the chest
   plate and the mask lying half buried in it, the eye slits dark.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing removed,
and no item borrowed from the other row. Same art style as the references: flat 2D vector illustration in a low-poly
faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture,
soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: not the blade, a bone spike, the
mane, a fist or a ribbon of sand. Within a row, all five poses are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. The two characters do not need to share the same scale: size each one so that
its standing poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing cropped
by the edges of the image.

Same camera for all 10 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no slash trails, no flying sand, no dust clouds, no whirlwinds, no lightning, no shockwaves,
no cracks in the ground, no motion lines, no speed streaks, no impact stars, no floating symbols (effects are added
later by the game engine). Keep only what is part of the characters: the sand column and the glowing eyes of Séí.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

---

## 3. Icônes des compétences (6 icônes)

Même style et même code couleur que les autres planches (`docs/prompts-icones.md`) : joindre quelques icônes Kawap
existantes comme référence de style. Les deux défauts innés (Sans gloire, Sablier fêlé) n'ont pas d'icône : le jeu
leur affiche un symbole.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/kawap krimah-1 krimah-2 sei-1 sei-2 sei-3 sei-4
```

```text
Game ability icon sheet: exactly 6 square icons arranged in a grid of 3 columns and 2 rows, read left to right and top
to bottom, all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Krimah – Bouclier vivant (passive: he may absorb any attack aimed at the allies standing around him): a huge serrated slate-grey blade planted upright in the ground at the center of a 3 by 3 grid of faint squares, an arrow and a slash both breaking against it; charcoal slate background with a thin gold frame.
2) Krimah – Brise-armure (strips all the armor of an adjacent enemy): a heavy serrated blade splitting a round shield cleanly in two, the two halves flying apart with a few small plate fragments; deep crimson background.
3) Séí – Corps de sable (passive: moves by teleporting as a gust of sand): a figure made of sand grains dissolving on the left and reforming on the right, joined by a curved turquoise wind ribbon; charcoal slate background with a thin gold frame.
4) Séí – Dune (raises a dune that blocks a square of the board): a steep pointed dune of golden sand rising on a single square tile, with a small barred-footstep sign in front of it; mustard ochre background.
5) Séí – Tempête de sable (a sandstorm around him that blinds enemies): a spiral of golden sand whirling around a closed eye, a few grains flying outward; deep indigo background, pale sand symbol.
6) Séí – Ensevelissement (both sand fists crash down on one enemy, hurting and rooting it): two huge sand fists slamming down from above onto a small figure sunk to the waist in a mound of sand; deep crimson background.
```

---

## 4. Effets au sol : tempête de sable et dune

La tempête de sable n'a pas d'équivalent parmi les effets existants. La dune, elle, n'est pas seulement un effet :
c'est un **objet qui reste sur la case** toute la partie. Sa ligne sert donc deux fois : l'animation complète quand
elle apparaît, et son image n° 3 (la dune entière, au repos) comme image fixe sur le plateau. Règles de
`docs/prompts-personnages.md` § 7. Joindre une illustration de héros (par ex. `kawap/bawal-se.png`) comme référence
de style uniquement.

```bash
python3 scripts/fx-sheet.py <planche> 5 sable dune
```

Puis relier les compétences à leur effet dans `SKILL_FX` et donner une entrée `FX_STYLE` à chaque effet
(`src/ui/skillFx.js`).

```text
Visual effects sprite sheet for a fantasy tactics video game: two ground effects, five animation frames each, 10
images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 16:9 aspect ratio.
Each row is one effect. In every row the five columns are the five steps of the same animation, from left to right:
1) the very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect
happens on flat ground: its footprint on the ground is always a flat ellipse about twice as wide as it is tall, never
a full round circle seen from the top and never a side view. Everything that rises goes straight up from that
ellipse. In each cell the ellipse is centred, and its centre is at the same place in the five cells of a row, so that
the five frames line up when played one after the other. At its peak the effect fills about 80% of the width of its
cell. Same scale in all 10 cells.

ROW 1, sandstorm: a whirling storm of desert sand. Sand is pale gold and ochre with darker tan facets, with two or
three thin turquoise wind ribbons.
1) A low ring of sand starting to spin along the ellipse, a few grains lifting.
2) The ring rising into a short spinning wall of sand around the ellipse, one turquoise ribbon curling through it.
3) Peak: a wide low whirlwind of sand covering the whole ellipse, thick spiral bands of sand turning around an empty
   centre, turquoise ribbons and angular clumps of sand flying off its top.
4) The whirlwind breaking into three separate curved bands, lower and thinner.
5) A few curved streaks of sand on the ground and some last grains in the air.

ROW 2, sand dune: a dune that rises on one square and stays there. The dune is pale gold on its lit side, ochre and
tan on its shadow side, with a sharp crest.
1) A small mound of sand pushing up at the centre of the ellipse.
2) The mound risen to half height, sand sliding down its sides.
3) Peak: the complete dune at rest, a steep pointed dune as tall as the ellipse is wide, its base filling the whole
   ellipse, a sharp curved crest, clean and still, with nothing flying around it.
4) The dune cracking and sagging, its crest collapsed, sand spilling outward.
5) A flat scatter of sand patches on the ground.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze, no dust fog: sand, grains and wind ribbons are drawn as solid opaque faceted shapes
with sharp edges. Light from the upper left.

Do not use any pink, magenta or purple color in the effects. No character, no creature, no weapon, no ground tiles, no
floor texture, no scenery and no cast shadow: only the effect itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no effect touches or crosses into another
cell, not even a grain of sand; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

---

# Nécro : Philipp et Oktav

Slug des fichiers : `necro` (`philipp`, `oktav`). Rappel du look de faction : nécromanciens et revenants, peaux
pâles et froides (gris-bleu cendré, sarcelle pâle, blanc d'os), fer anthracite et tissu violet sombre, tout est
rouillé, élimé, ancien ; la matière spectrale est dessinée en aplats nets de cyan pâle et de **sarcelle spectrale**
(#2dd4bf), l'accent de la faction. Philipp est un **esprit dans une robe vide** entouré d'aiguillons-esprits ; Oktav
est un **fossoyeur** vivant, tombe sur le dos, pelle et lanterne en main.

| # | Image | Fichier(s) | Joindre comme référence |
|---|---|---|---|
| 1 | Planche des 2 héros | `src/assets/heroes/necro/{philipp,oktav}-se.png` | `necro/alfred-se.png`, `necro/herni-se.png`, `necro/slam-se.png` (style et gabarit de la faction) |
| 2 | Planche de poses (2 × 5) | `src/assets/heroes/necro/poses/` | les 2 images de l'étape 1 |
| 3 | Icônes des compétences (9) | `src/assets/icons/necro/{philipp,oktav}-<n>.png` | les icônes Nécro existantes (ex. `icons/necro/alfred-1.png` … `slam-4.png`) |
| 4 | Effets au sol : essaim d'aiguillons et fosse | `src/assets/fx/{aiguillons,fosse}.png` | une image de héros, style seulement |

## Fiches des deux héros

En gras : ce qui a été demandé. Le reste est proposé, à ajuster avant d'entrer les héros dans le jeu.

| | Philipp (Mage) | Oktav (Soutien) |
|---|---|---|
| Rôle | Esprit tireur : cloue les ennemis sur place, de très loin | Fossoyeur : creuse le terrain, protège ceux qui restent près de sa lanterne |
| PV / Armure | **11 / 0** | **14 / 3** |
| ATT / DEF | 1 / 3 | 4 / 3 |
| Allonge / MOUV | 1 / **3 (faible)** | **1** / 4 |
| Portée (DIST) / SORT | **7 (forte)** / 5 | 0 / 0 |
| PE | 4 | 4 |

Les deux portent le passif d'armée **Voile nécrotique** (sur 6+, ignore un effet magique ennemi), comme Alfred,
Herni et Slam.

**Philipp**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Âme en paix | **Passif** | – | **Ignore tous les états. Au début de chacun de ses tours, récupère 1 PV.** |
| 2 | Dard spectral | 2 PE | I | Un aiguillon sur un ennemi à portée de DIST : -2 PV |
| 3 | Essaim d'aiguillons | 3 PE | II | Zone de 3 × 3 cases à portée de DIST : -1 PV à chaque ennemi |
| 4 | Clouage d'âme | 4 PE | III | Un ennemi à portée de DIST : -3 PV et **immobilisation certaine** pendant 2 tours de jeu |
| – | Aiguillons entravants (inné) | – | – | **Chacune de ses attaques et de ses compétences offensives : 1D6 par ennemi touché, sur 4+ il subit la condition immobilisation** |

**Oktav**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Lanterne du veilleur | **Passif** | – | **Les alliés à 1 case autour de lui ont +3 PV et ignorent la condition aveuglement tant qu'ils restent dans cette zone** |
| 2 | Fosse | 2 PE | I | **Creuse un trou sur une case libre** à 2 cases au plus. **La case devient bloquante pour la marche**, comme une dune : elle ne bloque pas la vue, on peut la survoler, on ne peut pas s'y poser. |
| 3 | Coup de pelle | 3 PE | II | Attaque au corps à corps avec +1D ATT ; si elle touche, la cible est repoussée de 2 cases |
| 4 | Mise en terre | 4 PE | III | Un ennemi à 3 cases au plus et **voisin d'une fosse** y est précipité : -4 PV et immobilisation ; la fosse est comblée |

Points à trancher à l'entrée en jeu :

- « Aiguillons entravants » : 50 % = 4+ sur 1D6, jeté pour chaque ennemi touché, y compris par son tir de base. Le
  tir de base coûterait 2 PE comme celui d'Alfred.
- « Âme en paix » : « ignore les états » couvre toutes les conditions (immobilisation, aveuglement, poison…), mais
  pas les déplacements forcés ni les malus de dés posés par une compétence.
- « Lanterne du veilleur » : les +3 PV sont proposés comme **3 PV de plus au maximum et au compteur** tant que
  l'allié est dans la zone ; en la quittant il les reperd, sans jamais descendre sous 1 PV. Oktav ne se l'applique
  pas à lui-même. L'autre lecture possible (un soin de 3 PV à chaque tour) serait beaucoup plus forte.
- « Fosse » : contrairement à la dune, un trou ne peut pas être détruit par une attaque. Proposition : il reste
  toute la partie, avec **5 fosses au plus** en même temps (en creuser une sixième comble la plus ancienne), et
  « Mise en terre » en comble une.
- Portée de Philipp : 7, une case de plus qu'Alfred, pour 3 de mouvement seulement et sans téléportation.

---

## 1. Planche des deux héros (style v4 « low-poly vectoriel »)

De gauche à droite : **Philipp**, **Oktav**. Joindre les trois héros Nécro actuels en précisant « use the attached
images only as references for the art style and for the look of the faction ; do not draw these three characters ».

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/necro philipp-se oktav-se
```

```text
Character lineup sheet for a fantasy tactics video game: exactly two full-body characters of the Necro faction,
standing side by side in a single row, with a wide empty gap between them so that nothing touches or overlaps,
same scale and same ground line, each character entirely visible from head to feet, nothing cropped,
both characters in a 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from large angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard straight edges;
no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left, planes facing left are lighter;
exaggerated chunky cartoon proportions, simple bold readable silhouettes with few large shapes;
hair, flames and cloth drawn as jagged triangular shards; eyes as tiny bright dots;
muted slightly desaturated palette with cold tones, plus one small saturated accent per character.

Faction look (Necro, necromancers and undead revenants): pale, sickly, cold skin tones (ashen blue-grey, pale teal,
bone white); dark charcoal iron and dark violet cloth, everything a bit rusty, tattered and old; ghostly spectral matter
drawn as solid flat shapes of pale cyan and spectral teal (#2dd4bf), never as a blurry glow; spectral teal is the faction
accent and the only saturated color shared by the two. No bright blue and no bright red dominating a costume. The two
characters have very different silhouettes: one headless hollow robe topped by a spirit flame, one hunched gravedigger
under a huge tombstone.

From left to right:
1) Philipp, the spirit mage, a ghost living inside an empty set of clothes, tall, narrow and very still, standing
   stiffly on two thin legs wrapped in grey bandages: he has no body, the clothes are held up by nothing. A long
   heavy coat of dark violet cloth with a tattered hem, closed by a wide dark charcoal leather belt with a rusty iron
   buckle; a broad round shoulder cape of rust-brown worn leather with one iron rivet strap, and a very tall stiff
   funnel-shaped collar rising from it, open at the top like a chimney. Out of that collar, instead of a head, rises
   a tall flame of solid spectral teal drawn as jagged shards leaning backward, and inside the flame floats a small
   bone-white mask with two empty slanted eye holes and no jaw: his face and his saturated accent. The sleeves end
   in two big empty gloves of dark violet leather, floating a little away from the cuffs with nothing joining them,
   held open in front of his chest, palms facing each other. Between the gloves hover five spirit stingers, arranged
   in a loose fan, points down: each one is a long, thin, sharp needle of pale cyan with a spectral teal core, as long
   as his forearm, whose blunt upper end is a tiny round ghost head with two dot eyes and a short curled wisp of a
   tail, like a wasp made of ghost. On his belt hang three small round flasks of dark glass with cork stoppers, each
   holding a little teal light, and a short rusty chain.
2) Oktav, the graveyard keeper, a living man, broad, stooped and tired, clearly shorter than Philipp because he is
   bent under his load: ashen blue-grey skin, a long gaunt face with heavy brows, a hooked nose, a long straight
   charcoal beard tied at its end with a rusty iron ring, long lank charcoal hair, one eye closed by an old scar and
   the other a tiny teal dot. On his back he carries a huge old tombstone, taller and wider than his own torso: a
   thick slab of grey stone with a rounded top, chipped corners and a simple carved diamond in its middle, held by
   two heavy rusty iron chains crossing over his chest and locked with a big iron padlock; a patch of pale moss on
   the stone. A sleeveless tattered dark violet tunic, a wide charcoal leather apron stained with earth, grey
   bandages around one upper arm, rusty iron bracers, patched trousers and heavy mud-caked boots; a ring of old iron
   keys and a small bone-white skull charm on his belt.
   His right hand holds a long gravedigger's shovel, its blade resting on the ground beside his foot: a dark wooden
   shaft bound with rusty iron bands and a broad pointed dark iron blade with a notched edge. His left hand holds
   out, at the end of a short chain, a square iron lantern with a pointed roof and four small panes, in which burns
   a flame of solid spectral teal: his saturated accent.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no graves or ghosts around the figures, no text, no labels, no names, no signature, no
watermark, no frame.
```

À vérifier sur le résultat, réduit à 64 px de haut : on doit encore lire la **flamme-masque** à la place de la tête,
les **gants flottants** et l'**éventail d'aiguillons** de Philipp ; la **tombe sur le dos**, la **pelle** et la
**lanterne** d'Oktav.

---

## 2. Planche de poses d'animation (2 héros × 5 poses)

Joindre **les deux images** de l'étape 1 : `necro/philipp-se.png` et `necro/oktav-se.png`.

```bash
python3 scripts/pose-sheet.py <planche> necro philipp oktav
```

Philipp lance ses aiguillons, Oktav frappe à la pelle. Les aiguillons qui flottent entre les gants de Philipp font
partie du personnage ; ceux qui volent vers la cible, les trous et la terre projetée sont affichés par le jeu.

```text
Animation pose sheet for a fantasy tactics video game: two characters, five poses each, 10 figures in total.
Use the two attached images as the exact character references: Philipp (a headless hollow violet coat with a tall
funnel collar, a spectral teal flame holding a small bone mask instead of a head, two floating empty gloves and five
ghost stingers hovering between them) and Oktav (a stooped ashen gravedigger with a long charcoal beard, a huge
tombstone chained on his back, a long shovel in one hand and a square lantern with a teal flame in the other).

Layout: a strict grid of 2 rows and 5 columns. Image format: landscape with a 16:9 aspect ratio.
Top row = Philipp, bottom row = Oktav. Each row shows the same character five times. The five columns are the same
five poses for both rows, from left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.

TOP ROW, Philipp: the dark violet coat with its tattered hem, the charcoal belt with three small flasks, the rust-brown
shoulder cape, the tall funnel collar, the spectral teal flame with the small bone mask, the two floating empty
gloves and the thin bandaged legs, in every pose.
1) Idle: exactly the pose of his reference image, the five stingers hovering in a fan between the open gloves.
2) Throw wind-up: the right glove drawn far back above the shoulder, the five stingers gathered in a tight bundle just
   in front of that glove, points aimed at the bottom-right; the left glove stretched forward, fingers spread, as if
   aiming; the flame leaning backward and taller.
3) Throw release: the right glove thrust forward toward the bottom-right, fingers open, the coat and the flame swept
   backward by the motion; only one stinger left, hovering beside the left glove; the hand that threw is empty.
4) Hurt: the whole coat bent backward toward the upper-left, the two gloves thrown up in front of the collar, the
   flame flattened and torn into three shards, the mask tilted, the stingers scattered close around him at odd angles.
5) Knocked out: the coat fallen empty in a flat heap on the ground, the collar lying on its side, the two gloves and
   the bone mask lying on the cloth, the flame reduced to one tiny teal shard above the mask, no stingers.

BOTTOM ROW, Oktav: the long charcoal beard with its iron ring, the scarred closed eye, the huge grey tombstone with
its carved diamond held by two crossed rusty chains and a padlock, the violet tunic and the leather apron, the iron
bracers and heavy boots, the long shovel and the square lantern with its teal flame, in every pose.
1) Idle: exactly the pose of his reference image, the shovel blade resting on the ground, the lantern held out.
2) Strike wind-up: the shovel lifted high behind his right shoulder with one hand, blade up, the body twisted away
   from the bottom-right, knees bent under the weight of the tombstone, the lantern arm stretched forward for balance.
3) Strike release: a wide downward diagonal swing, the shovel extended toward the bottom-right with its blade near
   the ground, the front leg lunging, the beard and the chains swinging forward, the lantern thrown back behind him
   at the end of its chain.
4) Hurt: staggering backward toward the upper-left, bent double, the shovel planted in the ground as a crutch, the
   lantern arm raised in front of his face, the tombstone slipping sideways on its chains.
5) Knocked out: lying face down on the ground, flattened under his own tombstone, only his head, his beard, his arms
   and his boots sticking out from under the slab; the shovel lying beside him, the lantern fallen on its side with
   its flame out.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing removed,
and no item borrowed from the other row. Same art style as the references: flat 2D vector illustration in a low-poly
faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture,
soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: not a stinger, the flame, the
shovel, the lantern or the tombstone. Within a row, all five poses are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. The two characters do not need to share the same scale: size each one so that
its standing poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing cropped
by the edges of the image.

Same camera for all 10 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no flying stingers away from the character, no slash trails, no holes or cracks in the
ground, no flying earth, no dust clouds, no ghosts, no light rays from the lantern, no motion lines, no speed
streaks, no impact stars, no floating symbols (effects are added later by the game engine). Keep only what is part of
the characters: the flame and the hovering stingers of Philipp, the lantern flame of Oktav.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

---

## 3. Icônes des compétences (9 icônes)

Même style et même code couleur que les autres planches (`docs/prompts-icones.md`) : joindre quelques icônes Nécro
existantes comme référence de style. Chez les Nécro les traits innés ont leur icône : celle d'« Aiguillons
entravants » est dans la planche ; celle du Voile nécrotique existe déjà et se copie
(`icons/necro/alfred-voileNecrotique.png` → `philipp-voileNecrotique.png` et `oktav-voileNecrotique.png`).

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/necro philipp-1 philipp-2 philipp-3 philipp-4 philipp-aiguillonsEntravants oktav-1 oktav-2 oktav-3 oktav-4
```

```text
Game ability icon sheet: exactly 9 square icons arranged in a grid of 3 columns and 3 rows, read left to right and top
to bottom, all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Philipp – Âme en paix (passive: immune to every condition, regains a little life each turn): a calm bone-white mask inside a steady teal flame, a broken chain link falling away on each side and one small plus sign above; charcoal slate background with a thin gold frame.
2) Philipp – Dard spectral (one ghost stinger thrown at a distant enemy): a single long pale cyan needle with a tiny ghost head at its blunt end, flying diagonally toward the lower right, a short curled wisp behind it; deep teal background.
3) Philipp – Essaim d'aiguillons (a swarm of stingers falling on a 3 by 3 area): seven small pale cyan ghost needles raining down, points first, onto a square of nine faint tiles; deep indigo background.
4) Philipp – Clouage d'âme (one enemy is hurt and nailed in place for a long time): a small pale figure pinned to the ground by one huge cyan needle through its shadow, two smaller needles crossed over its feet; deep crimson background.
5) Philipp – Aiguillons entravants (innate: each of his hits may root the target): a boot seen from the side nailed to the ground by three short cyan needles, a small six-sided die showing four pips in the corner; dark violet background with a thin gold frame.
6) Oktav – Lanterne du veilleur (passive: allies next to him are sturdier and cannot be blinded): a square iron lantern with a teal flame, a wide open eye drawn in its light and a ring of small shield shapes around it; charcoal slate background with a thin gold frame.
7) Oktav – Fosse (digs a pit that blocks a square of the board): a dark rectangular pit dug in a single square tile, a mound of earth beside it and a shovel planted in the mound; earthy brown background.
8) Oktav – Coup de pelle (a shovel blow that knocks the enemy back): a broad shovel blade swung flat, a bold impact burst at its tip and a small figure thrown backward with two speed chevrons; deep crimson background.
9) Oktav – Mise en terre (throws an enemy into a nearby pit and buries it): a rounded grey tombstone standing over a fresh mound of earth, one pale hand reaching up out of the mound; dark violet background.
```

---

## 4. Effets au sol : essaim d'aiguillons et fosse

L'essaim sert à « Essaim d'aiguillons » (et peut servir aux deux autres sorts de Philipp). La fosse, comme la dune
de Séí, est un **objet qui reste sur la case** : sa ligne sert à l'animation quand Oktav creuse, et son image n° 3
(le trou net, au repos) comme image fixe sur le plateau ; jouée à l'envers depuis l'image 3, elle sert aussi quand
« Mise en terre » la comble. Règles de `docs/prompts-personnages.md` § 7. Joindre une illustration de héros (par ex.
`necro/slam-se.png`) comme référence de style uniquement.

```bash
python3 scripts/fx-sheet.py <planche> 5 aiguillons fosse
```

Puis relier les compétences à leur effet dans `SKILL_FX` et donner une entrée `FX_STYLE` à chaque effet
(`src/ui/skillFx.js`).

```text
Visual effects sprite sheet for a fantasy tactics video game: two ground effects, five animation frames each, 10
images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 16:9 aspect ratio.
Each row is one effect. In every row the five columns are the five steps of the same animation, from left to right:
1) the very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect
happens on flat ground: its footprint on the ground is always a flat ellipse about twice as wide as it is tall, never
a full round circle seen from the top and never a side view. Everything that rises goes straight up from that
ellipse. In each cell the ellipse is centred, and its centre is at the same place in the five cells of a row, so that
the five frames line up when played one after the other. At its peak the effect fills about 80% of the width of its
cell. Same scale in all 10 cells.

ROW 1, swarm of ghost stingers: long thin needles of pale cyan with a spectral teal core, each with a tiny round
ghost head at its blunt end, falling from above and sticking into the ground.
1) Three needles high above the ellipse, points down, a thin teal ring drawn on the ground.
2) Seven needles halfway down, spread over the ellipse, short curled wisps trailing above them.
3) Peak: a dozen needles planted upright all over the ellipse like a bed of nails, each with a small angular teal
   splash at its foot, the teal ring bright and complete.
4) Half of the needles gone, the others leaning and breaking into shards, the ring broken into arcs.
5) Three small teal shards on the ground and two fading curled wisps.

ROW 2, gravedigger's pit: a hole dug in the earth that stays there. Earth is dark charcoal brown with a lighter
grey-brown lit side; the inside of the hole is near-black with one dark violet facet.
1) A crack and a small dent in the centre of the ellipse, a few clods of earth lifting.
2) A shallow hole half the size of the ellipse, clods of earth thrown up and outward around it.
3) Peak: the complete pit at rest, a deep dark hole filling the whole ellipse, with a clean sharp rim, a low ring
   of piled earth around its far edge and one small bone-white bone half buried in that earth; clean and still,
   with nothing flying around it.
4) The rim collapsing inward, the hole half filled with earth.
5) A low flat mound of fresh earth with a few scattered clods.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze, no fog: needles, wisps, rings and earth are drawn as solid opaque faceted shapes with
sharp edges. Light from the upper left.

Do not use any pink or magenta color in the effects; the only violet allowed is the single dark violet facet inside
the pit. No character, no creature, no weapon, no tool, no ground tiles, no floor texture, no scenery and no cast
shadow: only the effect itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no effect touches or crosses into another
cell, not even a clod of earth; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

---

# Nains : Frym et Merlo

Slug des fichiers : `nain` (`frym`, `merlo`). Rappel du look de faction : petits et très larges, environ trois têtes
de haut, avant-bras et poings énormes, jambes courtes ; gros nez, sourcils broussailleux, barbes et tresses en gros
éclats triangulaires ; fer riveté gris acier, cuir brun sombre, une touche de tissu sarcelle ; armes démesurées ;
**runes sarcelle** comme accent. Frym y ajoute le **feu** (braise orange) et les cornes d'un balrog ; Merlo le
**vin** (bordeaux sombre) et ses tonneaux.

| # | Image | Fichier(s) | Joindre comme référence |
|---|---|---|---|
| 1 | Planche des 2 héros | `src/assets/heroes/nain/{frym,merlo}-se.png` | `nain/faria-se.png`, `nain/baldur-se.png`, `nain/thorak-se.png` (style et gabarit de la faction) |
| 2 | Planche de poses (2 × 5) | `src/assets/heroes/nain/poses/` | les 2 images de l'étape 1 |
| 3 | Icônes des compétences (9) | `src/assets/icons/nain/{frym,merlo}-<n>.png` | les icônes Nains existantes (ex. `icons/nain/faria-1.png` … `thorak-4.png`) |
| 4 | Effets au sol : vin renversé et souffle de feu | `src/assets/fx/{vin,souffle}.png` | une image de héros, style seulement |

## Fiches des deux héros

En gras : ce qui a été demandé. Le reste est proposé, à ajuster avant d'entrer les héros dans le jeu.

| | Frym (Guerrier) | Merlo (Assassin) |
|---|---|---|
| Rôle | Berserker de feu : frappe fort, brûle, et se consume lui-même | Assassin vigneron : fait saigner, vide les PE adverses, enivre ses alliés |
| PV / Armure | **14 / 6** | **17 / 0** |
| ATT / DEF | 6 / 3 | 5 / 3 |
| Allonge / MOUV | **2** / 4 | **1** / 5 |
| TIR / Portée / SORT | 0 / 0 / 0 | 0 / 0 / 0 |
| PE | 3 | 3 |

**Frym**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Cœur de braise | **Passif** | – | **Ignore la condition immobilisation** |
| 2 | Sang bouillant | Passif | – | À 7 PV ou moins, toutes ses attaques au corps à corps se lancent avec +2D ATT |
| 3 | Hache embrasée | 2 PE | I | Sa prochaine attaque au corps à corps inflige +1 DMG et la condition brûlure |
| 4 | Cornes du balrog | 3 PE | II | Charge un ennemi à 4 cases ou moins, l'attaque au corps à corps avec +1D ATT ; si elle le blesse, il est repoussé de 2 cases |
| 5 | Souffle du balrog | 4 PE | III | Ligne de 4 cases devant lui : -3 PV et condition brûlure à chaque ennemi |
| – | Rage dévorante (défaut inné) | – | – | **Chaque fois qu'il attaque au corps à corps, il perd 1 PV, que l'attaque touche ou non** |

**Merlo**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Vendange | Passif | – | **Il recueille le sang pour en faire du vin** : une fois par tour de jeu, quand son crochet fait saigner un ennemi, son équipe gagne 1 PE |
| 2 | Tournée générale | 2 PE | I | **Les alliés à 1 case autour de lui gagnent +1D ATT** jusqu'à la fin du tour de jeu |
| 3 | Vin renversé | 3 PE | II | **Ligne de 3 cases devant lui : l'équipe adverse perd 1 PE par ennemi touché** |
| 4 | Grand cru | 4 PE | III | Sur un ennemi **qui saigne**, à son contact : -3 PV, et Merlo récupère 3 PV |
| – | Main-crochet (inné) | – | – | **Après chacune de ses attaques, 1D6 : sur 4+, la cible subit la condition saignement** |

Points à trancher à l'entrée en jeu :

- « Rage dévorante » : le PV est perdu à chaque attaque au corps à corps, attaque de base ou compétence, sans
  passer par l'armure. Proposition : elle **peut le mettre hors de combat** (« quoi qu'il en soit »). À dire si tu
  préfères qu'elle s'arrête à 1 PV.
- « Sang bouillant » est le pendant de la rage : en se blessant lui-même, Frym descend sous 7 PV et devient plus
  dangereux. Son armure de 6 le protège des autres, pas de lui.
- « Cœur de braise » ne couvre que l'immobilisation ; les malus de mouvement (-3 MOUV d'un piège…) s'appliquent.
- « Vin renversé » : la perte de PE passe par la condition épuisement (-1 PE immédiat), une fois par ennemi touché.
- « Tournée générale » : alliés seulement, pas Merlo lui-même ; diagonales comprises.
- « Vendange » est limitée à une fois par tour de jeu pour ne pas faire boule de neige.
- Les traits innés des Nains n'ont pas d'icône (le jeu leur affiche un symbole), comme chez les Kawap.

---

## 1. Planche des deux héros (style v4 « low-poly vectoriel »)

De gauche à droite : **Frym**, **Merlo**. Joindre les trois héros Nains actuels en précisant « use the attached
images only as references for the art style and for the look of the faction ; do not draw these three characters ».

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/nain frym-se merlo-se
```

```text
Character lineup sheet for a fantasy tactics video game: exactly two full-body characters of the Dwarf faction,
standing side by side in a single row, with a wide empty gap between them so that nothing touches or overlaps,
same scale and same ground line, each character entirely visible from head to feet, nothing cropped,
both characters in a 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from large angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard straight edges;
no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left, planes facing left are lighter;
exaggerated chunky cartoon proportions: massive upper body, enormous forearms and fists, tiny stubby legs;
hair, beards, flames and cloth drawn as jagged triangular shards; eyes as tiny bright dots;
muted slightly desaturated palette with warm earthy tones, plus one small saturated accent per character.

Faction look (Dwarves, mountain clans): short and extremely wide, about three heads tall, built like boulders,
enormous forearms and fists, tiny stubby legs; faces visible with big noses, bushy eyebrows and huge beards or thick
braids drawn as chunky triangular shards; steel-grey riveted iron pauldrons and spiked bracers, dark brown leather, a
touch of teal cloth; oversized weapons almost as big as their owners; small teal runes engraved on the iron. No pink
or magenta anywhere. The two characters have very different silhouettes: one armored dwarf under two gigantic curved
horns holding a tall axe upright, one fat bare-chested dwarf loaded with barrels, with a hook for a hand.

From left to right:
1) Frym, the fire berserker, an old, furious, stocky dwarf, standing square and tense, chin down, glaring: ash-grey
   skin with a faint violet tint, like cooled stone, a heavy brow, a big nose, two tiny burning orange eyes; a very
   long, thick, pale grey-white beard and moustache falling to his belt; on top of his bald head, instead of hair,
   a short crown of flame drawn as solid jagged orange and yellow shards: his saturated accent. Strapped to his back
   with wide brown leather belts and iron buckles are the two horns of a balrog, his trophy: two gigantic curved
   horns, each longer than he is tall, rising from behind his shoulders and sweeping outward and upward like an open
   pair of wings, thick and dark charcoal-brown at the base with rough bark-like plates, turning ember red and then
   bright orange-yellow at their pointed tips; from each horn hang three thin cords with small pale stone charms cut
   as triangles. He wears heavy steel-grey riveted iron armor: a big pauldron on each shoulder, spiked bracers, a
   thick dark leather belt with square brass-yellow plates, and on the belt buckle a round iron medallion holding one
   large slit-pupilled orange eye of fire; a long split tabard of dark green-grey cloth with a dull gold border and a
   tattered dark red strip in the middle; heavy iron-capped boots.
   His right hand grips, planted upright beside him and taller than he is, a gigantic double-bladed war axe: a long
   dark shaft wrapped in dark red leather with brass rings and a pointed iron butt, and at the top two huge
   rectangular slab-like blades of grey steel, one on each side, notched and scarred, held by crossed iron straps
   with a spike between them, each blade engraved with one large angular rune filled with flat ember orange. His
   left hand is a clenched fist at his side.
2) Merlo, the vintner assassin, a very fat, bare-chested dwarf with a huge round belly, the same height as Frym but
   rounder, standing relaxed with a sly half-smile: warm tan skin, a bald head with a short teal topknot, small
   squinting eyes under bushy teal eyebrows, a broad nose, a long teal moustache whose two ends are waxed into
   upward points, and a teal beard tied into three thick braids with small brass rings; a few bold teal tribal
   stripes tattooed on his chest and shoulders. With his left arm he carries a big wooden wine barrel on his left
   shoulder, lying on its side: dark brown staves, two wide grey iron hoops, a round iron lid with a small tap, one
   teal rune on the lid, a thin trickle of dark burgundy wine running from the tap. Two more smaller barrels of the
   same kind are strapped upright side by side on his back with a rope harness, their tops visible above his
   shoulders. On his left arm, a heavy steel-grey iron pauldron and bracer edged with pale fur. His right hand is
   missing: the right forearm ends in an iron cuff edged with pale fur, a short brass socket and a large, long,
   curved butcher's hook of dark iron with a sharpened inner edge, hanging low beside his leg, stained dark burgundy
   at the tip. A wide dark leather belt loaded with pouches and one corked dark glass bottle, a round iron buckle
   shaped like a bunch of grapes; a short teal loincloth with a pale wave pattern over baggy dark trousers; heavy
   brown boots with iron toe caps. The dark burgundy of the wine is his saturated accent.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no smoke or sparks around the figures, no text, no labels, no names, no signature, no
watermark, no frame.
```

À vérifier sur le résultat, réduit à 64 px de haut : on doit encore lire les **deux cornes** ouvertes dans le dos,
la **flamme sur la tête** et la **hache double** dressée de Frym ; le **tonneau sur l'épaule**, les **deux tonneaux
dans le dos** et le **crochet** de Merlo. Les cornes de Frym élargissent beaucoup sa silhouette : à l'entrée en jeu,
il sera sans doute à dispenser de la limite de largeur du plateau, comme Brumin.

---

## 2. Planche de poses d'animation (2 héros × 5 poses)

Joindre **les deux images** de l'étape 1 : `nain/frym-se.png` et `nain/merlo-se.png`.

```bash
python3 scripts/pose-sheet.py <planche> nain frym merlo
```

Frym frappe à la hache, Merlo au crochet. Ne sont pas redessinés : les traînées de lame, les flammes projetées, le
vin versé et les éclaboussures (c'est le jeu qui les affiche).

```text
Animation pose sheet for a fantasy tactics video game: two characters, five poses each, 10 figures in total.
Use the two attached images as the exact character references: Frym (an ash-grey armored dwarf with a long white
beard, a small crown of flame on his bald head, two gigantic curved balrog horns strapped to his back and a huge
double-bladed war axe) and Merlo (a very fat bare-chested dwarf with a braided teal beard, a wine barrel on his left
shoulder, two smaller barrels on his back and a large iron hook instead of his right hand).

Layout: a strict grid of 2 rows and 5 columns. Image format: landscape with a 16:9 aspect ratio.
Top row = Frym, bottom row = Merlo. Each row shows the same character five times. The five columns are the same
five poses for both rows, from left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.

TOP ROW, Frym: the long white beard, the crown of flame on his head, the two gigantic horns strapped to his back with
their hanging stone charms, the steel-grey pauldrons and spiked bracers, the belt with the fire-eye medallion, the
green-grey tabard with its red strip, and the double-bladed axe with its two rune-engraved slab blades, in every pose.
1) Idle: exactly the pose of his reference image, the axe planted upright beside him, the other fist clenched.
2) Strike wind-up: the axe lifted with both hands high behind his right shoulder, the body twisted away from the
   bottom-right, knees bent, the beard thrown to the side, mouth open in a roar, the flame on his head taller.
3) Strike release: a wide two-handed downward diagonal chop, the axe extended toward the bottom-right with its
   blades near the ground, the front leg lunging, the beard and the tabard swept backward, the horns tilted forward
   with the body.
4) Hurt: knocked backward toward the upper-left but still on his feet, one arm raised in front of his face, the axe
   held low in the other hand with its butt dragging, the flame on his head flattened and small.
5) Knocked out: fallen flat on his belly, face turned to the side, the two horns still strapped to his back and
   pointing up, the axe lying on the ground beside him, the flame on his head out, only a small dark stub left.

BOTTOM ROW, Merlo: the bald head with its teal topknot, the pointed moustache and the three teal braids, the teal
tattoos on his bare chest and belly, the barrel on his left shoulder, the two smaller barrels on his back, the furred
pauldron and bracer on the left arm, the iron hook instead of the right hand, the belt with pouches and bottle, the
teal loincloth and the heavy boots, in every pose.
1) Idle: exactly the pose of his reference image, the barrel on his shoulder, the hook hanging low.
2) Hook wind-up: the hook arm drawn far back and up behind him, the body twisted away from the bottom-right, the
   belly swung to the side, the left arm still holding the barrel steady on his shoulder, teeth clenched in a grin.
3) Hook release: a wide low sweeping slash, the hook arm fully extended toward the bottom-right, the front leg
   stepping forward, the body leaning into the blow, the braids and the loincloth swept backward, the barrel still
   on his shoulder.
4) Hurt: staggering backward toward the upper-left, the hook arm raised in front of his face, the barrel slipping
   off his shoulder and held against his chest with the left arm, eyes wide.
5) Knocked out: lying on his back on the ground, belly up, arms spread, the hook resting on the ground, the big
   barrel fallen and lying on its side next to him, the two small barrels still tied under his back.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing removed,
and no item borrowed from the other row. Same art style as the references: flat 2D vector illustration in a low-poly
faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture,
soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: not a horn, an axe blade, a
barrel or the hook. Within a row, all five poses are drawn at exactly the same scale and rest on the same invisible
horizontal ground line. The two characters do not need to share the same scale: size each one so that its standing
poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing cropped by the edges
of the image.

Same camera for all 10 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no slash trails, no flying flames, no sparks, no smoke, no spilled wine, no splashes, no
blood drops, no shockwaves, no cracks in the ground, no motion lines, no speed streaks, no impact stars, no floating
symbols (effects are added later by the game engine). Keep only what is part of the characters: the small crown of
flame on Frym's head.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

---

## 3. Icônes des compétences (9 icônes)

Même style et même code couleur que les autres planches (`docs/prompts-icones.md`) : joindre quelques icônes Nains
existantes comme référence de style. Les deux traits innés (Rage dévorante, Main-crochet) n'ont pas d'icône : le jeu
leur affiche un symbole.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/nain frym-1 frym-2 frym-3 frym-4 frym-5 merlo-1 merlo-2 merlo-3 merlo-4
```

```text
Game ability icon sheet: exactly 9 square icons arranged in a grid of 3 columns and 3 rows, read left to right and top
to bottom, all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Frym – Cœur de braise (passive: he cannot be rooted in place): a glowing ember shaped like a heart, with a broken iron shackle and chain falling open around it; charcoal slate background with a thin gold frame.
2) Frym – Sang bouillant (passive: the more wounded he is, the harder he hits): a red blood drop boiling into flames at its top, three small bubbles rising, a jagged crack across the drop; charcoal slate background with a thin gold frame.
3) Frym – Hache embrasée (his next axe blow hits harder and sets the target on fire): a double-bladed axe head seen from the front, both blades wrapped in bright orange flames; deep crimson background.
4) Frym – Cornes du balrog (a horned charge that strikes and knocks the enemy back): two huge curved horns with ember-orange tips pointing forward to the right, three speed chevrons behind them and an impact burst at the tips; burnt orange background.
5) Frym – Souffle du balrog (a line of fire that hurts and burns every enemy in it): a horned demon head in profile on the left breathing a long straight jet of flame across four small square tiles; dark red-brown background, bright yellow-orange flame.
6) Merlo – Vendange (passive: he collects the blood of bleeding enemies and turns it into wine): a curved iron hook dripping three red drops into the open top of a small wooden barrel; charcoal slate background with a thin gold frame.
7) Merlo – Tournée générale (the allies next to him strike with more force): three wooden tankards clinking together at the center, wine splashing up, a small upward arrow above them; forest green background.
8) Merlo – Vin renversé (wine poured in a line that drains the enemies' energy): a barrel tipped on its side pouring a long straight stream of dark wine across three small square tiles, a cracked lightning-bolt energy symbol sinking in the wine; deep indigo background.
9) Merlo – Grand cru (drinks the life of a bleeding enemy to heal himself): a goblet filled to the brim with dark red wine, a single red drop falling into it from above and a small plus sign beside the cup; deep crimson background.
```

### Merlo – Cadavre de bouteille (icône seule, à enregistrer sous `src/assets/icons/nain/merlo-5.png`)

Même charte que la planche ci-dessus, une seule icône carrée.

```
One square game skill icon, same painted low-poly style as the dwarf skill icons above: flat shapes with 2 or 3 tones, crisp edges, readable at 48 pixels, no text, no letters, no numbers.
Merlo – Cadavre de bouteille (he throws an empty wine bottle at an enemy three tiles away: a small wound and bleeding): an empty dark green glass wine bottle spinning through the air from lower left to upper right, a short curved motion trail behind it, shards of green glass bursting at its neck and two red blood drops beside the impact; deep crimson background.
```

---

## 4. Effets au sol : vin renversé et souffle de feu

Le vin renversé n'a pas d'équivalent parmi les effets existants. Le souffle de feu sert au « Souffle du balrog »
(les effets `brasier` et `explosion` existants peuvent le remplacer si cette ligne ne donne rien de bon). Règles de
`docs/prompts-personnages.md` § 7. Joindre une illustration de héros (par ex. `nain/thorak-se.png`) comme référence
de style uniquement.

```bash
python3 scripts/fx-sheet.py <planche> 5 vin souffle
```

Puis relier les compétences à leur effet dans `SKILL_FX` et donner une entrée `FX_STYLE` à chaque effet
(`src/ui/skillFx.js`).

```text
Visual effects sprite sheet for a fantasy tactics video game: two ground effects, five animation frames each, 10
images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 16:9 aspect ratio.
Each row is one effect. In every row the five columns are the five steps of the same animation, from left to right:
1) the very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect
happens on flat ground: its footprint on the ground is always a flat ellipse about twice as wide as it is tall, never
a full round circle seen from the top and never a side view. Everything that rises goes straight up from that
ellipse. In each cell the ellipse is centred, and its centre is at the same place in the five cells of a row, so that
the five frames line up when played one after the other. At its peak the effect fills about 80% of the width of its
cell. Same scale in all 10 cells.

ROW 1, spilled wine: a splash of dark red wine on the ground. Wine is deep burgundy with a darker wine-black shadow
facet and a few small lighter ruby facets.
1) A small round splash of wine landing at the centre of the ellipse, four drops flying up.
2) The splash spreading into an irregular puddle half the size of the ellipse, a crown of angular drops rising
   around it.
3) Peak: a wide puddle of wine covering the whole ellipse, with a jagged splashing rim, a ring of drops in the air
   above it and two small ruby highlights on its surface.
4) The puddle shrinking and breaking into three separate pools, no more drops in the air.
5) A few small dark stains and two drops on the ground.

ROW 2, fire breath: a burst of flame rolling over the ground. Flames are bright yellow at the core, orange around it
and ember red at the edges, with a few dark charcoal cinders.
1) A low ring of small flames starting along the ellipse.
2) The flames risen to half height all over the ellipse, tongues leaning to the right.
3) Peak: a tall rolling wall of fire covering the whole ellipse, big jagged tongues of flame leaning to the right, a
   bright yellow core, angular sparks and cinders flying off its top.
4) The fire broken into three separate smaller flames, lower, with dark cinders between them.
5) A few glowing embers and one thin curl of dark grey smoke drawn as a solid angular shape.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze, no fog: wine, drops, flames, sparks and smoke are drawn as solid opaque faceted
shapes with sharp edges. Light from the upper left.

Do not use any pink, magenta or purple color in the effects: the wine is a dark brownish burgundy red, clearly red
and not purple. No character, no creature, no weapon, no barrel, no ground tiles, no floor texture, no scenery and
no cast shadow: only the effect itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no effect touches or crosses into another
cell, not even a drop or a spark; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

---

# Scribs : Blac et Oka

Slug des fichiers : `scribs` (`blac`, `oka`). Rappel du look de faction : petites créatures frêles d'environ trois
têtes de haut, peau gris-vert à marques d'encre noire, masques d'os en crâne d'oiseau, crinières et jambières de
plumes dont la couleur change d'un héros à l'autre, pagnes anthracite et bordeaux fané, **rouleaux de parchemin** à
la ceinture, **vert pâle** comme seul accent saturé. Blac est le plus petit de tous, sous un manteau de plumes de
corbeau ; Oka est l'exception de la faction : **grand et élancé**, tout en plumes blanches de chouette.

| # | Image | Fichier(s) | Joindre comme référence |
|---|---|---|---|
| 1 | Planche des 2 héros | `src/assets/heroes/scribs/{blac,oka}-se.png` | `scribs/sukel-se.png`, `scribs/kujom-se.png`, `scribs/koav-se.png` (style et gabarit de la faction) |
| 2 | Planche de poses (2 × 5) | `src/assets/heroes/scribs/poses/` | les 2 images de l'étape 1 |
| 3 | Icônes des compétences (8) | `src/assets/icons/scribs/{blac,oka}-<n>.png` | les icônes Scribs existantes (ex. `icons/scribs/sukel-1.png` … `koav-5.png`) |
| 4 | Effets au sol : papyrus et plumes | `src/assets/fx/{papyrus,plumes}.png` | une image de héros, style seulement |

## Fiches des deux héros

En gras : ce qui a été demandé. Le reste est proposé, à ajuster avant d'entrer les héros dans le jeu.

| | Blac (Mage) | Oka (Assassin) |
|---|---|---|
| Rôle | Petit greffier : réécrit les jets adverses, frappe de loin, ne se bat jamais au contact | L'oracle blanc : fine lame rapide, intouchable par les tireurs |
| PV / Armure | **10 / 0** | **14 / 0** |
| ATT / DEF | **0** / **2** | **4 / 4** |
| Allonge / MOUV | **0 (aucune attaque au corps à corps)** / 4 | 1 / **7 (vite et loin)** |
| Portée (DIST) / SORT | 6 / **6** | 0 / 0 |
| PE | 4 | 3 |

**Blac**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Rature | **Passif** | – | **Une fois par tour de jeu, fait relancer le jet d'un ennemi qui l'affronte : son jet d'attaque quand il vise Blac, ou son jet de défense quand Blac l'attaque.** Tous les dés du jet sont relancés, le second résultat est gardé |
| 2 | Biffure | 2 PE | I | Raye un ennemi à portée de DIST : -2D DEF jusqu'à la fin du tour de jeu |
| 3 | Papyrus volants | 3 PE | II | Zone de 3 × 3 cases à portée de DIST : -1 PV et -2 MOUV à chaque ennemi |
| 4 | Point final | 4 PE | III | Un ennemi à portée de DIST : -4 PV et condition épuisement (-1 PE) |
| – | Feuille volante (inné) | – | – | **Se désengager d'un corps à corps ne lui coûte aucun PE** |
| – | Sans arme (défaut inné) | – | – | **Il n'a pas d'attaque au corps à corps** : il n'attaque qu'à distance |

**Oka**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Plumage de l'oracle | **Passif** | – | **Quand on lui tire dessus : les critiques adverses sont annulés et il ignore les états que le tir infligerait** |
| 2 | Coupe-papier | 2 PE | I | Attaque au corps à corps qui ignore l'armure |
| 3 | Vol silencieux | 3 PE | II | Se pose sur une case libre à 5 cases ou moins, par-dessus les obstacles et les héros, en ignorant l'engagement |
| 4 | Verdict gravé | 4 PE | III | Attaque au corps à corps avec +2D ATT ; ses dés font un critique sur 5+ |

Points à trancher à l'entrée en jeu :

- « Rature » ne joue **que pour Blac lui-même** : sur l'attaque d'un ennemi qui le vise, ou sur la défense d'un
  ennemi que Blac attaque. Elle ne protège pas ses alliés. Le jeu joue les passifs tout seul : elle part sur le
  **premier bon jet ennemi** du tour de jeu (au moins la moitié des dés réussis).
- Allonge 0 : le jeu range aujourd'hui l'allonge entre 1 et 2. Blac aurait un trait « Sans arme » qui lui retire
  l'attaque au corps à corps (bouton grisé) ; il peut toujours être engagé par un ennemi.
- Tir de Blac : attaque magique à 6 dés de SORT, portée 6, au coût normal (1 PE).
- « Plumage de l'oracle » : vaut pour les **attaques à distance** (tir et attaque magique à distance), pas pour les
  compétences ciblées. « Critique annulé » = le dé compte comme une touche simple, sans son dégât bonus.
- Blac a 4 PE et non 5 : dans le jeu, 5 PE désigne le capitaine (Sukel).

---

## 1. Planche des deux héros (style v4 « low-poly vectoriel »)

De gauche à droite : **Blac**, **Oka**. Joindre les trois héros Scribs actuels en précisant « use the attached
images only as references for the art style and for the look of the faction ; do not draw these three characters ».
Les deux n'ont pas la même taille : Blac arrive à la taille d'Oka.

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/scribs blac-se oka-se
```

```text
Character lineup sheet for a fantasy tactics video game: exactly two full-body characters of the Scribs faction,
standing side by side in a single row, with a wide empty gap between them so that nothing touches or overlaps,
same scale and same ground line, each character entirely visible from head to feet, nothing cropped,
both characters in a 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from large angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard straight edges;
no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left, planes facing left are lighter;
exaggerated cartoon proportions: big heads and masks on small frail bodies, thin limbs, oversized hands and feet;
hair, feathers and cloth drawn as jagged triangular shards; eyes as tiny bright dots;
muted slightly desaturated palette with warm earthy tones, plus one small saturated accent per character.

Faction look (Scribs, voodoo tribe of scribes): scrawny bony creatures with grey-green skin and black tribal ink
markings, oversized clawed hands and long clawed feet; faces hidden behind carved bone-colored bird-skull masks with
beaks and tiny glowing eyes; cloaks, manes and shin wraps of jagged feathers whose color is different for each
character; tattered charcoal and faded burgundy cloth, round bone medallion belts; rolled parchment scrolls, old
yellowed paper with torn edges, covered with rows of tiny dark illegible scribbles (not real letters); pale green as
the only saturated accent. No pink, magenta or purple anywhere. The two characters have very different silhouettes
and very different sizes: one tiny hunched crow-feathered scribe under a huge pack of scrolls, only half as tall as
the other; one tall, slender, elegant white-feathered swordsman.

From left to right:
1) Blac, the little clerk, a tiny hunched creature, the smallest of his tribe, only half as tall as Oka: his whole
   body is hidden under a heavy hooded cloak made of blue-black crow feathers, drawn as long dark charcoal shards
   with a few cold blue-grey facets, widening toward the ground like a bell and trailing behind him in a long fan
   of tail feathers. The hood is shaped like the head of a crow and covers his face: under it, a long, pointed,
   slightly curved bone-grey beak mask and two tiny glowing pale green eyes. Two thin grey-green arms with long
   clawed fingers come out of the front of the cloak: one hand holds open a small brown leather notebook, the
   other writes in it with a long black crow-feather quill whose tip drips one drop of pale green ink: his
   saturated accent. Brown leather straps cross his chest; two small corked ink vials of pale green are tucked under
   one strap; a brown leather satchel and a row of three spare black quills hang at his hip.
   Strapped to his back is a tall wooden pack frame, as tall as he is and rising well above his head, loaded with a
   big stack of used papyrus: dozens of rolled scrolls of yellowed paper with torn, frayed ends, piled and tied
   with rope, a few loose sheets covered with tiny dark scribbles sticking out, one long strip of papyrus hanging
   down the side. He has no weapon at all.
2) Oka, the white oracle, a tall, slender, graceful man, twice as tall as Blac, long-legged and narrow-waisted,
   standing very upright with one foot forward like a fencer: his head is covered by a smooth bone-white mask
   shaped like the face of a barn owl, a wide heart-shaped facial disc with a small sharp hooked beak and two
   large round dark eye holes, each with a tiny pale green dot; above the mask, a tall crest of white feathers
   swept backward. Over his shoulders, a majestic mantle of white owl feathers with a high ruffled collar, cream
   white with a few small tan and charcoal speckles, falling down his back into four very long, narrow, separate
   tail feathers that almost reach the ground, each tipped with a charcoal band. Under the mantle, a close-fitting
   sleeveless tunic of pale grey cloth with a faded burgundy sash at the waist and a round bone medallion on the
   belt; slim charcoal trousers, feather shin wraps of white feathers, long grey-green clawed feet; his bare arms
   are grey-green with thin black ink markings, the forearms wrapped in pale bandages.
   Hanging on his chest from a cord around his neck, a small rectangular tablet of white marble with grey veins,
   carved with four rows of tiny chiselled marks (illegible, not real letters), like an ancient stone note.
   In his right hand he holds, low and to the side, a long, thin, slightly curved single-edged sword of dark steel
   with a pale bone handle, held in a reverse grip, blade pointing down and back, delicately, between thumb and two
   fingers, the way one holds a letter opener. His left hand is raised in front of his chest with two fingers
   extended. The pale green of his eyes and a thin pale green line along the edge of the blade are his only
   saturated color.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no flying feathers or papers around the figures, no text, no labels, no names, no
signature, no watermark, no frame.
```

À vérifier sur le résultat, réduit à 64 px de haut : on doit encore lire le **bec** sous la capuche, le **carnet et
la plume** et la **hotte de papyrus** de Blac ; le **masque de chouette**, le **manteau de plumes blanches**, la
**tablette de marbre** et la **lame tenue à l'envers** d'Oka. Blac doit faire à peu près la moitié de la hauteur
d'Oka : la découpe en déduira leur taille relative en jeu.

---

## 2. Planche de poses d'animation (2 héros × 5 poses)

Joindre **les deux images** de l'étape 1 : `scribs/blac-se.png` et `scribs/oka-se.png`.

```bash
python3 scripts/pose-sheet.py <planche> scribs blac oka
```

Blac n'a pas d'arme : il « attaque » en écrivant, d'un grand trait de plume. Oka frappe de sa lame tenue à
l'envers. Ne sont pas redessinés : l'encre projetée, les papiers et plumes qui volent, les traînées de lame.

```text
Animation pose sheet for a fantasy tactics video game: two characters, five poses each, 10 figures in total.
Use the two attached images as the exact character references: Blac (a tiny hunched scribe under a hooded cloak of
blue-black crow feathers, with a long bone beak mask, a small notebook, a black feather quill and a tall pack of
papyrus scrolls on his back) and Oka (a tall slender swordsman with a white barn-owl mask, a mantle of white owl
feathers with four long tail feathers, a small marble tablet hanging on his chest and a thin curved sword held in a
reverse grip).

Layout: a strict grid of 2 rows and 5 columns. Image format: landscape with a 16:9 aspect ratio.
Top row = Blac, bottom row = Oka. Each row shows the same character five times. The five columns are the same
five poses for both rows, from left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.

TOP ROW, Blac: the crow-feather cloak with its crow-head hood and trailing tail feathers, the long bone beak mask
with two tiny pale green eyes, the leather straps with two green ink vials, the satchel and spare quills, the small
notebook, the black quill, and the tall pack frame loaded with papyrus scrolls on his back, in every pose.
1) Idle: exactly the pose of his reference image, writing in his notebook.
2) Writing wind-up: the quill arm raised high above his head, the quill pointing up, the notebook held out in front
   of him at arm's length and wide open, the body leaning back under the pack, the beak lifted.
3) Writing release: the quill arm slashed down and forward toward the bottom-right in one big stroke, the arm fully
   extended, the quill pointing at the bottom-right, the body leaning forward, the notebook pulled back against his
   chest, the scrolls in the pack tilted forward.
4) Hurt: knocked backward toward the upper-left, both thin arms thrown up, the notebook slipping from his hand, the
   hood pushed back a little, the pack leaning dangerously to one side.
5) Knocked out: fallen flat on his front, the cloak spread on the ground like a dead bird, the beak resting on the
   ground, the pack frame tipped over beside him with its scrolls spilled in a heap, the notebook and the quill
   lying next to his open hand.

BOTTOM ROW, Oka: the white barn-owl mask with its feather crest, the white feather mantle with its high collar and
four long charcoal-tipped tail feathers, the pale grey tunic and burgundy sash, the marble tablet hanging on his
chest, the bandaged forearms, the white feather shin wraps, and the thin curved dark sword with its bone handle, in
every pose.
1) Idle: exactly the pose of his reference image, the sword held low in a reverse grip, two fingers raised.
2) Slash wind-up: the body turned sideways and coiled, the sword arm drawn across his chest to the opposite
   shoulder, blade pointing backward, the free hand extended toward the bottom-right for balance, knees bent, the
   tail feathers swung to the side.
3) Slash release: a long gliding lunge toward the bottom-right, the front leg deeply bent, the sword arm swept
   wide open in a horizontal reverse-grip cut, the blade extended to the right, the mantle and the four tail
   feathers streaming straight behind him, the marble tablet swinging forward.
4) Hurt: recoiling backward toward the upper-left on one leg, the torso arched, the free arm raised in front of
   the mask, the sword held low, a few feathers of the collar bent out of place.
5) Knocked out: lying on his side on the ground, the mantle and the long tail feathers spread around him like a
   fallen wing, the mask turned to the ground, the sword lying beside his open hand, the marble tablet resting on
   the ground at the end of its cord.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing removed,
and no item borrowed from the other row. Same art style as the references: flat 2D vector illustration in a low-poly
faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture,
soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: not a tail feather, the quill,
a scroll or the sword. Within a row, all five poses are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. The two characters do not need to share the same scale: size each one so that its
standing poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing cropped by
the edges of the image.

Same camera for all 10 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no ink splashes, no flying papers, no loose feathers in the air, no glowing glyphs, no
slash trails, no motion lines, no speed streaks, no impact stars, no floating symbols (effects are added later by the
game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

---

## 3. Icônes des compétences (8 icônes)

Même style et même code couleur que les autres planches (`docs/prompts-icones.md`) : joindre quelques icônes Scribs
existantes comme référence de style. Les traits innés de Blac (Feuille volante, Sans arme) n'ont pas d'icône : le
jeu leur affiche un symbole.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/scribs blac-1 blac-2 blac-3 blac-4 oka-1 oka-2 oka-3 oka-4
```

```text
Game ability icon sheet: exactly 8 square icons arranged in a grid of 4 columns and 2 rows, read left to right and top
to bottom, all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Blac – Rature (passive: forces an enemy fighting him to roll its dice again): two six-sided dice struck through by one bold diagonal stroke of pale green ink, a black feather quill at the end of the stroke and a small circular arrow above the dice; charcoal slate background with a thin gold frame.
2) Blac – Biffure (crosses out an enemy and weakens its defence): a round shield with a big X scratched across it in pale green ink, the shield cracked along the X; deep indigo background.
3) Blac – Papyrus volants (a swarm of flying papyrus sheets that hurts and slows the enemies in an area): five torn yellowed sheets of papyrus whirling in a spiral above a square of nine faint tiles, their edges sharp like blades; mustard ochre background.
4) Blac – Point final (a final stroke that wounds one enemy and drains its energy): a black quill planted point down like a dagger in the middle of a large round ink blot of pale green, small drops splashing out; deep crimson background.
5) Oka – Plumage de l'oracle (passive: arrows cannot land a critical hit on him nor afflict him): a white barn-owl mask in the center of a fan of white feathers, two arrows glancing off the feathers and breaking; charcoal slate background with a thin gold frame.
6) Oka – Coupe-papier (a precise cut that ignores armor): a thin curved blade slicing open a sealed envelope whose flap is a plate of armor, the cut line glowing pale green; deep crimson background.
7) Oka – Vol silencieux (a silent glide to a distant square): a white owl with wide open wings gliding diagonally over a small wall toward a square tile marked on the ground, three white feathers trailing behind; deep teal background.
8) Oka – Verdict gravé (a powerful decisive sword blow): a white marble tablet split in two by a thin dark sword driven through it from above, chips of marble flying; dark burgundy background.
```

---

## 4. Effets au sol : papyrus et plumes

`papyrus` sert à « Papyrus volants » (et peut servir aux deux autres sorts de Blac) ; `plumes` au « Vol silencieux »
et aux attaques spéciales d'Oka. Règles de `docs/prompts-personnages.md` § 7. Joindre une illustration de héros (par
ex. `scribs/sukel-se.png`) comme référence de style uniquement.

```bash
python3 scripts/fx-sheet.py <planche> 5 papyrus plumes
```

Puis relier les compétences à leur effet dans `SKILL_FX` et donner une entrée `FX_STYLE` à chaque effet
(`src/ui/skillFx.js`).

```text
Visual effects sprite sheet for a fantasy tactics video game: two ground effects, five animation frames each, 10
images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 16:9 aspect ratio.
Each row is one effect. In every row the five columns are the five steps of the same animation, from left to right:
1) the very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect
happens on flat ground: its footprint on the ground is always a flat ellipse about twice as wide as it is tall, never
a full round circle seen from the top and never a side view. Everything that rises goes straight up from that
ellipse. In each cell the ellipse is centred, and its centre is at the same place in the five cells of a row, so that
the five frames line up when played one after the other. At its peak the effect fills about 80% of the width of its
cell. Same scale in all 10 cells.

ROW 1, whirl of papyrus: old sheets of papyrus spinning like blades. Paper is yellowed cream with tan shadow facets
and torn edges, each sheet marked with two or three short dark scribble lines; a few drops and one thin ribbon of
pale green ink.
1) Three sheets of papyrus lifting off the ground at the centre of the ellipse.
2) Eight sheets rising in a spiral around the ellipse, a thin ribbon of pale green ink curling among them.
3) Peak: a wide whirl of about fifteen sheets covering the whole ellipse, spinning around an empty centre, some
   sheets flat, some seen edge-on like blades, the green ink ribbon making one full turn, a few torn scraps flying
   off the top.
4) The whirl breaking apart, six sheets drifting down at different heights, the ink ribbon broken into drops.
5) Three torn sheets lying flat on the ground and two small green ink drops.

ROW 2, burst of owl feathers: white feathers bursting upward and falling. Feathers are cream white with a pale grey
shadow facet and a small charcoal tip.
1) A tight tuft of five white feathers standing upright at the centre of the ellipse.
2) A dozen feathers shooting up and outward from the centre in a low fan.
3) Peak: a wide crown of about twenty feathers spread over the whole ellipse, the outer ones long and curved
   outward like an opening wing, the inner ones upright, a few small feathers high above.
4) The feathers drifting down, tilted at different angles, fewer and more spread out.
5) Four feathers lying on the ground and one still floating just above it.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze, no fog: sheets, feathers, ribbons and drops are drawn as solid opaque faceted shapes
with sharp edges. Light from the upper left.

Do not use any pink, magenta or purple color in the effects. No character, no creature, no weapon, no ground tiles, no
floor texture, no scenery and no cast shadow: only the effect itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no effect touches or crosses into another
cell, not even a scrap of paper or a feather; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

---

# Elfes : Wyrn et Elowen

Slug des fichiers : `elfe` (`wyrn`, `elowen`). Rappel du look de faction : esprits de la forêt ancienne, mi-chair
mi-nature, corps mêlant peau, fourrure, écorce, feuilles et mousse ; vert mousse, vert feuille, brun écorce, crème,
feuilles d'automne **lie-de-vin** ; **lueur cyan-vert** et yeux lumineux comme seuls accents saturés. Wyrn est une
créature de la forêt, ronde et encapuchonnée de feuilles ; Elowen une chasseresse sous sa cape, son loup collé à la
jambe.

| # | Image | Fichier(s) | Joindre comme référence |
|---|---|---|---|
| 1 | Planche des 2 héros | `src/assets/heroes/elfe/{wyrn,elowen}-se.png` | `elfe/malfuri-se.png`, `elfe/nerdael-se.png`, `elfe/galmir-se.png` (style et gabarit de la faction) |
| 2 | Planche de poses (2 × 5) | `src/assets/heroes/elfe/poses/` | les 2 images de l'étape 1 |
| 3 | Icônes des compétences (9) | `src/assets/icons/elfe/{wyrn,elowen}-<n>.png` | les icônes Elfes existantes (ex. `icons/elfe/malfuri-1.png` … `galmir-5.png`) |
| 4 | Effets au sol : papillons et feuilles | `src/assets/fx/{papillons,feuilles}.png` | une image de héros, style seulement |

Les images d'inspiration ne sont pas à joindre au générateur : les descriptions ci-dessous les réécrivent dans les
codes de la faction.

## Fiches des deux héros

En gras : ce qui a été demandé. Le reste est proposé, à ajuster avant d'entrer les héros dans le jeu.

| | Wyrn (Assassin) | Elowen (Chasseur) |
|---|---|---|
| Rôle | L'esprit trompeur : se dédouble, cache le vrai derrière le faux, frappe double | La chasseresse : tire à l'arbalète, renforce ses alliés, son loup garde le contact |
| PV / Armure | **15 / 0** | **13 / 0** |
| ATT / DEF | **3 / 3** | **3 / 4** |
| Allonge / MOUV | 1 / 5 | 1 / 6 |
| Tir / Portée (DIST) | – | 4 dés / 6 |
| PE | 4 | 3 |

**Wyrn**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Force du double | **Passif** | – | **Tant que son double est en jeu, ses dés d'ATT au corps à corps sont doublés** (6 dés) |
| 2 | Dédoublement | 2 PE | I | **Fait apparaître son double sur une case libre voisine, puis le joueur choisit lequel des deux est le vrai Wyrn. Un ennemi qui attaque le double ne fait aucun dégât : le double disparaît.** Un seul double à la fois |
| 3 | Reflet sacrifié | 2 PE | II | Jusqu'à la fin du tour de jeu, la première attaque qui vise Wyrn frappe son double, qui disparaît ; Wyrn ne subit rien |
| 4 | Spores trompeuses | 3 PE | II | Le double éclate : -2 PV et condition aveuglement à chaque ennemi à 1 case du double. Le double disparaît |
| 5 | Essaim de papillons | 4 PE | III | Chaque ennemi au contact de Wyrn ou de son double subit une attaque au corps à corps de Wyrn |
| 6 | Volte-face | 2 PE | III | Wyrn et son double échangent leurs places, en ignorant l'engagement : le vrai prend la place du faux |

**Elowen**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Garde du loup | **Passif** | – | Une fois par tour de jeu, un ennemi qui termine son déplacement à son contact est mordu par le loup : attaque à 2 dés |
| 2 | Appel de la meute | 2 PE | I | **Un allié à portée de DIST gagne +1D ATT** jusqu'à la fin du tour de jeu |
| 3 | Œil du chasseur | 3 PE | II | **Un héros allié à portée de DIST (ou elle-même) fait un critique sur 5+ quand il attaque ou quand il soigne**, jusqu'à la fin du tour de jeu |
| 4 | Lâcher le loup | 4 PE | III | Le loup bondit sur un ennemi à portée de DIST : -3 PV et condition immobilisation, puis revient |

Points à trancher à l'entrée en jeu :

- **Le secret du vrai Wyrn.** Les deux joueurs partagent le même écran : le choix « lequel est le vrai » ne peut pas
  être caché à l'adversaire tel quel. Proposition : les deux Wyrn sont dessinés à l'identique, le joueur de Wyrn
  choisit en cliquant pendant que l'adversaire détourne les yeux, et rien à l'écran ne les distingue ensuite (la
  fiche et la barre de PV s'affichent pareil sur les deux). Autre piste, sans secret : le jeu tire le vrai au hasard
  à chaque attaque ennemie (1 chance sur 2 de toucher le double).
- Le double **occupe sa case** (il bloque le passage et la ligne de vue comme un héros) et **engage** les ennemis à
  son contact, sinon il ne trompe personne. Il n'attaque pas et ne lance rien.
- Le double disparaît à la **première attaque ou compétence ennemie** qui le touche, zones comprises ; il ne prend
  ni dégât ni état. Si le vrai Wyrn tombe, le double disparaît.
- Tant que le double est en jeu, c'est comme si la case de Wyrn s'agrandissait : il attaque et lance ses
  compétences depuis l'un ou l'autre corps, et les deux frappent ensemble à l'écran. « Reflet sacrifié » fait
  prendre au double la première attaque ennemie du tour de jeu.
- « Force du double » : 3 dés → 6 dés au corps à corps, pas sur les autres jets.
- Le loup d'Elowen n'est **pas une pièce** sur le plateau : il fait partie de son image et de ses compétences.
- « Œil du chasseur » sur un soigneur : chaque dé de soin à 5+ compte comme un critique (soin doublé sur ce dé).
- Wyrn a 4 PE et non 5 : dans le jeu, 5 PE désigne le capitaine (Malfuri).

---

## 1. Planche des deux héros (style v4 « low-poly vectoriel »)

De gauche à droite : **Wyrn**, **Elowen**. Joindre les trois héros Elfes actuels en précisant « use the attached
images only as references for the art style and for the look of the faction ; do not draw these three characters ».

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/elfe wyrn-se elowen-se
```

```text
Character lineup sheet for a fantasy tactics video game: exactly two full-body characters of the Elves faction,
standing side by side in a single row, with a wide empty gap between them so that nothing touches or overlaps,
same scale and same ground line, each character entirely visible from head to feet, nothing cropped,
both characters in a 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from large angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard straight edges;
no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left, planes facing left are lighter;
exaggerated cartoon proportions: big heads, compact bodies, oversized hands and feet;
hair, fur, leaves and cloth drawn as jagged triangular shards; eyes as small bright shapes;
muted slightly desaturated palette with warm earthy tones, plus one small saturated accent per character.

Faction look (Elves, spirits of the ancient forest): creatures half-flesh half-nature, bodies mixing skin, fur, bark,
leaves and moss; palette of moss green, fresh leaf green, bark brown and pale cream fur, with deep wine-red autumn
leaves; a soft cyan-green magical light and glowing eyes as the only saturated accents. No pink, magenta or purple
anywhere. The two characters have very different silhouettes: one big, round, egg-shaped hooded forest spirit with
wing-like arms; one slim hooded huntress with antlers, a crossbow and a wolf pressed against her leg.

From left to right:
1) Wyrn, the deceiving spirit, a big, round, egg-shaped creature of the forest, as wide as he is tall, standing on
   two short thick legs ending in bark-brown bird-like feet with three toes. His whole upper body is covered by a
   deep pointed hood and cape made of layered leaves and moss, moss green with a few wine-red autumn leaves, the
   tip of the hood bent backward like a curled leaf. Inside the hood his face is a flat dark bark-brown oval with
   no nose and no mouth, only two large round glowing cyan-green eyes. His arms are two broad flat limbs shaped
   like the wings of a giant moth, hanging open on each side of his body and almost touching the ground: bark
   brown on the outside, each wing marked with one large round eye pattern, cream ring around a glowing
   cyan-green centre, so that he seems to have four eyes. His round belly is covered with pale cream fur, drawn
   with three curling vine swirls of moss green. A collar of small ferns and two tiny mushrooms sit on his
   shoulders. Three small butterflies with cream and cyan-green wings are perched on him, wings folded upward:
   one on the tip of his hood, one on his left shoulder, one on the edge of his right wing; they are attached to
   him, not flying. He has no weapon: his clawed wing tips are his weapons. The cyan-green of his eyes and of the
   wing patterns is his only saturated color.
2) Elowen, the huntress, a slim, light-footed woman of the forest, a little taller than Wyrn, standing with one
   foot forward and knees slightly bent, ready to move without a sound. She wears a long hooded cloak of bark-brown
   cloth with a ragged leaf-shaped hem and a mantle of moss green leaves on the shoulders; the deep hood hides her
   face entirely in shadow, only two small glowing cyan-green eyes are visible. Two branching antlers rise through
   the hood, pale cream at the base and glowing cyan-green toward the tips: her saturated accent. Three small
   charms hang from the antlers and from the edge of the hood on thin cords: a feather, a wine-red leaf, a small
   bone ring. Under the cloak, a fitted moss green tunic, a wide leather belt with a quiver of short crossbow bolts
   at her hip, cream fur wraps around her forearms and shins, soft leather boots. She holds a compact wooden
   crossbow with both hands, lowered and pointing toward the bottom-right, its limbs shaped like two curved
   branches with a few small leaves, a short bolt loaded.
   Pressed against her left leg, slightly in front of her, stands her wolf, part of the same figure: a lean forest
   wolf reaching her hip, cream and grey fur drawn in jagged shards, a mane of moss and small leaves along its
   neck and back, a bushy tail, ears up, head low and turned toward the bottom-right, two glowing cyan-green eyes.
   The wolf touches her leg and cloak: the huntress and the wolf form one single connected silhouette.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no flying leaves or butterflies around the figures, no text, no labels, no names, no
signature, no watermark, no frame.
```

À vérifier sur le résultat, réduit à 64 px de haut : on doit encore lire la **capuche de feuilles**, les **deux
yeux lumineux** et les **ailes à ocelles** de Wyrn ; les **bois lumineux**, l'**arbalète** et le **loup** d'Elowen.
Le loup doit toucher Elowen (sinon la découpe en fait deux images) et les papillons rester posés sur Wyrn.

---

## 2. Planche de poses d'animation (2 héros × 5 poses)

Joindre **les deux images** de l'étape 1 : `elfe/wyrn-se.png` et `elfe/elowen-se.png`.

```bash
python3 scripts/pose-sheet.py <planche> elfe wyrn elowen
```

Wyrn frappe de ses ailes ; Elowen tire à l'arbalète, son loup reste contre elle dans toutes les poses. Ne sont pas
redessinés : le double de Wyrn (le jeu affiche deux fois la même image), les papillons qui volent, le carreau en
vol, les feuilles.

```text
Animation pose sheet for a fantasy tactics video game: two characters, five poses each, 10 figures in total.
Use the two attached images as the exact character references: Wyrn (a big round egg-shaped forest spirit under a
hood and cape of leaves and moss, with a dark face and two glowing cyan-green eyes, two moth-wing arms marked with
glowing eye patterns, a cream belly with vine swirls and three butterflies perched on him) and Elowen (a slim
huntress in a brown hooded cloak hiding her face, with two glowing antlers, hanging charms, a wooden crossbow, and
her forest wolf pressed against her leg).

Layout: a strict grid of 2 rows and 5 columns. Image format: landscape with a 16:9 aspect ratio.
Top row = Wyrn, bottom row = Elowen with her wolf. Each row shows the same character five times. The five columns
are the same five poses for both rows, from left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt,
5) knocked out.

TOP ROW, Wyrn: the pointed hood and cape of leaves and moss, the dark oval face with two round glowing eyes, the
two moth-wing arms with their glowing eye patterns, the cream belly with three vine swirls, the fern collar and the
two tiny mushrooms, the short bird-like legs, and the three butterflies perched on him, in every pose.
1) Idle: exactly the pose of his reference image, wings hanging open at his sides.
2) Wing strike wind-up: both wings raised high and spread wide open above his head, the eye patterns fully visible,
   the round body leaning back on its heels, the hood tilted up.
3) Wing strike release: both wings swung down and forward together toward the bottom-right, crossing in front of
   him, wing tips extended like claws, the round body rolled forward on its toes, the cape lifted behind.
4) Hurt: knocked backward toward the upper-left, the wings folded tight against the body like a closed cocoon, the
   eyes squeezed into two thin lines, one foot off the ground, the tip of the hood flattened.
5) Knocked out: fallen on his back like an overturned egg, the wings spread flat on the ground on each side, the
   short legs in the air, the eyes dark, the hood crumpled under his head, the three butterflies still perched on
   him with their wings folded.

BOTTOM ROW, Elowen and her wolf: the brown hooded cloak with its leaf hem and moss mantle, the face hidden in the
hood with two small glowing eyes, the two glowing antlers with their three hanging charms, the moss green tunic,
the belt and quiver, the fur wraps, the wooden crossbow, and the wolf with its mane of moss and leaves touching her
leg, in every pose. The huntress and the wolf always form one single connected figure.
1) Idle: exactly the pose of her reference image, the crossbow lowered, the wolf standing against her leg.
2) Shot wind-up: one knee bent low, the crossbow raised to her shoulder and aimed toward the bottom-right, her head
   bent over it, the cloak gathered behind her; the wolf crouched against her front leg, head low, ears back,
   ready to spring.
3) Shot release: the crossbow held straight out toward the bottom-right at arm's length, its string forward and the
   bolt gone, her body pushed slightly back by the recoil, the cloak and the charms swinging backward; the wolf
   lunging forward at her side, front paws off the ground, jaws open, its hind legs and tail still against her leg.
4) Hurt: recoiling backward toward the upper-left, the crossbow pulled against her chest, one arm raised in front
   of the hood, the antlers tilted; the wolf pressed back against her legs, hackles raised, teeth bared.
5) Knocked out: lying on her side on the ground, the cloak spread around her, the hood on the ground with the
   antlers resting flat, the crossbow fallen beside her open hand; the wolf lying down against her back, its head
   resting on her shoulder, ears flat.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing removed,
and no item borrowed from the other row. Same art style as the references: flat 2D vector illustration in a low-poly
faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture,
soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: not a wing tip, an antler, the
crossbow or the tail of the wolf. Within a row, all five poses are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. The two characters do not need to share the same scale: size each one so that
its standing poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing cropped
by the edges of the image.

Same camera for all 10 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no second copy of Wyrn, no flying butterflies, no flying bolt, no loose leaves in the air,
no spores, no glow rays, no motion lines, no speed streaks, no impact stars, no floating symbols (effects are added
later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

---

## 3. Icônes des compétences (9 icônes)

Même style et même code couleur que les autres planches (`docs/prompts-icones.md`) : joindre quelques icônes Elfes
existantes comme référence de style.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/elfe wyrn-1 wyrn-2 wyrn-3 wyrn-4 wyrn-5 elowen-1 elowen-2 elowen-3 elowen-4
```

```text
Game ability icon sheet: exactly 9 square icons arranged in a grid of 3 columns and 3 rows, read left to right and top
to bottom, all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Wyrn – Force du double (passive: his melee strength is doubled while his double is in play): two identical clawed moth wings with glowing cyan-green eye patterns striking side by side in the same direction, one bright, one slightly paler behind it; charcoal slate background with a thin gold frame.
2) Wyrn – Dédoublement (creates a copy of himself on a nearby square): two identical round hooded leaf silhouettes side by side, each with two glowing cyan-green eyes, joined by a thin splitting line of light, one solid and one slightly paler; deep teal background.
3) Wyrn – Reflet sacrifié (his double takes a blow meant for him and vanishes): a small round hooded silhouette standing safe behind a second identical silhouette that shatters into green leaves and pale shards as a blade strikes it; deep indigo background.
4) Wyrn – Spores trompeuses (the double bursts into blinding spores): a round hooded leaf silhouette breaking apart into a cloud of pale green spores and small mushrooms, a closed eye in the middle of the cloud; mustard ochre background.
5) Wyrn – Essaim de papillons (he and his double strike every enemy around them): a whirling ring of seven cream and cyan-green butterflies with sharp blade-like wings, a small claw slash in the centre; deep crimson background.
6) Elowen – Garde du loup (passive: her wolf bites enemies that come close): the head of a forest wolf seen from the side, jaws open and fangs bared, a mane of moss leaves on its neck, glowing cyan-green eye; charcoal slate background with a thin gold frame.
7) Elowen – Appel de la meute (gives an ally more attack): a wolf head raised and howling, with a bright upward chevron and a small sword rising above it; forest green background.
8) Elowen – Œil du chasseur (an ally lands critical hits and critical heals more easily): a large glowing cyan-green eye inside the ring of a crosshair, framed by two antlers, a small four-pointed star sparkling on the pupil; deep indigo background.
9) Elowen – Lâcher le loup (the wolf leaps on a distant enemy and pins it down): a wolf in full leap, body stretched diagonally, front paws and fangs forward, pouncing on a small root-bound footprint; dark burgundy background.
```

---

## 4. Effets au sol : papillons et feuilles

`papillons` sert à « Essaim de papillons » et aux « Spores trompeuses » ; `feuilles` à l'apparition et à la
disparition du double (« Dédoublement », « Volte-face ») et au bond du loup. Règles de `docs/prompts-personnages.md`
§ 7. Joindre une illustration de héros (par ex. `elfe/malfuri-se.png`) comme référence de style uniquement.

```bash
python3 scripts/fx-sheet.py <planche> 5 papillons feuilles
```

Puis relier les compétences à leur effet dans `SKILL_FX` et donner une entrée `FX_STYLE` à chaque effet
(`src/ui/skillFx.js`).

```text
Visual effects sprite sheet for a fantasy tactics video game: two ground effects, five animation frames each, 10
images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 16:9 aspect ratio.
Each row is one effect. In every row the five columns are the five steps of the same animation, from left to right:
1) the very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect
happens on flat ground: its footprint on the ground is always a flat ellipse about twice as wide as it is tall, never
a full round circle seen from the top and never a side view. Everything that rises goes straight up from that
ellipse. In each cell the ellipse is centred, and its centre is at the same place in the five cells of a row, so that
the five frames line up when played one after the other. At its peak the effect fills about 80% of the width of its
cell. Same scale in all 10 cells.

ROW 1, swarm of butterflies: small butterflies with angular wings, cream white with cyan-green tips and a dark
bark-brown body, plus a few pale green spore dots.
1) Three butterflies rising from the centre of the ellipse, wings half open.
2) Eight butterflies climbing in a spiral around the ellipse, a few pale green spore dots between them.
3) Peak: a wide whirling ring of about sixteen butterflies covering the whole ellipse around an empty centre, wings
   at different angles, some open flat, some seen edge-on like small blades, pale green spore dots scattered inside
   the ring, two butterflies high above.
4) The swarm scattering outward and upward, six butterflies left, far apart, the spore dots falling.
5) Two butterflies flying away near the top and three pale green spore dots on the ground.

ROW 2, whirl of leaves: forest leaves drawn as flat faceted shards, moss green and fresh leaf green with a few
wine-red autumn leaves, and one thin curling ribbon of cyan-green light.
1) A small pile of five leaves on the ground at the centre of the ellipse, one leaf lifting.
2) A dozen leaves rising in a tight spiral, the thin cyan-green ribbon starting to curl from the ground.
3) Peak: a tall column of about twenty leaves whirling over the whole ellipse, wider at the base and at the top,
   the cyan-green ribbon making one full turn around it, a few leaves thrown outward.
4) The column opening and falling apart, eight leaves drifting down at different heights, the ribbon broken into
   three short pieces.
5) Four leaves lying flat on the ground, one of them wine-red, and one last leaf floating just above.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze, no fog: butterflies, leaves, ribbons and dots are drawn as solid opaque faceted
shapes with sharp edges. Light from the upper left.

Do not use any pink, magenta or purple color in the effects. No character, no creature other than the small
butterflies, no weapon, no ground tiles, no floor texture, no scenery and no cast shadow: only the effect itself,
floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no effect touches or crosses into another
cell, not even a wing or a leaf; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

---

# Drakko : Kalha et Flink

Slug des fichiers : `drakko` (`kalha`, `flink`). Rappel du look de faction : hommes-dragons ailés, tête cornue de
dragon, ailes de cuir aux bords déchirés, noir charbon, gris cendre, violet poussiéreux, fer usé, rouge brique,
petits yeux lumineux, **le feu** (orange braise, jaune vif) comme accent saturé. Kalha est l'exception par sa
carrure : large, lourde, rouge vif, avec de **toutes petites ailes noires** ; Flink est un démon ardoise aux
**grandes ailes rouges**, penché sur sa lame ensorcelée.

| # | Image | Fichier(s) | Joindre comme référence |
|---|---|---|---|
| 1 | Planche des 2 héros | `src/assets/heroes/drakko/{kalha,flink}-se.png` | `drakko/trakna-se.png`, `drakko/jikh-se.png`, `drakko/brakkar-se.png` (style et gabarit de la faction) |
| 2 | Planche de poses (2 × 5) | `src/assets/heroes/drakko/poses/` | les 2 images de l'étape 1 |
| 3 | Icônes des compétences (6) | `src/assets/icons/drakko/{kalha,flink}-<n>.png` | les icônes Drakko existantes (ex. `icons/drakko/trakna-1.png` … `brakkar-5.png`) |
| 4 | Effets au sol : lave et colère | `src/assets/fx/{lave,colere}.png` | une image de héros, style seulement |

Les deux images d'inspiration viennent d'autres jeux : ne pas les joindre au générateur. Les descriptions reprennent
la carrure, l'attitude, les couleurs et le type d'arme, et redessinent les détails (tête de la massue, casque, runes)
dans les codes des Drakko.

## Fiches des deux héros

En gras : ce qui a été demandé. Le reste est proposé, à ajuster avant d'entrer les héros dans le jeu.

| | Kalha (Guerrier) | Flink (Assassin) |
|---|---|---|
| Rôle | La furie à la massue : lente, increvable, fend le sol en crevasses de lave | Le bannisseur : frappe fort, vole par-dessus tout, affaiblit et punit en zone |
| PV / Armure | **20 / 0** | **14 / 0** |
| ATT / DEF | **5 / 2** | **6 / 2** |
| Allonge / MOUV | 2 (massue géante) / **3 (lente)** | 2 (grande lame) / **7 (rapide)** |
| PE | 3 | 4 |

**Kalha**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Aura protectrice | **Passif** | – | **Aucun coup critique ne peut être généré contre elle** (le passif des Drakko) |
| 2 | Crevasse de lave | 2 PE | I | **Frappe le sol : ligne de 2 cases devant elle, -1 PV et condition brûlure à chaque ennemi** |
| 3 | Coup de massue | 3 PE | II | Attaque au corps à corps avec +1D ATT ; la cible blessée est repoussée de 2 cases |
| 4 | Éruption | 4 PE | III | Toutes les cases autour d'elle : -2 PV et condition brûlure à chaque ennemi, repoussé d'1 case |

**Flink**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Aura protectrice | **Passif** | – | **Aucun coup critique ne peut être généré contre lui** |
| 2 | Souffle de bannissement | 2 PE | I | **Souffle sur une ligne de 3 cases : chaque ennemi subit -1D ATT et -1D DEF** jusqu'à la fin de sa prochaine activation, et recule d'1 case |
| 3 | Tourbillon de colère | 3 PE | II | **Zone de 2 × 2 cases à 4 cases ou moins : -2 PV à tous les héros présents, amis comme ennemis, et -1 PE** |
| 4 | Lame ensorcelée | 4 PE | III | Attaque au corps à corps avec +2D ATT ; Flink récupère 1 PV par PV retiré |
| – | Ailes du démon (inné) | – | – | **Se déplace en volant : il passe par-dessus les héros et les obstacles, même bloquants** (il doit finir sur une case libre) |

Points à trancher à l'entrée en jeu :

- « Crevasse de lave » : effet immédiat, les crevasses ne restent pas sur le plateau. Variante possible : elles
  restent jusqu'à la fin du tour de jeu et brûlent qui les traverse.
- Allonge 2 pour les deux (massue géante, grande lame) : à ramener à 1 si c'est trop avec 5D et 6D d'ATT.
- « Lente comme un Horun » : MOUV 3 proposé pour Kalha (Brakkar, le plus lent des Drakko, a 5).
- « Bannit » : lu comme un recul d'1 case en plus des malus. À retirer si le souffle ne doit qu'affaiblir.
- « Tourbillon de colère », -1 PE : **une fois par équipe touchée** (pas par héros), sinon trois ennemis groupés
  coûteraient 3 PE. Flink peut s'y prendre lui-même.
- Vol de Flink : il ignore les obstacles et les héros sur son trajet, mais reste soumis à l'engagement (se
  désengager coûte 1 PE) et déclenche les pièges de sa case d'arrivée seulement.
- Flink a 4 PE et non 5 : dans le jeu, 5 PE désigne le capitaine (Trakna).
- L'icône d'« Aura protectrice » existe déjà (`icons/drakko/brakkar-2.png`) : elle sera reprise pour les deux.

---

## 1. Planche des deux héros (style v4 « low-poly vectoriel »)

De gauche à droite : **Kalha**, **Flink**. Joindre les trois héros Drakko actuels en précisant « use the attached
images only as references for the art style and for the look of the faction ; do not draw these three characters ».

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/drakko kalha-se flink-se
```

```text
Character lineup sheet for a fantasy tactics video game: exactly two full-body characters of the Drakko faction,
standing side by side in a single row, with a wide empty gap between them so that nothing touches or overlaps,
same scale and same ground line, each character entirely visible from head to feet, nothing cropped,
both characters in a 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from large angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard straight edges;
no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left, planes facing left are lighter;
exaggerated cartoon proportions: big heads, oversized hands, feet and weapons;
horns, scales, wing membranes and cloth drawn as jagged triangular shards; eyes as small bright shapes;
muted slightly desaturated palette with warm earthy tones, plus one small saturated accent per character.

Faction look (Drakko, winged dragonkin): every character has a horned draconic head and a pair of leathery dragon
wings growing from the back, wing membranes drawn as flat angular panels with jagged torn edges; palette of charcoal
black, ash grey, dusty violet cloth, worn iron, brick red; small glowing eyes; fire (ember orange and bright yellow)
as the saturated accent. No pink or magenta anywhere. The two characters have very different silhouettes: one short,
very wide, heavy red dragon woman with tiny black wings and a giant club; one lean, hunched, slate-grey demon with
huge red wings and a long rune sword.

From left to right:
1) Kalha, the fury, a short and enormously stout female dragonkin, almost as wide as she is tall, with a huge
   round belly, a thick neck, massive shoulders and short sturdy legs, planted firmly on the ground, leaning a little
   forward. Her skin is bright brick red with darker red tribal swirl markings on the shoulders and belly. Her
   head is small for her body and wide like a toad's: a huge grinning mouth stretched from ear to ear, full of
   uneven pale yellow fangs, two big curved tusks rising from the lower jaw, a long forked tongue hanging out of
   the side of her mouth; two wide, round, staring mad eyes with tiny pupils, glowing acid yellow-green: her
   saturated accent; small pointed ears; on top of her head one big dark maroon horn curved backward like a crest,
   with a row of short dark spikes running down her neck and back. On her back, two tiny black leathery dragon
   wings, ridiculously small for her size, spread open, with torn edges. Around her neck and chest, a wide collar
   of overlapping rust-brown scales like roof tiles. Thick padded bracers of dark brown leather cover her forearms;
   her big clawed hands are red with black claws. She wears a long heavy skirt of dark burgundy leather studded
   with big pale bone spikes, held by a wide belt whose buckle is the horned skull of a small dragon, with a
   scalloped brick red loincloth hanging in front; red clawed feet with dark leather ankle wraps.
   In her left hand, raised beside her, she holds upright a gigantic war club taller than herself: a thick dark
   wooden shaft wrapped in leather bands, with a round ember-colored stone pommel resting on the ground, and at the
   top an enormous head of dark red-brown carved stone, bigger than her whole torso, sculpted as the snarling head
   of a horned dragon with two curved horns, a heavy brow, bared teeth and glowing ember orange eyes, with a ring
   of short iron spikes under it.
2) Flink, the banisher, a lean and muscular male dragonkin demon, hunched forward in a low prowling crouch, knees
   bent, weight on his clawed toes, about as tall as Kalha in this crouch. His skin is dark slate grey-blue, built
   of hard angular facets like chiselled stone, with one dark red spiral marking on his chest and shoulder. His
   head is covered by a dark iron helmet with a pointed visor like a beak, two long horns curved forward and upward
   with blood red tips, and a narrow visor slit with two glowing red eyes; a plume of red flame rises from the top
   of the helmet: his saturated accent. On his back, two huge dragon wings, each as long as his whole body, raised
   and half-folded upward behind him, the bones and claws dark slate grey, the membranes deep blood red with torn
   jagged lower edges, the wing tips ending in long curved claws. His right forearm and hand are wrapped in red
   cracks as if lit from inside, the clawed hand open in front of him with a small red flame in the palm. He wears
   only a jagged dark iron pauldron on one shoulder, a belt of dark leather with iron spikes and a torn dark red
   loincloth; digitigrade legs with big black talons; a long thin tail ending in a red blade-shaped tip curls on
   the ground behind him.
   In his left hand, held low and pointing toward the bottom-right, its tip resting near the ground, a huge
   demonic greatsword as long as he is tall: a wide, heavy, single-edged blade of dark blood red metal with a
   notched hooked tip and a round hole near the end, and along its flat a dark groove holding a row of five
   glowing red angular runes (abstract shapes, not real letters); a long dark hilt wrapped in leather with a
   spiked guard.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no flames, smoke or sparks around the figures, no text, no labels, no names, no
signature, no watermark, no frame.
```

À vérifier sur le résultat, réduit à 64 px de haut : on doit encore lire la **carrure ronde**, le **sourire à
crocs**, les **yeux fous**, les **petites ailes noires** et la **massue géante** de Kalha ; le **casque à cornes
et sa flamme**, les **grandes ailes rouges** et la **lame à runes** de Flink. Aucune flamme autour de Kalha : le
feu est ajouté par le jeu.

---

## 2. Planche de poses d'animation (2 héros × 5 poses)

Joindre **les deux images** de l'étape 1 : `drakko/kalha-se.png` et `drakko/flink-se.png`.

```bash
python3 scripts/pose-sheet.py <planche> drakko kalha flink
```

Kalha frappe le sol de sa massue ; Flink fauche de sa grande lame. Ne sont pas redessinés : la lave, les flammes,
le souffle, les tourbillons, les traînées de lame.

```text
Animation pose sheet for a fantasy tactics video game: two characters, five poses each, 10 figures in total.
Use the two attached images as the exact character references: Kalha (a short, enormously stout bright red dragon
woman with a huge fanged grin, mad yellow-green eyes, one big backward horn, two tiny black wings, a spiked burgundy
skirt with a dragon-skull belt, and a gigantic war club whose head is a carved dragon head) and Flink (a lean
slate-grey dragon demon in a low crouch, with a horned iron helmet topped by a red flame, two huge blood red wings,
a glowing cracked red forearm, a blade-tipped tail and a huge dark red rune greatsword).

Layout: a strict grid of 2 rows and 5 columns. Image format: landscape with a 16:9 aspect ratio.
Top row = Kalha, bottom row = Flink. Each row shows the same character five times. The five columns are the same
five poses for both rows, from left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.

TOP ROW, Kalha: the round stout red body with its swirl markings, the wide fanged grin with two tusks and hanging
tongue, the mad staring eyes, the big backward horn and neck spikes, the two tiny black wings, the scale collar, the
leather bracers, the spiked burgundy skirt with its dragon-skull belt and red loincloth, and the gigantic dragon-head
war club, in every pose.
1) Idle: exactly the pose of her reference image, the club held upright beside her.
2) Slam wind-up: the club lifted with both hands high above and behind her head, its huge head tilted backward, her
   belly pushed forward, her back arched, the grin even wider, the tiny wings spread.
3) Slam release: the club smashed down in front of her toward the bottom-right, its head hitting the ground level,
   both arms fully extended, her whole body bent forward over it, knees bent, the skirt and the loincloth thrown
   backward by the impact.
4) Hurt: rocked backward toward the upper-left on her heels, one arm thrown up, the club dragged behind her with one
   hand, the mouth open in a furious roar, the eyes squeezed, the tiny wings flattened.
5) Knocked out: fallen flat on her back like a boulder, belly up, arms spread, the tongue hanging out, the eyes
   closed, the tiny wings crushed under her, the club lying on the ground beside her, its carved head turned to the
   side.

BOTTOM ROW, Flink: the lean slate-grey body with its red spiral marking, the horned iron helmet with glowing red
eyes and its red flame plume, the two huge blood red wings with dark bones, the cracked glowing red forearm, the
shoulder pauldron, the spiked belt and torn red loincloth, the blade-tipped tail, and the huge dark red rune
greatsword, in every pose.
1) Idle: exactly the pose of his reference image, crouched, the sword held low, the wings half-folded upward.
2) Sweep wind-up: the body twisted away, the greatsword pulled far back behind him with both hands, the blade
   pointing toward the upper-left, the wings opened wide and raised, the head lowered, the tail coiled.
3) Sweep release: a long low lunge toward the bottom-right, the greatsword swung in a wide horizontal arc and now
   fully extended to the right, both arms stretched, the wings swept backward and half-closed by the speed, the tail
   straight behind him.
4) Hurt: thrown backward toward the upper-left, the torso bent back, one wing folded in front of his body like a
   shield, the other open, the sword tip dragging on the ground, the head turned away, the flame plume bent.
5) Knocked out: collapsed face down on the ground, both wings spread flat on each side like a fallen tent, the
   helmet resting on the ground, its flame plume reduced to a tiny spark, the greatsword lying beside his open hand,
   the tail limp.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing removed,
and no item borrowed from the other row. Same art style as the references: flat 2D vector illustration in a low-poly
faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture,
soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: not a wing tip, the club, the
sword or the tail. Within a row, all five poses are drawn at exactly the same scale and rest on the same invisible
horizontal ground line. The two characters do not need to share the same scale: size each one so that its standing
poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing cropped by the edges
of the image.

Same camera for all 10 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no lava, no cracks in the ground, no flames other than the small plume on Flink's helmet
and in his palm, no smoke, no breath, no whirlwind, no slash trails, no motion lines, no speed streaks, no impact
stars, no floating symbols (effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

---

## 3. Icônes des compétences (6 icônes)

Même style et même code couleur que les autres planches (`docs/prompts-icones.md`) : joindre quelques icônes Drakko
existantes comme référence de style. « Aura protectrice » reprend l'icône existante, « Ailes du démon » (inné) n'a
pas d'icône.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/drakko kalha-2 kalha-3 kalha-4 flink-2 flink-3 flink-4
cp src/assets/icons/drakko/brakkar-2.png src/assets/icons/drakko/kalha-1.png
cp src/assets/icons/drakko/brakkar-2.png src/assets/icons/drakko/flink-1.png
```

```text
Game ability icon sheet: exactly 6 square icons arranged in a grid of 3 columns and 2 rows, read left to right and top
to bottom, all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Kalha – Crevasse de lave (slams the ground: a line of lava cracks burns the enemies): a huge carved stone club head striking the ground at the top, and a straight jagged crack running down from it across two square tiles, filled with glowing orange and yellow lava; deep crimson background.
2) Kalha – Coup de massue (a heavy blow that knocks the target back): a giant dragon-headed war club swung diagonally, a burst of impact shards at its head and a bold arrow pushing away from the impact; dark burgundy background.
3) Kalha – Éruption (lava erupts all around her, burning and pushing back the enemies): a ring of eight lava jets bursting upward around a small central footprint, glowing orange and yellow, with short arrows pointing outward; burnt orange background.
4) Flink – Souffle de bannissement (a breath that weakens attack and defence and drives enemies back): a horned helmet seen from the side blowing a wide cone of dark red breath, a small sword and a small shield tumbling away inside the breath, both cracked; deep indigo background.
5) Flink – Tourbillon de colère (a whirlwind of black and blood red rage that hurts everyone in a square area): a spiral whirlwind of black and blood red ribbons spinning above a square of four tiles, a small lightning-shaped spark in its centre; dark charcoal violet background.
6) Flink – Lame ensorcelée (a mighty blow of his cursed sword that feeds on the wound): a wide dark red greatsword with five glowing red runes plunging diagonally, red droplets rising from its tip and flowing back along the blade toward the hilt; deep crimson background.
```

---

## 4. Effets au sol : lave et colère

`lave` sert à « Crevasse de lave » et à « Éruption » ; `colere` au « Tourbillon de colère » et au « Souffle de
bannissement ». Règles de `docs/prompts-personnages.md` § 7. Joindre une illustration de héros (par ex.
`drakko/trakna-se.png`) comme référence de style uniquement.

```bash
python3 scripts/fx-sheet.py <planche> 5 lave colere
```

Puis relier les compétences à leur effet dans `SKILL_FX` et donner une entrée `FX_STYLE` à chaque effet
(`src/ui/skillFx.js`).

```text
Visual effects sprite sheet for a fantasy tactics video game: two ground effects, five animation frames each, 10
images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 16:9 aspect ratio.
Each row is one effect. In every row the five columns are the five steps of the same animation, from left to right:
1) the very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect
happens on flat ground: its footprint on the ground is always a flat ellipse about twice as wide as it is tall, never
a full round circle seen from the top and never a side view. Everything that rises goes straight up from that
ellipse. In each cell the ellipse is centred, and its centre is at the same place in the five cells of a row, so that
the five frames line up when played one after the other. At its peak the effect fills about 80% of the width of its
cell. Same scale in all 10 cells.

ROW 1, lava crevasse: the ground splits and lava bursts out. Rock is dark charcoal brown with a lighter facet; lava
is bright orange with yellow cores and dark red edges.
1) Three thin jagged dark cracks starting from the centre of the ellipse, a line of orange showing inside.
2) The cracks widened into a branching crevasse across the ellipse, glowing orange inside, small slabs of rock
   tilted up along its edges, two small lava droplets jumping.
3) Peak: a wide jagged crevasse covering the whole ellipse, full of bright orange and yellow lava, four angular lava
   jets shooting straight up from it, chunks of dark rock thrown into the air, the edges of the crevasse lifted
   like broken tiles.
4) The jets fallen back, the lava lower and darker orange, the crevasse narrowing, a few dark rocks lying around it.
5) A thin dark scar on the ground with three small dull red embers.

ROW 2, whirlwind of rage: a spinning column of black and blood red. Ribbons are flat faceted bands, some charcoal
black with a dark grey facet, some deep blood red with a brighter red facet.
1) Two short curved ribbons, one black, one red, circling low at the centre of the ellipse.
2) A low spinning ring of six black and red ribbons around the ellipse, starting to rise.
3) Peak: a tall twisting whirlwind covering the whole ellipse, narrow at the base and wide at the top, made of about
   twelve interlaced black and blood red ribbons, a few sharp red shards thrown outward, a small bright red core at
   its centre.
4) The whirlwind unwinding, the ribbons shorter and spread apart, the top opening.
5) Three short fading ribbon pieces drifting just above the ground, two black and one red.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze, no fog, no smoke: lava, rocks, jets and ribbons are drawn as solid opaque faceted
shapes with sharp edges. Light from the upper left.

Do not use any pink, magenta or purple color in the effects. No character, no creature, no weapon, no ground tiles, no
floor texture, no scenery and no cast shadow: only the effect itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no effect touches or crosses into another
cell, not even a rock or a ribbon; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

---

# Dévian : Ulf et Stig

Slug des fichiers : `devian` (`ulf`, `stig`). Rappel du look de faction : guerriers du grand Nord, énormes manteaux
de fourrure en grands éclats, fer usé à rivets de cuivre terne, cuir brun clouté, tissu bleu sarcelle sombre, éclats
de glace bleu pâle et un peu de neige ; **yeux et runes cyan glacé** comme seuls accents saturés. Ulf est un
homme-loup boxeur au torse énorme, avec monocle et montre à gousset ; Stig une silhouette haute et décharnée sous
un heaume à bois de cerf, couverte de stalactites, sa grande faux à la main.

| # | Image | Fichier(s) | Joindre comme référence |
|---|---|---|---|
| 1 | Planche des 2 héros | `src/assets/heroes/devian/{ulf,stig}-se.png` | `devian/honur-se.png`, `devian/virgil-se.png`, `devian/frigg-se.png` (style et gabarit de la faction) |
| 2 | Planche de poses (2 × 5) | `src/assets/heroes/devian/poses/` | les 2 images de l'étape 1 |
| 3 | Icônes des compétences (8) | `src/assets/icons/devian/{ulf,stig}-<n>.png` | les icônes Dévian existantes (ex. `icons/devian/honur-1.png` … `virgil-5.png`) |
| 4 | Effets au sol : poings de glace et blizzard | `src/assets/fx/{poings,blizzard}.png` | une image de héros, style seulement |

Les deux images d'inspiration sont des dessins d'autres artistes : ne pas les joindre au générateur. Les descriptions
gardent la silhouette, l'attitude et les couleurs, et redessinent le reste dans les codes des Dévian.

## Fiches des deux héros

En gras : ce qui a été demandé. Le reste est proposé, à ajuster avant d'entrer les héros dans le jeu.

| | Ulf (Mage) | Stig (Guerrier) |
|---|---|---|
| Rôle | Le mage boxeur : gèle et aveugle de loin, puis vient finir aux poings | Le faucheur : lent, cuirassé, de plus en plus dangereux à mesure qu'on le blesse |
| PV / Armure | **15 / 5** | **14 / 5** |
| ATT / DEF | **4 / 2** | 4 / 3 |
| SORT / Portée (DIST) | **6 / 4** | – |
| Allonge / MOUV | 1 (poings) / **6 (deux fois Hönur)** | 2 (faux) / **3 (lent)** |
| PE | 4 | 3 |

**Ulf**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Un-deux | **Passif** | – | Après avoir lancé une compétence sur un ennemi, sa prochaine attaque au corps à corps de l'activation gagne +2D ATT |
| 2 | Poings glacés | 2 PE | I | **Lance ses poings de glace sur un ennemi à portée de DIST : conditions immobilisation et aveuglement, à coup sûr** |
| 3 | Uppercut givré | 3 PE | II | Attaque au corps à corps avec +2D ATT ; la cible blessée est repoussée de 2 cases et perd 2 MOUV |
| 4 | L'heure du gel | 4 PE | III | Sa montre s'arrête : zone de 3 × 3 cases à portée de DIST, -3 PV et condition immobilisation à chaque ennemi |

**Stig**, dans l'ordre de sa carte :

| # | Compétence | Coût | Rang | Effet |
|---|---|---|---|---|
| 1 | Rage des dieux | **Passif** | – | **Dès qu'il a perdu 5 PV ou plus, il est enragé : +2D ATT, et +2 DEG sur un critique, une fois par tour de jeu** |
| 2 | Morsure du gel | 2 PE | I | Un ennemi à 3 cases ou moins : -1 PV et -3 MOUV (il fige sa proie avant de la rejoindre) |
| 3 | Fauchaison | 3 PE | II | Un grand coup de faux : attaque au corps à corps contre chaque ennemi à son allonge, chacun avec son jet |
| 4 | Mort blanche | 4 PE | III | Attaque au corps à corps avec +2D ATT qui ignore l'armure ; si elle met la cible hors de combat, Stig récupère 3 PV |

Points à trancher à l'entrée en jeu :

- **Stig n'a pas d'ATT ni de DEF fixées** : 4D ATT et 3D DEF proposés (6D une fois enragé).
- « Rage des dieux » : enragé tant que ses PV sont à **9 ou moins** (5 perdus sur 14). S'il est soigné au-dessus, la
  rage retombe. Variante : une fois déclenchée, elle reste jusqu'à la fin du combat.
- « +2 DEG sur un critique, une fois par tour » : +2 dégâts sur la **première attaque du tour de jeu qui fait un
  critique**, quel que soit le nombre de critiques.
- « Poings glacés » ne fait pas de dégâts : deux états sûrs à distance pour 2 PE, c'est déjà fort. L'attaque
  magique d'Ulf (6D de SORT, portée 4) fait les dégâts à distance.
- Ulf attaque de deux façons : aux poings (4D ATT, allonge 1) et à distance par sa magie (6D SORT).
- « Le seul mage des Dévian » : Frigg a aujourd'hui le rôle **Mage** sur sa carte. À garder tel quel, ou à passer
  en Soutien pour qu'Ulf soit le seul.
- Ulf a 4 PE et non 5 : dans le jeu, 5 PE désigne le capitaine (Hönur).

---

## 1. Planche des deux héros (style v4 « low-poly vectoriel »)

De gauche à droite : **Ulf**, **Stig**. Joindre les trois héros Dévian actuels en précisant « use the attached
images only as references for the art style and for the look of the faction ; do not draw these three characters ».

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/devian ulf-se stig-se
```

```text
Character lineup sheet for a fantasy tactics video game: exactly two full-body characters of the Devian faction,
standing side by side in a single row, with a wide empty gap between them so that nothing touches or overlaps,
same scale and same ground line, each character entirely visible from head to feet, nothing cropped,
both characters in a 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from large angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard straight edges;
no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left, planes facing left are lighter;
exaggerated cartoon proportions: big heads, oversized hands, feet and weapons;
fur, hair and cloth drawn as jagged triangular shards; eyes as small bright shapes;
muted slightly desaturated palette with cold earthy tones, plus one small saturated accent per character.

Faction look (Devian, frozen north): cold palette of slate blue-grey, charcoal, dark shaggy fur, faded brown
leather, worn iron with a few dull copper rivets, dark teal cloth; huge fur mantles drawn as big jagged shards; pale
blue ice shards and a little white snow on shoulders and weapons; glowing icy cyan eyes and icy cyan runes as the
only saturated accents. No pink, magenta or purple anywhere. The two characters have very different silhouettes: one
wolf-man boxer with an enormous chest and raised fists; one very tall, gaunt, antler-helmed reaper with a long scythe.

From left to right:
1) Ulf, the boxing mage, a humanoid wolf standing upright in a boxer's guard: an enormous, very muscular chest and
   shoulders, thick arms, a narrow waist and shorter digitigrade wolf legs, leaning forward on the balls of his
   clawed feet. His fur is dark slate blue-grey, lighter grey on the muzzle, chest and belly; a wolf head with a
   long muzzle, two white fangs showing, pointed ears, a thick mane of darker fur falling on his shoulders with two
   long braids of grey fur tied with small copper rings hanging in front of his chest. His eyes are bright azure
   blue; over his right eye he wears a round monocle with a thin copper rim and a fine chain running down to his
   collar. A short mantle of dark shaggy fur covers his shoulders, clasped by a round iron brooch; on his left
   shoulder, a pauldron made from the pale skull of a horned beast. His torso is bare under an open sleeveless
   waistcoat of dark teal cloth with two copper buttons; from the waistcoat pocket hangs a round copper pocket watch
   on a chain, its dial glowing icy cyan: with his eyes, his saturated accent. A wide brown leather belt with
   round studs, torn dark teal trousers cut at the knee, bandage wraps around his shins.
   Both forearms are wrapped in pale cloth bandages from wrist to elbow, and on each fist he wears a heavy iron
   knuckle-duster with four blunt spikes, coated with pale blue ice and small icicles. His left fist is raised in
   front of his muzzle, his right fist pulled back at chest height, ready to punch. A thick bushy wolf tail behind
   him. He has no other weapon.
2) Stig, the reaper of the frost, a very tall, gaunt, frightening figure, a full head taller than Ulf, standing
   stiffly upright on two long, thin, dark legs like stilts ending in narrow iron boots. His head is entirely
   hidden inside a tall, narrow helmet of dark worn iron made of overlapping plates pointing downward like a beak,
   with no face visible, only two small glowing icy cyan slits; from the top of the helmet rise two wide, dark
   brown stag antlers with many branches, hung with long pale blue icicles. Around his shoulders, a huge collar of
   pale cream-grey fur drawn as big jagged shards, wider than his body; under it, dented dark iron pauldrons and a
   chest plate with dull copper rivets, patched with pale blue frost, and long iron gauntlets. A long tattered
   cloak of charcoal black cloth with a dark teal lining falls from the fur collar to his ankles, its hem torn into
   long sharp strips, one end blown to the side. Icicles hang everywhere: from the antlers, the fur collar, the
   pauldrons, the elbows and the hem of the cloak.
   He holds with both hands, diagonally across his body, a great war scythe taller than himself: a long dark
   wooden shaft with a small spiked iron cap at the top end, and at the bottom end a very long, narrow, crescent
   blade of pale blue-grey steel, as long as his whole body, curving upward beside him, its edge coated with frost
   and its socket wrapped in iron bands. The icy cyan of his eye slits and a thin cyan line along the edge of the
   blade are his only saturated color.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no falling snow, no mist or cold breath around the figures, no skulls on the ground,
no text, no labels, no names, no signature, no watermark, no frame.
```

À vérifier sur le résultat, réduit à 64 px de haut : on doit encore lire le **torse énorme**, les **deux poings
levés**, le **monocle** et la **montre** d'Ulf ; le **heaume à bois de cerf**, le **col de fourrure**, les
**stalactites** et la **grande faux** de Stig. Stig doit dépasser Ulf d'une tête.

---

## 2. Planche de poses d'animation (2 héros × 5 poses)

Joindre **les deux images** de l'étape 1 : `devian/ulf-se.png` et `devian/stig-se.png`.

```bash
python3 scripts/pose-sheet.py <planche> devian ulf stig
```

Ulf frappe du poing droit ; Stig fauche. Ne sont pas redessinés : les poings de glace lancés, la neige, le givre
au sol, les traînées de lame.

```text
Animation pose sheet for a fantasy tactics video game: two characters, five poses each, 10 figures in total.
Use the two attached images as the exact character references: Ulf (a humanoid wolf boxer with an enormous chest,
dark slate blue-grey fur, azure eyes, a copper monocle, a fur mantle with a skull pauldron, an open teal waistcoat
with a glowing pocket watch, bandaged forearms and an ice-coated iron knuckle-duster on each fist) and Stig (a very
tall gaunt reaper in a narrow dark iron helmet with wide stag antlers, a huge pale fur collar, frosted iron armor, a
long tattered black cloak, icicles hanging everywhere, thin dark legs, and a great war scythe with a long pale blade).

Layout: a strict grid of 2 rows and 5 columns. Image format: landscape with a 16:9 aspect ratio.
Top row = Ulf, bottom row = Stig. Each row shows the same character five times. The five columns are the same
five poses for both rows, from left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.

TOP ROW, Ulf: the wolf head with its mane and two braids, the azure eyes and the copper monocle with its chain, the
fur mantle and skull pauldron, the open teal waistcoat with the pocket watch on its chain, the studded belt, the torn
trousers, the bandaged forearms and shins, the bushy tail, and the two ice-coated iron knuckle-dusters, in every pose.
1) Idle: exactly the pose of his reference image, in a boxer's guard, both fists raised.
2) Punch wind-up: the torso twisted away, the right fist pulled far back behind his shoulder, the left fist
   extended forward as a guard, the head lowered between the shoulders, the weight on the back leg, the tail raised.
3) Punch release: a long straight right punch toward the bottom-right, the right arm fully extended, the whole
   body thrown forward behind the fist, the back leg stretched, the left fist pulled back against his jaw, the
   braids, the watch chain and the mantle swinging backward.
4) Hurt: the head snapped back toward the upper-left, the monocle swinging loose at the end of its chain, both
   arms dropping open, one foot off the ground, the ears flattened.
5) Knocked out: lying flat on his back, arms spread, fists open, the knuckle-dusters still on his hands, the muzzle
   pointing up with the tongue out, the monocle and the pocket watch lying on the ground at the end of their chains,
   the tail limp.

BOTTOM ROW, Stig: the narrow dark iron helmet with two glowing cyan slits, the wide stag antlers hung with icicles,
the huge pale fur collar, the frosted iron pauldrons, chest plate and gauntlets, the long tattered black cloak with
its teal lining, the thin dark legs with iron boots, the icicles, and the great war scythe, in every pose.
1) Idle: exactly the pose of his reference image, the scythe held diagonally across his body.
2) Reap wind-up: the scythe raised high and far back over his shoulder with both hands, the long blade behind and
   above his antlers, the body turned sideways, one thin leg stepping forward, the cloak pulled around him.
3) Reap release: the scythe swept all the way down and across in a wide low arc, the blade now in front of him on
   the bottom-right, close to the ground, both arms extended, the body bent deeply forward, the cloak and its torn
   strips flying straight behind him.
4) Hurt: bent backward toward the upper-left, the helmet tilted, one antler lower than the other, one arm raised,
   the scythe held upright in the other hand like a staff he leans on, a few icicles broken off the collar.
5) Knocked out: collapsed on his side in a heap, the cloak spread on the ground, the thin legs folded, the helmet
   on the ground with its antlers lying flat, the eye slits dark, the scythe fallen beside him, its blade flat on
   the ground.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing removed,
and no item borrowed from the other row. Same art style as the references: flat 2D vector illustration in a low-poly
faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture,
soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the two rows. No figure
touches or overlaps another figure, and nothing crosses into another row or column: not an antler, the scythe blade,
a fist or the tail. Within a row, all five poses are drawn at exactly the same scale and rest on the same invisible
horizontal ground line. The two characters do not need to share the same scale: size each one so that its standing
poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing cropped by the edges
of the image.

Same camera for all 10 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no flying ice fists, no ice shards in the air, no snow, no frost on the ground, no cold
breath, no glow rays, no slash trails, no motion lines, no speed streaks, no impact stars, no floating symbols
(effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

---

## 3. Icônes des compétences (8 icônes)

Même style et même code couleur que les autres planches (`docs/prompts-icones.md`) : joindre quelques icônes Dévian
existantes comme référence de style.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/devian ulf-1 ulf-2 ulf-3 ulf-4 stig-1 stig-2 stig-3 stig-4
```

```text
Game ability icon sheet: exactly 8 square icons arranged in a grid of 4 columns and 2 rows, read left to right and top
to bottom, all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or frozen parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Ulf – Un-deux (passive: after a spell, his next punch hits harder): two iron knuckle-dusters one behind the other, the first one glowing icy cyan like a spell, the second one bigger and striking forward, a small spark between them; charcoal slate background with a thin gold frame.
2) Ulf – Poings glacés (throws fists of ice that freeze an enemy in place and blind it): a big fist made of pale blue ice flying forward with a trail of ice shards, a small closed eye covered with frost in front of it; deep indigo background.
3) Ulf – Uppercut givré (a rising punch that knocks the target back and slows it): a bandaged wolf fist with an iron knuckle-duster rising in a steep upward arc, a burst of ice shards at the top and a bold arrow pushing away; deep crimson background.
4) Ulf – L'heure du gel (his watch stops: an area is frozen, wounding and pinning the enemies): a round copper pocket watch with a cracked glass, its two hands frozen and covered with frost, large ice crystals growing out of it over a square of nine faint tiles; deep teal background.
5) Stig – Rage des dieux (passive: once badly wounded he is enraged, stronger and deadlier): a narrow dark iron helmet with wide stag antlers seen from the front, its two eye slits blazing icy cyan, cracks of cyan light running across the helmet; charcoal slate background with a thin gold frame.
6) Stig – Morsure du gel (frost bites a nearby enemy, wounding and slowing it): a boot print trapped in a block of pale blue ice shaped like closing jaws with icicle fangs; slate blue background.
7) Stig – Fauchaison (one wide sweep of the scythe that strikes every enemy around him): a long pale crescent scythe blade sweeping in a full wide arc, the arc drawn as a ring of frost with three small impact marks along it; dark burgundy background.
8) Stig – Mort blanche (a killing blow that ignores armor and feeds him): a pale scythe blade cutting straight through a plate of armor split in two, a small pale skull made of snow above the cut, an icy cyan line along the edge; deep crimson background.
```

---

## 4. Effets au sol : poings de glace et blizzard

`poings` sert à « Poings glacés » et à « L'heure du gel » ; `blizzard` à la « Morsure du gel » et à la
« Fauchaison ». Règles de `docs/prompts-personnages.md` § 7. Joindre une illustration de héros (par ex.
`devian/honur-se.png`) comme référence de style uniquement.

```bash
python3 scripts/fx-sheet.py <planche> 5 poings blizzard
```

Puis relier les compétences à leur effet dans `SKILL_FX` et donner une entrée `FX_STYLE` à chaque effet
(`src/ui/skillFx.js`).

```text
Visual effects sprite sheet for a fantasy tactics video game: two ground effects, five animation frames each, 10
images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 16:9 aspect ratio.
Each row is one effect. In every row the five columns are the five steps of the same animation, from left to right:
1) the very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect
happens on flat ground: its footprint on the ground is always a flat ellipse about twice as wide as it is tall, never
a full round circle seen from the top and never a side view. Everything that rises goes straight up from that
ellipse. In each cell the ellipse is centred, and its centre is at the same place in the five cells of a row, so that
the five frames line up when played one after the other. At its peak the effect fills about 80% of the width of its
cell. Same scale in all 10 cells.

ROW 1, fists of ice: big clenched fists made of ice punching up out of the ground. Ice is pale blue with white
highlights and a deeper slate blue shadow facet, with a little icy cyan in the cracks.
1) A patch of white frost on the ground with three small sharp ice shards pushing up at the centre of the ellipse.
2) One big angular fist of ice rising halfway out of the centre, knuckles up, with a ring of small ice shards
   around its wrist.
3) Peak: three big clenched fists of ice punching straight up side by side over the whole ellipse, the middle one
   tallest, sharp ice shards bursting outward around their wrists, a few chips of ice flying above.
4) The fists cracked and breaking apart into large angular blocks of ice, two blocks already fallen, the frost
   patch shrinking.
5) Four small chunks of ice lying on a thin ring of white frost.

ROW 2, blizzard: a short violent whirl of snow and frost blades. Snow is white with pale blue-grey shadow facets;
frost blades are thin pale blue crescents with an icy cyan edge.
1) A low ring of six small snow flakes drawn as angular white shards circling at the centre of the ellipse.
2) A spinning ring of snow shards rising around the ellipse, two thin crescent frost blades circling inside it.
3) Peak: a wide whirl of white snow shards covering the whole ellipse, with four long crescent frost blades sweeping
   around its edge like the arcs of a scythe, a few big six-pointed angular snow crystals in the middle.
4) The whirl slowing and opening, the frost blades shorter, the snow shards drifting down.
5) A thin scatter of white snow shards on the ground and one small snow crystal.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze, no fog, no mist: ice, snow shards, blades and crystals are drawn as solid opaque
faceted shapes with sharp edges. Light from the upper left.

Do not use any pink, magenta or purple color in the effects. No character, no creature, no weapon, no ground tiles, no
floor texture, no scenery and no cast shadow: only the effect itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no effect touches or crosses into another
cell, not even a shard of ice or a snow flake; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```
