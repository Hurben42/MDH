# Icônes des actions et compétences

Une icône **carrée** par action de base et par compétence, dans le style « carré coloré + symbole » :
fond uni de couleur riche, un seul symbole fort et centré, aplats vectoriels, légère lueur sur la magie, aucun texte.
Le dessin doit dire **ce que fait** la compétence (voir la description de chaque ligne).

**Cohérence entre factions** : la planche des Scribs est déjà générée et validée ; joins-la comme **référence de style**
à chaque nouvelle planche (même rendu, même épaisseur de symbole, mêmes cadres dorés pour les passifs).

## Code couleur (fond de l'icône)

| Fond | Sens |
|---|---|
| **cramoisi** (deep crimson) | dégâts, attaque |
| **orange brûlé** (burnt orange) | feu, brûlure, explosion |
| **vert olive sombre** + symbole vert acide (dark olive) | poison, saignement dans la durée |
| **indigo profond** (deep indigo) | contrôle : immobilisation, aveuglement, épuisement, déplacement forcé |
| **moutarde / ocre** (mustard ochre) | bonus sur soi (ATT, DMG, DEF, SORT, allonge) |
| **sarcelle** (teal) | mouvement : +MOUV, bond, fuite |
| **émeraude** (emerald) | soutien aux alliés : soin, purification, bonus d'équipe |
| **violet sombre** (dark violet) | furtivité, invisibilité |
| **ardoise + fin cadre doré** (charcoal slate, thin gold frame) | **passif** (se déclenche tout seul) |

## Fichiers

`src/assets/icons/actions/<action>.png` et `src/assets/icons/<faction>/<héros>-<n>.png`,
où `<n>` est la position de la compétence sur la carte du héros (1 à 5). Exemple : `src/assets/icons/scribs/sukel-2.png`.

Une planche par faction (et une pour les actions), découpée avec le mode `--opaque` (les icônes sont des carrés pleins) :

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/scribs sukel-1 sukel-2 sukel-3 sukel-4 sukel-5 kujom-1 …
```

Les icônes sont lues de gauche à droite, ligne par ligne, dans l'ordre de la liste.
Une compétence identique chez plusieurs héros (« Regain victorieux », « Aura protectrice », « Piège de feu ») n'est générée
qu'une fois : il suffit de copier le fichier.

## Gabarit de prompt

Gabarit commun (déjà appliqué ci-dessous : chaque planche contient son prompt complet, prêt à coller).
Remplacer `[N]` et `[LISTE]` (une ligne par icône, dans l'ordre) :

```text
Game ability icon sheet: exactly [N] square icons arranged in a grid of 5 columns, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

[LISTE]
```

## Planche 0 : actions de base (5 icônes)

```text
Game ability icon sheet: exactly 5 square icons arranged in a grid of 5 columns, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) melee attack: a sword swinging with a bright curved slash arc; deep crimson background.
2) ranged attack: an arrow flying into the center of a bullseye target; deep crimson background.
3) run: a winged boot with speed lines; teal background.
4) disengage: a U-turn arrow curving backward away from two crossed blades; deep indigo background.
5) heal: a glowing leaf cupping a drop of light with a small plus shape; emerald background.
```

Fichiers : `melee`, `ranged`, `run`, `disengage`, `heal`.

Découpe :

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/actions melee ranged run disengage heal
```

## Action « Attaque magique » (1 icône)

Remplace « Tir » dans la barre des mages sans TIR (Sukel, Gramdah, Kaliana, Frigg) : leur attaque de base à distance
lance leurs dés de SORT. Joindre l'icône `ranged.png` comme **référence de style** (même cadrage, même épaisseur de symbole).

```text
One single square game ability icon, centered on a pure black (#000000) background with a wide black margin all around,
nothing else in the image.

Icon style: modern flat vector game UI icon, matching the attached reference icon exactly (same framing, same symbol
thickness, same lighting); a square with a solid rich deep crimson background with a very subtle radial lighter glow
behind the symbol and a slight darker vignette at the edges; one single bold, simple, centered symbol with a strong
readable silhouette; flat shapes with 2 or 3 tones and crisp edges; light, bright symbol on the darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border.

Symbol: magic attack — a bright violet-and-white arcane bolt shaped like a crackling orb with a short comet tail,
flying diagonally from the lower left toward the upper right into the center of a small target ring; a few tiny
four-pointed sparkles around it; soft magical glow only on the bolt.
```

Fichier : `magic`.

Découpe :

```bash
python3 scripts/slice-sheet.py --opaque <image> src/assets/icons/actions magic
```

Tant que l'icône n'existe pas, la barre et le duel de dés affichent l'orbe du SORT (`icons/stats/sort`).

## Planche Scribs (15 icônes)

```text
Game ability icon sheet: exactly 15 square icons arranged in a grid of 5 columns, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Sukel – Gribouillage (passive: bonus damage at range when an ally is near): a quill drawing a glowing scribble spiral that turns into an arrowhead; charcoal slate background with a thin gold frame.
2) Sukel – Pluie contagieuse (poison rain around the caster, slows everyone): a small dark cloud raining green poison drops in a circle; dark olive background, acid green drops.
3) Sukel – Piqûre (passive: punishes an enemy critical hit): a bone needle stinging a red star-shaped critical burst; charcoal slate background with a thin gold frame.
4) Sukel – Chemin de croix (doubles movement, extra spell die): glowing footprints forming a crossroads with a small magic spark; teal background.
5) Sukel – Tempête de l'ombre (damage and blindness on one enemy): a swirling black shadow storm around a closed eye, with lightning; deep crimson background.
6) Kujom – Œil du faucon (longer range): a sharp hawk eye with a long dotted arrow trajectory; mustard ochre background.
7) Kujom – Griffes acérées (longer range and stronger arrows): hawk talons gripping an arrow; mustard ochre background.
8) Kujom – Bec et ongle (passive: the hawk attacks nearby enemies): a hawk diving beak first with talons out; charcoal slate background with a thin gold frame.
9) Kujom – Migration (more movement): a small flock of birds in V formation with motion lines; teal background.
10) Kujom – Vol plané (the hawk swoops on a distant target, damage and slow): a gliding hawk swooping onto a target with an impact burst; deep crimson background.
11) Koav – Vélocité (more defense and attack): a dagger crossed over a small round shield with speed lines; mustard ochre background.
12) Koav – Regard sournois (passive: free dodge when an enemy comes close): a sly glowing eye with a sidestep arrow; charcoal slate background with a thin gold frame.
13) Koav – Éclaboussure (paint splash: exhausted and immobilized): a splash of black ink pinning a foot to the ground; deep indigo background.
14) Koav – Mauvais présage (more movement): a black crow feather with a forward motion arrow; teal background.
15) Koav – Nid de vipères (area damage and poison): coiled vipers in a nest ring with venom drops; dark olive background, acid green venom.
```

Fichiers : `sukel-1 … sukel-5 kujom-1 … kujom-5 koav-1 … koav-5`.

Découpe :

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/scribs sukel-1 sukel-2 sukel-3 sukel-4 sukel-5 kujom-1 kujom-2 kujom-3 kujom-4 kujom-5 koav-1 koav-2 koav-3 koav-4 koav-5
```

## Planche Nalga (12 icônes — « Regain victorieux » une seule fois, à copier pour Hunapo et Marama)

```text
Game ability icon sheet: exactly 12 square icons arranged in a grid of 5 columns, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Aata – Souffre-douleur (melee damage and immobilization): a heavy cleaver blow pinning a chained foot; deep crimson background.
2) Regain victorieux (passive: heals on a critical hit): a star-shaped critical burst turning into a red heart; charcoal slate background with a thin gold frame.
3) Aata – Saccageur (earthquake hurting everyone around): a stomping foot sending cracked ground shockwave rings; deep crimson background.
4) Aata – Hurlements anciens (armor back and longer reach): a roaring tribal skull mask with sound waves and a shield plate; mustard ochre background.
5) Aata – Tranchoir courroucé (free melee fury, three options): a huge cleaver with three slash marks; deep crimson background with a thin gold frame.
6) Hunapo – Saut brutal (leap that immobilizes): a leaping arc landing in cracked ground with chains; teal background.
7) Hunapo – Rage (more movement): two furious glowing eyes with flaming speed lines; teal background.
8) Hunapo – Bain de sang (area bleeding, user becomes rooted): a spinning axe inside a whirl of blood drops; deep crimson background.
9) Marama – Tapi dans l'ombre (invisible and faster): a hooded figure dissolving into shadow smoke; dark violet background.
10) Marama – Poudre d'escampette (random escape): a puff of smoke with a fleeing footprint trail; teal background.
11) Marama – Griffes acérées (stronger melee hits): three sharp claw slashes; mustard ochre background.
12) Marama – Sombre vengeance (passive: strikes back when wounded): a dark dagger rising out of a blood drop; charcoal slate background with a thin gold frame.
```

Fichiers : `aata-1 aata-2 aata-3 aata-4 aata-5 hunapo-1 hunapo-2 hunapo-4 marama-1 marama-3 marama-4 marama-5`
(puis copier `aata-2` en `hunapo-3` et `marama-2`).

Découpe :

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/nalga aata-1 aata-2 aata-3 aata-4 aata-5 hunapo-1 hunapo-2 hunapo-4 marama-1 marama-3 marama-4 marama-5
```

## Planche Nains (14 icônes)

```text
Game ability icon sheet: exactly 14 square icons arranged in a grid of 5 columns, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Faria – Riposte rageuse (passive: counterattacks enemies entering melee range): a shield with a sword strike bouncing back; charcoal slate background with a thin gold frame.
2) Faria – Traquenard (trap zone: slowed and poisoned): a spiked bear trap dripping green poison; dark olive background, acid green drips.
3) Faria – Hébétement (exhausts a distant enemy): dizzy stars circling a dented helmet; deep indigo background.
4) Faria – Oracle de l'Ours (faster, stronger and invisible): a bear-pelt hood fading into shadow with footprints; dark violet background.
5) Faria – Salve ravageuse (bleeding and a boosted next attack): a volley of three heavy bolts with blood drops; deep crimson background.
6) Baldur – Tir frénétique (explosive bullets): an exploding bullet with a burst; burnt orange background.
7) Baldur – Visée ajustée (passive: reroll a missed shot): a crosshair over a die with a circular reroll arrow; charcoal slate background with a thin gold frame.
8) Baldur – Brume (blinds a distant enemy): a billowing grey smoke cloud covering an eye; deep indigo background.
9) Baldur – Combustion (every hit burns harder): a hand cannon barrel bursting with flames; burnt orange background.
10) Baldur – Pétarade (area damage and burning): a bundle of round bombs with lit fuses exploding; burnt orange background.
11) Thorak – Allonge (longer melee reach): a long-hafted axe with a double-headed arrow showing the extended reach; mustard ochre background.
12) Thorak – Cri barbare (enemies in melee range retreat): a roaring bearded face with shockwave arrows pushing outward; deep indigo background.
13) Thorak – Double tranchant (melee bleeding): a double-bladed cleaver axe dripping blood; deep crimson background.
14) Thorak – Frisson (allies in range attack better): a war horn blowing over three raised weapons; emerald background.
```

Fichiers : `faria-1 … faria-5 baldur-1 … baldur-5 thorak-1 … thorak-4`.

Découpe :

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/nain faria-1 faria-2 faria-3 faria-4 faria-5 baldur-1 baldur-2 baldur-3 baldur-4 baldur-5 thorak-1 thorak-2 thorak-3 thorak-4
```

## Planche Kawap (12 icônes)

```text
Game ability icon sheet: exactly 12 square icons arranged in a grid of 5 columns, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Gramd'ah – Vent violent (more movement): a swirling wind gust spiral with feathers; teal background.
2) Gramd'ah – À bout de souffle (target loses movement and energy): a gasping mouth with its breath being pulled away and a broken spark; deep indigo background.
3) Gramd'ah – Illumination (blinds a target): a blinding radiant sun flare over a squinting eye; deep indigo background.
4) Gramd'ah – Purificateur (cleanses an ally and heals a little): a glowing feather washing away dark drops with sparkles; emerald background.
5) Gramd'ah – Colère des dieux (explosion with burning): a lightning bolt striking down into a fiery explosion; burnt orange background.
6) Kaliana – Rayon brûlant (burning aura around the caster): a ring of burning rays radiating from a center; burnt orange background.
7) Kaliana – Totem ancestral (passive: escapes melee after being attacked): a carved feathered totem with a backward arrow; charcoal slate background with a thin gold frame.
8) Kaliana – Afflux de mana (passive: stronger ranged hits): a glowing mana droplet flowing into an arrowhead; charcoal slate background with a thin gold frame.
9) Bawal – Insaisissable (passive: can cancel an enemy action): a ghostly afterimage dodging a blade that snaps in two; charcoal slate background with a thin gold frame.
10) Bawal – Chef de meute (pushes enemies back): a howling wolf head with shockwave push arrows; deep indigo background.
11) Bawal – Charge électrique (stronger hits): a spear tip crackling with electricity; mustard ochre background.
12) Bawal – Court-jus (electric charge: damage and exhaustion): a lightning-charged dash arrow hitting a target; deep crimson background.
```

Fichiers : `gramdah-1 … gramdah-5 kaliana-1 kaliana-2 kaliana-3 bawal-1 … bawal-4`.

Découpe :

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/kawap gramdah-1 gramdah-2 gramdah-3 gramdah-4 gramdah-5 kaliana-1 kaliana-2 kaliana-3 bawal-1 bawal-2 bawal-3 bawal-4
```

### Krimah – Posture guerrière (1 icône)

```text
Single game ability icon, square, modern flat vector game UI icon, matching the attached reference sheet exactly
(same rendering, same symbol thickness): a solid mustard ochre background with a very subtle radial lighter glow behind
the symbol and a slight darker vignette at the edges; one single bold, simple, centered symbol: a broad tribal warrior's
round shield planted firmly in front of two crossed feet in a wide braced stance, the shield rim glowing with a thin
protective halo that deflects a small shattering purple magic spark; flat shapes with 2 or 3 tones and crisp edges,
soft glow only on the halo and the spark; light, bright symbol on the darker background; readable at 48 pixels;
no text, no letters, no numbers, no border. Pure black (#000000) outside the square.
```

Fichier : `src/assets/icons/kawap/krimah-3.png` (découpe : `python3 scripts/slice-sheet.py --opaque <image> src/assets/icons/kawap krimah-3`).

### Hexapoda : nouvelles compétences (3 icônes)

```text
Game ability icon sheet: exactly 3 square icons arranged in a single row, read left to right, all the same size,
separated by wide pure black (#000000) gutters, nothing touching or overlapping. Match the attached reference sheet exactly
(same rendering, same symbol thickness).

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Sono – Pluie d'écailles (a shower of sharp moth-wing scales falling on a square area, hurting friend and foe alike): a pair of dusty moth wings at the top shedding a dense rain of small glittering diamond-shaped scales onto a square patch of ground; deep crimson background.
2) Shinzu – Coup d'aiguillon (a sting that wounds an enemy in melee and halves its shooting range): a sharp insect stinger piercing forward, with a bow and arrow behind it snapping in half; deep indigo background.
3) Wagu – Cornes du bœuf (self buff: critical hits on 4+ this turn): a charging ox head with large curved horns, lowered for the charge, a bright starburst glint on the horn tips; mustard ochre background.
```

Fichiers : `sono-5 shinzu-5 wagu-5`.

Découpe :

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/hexapoda sono-5 shinzu-5 wagu-5
```

## Planche Gnomes (13 icônes)

```text
Game ability icon sheet: exactly 13 square icons arranged in a grid of 5 columns, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Muryn – Défense renforcée (passive: the enemy must reroll a successful die): a mushroom-capped shield deflecting a die; charcoal slate background with a thin gold frame.
2) Muryn – Déluge (stronger hits and bleeding): a rain of crossbow bolts with blood drops; deep crimson background.
3) Muryn – Assaut (more movement and melee damage): a charging boot with a small hammer; mustard ochre background.
4) Muryn – Détermination sanglante (every ranged hit stronger): a crossbow bolt with a blood-red trail; mustard ochre background.
5) Muryn – Pluie explosive (area damage and burning): round bombs falling and exploding on the ground; burnt orange background.
6) Berim – Grappin (pulls an enemy into melee): a grappling hook and chain pulling with an arrow toward the user; deep indigo background.
7) Berim – Rage au ventre (passive: critical hits hit harder): an angry fist over a star-shaped critical burst; charcoal slate background with a thin gold frame.
8) Berim – Coup de tête (head butt with bleeding): a helmeted head butt impact with a blood drop; deep crimson background.
9) Berim – Jeu de jambe (better defense): nimble boots in front of a shield; mustard ochre background.
10) Berim – Tremblements (damage, slow and immobilization): a fist pounding cracked ground with tremor rings; deep crimson background.
11) Duna – Double lame (reroll two failed dice): two crossed short blades over two dice; mustard ochre background.
12) Duna – Casse-genoux (charge that cripples movement): a cracked knee guard with impact lines; deep indigo background.
13) Duna – Droit dans les yeux (immobilizes with a stare): intense staring eyes with chains; deep indigo background.
```

Fichiers : `muryn-1 … muryn-5 berim-1 … berim-5 duna-1 duna-2 duna-3`.

Découpe :

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/gnome muryn-1 muryn-2 muryn-3 muryn-4 muryn-5 berim-1 berim-2 berim-3 berim-4 berim-5 duna-1 duna-2 duna-3
```

## Planche Elfes (15 icônes)

```text
Game ability icon sheet: exactly 15 square icons arranged in a grid of 5 columns, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Malfuri – Don de mère nature (passive: regenerates every activation): a leaf sprouting from a heart; charcoal slate background with a thin gold frame.
2) Malfuri – Métamorphose (bear form, the attacker loses dice): a roaring bear head emerging from leaves; mustard ochre background.
3) Malfuri – Enraciner (immobilizes): roots wrapping around a foot; deep indigo background.
4) Malfuri – Griffure infectée (melee bleeding): bear claw slashes dripping red; deep crimson background.
5) Malfuri – Rugissement (damage and slow around the user): a roaring bear with a circular shockwave; deep crimson background.
6) Nerdaël – Eau de source (cleanses an ally): a flowing spring water droplet washing away dark stains; emerald background.
7) Nerdaël – Rapidité féline (user and ally move further): two cat paw prints with speed lines; teal background.
8) Nerdaël – Aura naturelle (passive: nearby allies hit harder): a glowing halo of leaves around an arrowhead; charcoal slate background with a thin gold frame.
9) Nerdaël – Reflet lunaire (extra spell die): a crescent moon reflected in still water with a sparkle; mustard ochre background.
10) Nerdaël – Sommeil réparateur (heals an ally who falls asleep): a closed sleeping eye with a leaf, a small heart and sleep swirls; emerald background.
11) Galmir – Flèche mortelle (next arrow poisons): an arrow with a dripping green poisoned tip; dark olive background, acid green poison.
12) Galmir – Paralysie (paralyzing dust: energy loss and immobilization): a cloud of glittering paralyzing dust; deep indigo background.
13) Galmir – Marcheur avisé (more movement): a leaf-wrapped boot on a forward path; teal background.
14) Galmir – Visée chirurgicale (precise shot with bleeding): an arrow piercing the exact center of a target with a blood drop; deep crimson background.
15) Galmir – Tir multiple (area arrows and a free retreat): a fan of three arrows spreading out; deep crimson background.
```

Fichiers : `malfuri-1 … malfuri-5 nerdael-1 … nerdael-5 galmir-1 … galmir-5`.

Découpe :

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/elfe malfuri-1 malfuri-2 malfuri-3 malfuri-4 malfuri-5 nerdael-1 nerdael-2 nerdael-3 nerdael-4 nerdael-5 galmir-1 galmir-2 galmir-3 galmir-4 galmir-5
```

## Planche Drakko (12 icônes — « Piège de feu » et « Aura protectrice » une seule fois)

```text
Game ability icon sheet: exactly 12 square icons arranged in a grid of 5 columns, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Piège de feu (fire trap): a trap plate with flames bursting up from it; burnt orange background.
2) Aura protectrice (passive: no critical hits against the user): a dragon scale shield with a crossed-out star-shaped critical burst; charcoal slate background with a thin gold frame.
3) Trakna – Œil du dragon (passive: bonus damage after a critical): a fiery slit-pupil dragon eye; charcoal slate background with a thin gold frame.
4) Trakna – Souffle aveuglant (breath line: damage and blindness): a cone of blinding dragon fire breath; burnt orange background.
5) Trakna – Feu de joie (the user burns, allies attack much better): a bonfire surrounded by raised weapons; emerald background.
6) Jikh – Enflammade (sets a target on fire): a flaming arrow; burnt orange background.
7) Jikh – Bombardement (bombs: burning and immobilization): a winged bomb falling with a fiery trail; burnt orange background.
8) Jikh – Fuite (passive: chance to run away): dragon footprints running away in a puff of dust; charcoal slate background with a thin gold frame.
9) Jikh – Cri intimidant (enemies around are immobilized): a screaming dragon head with shockwaves; deep indigo background.
10) Brakkar – Couverture émaillée (passive: ignores armor in melee): an enamelled curved sword piercing through a cracked armor plate; charcoal slate background with a thin gold frame.
11) Brakkar – Enfumage (blinds and immobilizes): a thick smoke cloud with two smoldering embers; deep indigo background.
12) Brakkar – Regain (heals and cleanses an ally): a glowing ember heart with rising sparks; emerald background.
```

Fichiers : `trakna-1 trakna-2 trakna-3 trakna-4 trakna-5 jikh-1 jikh-3 jikh-4 jikh-5 brakkar-3 brakkar-4 brakkar-5`
(puis copier `trakna-1` en `brakkar-1`, et `trakna-2` en `jikh-2` et `brakkar-2`).

Découpe :

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/drakko trakna-1 trakna-2 trakna-3 trakna-4 trakna-5 jikh-1 jikh-3 jikh-4 jikh-5 brakkar-3 brakkar-4 brakkar-5
```

## Planche Dévian (14 icônes)

```text
Game ability icon sheet: exactly 14 square icons arranged in a grid of 5 columns, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Hönur – Brise glaciale (passive: freezes the movement of nearby enemies): a frosty wind swirl freezing footprints; charcoal slate background with a thin gold frame.
2) Hönur – Porte étendard (allies attack better): a tattered war banner with a glowing rune; emerald background.
3) Hönur – Chaud devant (more movement): a heavy armored boot stomping forward in a spray of snow; teal background.
4) Hönur – Hurlement barbare (stronger hits): a howling helm with an icy breath shockwave; mustard ochre background.
5) Hönur – Donnant donnant (steals the target's attack dice, damage and immobilization): a gauntlet snatching glowing dice from another hand; deep crimson background.
6) Virgil – Balafre (hurts himself for a huge blow, enemy bleeds): a scarred mask with a fresh bleeding slash; deep crimson background.
7) Virgil – Perce-muraille (passive: ignores a defense die when charging): a hammer smashing through a stone wall; charcoal slate background with a thin gold frame.
8) Virgil – Mutilation (hurts himself for a stronger next attack): a blood drop flowing into a hammer head; mustard ochre background.
9) Virgil – Paix intérieure (calm power boost, rooted in place): calm closed eyes with a snowflake and an anchor; mustard ochre background.
10) Virgil – Bond dévastateur (leap with an icy shockwave): a giant leaping arc ending in an ice shockwave crater; deep crimson background.
11) Frigg – Mauvais présage (moves an enemy and exhausts it): a black raven dragging a shadowy silhouette along an arrow; deep indigo background.
12) Frigg – Purgatoire (an ally dodges and loses conditions): an icy mist portal with an ally silhouette stepping out of breaking chains; emerald background.
13) Frigg – Dormez ! (immobilizes and exhausts): a closed sleepy eye under a falling snowflake crescent; deep indigo background.
14) Frigg – Chant envoûtant (takes control of the target's movement): glowing cyan song waves pulling the strings of a puppet silhouette; deep indigo background.
```

Fichiers : `honur-1 … honur-5 virgil-1 … virgil-5 frigg-1 … frigg-4`.

Découpe :

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/devian honur-1 honur-2 honur-3 honur-4 honur-5 virgil-1 virgil-2 virgil-3 virgil-4 virgil-5 frigg-1 frigg-2 frigg-3 frigg-4
```

## Planche complémentaire : icônes manquantes (2 icônes)

Point fait le 12 décembre 2026 sur tous les héros jouables : seules ces deux compétences n'ont pas encore d'icône.
Joindre la planche **Gnomes** et la planche **Dévian** comme références de style.

```text
Game ability icon sheet: exactly 2 square icons side by side in a single row, all the same size,
separated by a wide pure black (#000000) gutter, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black. Same style as the attached reference sheets.

1) Fenka – Tapis dans l'ombre (passive: after a critical hit, she hides in the shadows and gains an extra defense die next round): a hooded gnome thief crouching in a deep shadow, only two glowing amber goggle lenses visible, a small round brass buckler raised in front of her; charcoal slate background with a thin gold frame.
2) Ymir – Poings de glace (his fists are covered in ice: every melee critical hit deals much more damage): a huge clenched fist encased in jagged pale-blue ice crystals, with a small sharp starburst of frost cracking off the knuckles; mustard ochre background.
```

Fichiers : `src/assets/icons/gnome/fenka-6.png` et `src/assets/icons/devian/ymir-5.png`. Découpe, puis rangement de la seconde :

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/gnome fenka-6 ymir-5
```

```bash
mv src/assets/icons/gnome/ymir-5.png src/assets/icons/devian/ymir-5.png
```

## Planche Statistiques (10 icônes — fiche héros en jeu)

Petites icônes **sans fond** (symbole seul, comme les emblèmes de faction), pour la grille de statistiques
de la fiche héros, des cartes d'équipe et du portrait : elles doivent se lire à **20 px**. Une couleur par statistique,
pour les reconnaître d'un coup d'œil. Fond **vert chroma** : l'XP est violette et le magenta l'effacerait.

| Fichier | Statistique | Symbole | Couleur |
|---|---|---|---|
| `pv` | Points de vie | cœur | rouge |
| `armure` | Armure | plastron | acier |
| `att` | Attaque (dés) | épée | rouge-orangé |
| `def` | Défense (dés) | bouclier rond | bleu |
| `mouv` | Mouvement | botte ailée | sarcelle |
| `cac` | Allonge au corps à corps | lance + double flèche | bronze |
| `dist` | Portée | arc et flèche | bois brun, empennage blanc |
| `sort` | Puissance des sorts | orbe magique | cyan |
| `pe` | Points d'énergie | éclair | jaune or |
| `xp` | Expérience | gemme à facettes | violet |

```text
Icon sheet for a fantasy tactics video game: exactly ten small stat icons arranged in a grid of 5 columns and 2 rows,
with very wide empty gaps, all the same size, each icon centered in its own cell, nothing touching or overlapping.
Each icon is one single bold symbol, no background shape, no frame, no circle, no badge, no text, no letters, no numbers.
Style: hand-painted game UI icon, chunky simplified shapes with large clean facets, 2 or 3 flat tones per material,
a light upper-left facet and a darker lower-right facet, a thin dark brown outline around the whole symbol to stay readable
on dark wood, small white highlight; vivid saturated colors; extremely simple silhouette, readable when shrunk to 20 pixels.

Row 1, left to right:
1) a plump red heart, glossy (health points)
2) a steel-grey chest plate armor with a rivet on each shoulder (armor)
3) a short broad sword pointing up, steel blade, red-orange hilt and guard (attack)
4) a round blue shield with a steel rim and a central boss (defense)
5) a teal leather boot with a small white wing on its heel (movement)

Row 2, left to right:
6) a short bronze spear lying diagonally with a double-headed arrow beside it (melee reach)
7) a curved brown wooden bow with a nocked arrow with white feathers, aimed to the upper right (range)
8) a glowing cyan magic orb with a few small sparkles around it (spell power)
9) a thick golden yellow lightning bolt (energy points)
10) a faceted violet gem shaped like a diamond with a white shine (experience)

Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

Découpe (mode transparent, pas `--opaque`) :

```bash
python3 scripts/slice-sheet.py <planche> src/assets/icons/stats pv armure att def mouv cac dist sort pe xp
```

### Icône de la statistique TIR (1 icône, à ajouter)

La planche d'origine n'a pas d'icône pour le TIR : le jeu prenait celle de l'action « Tir », carrée à fond rouge, qui
dépasse des cadres ronds (fiche du héros). Une seule icône, dans le style exact des dix autres. Joindre
[def.png](../src/assets/icons/stats/def.png) et [dist.png](../src/assets/icons/stats/dist.png) comme références.

```bash
python3 scripts/slice-sheet.py <image> src/assets/icons/stats tir
```

```text
One single small game UI icon for a fantasy tactics video game, alone and centered, in exactly the same style as the
attached reference icons: hand-painted game UI icon, chunky simplified shapes with large clean facets, 2 or 3 flat
tones per material, a light upper-left facet and a darker lower-right facet, a thin dark brown outline around the
whole symbol, small white highlight; vivid saturated colors; extremely simple silhouette, readable when shrunk to 20
pixels. One single bold symbol, no background shape, no square, no frame, no badge, no text, no letters, no numbers.

The symbol (ranged attack dice): a round archery target seen from the front, red and white rings with a gold center,
with one wooden arrow with white feathers stuck in its center at a slight angle.

Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

## Planche Faces de dés (5 icônes — jets d'attaque et de défense)

Les symboles des règles, affichés sur les faces des dés pendant l'animation de jet et dans le résultat.
Même style que la planche Statistiques (symbole seul, fin contour sombre) pour rester cohérent.
Fond **vert chroma** : aucune de ces icônes n'utilise de vert.

| Fichier | Face | Symbole | Couleur |
|---|---|---|---|
| `hit-melee` | Touche au corps à corps (4-5) | deux épées croisées | acier, poignées rouges |
| `hit-ranged` | Touche au tir (4-5) | flèche plantée dans une cible | rouge et blanc, flèche bois |
| `crit` | Critique, imparable (6) | éclat en étoile avec une lame | or et orange vif |
| `def` | Défense, parade (4-5) | bouclier rond | bleu et acier |
| `def-crit` | Défense critique (6) | bouclier doré auréolé d'une étoile | or et bleu |

```text
Icon sheet for a fantasy tactics video game: exactly five small dice-face symbols arranged in a single row,
with very wide empty gaps, all the same size, each icon centered in its own cell, nothing touching or overlapping.
Each icon is one single bold symbol, no background shape, no frame, no circle, no badge, no text, no letters, no numbers.
Style: hand-painted game UI icon, chunky simplified shapes with large clean facets, 2 or 3 flat tones per material,
a light upper-left facet and a darker lower-right facet, a thin dark brown outline around the whole symbol to stay readable
on an ivory die face, small white highlight; vivid saturated colors; extremely simple silhouette, readable when shrunk to 20 pixels.

Left to right:
1) two short steel swords crossed in an X, red leather grips, golden guards (melee hit)
2) a wooden arrow with white feathers stuck in the center of a small round red and white bullseye target (ranged hit)
3) a bright golden and orange eight-pointed starburst with a short steel blade crossing it diagonally, small white sparks (critical hit)
4) a round blue shield with a steel rim and a central steel boss (defense)
5) a golden kite shield with a blue center and a bright gold star shining above it, small white sparks (critical defense)

Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

Découpe (mode transparent) :

```bash
python3 scripts/slice-sheet.py <planche> src/assets/icons/dice hit-melee hit-ranged crit def def-crit
```

En attendant la planche, le jeu affiche des symboles de secours (⚔, ➶, ✸, ⛉, ★).

## Remplacement des emojis (2 planches)

Emojis encore visibles en jeu, à remplacer par des icônes du même style que les planches Statistiques et Faces de dés
(symbole seul, fin contour brun foncé, lisible à 20 px). Les flèches ▲ ▼ des bonus/malus et la croix de fermeture ✕
restent des symboles dessinés en CSS.

| Où on les voit | Emoji actuel | Fichier |
|---|---|---|
| États : plateau, cartes d'équipe, fiche héros | 🧪 🩸 🔥 ⛓️ 🙈 💤 | `states/poison`, `states/saignement`, `states/brulure`, `states/immobilisation`, `states/aveuglement`, `states/epuisement` |
| États particuliers | 👻 ⚔️ ⚡ | `states/invisible`, `states/engage`, `states/prepare` |
| Journal, bilan de tour, K.O. | ☠ ✚ 🏆 | `ui/ko`, `ui/soin`, `ui/victoire` |
| Capitaine (sceau, cartes, frise) | ★ | `ui/capitaine` |
| Orbes d'équipe (jauges du haut) | ◆ | `ui/orbe` |
| Outils et boutons | ⏱ 🔍 🎲 📊 ⚙ | `ui/chrono`, `ui/zoom`, `ui/des`, `ui/stats`, `ui/regle` |

### Planche A : états — fond magenta

Aucune de ces icônes n'utilise de rose ni de violet (effacés avec le fond).

```text
Icon sheet for a fantasy tactics video game: exactly nine small status-effect symbols arranged in a grid of 5 columns and 2 rows
(the last cell of the second row left empty), with very wide empty gaps, all the same size, each icon centered in its own cell,
nothing touching or overlapping.
Each icon is one single bold symbol, no background shape, no frame, no circle, no badge, no text, no letters, no numbers.
Style: hand-painted game UI icon, chunky simplified shapes with large clean facets, 2 or 3 flat tones per material,
a light upper-left facet and a darker lower-right facet, a thin dark brown outline around the whole symbol to stay readable
on dark wood, small white highlight; vivid saturated colors; extremely simple silhouette, readable when shrunk to 20 pixels.
No pink, no magenta, no purple, no violet anywhere in the icons.

Row 1, left to right:
1) a round glass flask of bubbling acid-green poison with a tiny skull on its label (poison)
2) three bright red blood drops falling, the biggest one in front (bleeding)
3) a lively orange and yellow flame with a hot white core (burning)
4) a heavy steel shackle with a short broken chain (immobilized)
5) a wide open eye crossed by a dark brown cloth blindfold band (blinded)

Row 2, left to right:
6) a dull grey-blue lightning bolt cracked in two, its pieces drooping (exhausted)
7) a pale icy-cyan translucent hooded cloak with no face inside, softly fading at the bottom (invisible)
8) two steel blades clashing edge to edge with a small yellow spark burst where they meet (engaged in melee)
9) a short steel sword wrapped in a rising golden aura with small golden sparkles (empowered next attack)

Background: plain flat solid magenta (#FF00FF), no gradient, no shadow on the background.
```

```bash
python3 scripts/slice-sheet.py <planche-A> src/assets/icons/states poison saignement brulure immobilisation aveuglement epuisement invisible engage prepare
```

### Planche B : partie et interface — fond vert

Aucune de ces icônes n'utilise de vert.

```text
Icon sheet for a fantasy tactics video game: exactly ten small game interface symbols arranged in a grid of 5 columns and 2 rows,
with very wide empty gaps, all the same size, each icon centered in its own cell, nothing touching or overlapping.
Each icon is one single bold symbol, no background shape, no frame, no circle, no badge, no text, no letters, no numbers.
Style: hand-painted game UI icon, chunky simplified shapes with large clean facets, 2 or 3 flat tones per material,
a light upper-left facet and a darker lower-right facet, a thin dark brown outline around the whole symbol to stay readable
on dark wood, small white highlight; vivid saturated colors; extremely simple silhouette, readable when shrunk to 20 pixels.
No green anywhere in the icons.

Row 1, left to right:
1) a cracked ivory skull with dark eye sockets (knocked out)
2) a plump red heart with a bright white plus sign on it and two tiny white sparkles (healing)
3) a small golden crown with three points and a red gem (captain)
4) a golden trophy cup with two handles on a short dark base (victory)
5) a glowing violet-and-blue crystal orb with a small white shine (team orb)

Row 2, left to right:
6) a brass hourglass with golden sand flowing (turn timer)
7) a brass magnifying glass with a pale blue lens (zoom)
8) an ivory six-sided die showing three red pips on its top face, seen at a 3/4 angle (dice roll)
9) a rolled parchment scroll half open with a red wax seal (statistics)
10) a brass cogwheel with a small steel bolt in the center (rule note / automation)

Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

```bash
python3 scripts/slice-sheet.py <planche-B> src/assets/icons/ui ko soin capitaine victoire orbe chrono zoom des stats regle
```

Une fois découpées, ces icônes remplacent les emojis partout (plateau, cartes, fiche, journal, bilan de tour, outils).

## Icône « ramasser » (orbes et bannières posées sur le plateau) — fond vert

Quand le héros actif est à portée d'un objet à ramasser (sa case ou une case voisine), la case s'entoure d'or ; sous
la souris, un médaillon montre cette icône au-dessus de l'objet, et un clic le ramasse (1 PE). Tant que l'image manque, le
jeu dessine une flèche au-dessus d'une paume. Même style que la planche B ; aucune trace de vert dans l'icône.

Fichier : `src/assets/icons/ui/ramasser.png`.

```text
A single game interface symbol for a fantasy tactics video game, centered, with a very wide empty margin all around.
One single bold symbol, no background shape, no frame, no circle, no badge, no text, no letters, no numbers.
Style: hand-painted game UI icon, chunky simplified shapes with large clean facets, 2 or 3 flat tones per material,
a light upper-left facet and a darker lower-right facet, a thin dark brown outline around the whole symbol to stay readable
on dark wood, small white highlight; vivid saturated colors; extremely simple silhouette, readable when shrunk to 20 pixels.
No green anywhere in the icon.

The symbol: an open hand in a brown leather glove with a short golden cuff, seen from the side, palm up and fingers
curled upward as if scooping something from the ground; just above the palm, a short thick golden arrow pointing
straight up, with two tiny golden sparkles beside it (pick up). Nothing in the hand: no orb, no coin, no object.

Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

```bash
python3 scripts/slice-sheet.py <image> src/assets/icons/ui ramasser
```

## Icône « case » (unité des déplacements et des portées) — fond vert

Pendant du dé (`ui/des`) dans la fiche du héros : les caractéristiques en cases (Mouvement, Allonge, Portée) affichent
cette icône après leur valeur. Tant que l'image manque, le jeu dessine une dalle isométrique (`CaseIcon`,
src/components/GameIcon.jsx). Même style que le dé ; aucune trace de vert dans l'icône.

Fichier : `src/assets/icons/ui/case.png`.

```text
A single game interface symbol for a fantasy tactics video game, centered, with a very wide empty margin all around.
One single bold symbol, no background shape, no frame, no circle, no badge, no text, no letters, no numbers.
Style: exactly the same as the attached dice icon, hand-painted game UI icon, chunky simplified shapes with large
clean facets, 2 or 3 flat tones per material, a light upper-left facet and a darker lower-right facet, a thin dark
brown outline around the whole symbol to stay readable on dark wood, small white highlight; extremely simple
silhouette, readable when shrunk to 20 pixels. No green anywhere in the icon.

The symbol: one single square floor tile of a game board seen from a 3/4 isometric view (a flat diamond shape with a
visible thick edge), made of cream-colored carved stone like the dice, with a thin golden inset border around its
top face; nothing on the tile.

Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

```bash
python3 scripts/slice-sheet.py <image> src/assets/icons/ui case
```

## Icônes d'états v2 : fond bonus / malus (3 planches, 30 icônes)

Remplace la planche A des états (symboles sans fond). Chaque état a maintenant **son fond**, comme les icônes de
compétences : un carré plein, de la couleur de son type, avec un **motif discret** dans le fond (pas un aplat).
La couleur reprend le cercle des états en jeu (`POLARITY_COLOR`, src/ui/constants.js) :

| Type | Fond | Motif du fond | Cercle en jeu |
|---|---|---|---|
| **Bonus** | vert émeraude profond (#1E6B3C → #0F3D22 aux bords) | petits chevrons montants et feuilles de laurier, ton sur ton | vert #3CCF6E |
| **Malus** | rouge sang profond (#8E1C1C → #4A0D0D aux bords) | fines épines et fissures, chevrons descendants, ton sur ton | rouge #EF4444 |
| **Neutre (engagé)** | or ambré (#B7791F → #6B430E aux bords) | lames croisées minuscules en filigrane, ton sur ton | doré #FBBF24 |

Le symbole dit **l'état** ; le fond dit **bonus ou malus**. Une statistique a donc deux versions : en bonus, son symbole
est **renforcé** (éclat, lueur montante) ; en malus, il est **diminué** (fêlé, terni, alourdi). Pas de flèche dessinée :
le jeu ajoute déjà ▲ / ▼ en CSS. Les icônes s'affichent souvent **rondes** (bulles de 24 à 46 px) : le symbole doit tenir
dans le **cercle central** (70 % de la largeur), sans rien d'important dans les coins.

### Fichiers

`src/assets/icons/states/<nom>.png`. Les conditions gardent leur nom actuel (`poison`, `brulure`…), elles sont toutes
des malus. Les statistiques ont deux fichiers : `<stat>-bonus` et `<stat>-malus`.

| Fichier | État | Type |
|---|---|---|
| `att-bonus` / `att-malus` | +/- dés d'attaque | bonus / malus |
| `def-bonus` / `def-malus` | +/- dés de défense | bonus / malus |
| `mouv-bonus` / `mouv-malus` | +/- mouvement | bonus / malus |
| `cac-bonus` / `cac-malus` | +/- allonge au corps à corps | bonus / malus |
| `dist-bonus` / `dist-malus` | +/- portée | bonus / malus |
| `sort-bonus` / `sort-malus` | +/- dés de sort | bonus / malus |
| `dmg-bonus` / `dmg-malus` | +/- dégâts (par dé ou une fois) | bonus / malus |
| `crit-bonus` / `crit-malus` | critiques plus / moins fréquents | bonus / malus |
| `armure-bonus` / `armure-malus` | +/- armure | bonus / malus |
| `relance` | relance de dés | bonus |
| `invisible` | invisible | bonus |
| `prepare` | prochaine attaque renforcée | bonus |
| `poison`, `saignement`, `brulure`, `immobilisation`, `aveuglement`, `epuisement` | conditions | malus |
| `engage` | engagé au corps à corps | neutre |

### Gabarit commun (déjà inclus dans chaque prompt)

```text
Icon style, identical for every icon: modern flat vector fantasy game UI status icon, a full square tile (no rounded corners,
no frame, no border) filled with a rich colored background that carries a subtle tone-on-tone ornamental pattern
(the color and pattern given for each row), slightly lighter at the center and darker at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows the status effect,
kept inside the central circle (70 % of the tile width) because the icon is often cropped to a circle;
flat shapes with 2 or 3 tones, crisp edges, thin dark outline around the symbol, small white highlight,
a soft glow only on magical, burning or empowered parts; light bright symbol on the darker background;
readable even when shrunk to 24 pixels; no text, no letters, no numbers, no arrows, no plus or minus signs.
```

### Planche 1 : bonus — fond vert (12 icônes)

```text
Game status icon sheet: exactly 12 square icons arranged in a grid of 4 columns and 3 rows, read left to right and top to
bottom, all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector fantasy game UI status icon, a full square tile (no rounded corners,
no frame, no border) filled with a rich colored background that carries a subtle tone-on-tone ornamental pattern,
slightly lighter at the center and darker at the edges; one single bold, simple, centered symbol with a strong readable
silhouette that clearly shows the status effect, kept inside the central circle (70 % of the tile width) because the icon is
often cropped to a circle; flat shapes with 2 or 3 tones, crisp edges, thin dark outline around the symbol, small white
highlight, a soft glow only on magical or empowered parts; light bright symbol on the darker background; readable even when
shrunk to 24 pixels; no text, no letters, no numbers, no arrows, no plus or minus signs.

Background of icons 1 to 11 (BONUS): deep emerald green, #1E6B3C at the center fading to #0F3D22 at the edges, with a faint
tone-on-tone pattern of small rising chevrons and tiny laurel leaves. Every bonus symbol looks strengthened: bright,
polished, with a soft golden-green glow rising from it.
Background of icon 12 (NEUTRAL): warm amber gold, #B7791F at the center fading to #6B430E at the edges, with a faint
tone-on-tone pattern of tiny crossed blades.

Row 1, left to right:
1) a short broad sword pointing up, gleaming steel blade, red-orange hilt, wrapped in a rising glow (attack bonus)
2) a round blue shield with a polished steel rim and a bright central boss, shining (defense bonus)
3) a teal leather boot with two large white wings on its heel, speed lines behind it (movement bonus)
4) a bronze spear held diagonally, its tip extended by a glowing ethereal blade (melee reach bonus)

Row 2, left to right:
5) a brown wooden bow with a nocked arrow whose trail of light stretches far ahead (range bonus)
6) a glowing cyan magic orb, larger and brighter, ringed by small sparkles (spell power bonus)
7) a sword blade with three glowing red-orange impact sparks along its edge (damage bonus)
8) a bright violet starburst with sharp rays, like a critical hit flash (critical bonus)

Row 3, left to right:
9) a steel chest plate with a radiant glowing rim and a small shining rivet on each shoulder (armor bonus)
10) two white six-sided dice tumbling in a circular golden arrow of motion, dots drawn only as plain round pips (reroll)
11) a pale icy-cyan translucent hooded cloak with no face inside, softly fading at the bottom (invisible)
12) two steel blades clashing edge to edge with a small yellow spark burst where they meet (engaged in melee)
```

```bash
python3 scripts/slice-sheet.py --opaque <planche-1> src/assets/icons/states att-bonus def-bonus mouv-bonus cac-bonus dist-bonus sort-bonus dmg-bonus crit-bonus armure-bonus relance invisible engage
```

`prepare` (prochaine attaque renforcée) manque à cette planche : elle se génère avec la planche 3.

### Voile (bonus VEIL, 1 icône) — fond vert

État « +1 VEIL » : la magie ennemie est ignorée sur 5+ (Posture guerrière de Krimah). Même gabarit que la planche 1.
Fichier : `src/assets/icons/states/veil-bonus.png` (le jeu le prend dès qu'il existe ; d'ici là, le ▲ reste affiché).

```bash
python3 scripts/slice-sheet.py --opaque <image> src/assets/icons/states veil-bonus
```

```text
Single game status icon, square, matching the attached reference status icons exactly (same rendering, same symbol
thickness, same background): modern flat vector fantasy game UI status icon, a full square tile (no rounded corners,
no frame, no border) filled with deep emerald green, #1E6B3C at the center fading to #0F3D22 at the edges, with a
faint tone-on-tone pattern of small rising chevrons and tiny laurel leaves.
One single bold, simple, centered symbol, kept inside the central circle (70 % of the tile width): a shimmering
translucent pale-gold veil of light, curved like a half dome, standing in front of the center; a small jagged purple
magic bolt strikes it from the upper right and shatters into tiny purple shards against its surface. The veil looks
strengthened: bright, with a soft golden-green glow rising from it. Clearly a ward against magic, NOT a shield, NOT
armor, NOT a cloak.
Flat shapes with 2 or 3 tones, crisp edges, thin dark outline around the symbol, small white highlight, soft glow only
on the veil and the bolt; light bright symbol on the darker background; readable even when shrunk to 24 pixels;
no text, no letters, no numbers, no arrows, no plus or minus signs. Pure black (#000000) outside the square.
```

### PV (bonus et malus, 2 icônes) — fond vert puis fond rouge

États « +1 PV » et « -1 PV » : il n'existait que l'icône du soin. Sert d'abord à la Cadence de Komoh (pastille
« +1 PV »). L'armure a déjà les siennes (`armure-bonus`, `armure-malus`) et le mouvement aussi. Joindre
`states/mouv-bonus.png` et `states/armure-bonus.png` comme référence de style.
Fichiers : `src/assets/icons/states/pv-bonus.png` et `pv-malus.png` (le jeu les prend dès qu'ils existent).

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/states pv-bonus pv-malus
```

```text
Game status icon sheet: exactly 2 square icons in a single row, left to right, the same size, separated by a wide
pure black (#000000) gutter, nothing touching or overlapping. Image format: wide landscape 2:1. Both icons match the
attached reference status icons exactly (same rendering, same symbol thickness, same kind of background).

Icon style, identical for both icons: modern flat vector fantasy game UI status icon, a full square tile (no rounded
corners, no frame, no border) filled with a rich colored background that carries a subtle tone-on-tone ornamental
pattern, slightly lighter at the center and darker at the edges; one single bold, simple, centered symbol with a
strong readable silhouette, kept inside the central circle (70 % of the tile width) because the icon is often cropped
to a circle or a hexagon; flat shapes with 2 or 3 tones, crisp edges, thin dark outline around the symbol, small white
highlight; light bright symbol on the darker background; readable even when shrunk to 24 pixels; no text, no
letters, no numbers, no arrows, no plus or minus signs.

1) Health bonus: a plump bright red heart, whole and glossy, with a soft golden-green glow rising from it and two
   small light sparkles beside it; it looks strengthened and full of life. Background: deep emerald green, #1E6B3C at
   the center fading to #0F3D22 at the edges, with a faint tone-on-tone pattern of small rising chevrons and tiny
   laurel leaves.
2) Health penalty: the same heart, but dull dark red, split by a jagged crack from top to bottom, one small shard
   falling off it and a single dark drop under it; it looks weakened. Background: deep crimson red, #8E1C1C at the
   center fading to #4A0E0E at the edges, with a faint tone-on-tone pattern of small falling chevrons and thorns.

Pure black (#000000) outside the two squares.
```

### Planche 2 : malus — fond rouge (15 icônes)

```text
Game status icon sheet: exactly 15 square icons arranged in a grid of 5 columns and 3 rows, read left to right and top to
bottom, all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector fantasy game UI status icon, a full square tile (no rounded corners,
no frame, no border) filled with a rich colored background that carries a subtle tone-on-tone ornamental pattern,
slightly lighter at the center and darker at the edges; one single bold, simple, centered symbol with a strong readable
silhouette that clearly shows the status effect, kept inside the central circle (70 % of the tile width) because the icon is
often cropped to a circle; flat shapes with 2 or 3 tones, crisp edges, thin dark outline around the symbol, small white
highlight, a soft glow only on burning or poisonous parts; light bright symbol on the darker background; readable even when
shrunk to 24 pixels; no text, no letters, no numbers, no arrows, no plus or minus signs.

Background of every icon (MALUS): deep blood red, #8E1C1C at the center fading to #4A0D0D at the edges, with a faint
tone-on-tone pattern of thin thorns, hairline cracks and small falling chevrons. The symbols stay bright enough to read
on the red, but every weakened stat looks diminished: cracked, dulled, chipped or weighed down.

Row 1, left to right (weakened stats):
1) a short sword pointing down with a cracked, chipped steel blade (attack penalty)
2) a round blue shield split by a deep crack, its rim dented (defense penalty)
3) a teal leather boot with a heavy iron ball chained to its ankle (movement penalty)
4) a bronze spear snapped in two, the tip half hanging (melee reach penalty)
5) a brown wooden bow with a snapped string curling loose (range penalty)

Row 2, left to right:
6) a dim cyan magic orb, cracked, with a wisp of grey smoke escaping (spell power penalty)
7) a blunt rounded sword blade with a dull, notched edge (damage penalty)
8) a grey starburst shattered into fragments, its rays broken (critical penalty)
9) a steel chest plate with a hole punched through it and loose rivets falling (armor penalty)
10) a round glass flask of bubbling acid-green poison with a tiny skull on its label (poison)

Row 3, left to right (conditions):
11) three bright red blood drops falling, the biggest one in front, outlined in pale cream so they read on red (bleeding)
12) a lively orange and yellow flame with a hot white core (burning)
13) a heavy steel shackle with a short broken chain (immobilized)
14) a wide open pale eye crossed by a dark cloth blindfold band (blinded)
15) a dull grey-blue lightning bolt cracked in two, its pieces drooping (exhausted)
```

```bash
python3 scripts/slice-sheet.py --opaque <planche-2> src/assets/icons/states att-malus def-malus mouv-malus cac-malus dist-malus sort-malus dmg-malus crit-malus armure-malus poison saignement brulure immobilisation aveuglement epuisement
```

### Planche 3 : bonus restants — fond vert (3 icônes)

`prepare` et deux pièces de rechange (la première sert, les deux autres sont des variantes à garder si elles sont plus lisibles).

```text
Game status icon sheet: exactly 3 square icons in one row, all the same size, separated by wide pure black (#000000) gutters,
nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector fantasy game UI status icon, a full square tile (no rounded corners,
no frame, no border) filled with deep emerald green, #1E6B3C at the center fading to #0F3D22 at the edges, with a faint
tone-on-tone pattern of small rising chevrons and tiny laurel leaves; one single bold, simple, centered symbol kept inside the
central circle (70 % of the tile width); flat shapes with 2 or 3 tones, crisp edges, thin dark outline, small white highlight,
soft golden glow; readable even when shrunk to 24 pixels; no text, no letters, no numbers, no arrows, no plus or minus signs.

Left to right:
1) a short steel sword wrapped in a rising golden aura with small golden sparkles (empowered next attack)
2) a clenched gauntlet fist glowing gold, ready to strike (empowered next attack, variant)
3) a sword drawn halfway from its sheath, the blade shining gold (empowered next attack, variant)
```

```bash
python3 scripts/slice-sheet.py --opaque <planche-3> src/assets/icons/states prepare prepare-v2 prepare-v3
```

Une fois les fichiers en place, le jeu affichera ces icônes à la place du couple « icône de statistique + flèche » pour
les bonus et malus (à brancher : `MOD_STAT` dans src/ui/heroUi.js → `states/<stat>-bonus|malus`).

### Débusqué (malus, 1 icône) — fond rouge

État « Débusqué » : un héros invisible pris dans un effet de zone ou blessé par le terrain redevient visible et ne peut
plus se rendre invisible avant la fin de sa prochaine activation. Même gabarit que la planche 2 (malus).
Joindre [invisible.png](../src/assets/icons/states/invisible.png) (pour reprendre la même silhouette, cette fois révélée)
et une icône de malus, par exemple [aveuglement.png](../src/assets/icons/states/aveuglement.png), comme référence de style.
Fichier : `src/assets/icons/states/debusque.png` (le jeu le prend dès qu'il existe ; d'ici là, l'œil reste affiché).

```bash
python3 scripts/slice-sheet.py --opaque <image> src/assets/icons/states debusque
```

```text
Single game status icon, square, matching the attached reference status icons exactly (same rendering, same symbol
thickness, same kind of background): modern flat vector fantasy game UI status icon, a full square tile (no rounded
corners, no frame, no border) filled with deep blood red, #8E1C1C at the center fading to #4A0D0D at the edges, with a
faint tone-on-tone pattern of thin thorns, hairline cracks and small falling chevrons.
One single bold, simple, centered symbol, kept inside the central circle (70 % of the tile width): the same hooded
ghostly silhouette as the attached "invisible" icon, but caught and revealed: the left half of the figure is still a
faint, pale, see-through outline, while the right half is solid and brightly lit, struck by a wide cone of warm white
light coming down from the upper right; a few small sparks of torn smoke fly off the edge where the two halves meet,
and one wide-open startled eye shines inside the hood. Clearly someone hidden who has just been exposed, NOT a ghost
attack, NOT a lantern, NOT a plain eye.
Flat shapes with 2 or 3 tones, crisp edges, thin dark outline around the symbol, small white highlight, soft glow only
on the light cone; light bright symbol on the darker background; readable even when shrunk to 24 pixels;
no text, no letters, no numbers, no arrows, no plus or minus signs. Pure black (#000000) outside the square.
```

## Planche Passifs de rôle (6 icônes, communes à tous les héros d'un même rôle)

Un passif par rôle, joué sur **1D6, réussi à 4+** (`ROLE_PASSIVES` dans src/engine/skillDefs.js) :

| Icône | Rôle | Passif | Effet |
|---|---|---|---|
| `roles/guerrier` | Guerrier, Guerrière | Brise-garde | au corps à corps, ignore 1 point d'armure de la cible |
| `roles/mage` | Mage | Esprit libre | ignore l'immobilisation |
| `roles/tank` | Tank | Encaisseur | ignore le premier point de dégât d'une attaque ennemie |
| `roles/tireur` | Archer, Chasseur | Regard perçant | ignore l'aveuglement |
| `roles/assassin` | Assassin | Accoutumance | ignore le poison |
| `roles/soutien` | Soutien | Veille | protège d'un état un allié adjacent |

Le fil rouge de la planche : **un dé à six faces montrant la face 4** (quatre points, en losange de pips), pièce d'ivoire
et d'or posée au premier plan, à demi devant l'emblème du rôle. C'est la signature visuelle « jet de rôle » : le joueur
doit comprendre d'un coup d'œil « c'est mon rôle, et ça se joue au dé ». Fond ardoise et fin cadre doré, comme tous les passifs,
mais chaque icône garde une **lueur de couleur** qui dit le rôle.

```text
Game ability icon sheet: exactly 6 square icons arranged in a grid of 3 columns and 2 rows, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: painterly yet clean fantasy game UI passive icon, a square with a charcoal slate background
(#2B2F36 at the center, #15181D at the edges) and a thin ornate gold frame, a soft colored glow behind the symbol (the color given
for each icon); one bold class emblem in the center with a strong readable silhouette, and in front of it, overlapping the lower
right part of the emblem, a single six-sided die in carved ivory with gold edges, slightly tilted in 3/4 view, its visible top face
clearly showing FOUR pips in a square pattern (the face 4), the pips inlaid in dark gold; the die catches a small rim light;
2 or 3 tones per shape, crisp edges, subtle engraved details, a few tiny sparks around the die; readable even when shrunk to 48 pixels;
same die, same size, same angle and same position on all six icons; no text, no letters, no numbers, no words.
Icon backgrounds are dark slate, never pure black.

Left to right, top to bottom:
1) WARRIOR — glow: deep crimson. A heavy longsword driving straight through a cracked steel shield plate, shards of armor
   flying off (the warrior bypasses armor); the ivory die in front.
2) MAGE — glow: arcane violet. A floating spellbook open with a rune of light, a broken iron shackle and its snapped chain
   falling away from it (the mage breaks free of immobilization); the ivory die in front.
3) TANK — glow: steel blue. A massive tower shield seen from the front, an arrow and a sword blade bouncing off it with small
   impact sparks, one dent on the shield (the tank shrugs off the first damage); the ivory die in front.
4) MARKSMAN (archers and hunters) — glow: golden amber. A drawn longbow with a nocked arrow, and behind it a wide open eagle eye
   piercing through a swirl of dark smoke that parts around it (the marksman is not blinded); the ivory die in front.
5) ASSASSIN — glow: acid green. Two crossed curved daggers above a small poison vial, a drop of green venom falling and
   evaporating harmlessly into a wisp (the assassin is used to poison); the ivory die in front.
6) SUPPORT — glow: emerald with soft white light. An open hand holding a glowing protective halo shaped like a small dome,
   sheltering a tiny silhouette of an ally beside it (the support protects an adjacent ally); the ivory die in front.
```

Découpe (les icônes sont des carrés pleins) :

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/roles guerrier mage tank tireur assassin soutien
```

Tant que les fichiers manquent, le jeu affiche l'emoji du passif (⚔ ✦ 🛡 🎯 ☠ ✚).

## Planche Traits innés et rattrapage (12 icônes)

Point du 8 décembre : toutes les compétences ont leur icône sauf **Planté totémique** (Kaliana, rang II, ajoutée avec
les renforts), et dix **traits innés** (passifs propres à un héros, `INNATE_PASSIVES` dans src/engine/skillDefs.js)
s'affichent encore avec leur emoji. S'y ajoute la marque du **porteur de bannière** (`ui/banniere`, sinon un fanion
dessiné). L'icône « ramasser » a sa propre planche (fond vert, plus haut).

Les traits innés gardent le style des passifs : fond ardoise et fin cadre doré ; un **défaut** (malus du héros) a un
fond ardoise teinté de rouge sombre.

```text
Game ability icon sheet: exactly 12 square icons arranged in a grid of 4 columns and 3 rows, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Flink – Ailes du démon (flies over heroes and obstacles): a pair of spread bat-like demon wings above a small stone wall, a dotted arc flying over it; charcoal slate background with a thin gold frame.
2) Blac – Feuille volante (free disengage from melee): a single paper leaf slipping away on the wind out from between two crossed blades; charcoal slate background with a thin gold frame.
3) Blac – Sans arme (flaw: no melee attack): an empty open hand next to a quill pen, a small broken dagger crossed out by a red slash; dark slate background tinted deep red, with a thin gold frame.
4) Frym – Rage dévorante (flaw: loses health each melee attack): a burning axe whose flames lick back at a cracked red heart; dark slate background tinted deep red, with a thin gold frame.
5) Merlo – Main-crochet (attacks may cause bleeding): an iron hook hand with three red blood drops falling from its tip; charcoal slate background with a thin gold frame.
6) Krimah – Sans gloire (flaw: never gains experience): a laurel wreath crumbling into dust, with a small falling star going dark; dark slate background tinted deep red, with a thin gold frame.
7) Séí – Sablier fêlé (flaw: a critical hit costs the team an orb): a cracked hourglass leaking sand, one glowing orb shattering beside it; dark slate background tinted deep red, with a thin gold frame.
8) Vanatü – Frappe du sol (melee hits every enemy in reach): a huge fist punching the ground, a circular shockwave of cracks spreading all around; charcoal slate background with a thin gold frame.
9) Malfuri – Venin (attacks may poison): a curved fang dripping bright green venom into a small bubbling drop; charcoal slate background with a thin gold frame.
10) Sono – Cocon de soie (immune to all conditions): a shimmering silk cocoon with a butterfly wing emerging, small poison drops and chain links bouncing off it; charcoal slate background with a thin gold frame.
11) Kaliana – Planté totémique (plants a totem that empowers nearby allies): a carved wooden totem pole planted in the ground, its four faces glowing with a flame, a water drop, a lightning bolt and a stone, a circle of light on the ground around it; burnt orange background.
12) Banner bearer mark (the hero carries the banner): a small swallow-tailed war banner on a short pole, cloth waving, a gold finial on top; royal blue background with a thin gold frame.
```

Découpe (les fichiers vont ensuite dans leur dossier de faction ; la marque de bannière dans `ui`) :

```bash
python3 scripts/slice-sheet.py --opaque <planche> <dossier-temporaire> flink-ailesDuDemon blac-feuilleVolante blac-sansArme frym-rageDevorante merlo-mainCrochet krimah-sansGloire sei-sablierFele vanatu-frappeDuSol malfuri-venin sono-coconDeSoie kaliana-4 banniere
```

Destinations : `drakko/flink-…`, `scribs/blac-…`, `nain/frym-…` et `nain/merlo-…`, `kawap/krimah-…`, `kawap/sei-…` et
`kawap/kaliana-4`, `nalga/vanatu-…`, `elfe/malfuri-…`, `hexapoda/sono-…`, `ui/banniere`.

## Saisons de la Clairière (4 icônes — effet du tour sur l'arène elfe)

Une icône par saison, pour l'annonce de la saison, le bouton de la carte (en haut à gauche), la fiche de l'arène et
les états de la barre d'action. Le fond dit **bonus ou malus**, comme les icônes d'états v2 : vert émeraude profond
pour le printemps et l'automne (bonus), rouge sang profond pour l'été et l'hiver (malus). Le symbole dit la saison
**et** son effet. Elles s'affichent aussi rondes ou dans un hexagone : le symbole tient dans le cercle central (70 %).

Fichiers : `src/assets/icons/saisons/printemps.png`, `ete.png`, `automne.png`, `hiver.png`.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/saisons printemps ete automne hiver
```

```text
Game status icon sheet: exactly 4 square icons in a single row, read left to right, all the same size, separated by
wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon in a refined elven fantasy style, a square with
a solid rich colored background (the color given for each icon) with a subtle radial lighter glow behind the symbol,
a slight darker vignette at the edges and a faint tone-on-tone pattern in the background (given for each icon);
one single bold, simple, centered symbol with a strong readable silhouette, kept inside the central circle (70 % of
the width), nothing important in the corners; flat shapes with 2 or 3 tones and crisp edges, a soft glow on the
magical parts; light, bright symbol on a darker background; readable when shrunk to 32 pixels; no text, no letters,
no numbers, no border.

1. SPRING (bonus, deep emerald green background #1E6B3C fading to #0F3D22 at the edges, tiny rising chevrons and
   laurel leaves tone on tone): a blooming pink-and-white flower with a small elven winged boot or swift wind swirl
   rising from it — spring makes every hero move further.
2. SUMMER (malus, deep blood-red background #8E1C1C fading to #4A0D0D at the edges, fine cracks and downward chevrons
   tone on tone): a blazing golden sun over a drained, cracked energy crystal — summer halves the action points.
3. AUTUMN (bonus, deep emerald green background, same pattern as spring): a glowing amber-and-crimson maple leaf
   with a bright golden star-burst spark on its tip — autumn's first critical strike gives double experience.
4. WINTER (malus, deep blood-red background, same pattern as summer): an ice-blue snowflake freezing a short magic
   bolt in mid-air, the bolt cut in half by frost — winter halves the range of magic attacks.
```

## Événements d'arène (4 icônes — vague, souffle, bison, mains des morts)

Une icône par événement d'arène qui frappe entre deux tours : pour la fiche de l'arène, les états de la barre d'action
et le journal. Même style que les saisons : fond **vert** pour un bonus, **rouge** pour un malus.

Fichiers : `src/assets/icons/arenes/vague.png`, `souffle.png`, `bison.png`, `mains.png`.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/arenes vague souffle bison mains
```

```text
Game status icon sheet: exactly 4 square icons in a single row, read left to right, all the same size, separated by
wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon in a refined fantasy style, a square with a
solid rich colored background (the color given for each icon) with a subtle radial lighter glow behind the symbol, a
slight darker vignette at the edges and a faint tone-on-tone pattern in the background (given for each icon); one
single bold, simple, centered symbol with a strong readable silhouette, kept inside the central circle (70 % of the
width), nothing important in the corners; flat shapes with 2 or 3 tones and crisp edges, a soft glow on the magical
parts; light, bright symbol on a darker background; readable when shrunk to 32 pixels; no text, no letters, no
numbers, no border.

1. THE GREAT WAVE (bonus, deep emerald green background #1E6B3C fading to #0F3D22 at the edges, tiny rising chevrons
   and water droplets tone on tone): a curling swamp-green wave with white foam carrying a small glowing red heart —
   the wave heals every hero by 1.
2. THE BREATH OF THE MARSH (bonus, deep emerald green background, same pattern as the wave): a swirling turquoise
   gust of wind with a reed seed and a small winged boot riding it — the breath gives every hero +1 movement.
3. CHARGE OF THE SPIRIT BISON (malus, deep blood-red background #8E1C1C fading to #4A0D0D at the edges, fine cracks
   and downward chevrons tone on tone): the head of a glowing turquoise spirit bison charging forward, horns first,
   with a broken hoof print under it — the charge deals damage and halves movement.
4. GRASP OF THE DEAD (malus, deep blood-red background, same pattern as the bison): a bony undead hand bursting out of
   cracked earth and gripping a chain around an ankle, a faint green glow — the dead hold the heroes in place.
```

## Présages du Sanctuaire des augures (4 icônes — ibis, aigle, serpent, vautours)

Une icône par présage du Rouleau des augures (arène Scribs) : pour les états de la barre d'action pendant le tour où
le présage frappe, le journal, le rouleau et la fiche de l'arène. Même style que les saisons et les événements : fond
**vert** pour un bonus (Ibis blanc, Aigle royal), **rouge** pour un malus (Serpent d'encre, Vautours). Le symbole reprend
l'esprit des illustrations des présages (`src/assets/tiles/scribs/presage-*.webp`) : papier, encre et glyphes verts.

Fichiers : `src/assets/icons/arenes/ibis.png`, `aigle.png`, `serpent.png`, `vautours.png`.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/arenes ibis aigle serpent vautours
```

```text
Game status icon sheet: exactly 4 square icons in a single row, read left to right, all the same size, separated by
wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon in a refined shamanic fantasy style (paper
spirits, ink and sacred glyphs), a square with a solid rich colored background (the color given for each icon) with a
subtle radial lighter glow behind the symbol, a slight darker vignette at the edges and a faint tone-on-tone pattern in
the background (given for each icon); one single bold, simple, centered symbol with a strong readable silhouette, kept
inside the central circle (70 % of the width), nothing important in the corners; flat shapes with 2 or 3 tones and
crisp edges, a soft lime-green glow on the magical glyphs; the spirits look made of folded cream parchment and
angular feathers; light, bright symbol on a darker background; readable when shrunk to 32 pixels; no text, no
letters, no numbers, no border.

1. THE WHITE IBIS (bonus, deep emerald green background #1E6B3C fading to #0F3D22 at the edges, tiny rising chevrons
   and small feathers tone on tone): the head and long curved golden beak of a white paper ibis in profile, a small
   glowing red heart with a green spiral glyph held at the tip of its beak — the ibis heals every hero.
2. THE ROYAL EAGLE (bonus, deep emerald green background, same pattern as the ibis): a golden paper eagle seen from
   the front, wings raised wide, with a small winged boot or a forward arrow of light under its talons — the eagle
   gives every hero extra movement.
3. THE INK SNAKE (malus, deep blood-red background #8E1C1C fading to #4A0D0D at the edges, fine cracks and downward
   chevrons tone on tone): a black ink serpent coiled in an S, skull-like cream paper mask, mouth open with glowing
   lime-green fangs, ink drops falling from it onto a small cracked red heart — the snake makes every hero lose life,
   ignoring armor.
4. THE VULTURES (malus, deep blood-red background, same pattern as the snake): two purple-and-green paper vultures
   circling around a cracked, drained violet energy crystal, a small bone below — the vultures steal action points.
```

## Bannière : 4 icônes (2 états + 2 symboles d'interface)

Deux planches, chacune à coller telle quelle, **sans image à joindre**.

### Planche 1 : états « Porteur de Grande Bannière » et « Ébranlé » (fond neutre / fond malus)

Fichiers : `src/assets/icons/states/banniere.png` (porteur, neutre comme « engagé »), `src/assets/icons/states/ebranle.png`
(il vient de lâcher la bannière, malus). Tant qu'elles manquent, le jeu affiche 🚩 et 💫.

```text
Game status icon sheet: exactly 2 square icons side by side in one row, both the same size, separated by a wide pure
black (#000000) gutter, nothing touching or overlapping. Image format: landscape 2:1.

Icon style, identical for both icons: modern flat vector fantasy game UI status icon, a full square tile (no rounded
corners, no frame, no border) filled with a rich colored background that carries a subtle tone-on-tone ornamental
pattern, slightly lighter at the center and darker at the edges; one single bold, simple, centered symbol with a strong
readable silhouette that clearly shows the status, kept inside the central circle (70 % of the tile width) because the
icon is often cropped to a circle; flat shapes with 2 or 3 tones, crisp edges, thin dark outline around the symbol,
small white highlight, a soft glow only on empowered parts; light bright symbol on the darker background; readable
even when shrunk to 24 pixels; no text, no letters, no numbers, no arrows, no plus or minus signs.

Icon 1, left (NEUTRAL background: warm amber gold, #B7791F at the center fading to #6B430E at the edges, with a faint
tone-on-tone pattern of tiny crossed blades): a tall war banner held upright on a short wooden pole with a golden
spearhead on top, a wide rectangular cloth with a swallowtail bottom edge, the cloth half crimson red and half royal
blue split vertically, a small golden star in its middle, the cloth rippling proudly as if in the wind (the bearer of
the great banner).

Icon 2, right (MALUS background: deep blood red, #8E1C1C at the center fading to #4A0D0D at the edges, with a faint
tone-on-tone pattern of thin thorns, cracks and descending chevrons): the same war banner falling, tilted at 45 degrees
and slipping out of an open gloved hand, the pole cracked, the cloth torn and drooping, three small dizzy stars
circling above it (shaken: he dropped the banner and cannot carry it).
```

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/states banniere ebranle
```

### Planche 2 : symboles « ramasser » et « planter » (fond vert)

Fichiers : `src/assets/icons/ui/ramasser.png` (médaillon au survol d'un objet à ramasser : orbes, bannière) et
`src/assets/icons/ui/planter.png` (médaillon au survol de sa base par le porteur de la bannière adverse). Même style que
la planche B ; aucune trace de vert dans les icônes. Remplace le prompt « ramasser » plus haut.

```text
Game interface symbol sheet for a fantasy tactics video game: exactly 2 symbols side by side in one row, centered in
their half of the image, with a very wide empty margin around each one, nothing touching. Image format: landscape 2:1.
Each symbol is one single bold symbol, with no background shape, no frame, no circle, no badge, no text, no letters,
no numbers.
Style: hand-painted game UI icon, chunky simplified shapes with large clean facets, 2 or 3 flat tones per material,
a light upper-left facet and a darker lower-right facet, a thin dark brown outline around the whole symbol to stay
readable on dark wood, small white highlight; vivid saturated colors; extremely simple silhouette, readable when shrunk
to 20 pixels. No green anywhere in the symbols.

Symbol 1, left (pick up): an open hand in a brown leather glove with a short golden cuff, seen from the side, palm up
and fingers curled upward as if scooping something from the ground; just above the palm, a short thick golden arrow
pointing straight up, with two tiny golden sparkles beside it. Nothing in the hand: no orb, no coin, no object.

Symbol 2, right (plant the banner): a gloved fist in the same brown leather glove gripping a short wooden banner pole
and driving it down; the pole ends in a golden spike pushed into a small mound of earth, a small golden pennant at the
top of the pole, and a short thick golden arrow pointing straight down beside the pole, with two tiny golden sparkles.

Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

```bash
python3 scripts/slice-sheet.py <planche> src/assets/icons/ui ramasser planter
```

## Charte des petites icônes du jeu

Toutes les petites icônes d'interface (statistiques, partie, outils) suivent **un seul style**, celui des planches
« Statistiques » et « Planche B » : symbole seul sans fond ni cadre, peint en grosses facettes (2 ou 3 tons, facette
claire en haut à gauche, sombre en bas à droite), **fin contour brun foncé** pour rester lisible sur le bois sombre,
petit reflet blanc, couleurs vives, lisible à **20 px**. Matières récurrentes : **laiton et or** pour les outils,
**ivoire** pour les dés et parchemins, **acier** pour les armes. À chaque nouvelle planche, joindre la planche
Statistiques comme **référence de style**.

## Planche Outils (12 icônes — barre du haut en jeu) — fond vert

Remplace les tracés SVG de la barre d'outils (`src/components/ToolIcons.jsx`) : chaque fichier
`src/assets/icons/outils/<nom>.png` est pris dès qu'il existe. Aucune icône n'utilise de vert.

| Fichier | Rôle | Symbole |
|---|---|---|
| `settings` | Menu du jeu | roue dentée en laiton |
| `menu` | Réglages rapides | trois barres horizontales en laiton |
| `turnRight` | Tourner la vue (bouton de gauche) | flèche en laiton qui part en bas à droite, vire vers l'intérieur et monte à gauche |
| `turnLeft` | Tourner la vue (bouton de droite) | la même en miroir : part en bas à gauche, vire et monte à droite |
| `minus` | Dézoomer | loupe en laiton, signe moins |
| `plus` | Zoomer | loupe en laiton, signe plus |
| `xray` | Vue dégagée | œil ouvert à l'iris bleu pâle, translucide |
| `ranges` | Portées | cible à trois anneaux rouges et ivoire |
| `sound` | Son | cor de chasse en laiton avec ondes |
| `mute` | Son coupé | le même cor, barré d'une croix rouge |
| `journal` | Journal | livre relié de cuir rouge, fermoir doré |
| `exit` | Quitter | porte en bois cloutée, entrouverte |

```text
Icon sheet for a fantasy tactics video game: exactly twelve small game interface symbols arranged in a grid of 6 columns and 2 rows,
with very wide empty gaps, all the same size, each icon centered in its own cell, nothing touching or overlapping.
Each icon is one single bold symbol, no background shape, no frame, no circle, no badge, no text, no letters, no numbers.
Style: hand-painted game UI icon, chunky simplified shapes with large clean facets, 2 or 3 flat tones per material,
a light upper-left facet and a darker lower-right facet, a thin dark brown outline around the whole symbol to stay readable
on dark wood, small white highlight; vivid saturated colors; extremely simple silhouette, readable when shrunk to 20 pixels.
Same style as the attached stat icon sheet. No green anywhere in the icons.

Row 1, left to right:
1) a brass cogwheel with eight teeth and a dark round hole in the center (settings)
2) three thick horizontal brass bars stacked with even gaps, like a menu icon (quick settings menu)
3) a thick brass arrow that starts at the lower right, runs left along the bottom, then curves up and ends pointing straight up on the left side, like a road bending around a corner (turn the view, left button)
4) the mirror of icon 3: starts at the lower left, runs right, curves up and ends pointing straight up on the right side (turn the view, right button)
5) a brass magnifying glass with a pale blue lens showing a bold ivory minus sign (zoom out)
6) a brass magnifying glass with a pale blue lens showing a bold ivory plus sign (zoom in)

Row 2, left to right:
7) a wide open ivory eye with a pale blue iris, slightly translucent, with two small sparkles (see-through view)
8) a round target with three concentric rings, red and ivory, with a small arrow stuck in the center (ranges)
9) a curved brass hunting horn with two small sound waves coming out of its bell (sound on)
10) the same brass hunting horn with a bold red X beside its bell, no sound waves (sound off)
11) a thick closed book bound in red leather with a golden clasp and golden corners (game journal)
12) a heavy wooden door with iron studs, slightly open, warm light in the gap (leave the game)

Background: plain flat solid chroma green (#00FF00), no gradient, no shadow on the background.
```

Découpe (mode transparent) :

```bash
python3 scripts/slice-sheet.py <planche-outils> src/assets/icons/outils settings menu turnRight turnLeft minus plus xray ranges sound mute journal exit
```

## Ymir — Colosse de glace (1 icône, trait inné) <a id="ymir-colosse"></a>

Icône seule, même charte que les traits innés ci-dessus. À enregistrer sous `src/assets/icons/devian/ymir-sansCourse.png`.

```text
One single square game ability icon, alone on a pure black (#000000) background.

Icon style: modern flat vector game UI icon, a square with a solid rich colored background with a very subtle radial
lighter glow behind the symbol and a slight darker vignette at the edges; one single bold, simple, centered symbol with
a strong readable silhouette that clearly shows what the ability does; flat shapes with 2 or 3 tones and crisp edges;
light, bright symbol on a darker background; readable even when shrunk to 48 pixels; no text, no letters, no numbers,
no words. The background is a rich mid-tone color, never pure black. Thin gold frame.

Ymir – Colosse de glace (flaw: too heavy, he can never run): a huge heavy foot made of pale blue ice blocks planted
flat on the ground, cracks spreading in the ground under its weight, and a small running-figure symbol crossed out by
a red slash in the upper corner; dark slate background tinted deep red, with a thin gold frame.
```

---

## Planche de rattrapage : 7 icônes manquantes ou empruntées (une rangée) <a id="rattrapage-7"></a>

Tout ce qui manque encore ou qui emprunte l'icône d'autre chose, sur une seule planche. Joindre
[icones-style-scribs.png](references-icones/icones-style-scribs.png) (style des icônes 1 à 5) et
[armure-bonus.png](../src/assets/icons/states/armure-bonus.png), [aveuglement.png](../src/assets/icons/states/aveuglement.png)
et [invisible.png](../src/assets/icons/states/invisible.png) (style des tuiles d'état 6 et 7).

| N° | Icône | Aujourd'hui | Fichier |
|---|---|---|---|
| 1 | Merlo – Cadavre de bouteille | aucune (pictogramme générique) | `nain/merlo-5` |
| 2 | Duna – Volte-face | aucune | `gnome/duna-4` |
| 3 | Ymir – Colosse de glace (défaut) | aucune | `devian/ymir-sansCourse` |
| 4 | Félix – Pas compté (défaut) | emprunte le malus de mouvement | `necro/felix-sansCourse` |
| 5 | Étoiles (passif d'armée des Kosmo) | emprunte la 2e icône de Vega | `kosmo/etoiles` |
| 6 | État Débusqué | aucune (un œil en texte) | `states/debusque` |
| 7 | État +1 PV (Cadence de Komoh) | emprunte l'icône du soin | `states/pv-bonus` |

```text
Game icon sheet: exactly 7 square icons in a single row, read left to right, all the same size, perfectly aligned,
separated by wide pure black (#000000) gutters, nothing touching or overlapping. Image format: wide landscape 3:1,
the row centered, pure black above and below.

Icons 1 to 5 are ABILITY icons. Their style, identical for the five: modern flat vector game UI icon, a square with a
solid rich colored background (the color given for each icon) with a very subtle radial lighter glow behind the symbol
and a slight darker vignette at the edges; one single bold, simple, centered symbol with a strong readable silhouette
that clearly shows what the ability does; flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical
or burning parts; light, bright symbol on a darker background; readable even when shrunk to 48 pixels; no text, no
letters, no numbers, no words, no border except where a thin gold frame is asked. Backgrounds are rich mid-tone
colors, never pure black.

1) Merlo – Cadavre de bouteille (a dwarf throws an empty wine bottle at an enemy: it wounds and makes him bleed): an empty dark green glass wine bottle spinning through the air, thrown diagonally toward the upper right, its neck broken into sharp jagged shards, with three short white speed lines behind it and two bright red blood drops at the broken end; deep burgundy wine-red background.
2) Duna – Volte-face (an old gnome strikes in front of him and behind him in the same move): a double-bladed staff weapon, one steel blade at each end, held horizontally in the center of the icon, with two white curved slash arcs, one sweeping to the left and one sweeping to the right, like a mirror image; deep purple background.
3) Ymir – Colosse de glace (flaw: too heavy, he can never run): a huge heavy foot made of pale blue ice blocks planted flat on the ground, cracks spreading in the ground under its weight, and a small running-figure symbol crossed out by a red slash in the upper corner; dark slate background tinted deep red, with a thin gold frame.
4) Félix – Pas compté (flaw: a necromancer who can never run, because his procession of the dead would not follow): a slow funeral procession seen from the side, three small pale hooded ghostly figures walking in a line behind one bony foot in a ragged dark robe, and a small running-figure symbol crossed out by a red slash in the upper corner; dark grey-violet background tinted deep red, with a thin gold frame.
5) Étoiles (army passive of beings made of starry night: all the stars they place on the ground are linked by lines): three bright four-pointed white-gold stars placed in a triangle and joined by thin glowing pale blue lines, like a small constellation, over a few tiny distant dots of light; deep midnight blue background with a thin gold frame.

Icons 6 and 7 are STATUS icons, in a different style, matching the attached status icons exactly (same rendering, same
symbol thickness, same kind of background): a full square tile (no rounded corners, no frame, no border) filled with a
rich colored background that carries a subtle tone-on-tone ornamental pattern, slightly lighter at the center and
darker at the edges; one single bold, simple, centered symbol kept inside the central circle (70 % of the tile
width); flat shapes with 2 or 3 tones, crisp edges, thin dark outline around the symbol, small white highlight; light
bright symbol on the darker background; readable even when shrunk to 24 pixels; no text, no letters, no numbers, no
arrows, no plus or minus signs.

6) Débusqué (a hidden hero has just been exposed): the same hooded ghostly silhouette as the attached "invisible" icon, but caught and revealed: the left half of the figure is still a faint, pale, see-through outline, while the right half is solid and brightly lit, struck by a wide cone of warm white light coming down from the upper right; one wide-open startled eye shines inside the hood. Background: deep blood red, #8E1C1C at the center fading to #4A0D0D at the edges, with a faint tone-on-tone pattern of thin thorns and small falling chevrons.
7) Health bonus: a plump bright red heart, whole and glossy, with a soft golden-green glow rising from it and two small light sparkles beside it; it looks strengthened and full of life. Background: deep emerald green, #1E6B3C at the center fading to #0F3D22 at the edges, with a faint tone-on-tone pattern of small rising chevrons and tiny laurel leaves.
```

---

## Invocations de Félix : attaques de la goule et du Charnier (2 icônes) <a id="invocations-attaques"></a>

L'attaque des revenants garde la griffe (« Griffer »). La goule (« Baffer ») et le Charnier (« Étriper ») ont chacun
la leur. Joindre [invocation-attaque.png](../src/assets/icons/necro/invocation-attaque.png) comme **référence de
style** : même fond, même rendu, même vert fluo. Fichiers : `necro/invocation-attaque-goule` et
`necro/invocation-attaque-charnier` (le jeu les prend dès qu'ils existent ; d'ici là, la griffe reste affichée).

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/necro invocation-attaque-goule invocation-attaque-charnier
```

```text
Game ability icon sheet: exactly 2 square icons in a single row, left to right, the same size, perfectly aligned,
separated by a wide pure black (#000000) gutter, nothing touching or overlapping. Image format: landscape 2:1.

Both icons match the attached reference icon exactly: same rendering, same low-poly faceted flat shapes with 2 or 3
tones and crisp edges, same square with a dark blood-red background (deep maroon, slightly lighter at the center,
darker at the edges), same thin dark border, same single bright accent color: acid neon green (#7CFF3A) for the trace
left by the blow. One single bold, simple, centered symbol with a strong readable silhouette; readable even when
shrunk to 48 pixels; no text, no letters, no numbers, no words.

1) The ghoul's slap: one enormous open hand of pale blue-grey skin, seen from the back, with thick fingers ending in
   long yellowed claws and old ropes wound around the wrist, swinging sideways across the icon in a wide backhand
   slap; behind it, a broad curved sweep of acid neon green showing the arc of the swing, and a small neon green
   impact burst with three short shards at the end of the arc. A brutal slap, NOT a scratch: no parallel claw marks.
2) The Charnel's disemboweling blow: two huge heavy hands of pale blue-white skin crossed by thick black stitches,
   each wrist locked in a wide dark iron shackle, their heavy bone claws hooked into the middle of the icon and
   pulling apart in opposite directions, one toward the upper left, one toward the lower right; between them, a wide
   jagged tear, like torn cloth ripped open, filled with flat acid neon green. A tearing-apart gesture, NOT a scratch,
   NOT a punch; no blood, no organs.
```

---

## Dévians : Engelure, passif d'armée (1 icône) <a id="engelure"></a>

Passif d'armée des Dévians : l'ennemi qui inflige un critique à un Dévian perd 1 MOUV par critique, jusqu'à la fin
du tour de jeu. En attendant l'icône, le jeu affiche un flocon.

Joindre [icones-style-scribs.png](references-icones/icones-style-scribs.png) comme **référence de style**, et une
icône de Dévian, par exemple [ymir-1.png](../src/assets/icons/devian/ymir-1.png), pour les couleurs de la faction.

```bash
python3 scripts/slice-sheet.py --opaque <image> src/assets/icons/devian engelure
```

```text
One single square game ability icon, centered on a pure black (#000000) background, with a wide black margin all
around it. Image format: square 1:1.

Icon style: modern flat vector game UI icon, a square with a solid rich colored background with a very subtle radial
lighter glow behind the symbol and a slight darker vignette at the edges; one single bold, simple, centered symbol
with a strong readable silhouette; flat shapes with 2 or 3 tones and crisp edges; readable even when shrunk to 48
pixels; no text, no letters, no numbers, no words. A thin gold frame around the square. The background is a rich
mid-tone color, never pure black.

Engelure (frostbite: the enemy who lands a critical hit on a northern giant gets his legs frozen and moves less): a
dark leather boot seen from the side, walking toward the right, caught from the sole to the ankle in a block of pale
blue ice with sharp faceted spikes; three short white frost cracks spreading on the ground under it, and two small
white six-pointed snowflakes above the toe. Ice in pale icy blue and white with deeper blue shaded facets; deep
steel blue background.

No pink, no purple, no violet.
```

