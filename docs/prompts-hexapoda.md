# Faction Hexapoda : fiches des héros et prompts visuels

Insectes bushi : un essaim de guerriers japonisants (sumo, samouraï, ninja, onmyōji) qui colle à l'ennemi, lui retire
ses défenses, puis l'achève.
Couleur de faction : **ambre** (`#f59e0b`), sur des tons de terre : grès, argile, chitine laquée brun-noir, paille.
L'ambre reste un accent (résine, yeux, fil des lames) pour ne pas se confondre avec le jaune des Gnomes (`#eab308`)
ni avec le brun des Nains (`#a16207`).
Slug des fichiers : `hexapoda`.

Les illustrations d'inspiration fournies servent seulement à fixer **l'idée** de chaque héros (insecte, rôle, arme,
attitude). Elles sont signées par d'autres artistes : ne pas les joindre au générateur. Les descriptions ci-dessous
redessinent chaque personnage dans le style v4 et les codes de la faction, et se suffisent à elles-mêmes.

Chaque bloc est complet : le copier tel quel dans le générateur d'images. Les numéros des sections reprennent ceux
du document Nécro.

| # | Image | Fichier(s) | Joindre comme référence |
|---|---|---|---|
| 1 | Planche des 5 héros | `src/assets/heroes/hexapoda/{akito,shinzu,jindo,wagu,sono}-se.png` | une planche de héros déjà validée (ex. `scribs`) pour le style |
| 2 | Planches de poses (3 × 5, puis 2 × 5) | `src/assets/heroes/hexapoda/poses/` | les 5 images de l'étape 1 |
| 5 | Emblème de faction | `src/assets/factions/emblems/hexapoda.png` | un emblème existant (ex. `devian.png`) |
| 6 | Décor de faction (portrait) | `src/assets/factions/hexapoda.webp` | un décor existant (ex. `devian.webp`) |
| 7 | Icônes des compétences (21) | `src/assets/icons/hexapoda/…` | la planche d'icônes des Scribs |
| 8.1 | Planche de tuiles de l'arène | `src/assets/tiles/hexapoda/…` | le décor de l'étape 6 |
| 8.2 | Tuile animée de l'arène | `src/assets/tiles/hexapoda/anim-resine.png` | la planche de l'étape 8.1 |
| 8.3 | Plateau peint | `src/assets/tiles/hexapoda/plateau.png` | le gabarit `docs/gabarits/plateau-hexapoda.png` (à générer) |
| 8.4 | Vue opposée du plateau (facultatif) | `src/assets/tiles/hexapoda/plateau-180.png` | le gabarit `-180` et le plateau de face |
| 8.5 | Socle « hôtel à insectes » | `src/assets/tiles/hexapoda/socle.png` | la planche de l'étape 8.1 |

**Reste à écrire** : les effets au sol des compétences (facultatifs), une fois les héros générés.

---

## Fiches des cinq héros

En **gras** : ce qui a été fixé à l'origine. Le reste a été proposé puis validé en bloc.
Rappel du barème d'éveil : passif ou 1–2 PE = rang I, 3 PE = rang II, 4–5 PE = rang III.

| | Akito | Shinzu | Jindo | Wagu | Sono |
|---|---|---|---|---|---|
| Insecte | scarabée lucane | mouche | mante religieuse | cloporte | papillon de nuit |
| Rôle | Tank | Guerrière | Assassin | Soutien (ninja) | Mage |
| PV | **15** | **15** | **12** | **15** | **10** |
| ARMURE | **10** | **0** | **0** | **5** | **0** |
| ATT | **3** | **5** | **6** | 4 | 0 |
| DEF | **4** | **2** | **2** | 3 | **2** |
| MOUV | 2 (**lent**) | 4 (**moyen**) | 6 (**rapide**) | 7 (**très rapide**) | 4 |
| CAC (allonge) | 2 | 2 | 1 | 2 | 1 |
| DIST | 0 | 0 | 0 | 0 | 7 |
| SORT | 0 | 0 | 0 | 0 | 6 |
| PE | 4 | 4 | 3 | 4 | 5 |

### Akito, le scarabée sumo (Tank)

Un bouclier sur pattes : il encaisse, tient la ligne, et ses pinces font mal quand il s'y met.

| # | Compétence | Coût | Effet |
|---|---|---|---|
| 1 | Mandibules | Passif | **Sur un coup critique lors de son attaque, la cible reçoit automatiquement saignement.** |
| 2 | Rempart | 2 PE | **Il désigne un allié : la prochaine attaque visant cet allié est redirigée sur Akito. L'allié peut être n'importe où sur le plateau.** |
| 3 | Étau | 3 PE | **Il attaque avec le double de ses dés d'attaque** (6D ATT) durant ce tour. |
| 4 | Yorikiri | 4 PE | Poussée de sumo : repousse un ennemi au contact de 3 pouces, **-2 PV** et **immobilisation**. |

### Shinzu, la mouche guerrière (Guerrière)

Impossible de s'en débarrasser : elle colle à sa cible et englue tout ce qui l'entoure.

| # | Compétence | Coût | Effet |
|---|---|---|---|
| 1 | Pattes collantes | Passif | **Quand un ennemi à son contact s'en éloigne, quel que soit le type de déplacement (mouvement, compétence, attaque qui déplace), le jeu demande au joueur si Shinzu le suit. Si oui, elle se replace gratuitement à son contact. Ne marche qu'une fois par tour.** |
| 2 | Vol stationnaire | 2 PE | **+2 MOUV**, et elle traverse héros et obstacles durant ce tour. |
| 3 | Toujours dans les pattes | 3 PE | **Rang II. Tous les ennemis autour d'elle sur 2 pouces subissent -3 MOUV et -1 PE.** |
| 4 | Sasumata | 4 PE | Elle cloue un ennemi au contact avec sa fourche : attaque à **+1D ATT**, et **immobilisation** si elle touche. |

### Jindo, la mante assassine (Assassin)

Agile et sournoise : elle tourne autour du combat et vient finir les blessés.

| # | Compétence | Coût | Effet |
|---|---|---|---|
| 1 | Pas feutré | Passif | Après une attaque, elle peut se déplacer de 2 pouces gratuitement, sans subir de riposte. |
| 2 | Moulinet | 2 PE | Ses deux katanas tournoient : **+1D ATT** durant ce tour. |
| 3 | Embuscade | 3 PE | Elle bondit au contact d'un ennemi à 4 pouces ou moins et gagne **+2 DMG** sur un dé réussi. |
| 4 | Plein cœur | 5 PE | **Rang III. Un ennemi au contact à qui il reste 4 PV ou moins est mis KO automatiquement.** |

### Wagu, le cloporte ninja (Soutien)

Précision chirurgicale : il ouvre la garde adverse ou renforce celle d'un allié.

| # | Compétence | Coût | Effet |
|---|---|---|---|
| 1 | En boule | Passif | Il se roule en boule : il ignore les malus de déplacement. |
| 2 | Précision chirurgicale | **1 PE** | **Sur 3+ au dé. Sur un ennemi : il perd 1D DEF (1 fois par partie et par héros ennemi). Sur un allié : il gagne 1D DEF** (même limite, 1 fois par partie et par allié). L'effet dure jusqu'à la fin de la partie. |
| 3 | Fumigène | 3 PE | **Aveuglement** à un ennemi au contact, puis Wagu se déplace de 3 pouces gratuitement. |
| 4 | Nodachi | 4 PE | Son grand sabre balaie une ligne de 1 × 3 cases devant lui : une attaque contre chaque ennemi touché. |

### Sono, le papillon de nuit (Mage)

Fragile et sans corps à corps, mais la plus grosse magie à longue distance de la faction.

| # | Compétence | Coût | Effet |
|---|---|---|---|
| 1 | Poudre d'écailles | Passif | Quand un ennemi le blesse au corps à corps, 1D6 : sur 4+, cet ennemi reçoit **aveuglement**. |
| 2 | Lanterne | 2 PE | **+2 DIST** et **+1D SORT** durant ce tour. |
| 3 | Poussière dorée | 3 PE | Un ennemi à portée : **-2 PV** et **aveuglement**. |
| 4 | Danse de la lune | 5 PE | Zone 3 × 3 à portée : **-3 PV** et **épuisement** aux ennemis touchés. |

### Passif d'armée (sur le modèle du Voile nécrotique)

**Essaim** : quand deux Hexapoda sont au contact du même ennemi, chacun gagne **+1D ATT** contre lui.

---

## 1. Planche des cinq héros (style v4 « low-poly vectoriel »)

De gauche à droite : **Akito**, **Shinzu**, **Jindo**, **Wagu**, **Sono**. Joindre une planche de héros déjà validée
en précisant « use the attached image only as a reference for the art style, not for the characters ».

Découpe :

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/hexapoda akito-se shinzu-se jindo-se wagu-se sono-se
```

```text
Character lineup sheet for a fantasy tactics video game: exactly five full-body characters of the Hexapoda faction,
standing side by side in a single row, evenly spaced with wide empty gaps between them so that nothing touches or overlaps,
same scale and same ground line, each character entirely visible from head to feet, nothing cropped,
every character in a 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.
Image format: wide landscape with a 16:9 aspect ratio.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from large angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard straight edges;
no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left, planes facing left are lighter;
exaggerated chunky cartoon proportions, simple bold readable silhouettes with few large shapes;
fur, bristles and cloth drawn as jagged triangular shards; eyes as bright flat shapes;
muted slightly desaturated earthy palette, plus one small saturated accent per character.

Faction look (Hexapoda, insect warriors with a feudal Japanese look): each one is an upright humanoid insect whose
chitin shell is shaped like lacquered samurai armor plates, dark brown-black lacquer with terracotta and clay-ochre
plates; sandstone-beige and rust cloth (hakama trousers, sashes), pale straw rope and straw sandals; two antennae on
every head. Amber (#f59e0b) is the faction accent and the only saturated color shared by the five: amber eyes, small
amber resin beads on the armor, a thin amber line along the edge of every blade. Amber resin is drawn as solid flat
shapes, never as a blurry glow. No bright blue, no bright green and no bright red dominating a costume.

From left to right:
1) Akito, the sumo stag beetle, the biggest and widest of the five, a huge round heavy body: a massive domed shell of
   dark brown-black lacquer plates over his back and shoulders, a broad clay-ochre belly plate split by one vertical
   seam; a small head sunk between the shoulders with two small round amber eyes and two enormous curved toothed
   mandibles rising above it like the crest of a samurai helmet; a thick pale straw rope belt tied in a big knot at
   the front, with three white zigzag paper strips hanging from it; two huge arms ending in heavy hooked pincer
   gauntlets, held low and open in a sumo crouch; four short sturdy legs planted wide; two short tan wing tips showing
   behind the shoulders; a few amber resin studs on the shoulder plates.
2) Shinzu, the fly warrior, female, tall and slender with long thin legs: a small round head with two very large
   round faceted amber eyes, two short antennae, a dark lacquer half-mask covering the lower face, a few long dark
   bristles tied back like a ponytail; a fitted dark lacquer cuirass with terracotta trim over a sand-colored wrap;
   wide puffed rust-brown hakama trousers gathered below the knees, thin bare dark insect shins and two-toed feet in
   straw sandals; four long narrow wings hanging down her back like a split cape, drawn as flat pale amber-tan shapes
   with two or three darker veins; four arms: the upper pair rests a long forked polearm across her shoulders (a
   Japanese sasumata, a dark wooden shaft ending in a wide U-shaped fork), with a small web of flat amber resin
   strands stretched between the two prongs; the smaller lower pair of arms rests on her sash; a small clay flask at
   the hip.
3) Jindo, the praying mantis assassin, female, tall, lean and angular, standing in a low wide sword stance: a small
   triangular head with two large slanted amber eyes and two long thin antennae swept back; a body the color of a dry
   leaf (tan, olive-brown and umber facets), a narrow chest plate of dark lacquer with a short string of amber beads
   at the collar; long spiked mantis forearms, each gripping a katana, one blade raised behind her head and the other
   held low in front, pale steel blades with a thin amber edge line; a wide pleated dark plum-brown hakama, a rust
   sash holding two empty dark scabbards and a small gourd; two slim leaf-shaped wing covers hanging from her
   shoulders like a short open jacket; straw sandals on thin clawed feet.
4) Wagu, the woodlouse ninja, a coiled creature with no human legs and no feet at all: his upper body rises upright like
   a short armored torso, and from the waist down his body becomes a long segmented woodlouse abdomen that lies on
   the ground and curls around him like a thick coiled tail, made of overlapping curved shell bands of slate
   grey-brown with clay-ochre edges, like the lamellar plates of a samurai cuirass, ending in two short pointed tail
   spikes; under that long body, a dense row of many short pointed insect legs touches the ground on each side
   (no feet, no sandals). About a dozen thin dark insect arms, six pairs stacked down the front of his torso, each
   arm wrapped in dark cloth bands: the top pair holds a huge nodachi sword raised above his head, its blade longer
   than his whole body, wide dark steel with a thin amber edge line and a long hilt wrapped in dark cord; the other
   arms hold a kunai, a small round smoke bomb, a throwing star, a coil of rope, or are folded and ready. The top
   shell band forms a hood over his head; a dark cloth ninja mask hides the face and leaves only two small amber dot
   eyes; a short tuft of pale straw-colored bristles tied in a topknot, two short antennae; a rust sash across the
   torso with three small throwing knives.
5) Sono, the night moth mage, frail and hunched under his wings: two very large wings draped around him like a heavy
   cloak that reaches the ground, golden ochre and deep umber in broad bands, with a row of small round rust-orange
   eye spots along the lower hem; a thick collar of dark brown fur drawn as triangular shards; a small pale bone-white
   face with two large round grey-amber eyes and two long feathery antennae spread out sideways; a plump body with
   wide bands of gold and dark brown showing between the wings; thin dark arms: one hand holds a tall thin crooked
   wooden staff whose hooked top carries a small round paper lantern with a flat amber light, the other hand is raised
   holding a narrow paper talisman between two fingers; thin legs and small feet barely showing under the wings.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

Si les détails se perdent à cinq sur une image, générer en deux fois : supprimer les paragraphes 4 et 5 (planche
Akito, Shinzu, Jindo), puis refaire avec les paragraphes 4 et 5 seuls en joignant la première planche, et adapter le
nombre de personnages (« exactly three » / « exactly two ») ainsi que la commande de découpe.

Les ailes de Shinzu et de Sono sont demandées en **aplats opaques** : une aile translucide disparaît au détourage.
Si le rose-brun du hakama de Jindo est mangé par le fond magenta, demander « dark umber hakama ».

Tailles en jeu : Akito est le colosse, Shinzu et Jindo sont grandes et fines, Wagu et Sono plus petits. Si la faction
sort trop grande ou trop petite à côté des autres, régler `FACTION_SCALE.hexapoda` dans `src/components/sprites.js`.

---

## 1 bis. Refonte de Wagu (seul)

Le premier Wagu ressemblait trop à un humain en armure. Le nouveau est un vrai cloporte : **pas de jambes ni de
pieds**, un long corps segmenté enroulé au sol sur une rangée de petites pattes, et **une douzaine de bras**.
Générer d'abord son image seule, puis sa ligne de poses (section 2.2, en joignant la nouvelle `wagu-se.png`).

Joindre : la planche des cinq héros comme **référence de style** (« use the attached lineup only as a reference for
the art style, not for the character ») et, si besoin, l'illustration d'inspiration comme **référence d'anatomie
seulement** (« use the second attached image only as a reference for the anatomy: a segmented serpentine lower body
on many short legs and many arms; do not copy its colors, its style or its character »).

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/hexapoda wagu-se
```

Après la découpe, remettre l'entrée de Wagu dans `src/assets/heroes/hexapoda/sizes.json` à
`"wagu-se": { "h": 860, "sheet": "hexapoda-poses" }` : le script y écrit la hauteur et le nom de sa propre image, et
Wagu prendrait alors la taille d'Akito en jeu.

Puis ses poses seules : reprendre le prompt de la section 2.2 en ne gardant que la ligne de Wagu (« one character,
five poses, a single row », format 4:1, joindre la nouvelle `wagu-se.png`), et découper avec
`python3 scripts/pose-sheet.py --sans-rose <planche> hexapoda wagu`.

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible,
nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.
Image format: square 1:1.

Art style, to follow exactly (same as the attached lineup): flat 2D vector illustration in a low-poly faceted style,
every form built from large angular polygonal facets like geometric papercraft; no outlines, no line art; each
material painted with only 2 or 3 flat tones separated by hard straight edges; no gradients, no texture, no glow
halos; soft light from the upper left; chunky cartoon proportions, a bold readable silhouette; muted earthy palette
with amber (#f59e0b) as the only saturated accent: amber eyes, small amber beads, a thin amber line on every blade.

Wagu, the woodlouse ninja, a coiled creature with no human legs and no feet at all: his upper body rises upright like
a short armored torso, and from the waist down his body becomes a long segmented woodlouse abdomen that lies on
the ground and curls around him like a thick coiled tail, made of overlapping curved shell bands of slate
grey-brown with clay-ochre edges, like the lamellar plates of a samurai cuirass, ending in two short pointed tail
spikes; under that long body, a dense row of many short pointed insect legs touches the ground on each side
(no feet, no sandals). About a dozen thin dark insect arms, six pairs stacked down the front of his torso, each
arm wrapped in dark cloth bands: the top pair holds a huge nodachi sword raised above his head, its blade longer
than his whole body, wide dark steel with a thin amber edge line and a long hilt wrapped in dark cord; the other
arms hold a kunai, a small round smoke bomb, a throwing star, a coil of rope, or are folded and ready. The top
shell band forms a hood over his head; a dark cloth ninja mask hides the face and leaves only two small amber dot
eyes; a short tuft of pale straw-colored bristles tied in a topknot, two short antennae; a rust sash across the
torso with three small throwing knives.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no signature, no watermark, no frame.
```

---

## 2. Planches de poses d'animation (5 héros × 5 poses, en deux planches)

Deux planches, aux formats déjà éprouvés (3 × 5 puis 2 × 5). Joindre à chaque fois **les images de l'étape 1** des
héros concernés. Akito frappe de ses pinces, Shinzu de sa fourche, Jindo de ses deux katanas, Wagu de son nodachi,
Sono lance ses sorts avec son bâton-lanterne.

### 2.1 Akito, Shinzu, Jindo

Joindre `hexapoda/akito-se.png`, `hexapoda/shinzu-se.png`, `hexapoda/jindo-se.png`.

```bash
python3 scripts/pose-sheet.py <planche> hexapoda akito shinzu jindo
```

```text
Animation pose sheet for a fantasy tactics video game: three characters, five poses each, 15 figures in total.
Use the three attached images as the exact character references: Akito (huge round sumo stag beetle with two big
toothed mandibles, a straw rope belt and heavy pincer gauntlets), Shinzu (tall slender fly warrior with big round
amber eyes, four arms, long narrow wings and a forked polearm) and Jindo (lean praying mantis with a triangular head,
spiked forearms and two katanas).

Layout: a strict grid of 3 rows and 5 columns. Image format: landscape with a 3:2 aspect ratio, not a wide banner.
Top row = Akito, middle row = Shinzu, bottom row = Jindo. Each row shows the same character five times. The five
columns are the same five poses for every row, from left to right: 1) idle, 2) attack wind-up, 3) attack release,
4) hurt, 5) knocked out.

TOP ROW, Akito: the domed dark lacquer shell, the clay-ochre belly plate, the two big toothed mandibles above the small
head, the thick straw rope belt with its white zigzag paper strips, the two heavy pincer gauntlets, the four short legs.
1) Idle: exactly the pose of his reference image, a low sumo crouch, pincers held low and open.
2) Pincer wind-up: one leg lifted high to the side like a sumo stomp, both pincers pulled back wide open on each side
   of the body, the head lowered, mandibles pointing toward the bottom-right.
3) Pincer release: the lifted foot slammed down, a heavy step toward the bottom-right, both pincers thrust forward and
   snapping shut in front of him at arm's length, the body leaning forward.
4) Hurt: rocking backward toward the upper-left on his rear legs, the belly plate pushed up, both pincers raised in
   front of the face, the head turned aside.
5) Knocked out: fallen on his back, the round shell on the ground, belly up, the four legs and two arms folded limply
   in the air, the mandibles resting on the ground, the paper strips lying flat.

MIDDLE ROW, Shinzu: the small round head with two very large amber eyes and the dark half-mask, the dark cuirass, the
puffed rust-brown hakama, the thin insect shins, the four long narrow pale amber-tan wings, four arms, the forked
polearm with its small web of amber resin strands between the two prongs.
1) Idle: exactly the pose of her reference image, the polearm resting across her shoulders.
2) Thrust wind-up: a deep stance with the weight on the back leg, the polearm gripped in the two upper hands and pulled
   back along her side, the fork pointing toward the bottom-right, the wings lifted and spread.
3) Thrust release: a long lunge toward the bottom-right, the polearm thrust out at full arm's length, the open fork
   leading, the lower arms swept back, the wings streaming behind her.
4) Hurt: knocked backward toward the upper-left, the head snapped to the side, the polearm held in one hand with its
   butt on the ground, the three other arms flung out, the wings crumpled.
5) Knocked out: lying on her side on the ground, the legs folded, the four arms limp, the wings spread flat under her,
   the polearm lying flat beside her.

BOTTOM ROW, Jindo: the triangular head with two slanted amber eyes and two long antennae, the dry-leaf tan and
olive-brown body, the dark chest plate with its amber beads, the spiked forearms each holding a katana with a thin
amber edge line, the wide pleated dark hakama, the rust sash with two scabbards and a gourd, the leaf-shaped wing covers.
1) Idle: exactly the pose of her reference image, one katana raised behind her head, the other held low in front.
2) Double strike wind-up: both katanas raised high above her head, the blades crossed and pointing upward, the body
   stretched tall on her toes, the hakama flaring.
3) Double strike release: dropped into a deep lunge toward the bottom-right, both katanas driven forward and down
   together, the two points side by side at arm's length, the antennae swept back.
4) Hurt: thrown backward toward the upper-left, the head snapped to the side, one katana held low and trailing, the
   other arm raised in front of the chest, one foot off the ground.
5) Knocked out: collapsed face down on the ground, the long limbs folded at sharp angles, the two katanas lying flat
   and crossed beside her, the amber eyes dull.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing removed,
and no item borrowed from another row. Same art style as the references: flat 2D vector illustration in a low-poly
faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture,
soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure touches
or overlaps another figure, and nothing crosses into another row or column: not a mandible, a pincer, the polearm, a
wing, a katana or an antenna. Within a row, all five poses are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. The three characters do not need to share the same scale: size each one so that its
standing poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing cropped by
the edges of the image.

Same camera for all 15 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only what is
part of the characters: the amber eyes, the amber resin beads, the amber resin web of the polearm, the thin amber edge
of the blades.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### 2.2 Wagu, Sono

Joindre `hexapoda/wagu-se.png` et `hexapoda/sono-se.png`.

```bash
python3 scripts/pose-sheet.py <planche> hexapoda wagu sono
```

```text
Animation pose sheet for a fantasy tactics video game: two characters, five poses each, 10 figures in total.
Use the two attached images as the exact character references: Wagu (compact hunched woodlouse ninja covered in
overlapping shell bands, with a cloth mask and a huge nodachi sword) and Sono (frail night moth mage wrapped in big
gold and umber wings, with a fur collar and a crooked staff carrying a paper lantern).

Layout: a strict grid of 2 rows and 5 columns. Image format: landscape with a 2:1 aspect ratio.
Top row = Wagu, bottom row = Sono. Each row shows the same character five times. The five columns are the same five
poses for every row, from left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.

TOP ROW, Wagu: no human legs and no feet, a long segmented woodlouse body of slate grey-brown shell bands coiled on
the ground under his upright torso, the dense row of short pointed insect legs under it, about a dozen thin
cloth-wrapped arms down the front of his torso, the hood-like top shell band, the dark cloth mask with two small amber
dot eyes, the pale straw topknot, the huge nodachi with its thin amber edge line held by the top pair of arms, the
three small knives on the rust sash.
1) Idle: exactly the pose of his reference image, the nodachi raised above his head, the long body coiled.
2) Slash wind-up: the torso twisted away from the bottom-right, the nodachi drawn far back behind him by the top pair
   of arms, the blade horizontal, all the other arms spread out, the long body coiled tight like a spring.
3) Slash release: the long body uncoiled and lunging toward the bottom-right, the nodachi swept across at full arm's
   length, the blade pointing toward the bottom-right, the other arms flung forward.
4) Hurt: the torso folding down over the coiled body, the shell bands closing over him, knocked backward toward the
   upper-left, the arms pulled in, the nodachi point dragging on the ground.
5) Knocked out: the whole body rolled into a tight banded ball lying on the ground, only the shell bands, a few arm
   tips and the topknot showing, the nodachi lying flat beside him.

BOTTOM ROW, Sono: the two very large golden ochre and umber wings draped like a cloak with their row of rust-orange
eye spots, the dark brown fur collar, the small bone-white face with two large round grey-amber eyes and two feathery
antennae, the banded gold and dark brown body, the crooked staff with its small round paper lantern, the paper talisman.
1) Idle: exactly the pose of his reference image, the staff upright, the talisman raised between two fingers.
2) Spell wind-up: the wings opened wide on both sides, the staff lifted high with the lantern above his head, the
   talisman hand pulled back to his chest, the body leaning back away from the bottom-right.
3) Spell release: leaning forward toward the bottom-right, the staff thrust out with the lantern pointing toward the
   bottom-right, the talisman hand flung forward with the fingers open, the wings swept back.
4) Hurt: thrown backward toward the upper-left, the wings wrapped tight around him, the head turned aside, the staff
   tilted and held loosely, the antennae drooping.
5) Knocked out: lying on his back on the ground, the wings spread flat under him like a blanket, the thin arms limp,
   the staff lying flat beside him, the lantern dark, the talisman on the ground.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing removed,
and no item borrowed from the other row. Same art style as the references: flat 2D vector illustration in a low-poly
faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture,
soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure touches
or overlaps another figure, and nothing crosses into another row or column: not the nodachi, the tail, a wing, an
antenna or the staff. Within a row, all five poses are drawn at exactly the same scale and rest on the same invisible
horizontal ground line. The two characters do not need to share the same scale: size each one so that its standing
poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing cropped by the edges
of the image.

Same camera for all 10 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no spells, no sparks, no magic bolts, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only what is
part of the characters: the amber eyes, the thin amber edge of the nodachi, the flat amber light of the lantern.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

---

## 5. Emblème de faction

Même style que les emblèmes existants (objet-symbole en cristal facetté, sans cadre). Joindre un emblème existant
(par ex. `src/assets/factions/emblems/devian.png`) comme référence de style.

```bash
python3 scripts/slice-sheet.py <image> src/assets/factions/emblems hexapoda
```

```text
A single faction emblem for a fantasy tactics video game, centered, with a wide empty margin all around.
The emblem is one stylized symbol object made of glossy faceted crystal and lacquer, hand-painted game art style:
bold readable silhouette, large clean facets with soft painted shading inside each facet, bright light edges and a soft
inner glow, subtle white highlights on the upper facets, light coming from the upper left; vivid saturated colors.

Hexapoda: a samurai helmet seen from the front, carved from dark brown-black faceted lacquer crystal, with two tall
curved toothed stag beetle mandibles of bright amber crystal rising from its brow as the crest; on the forehead, a
small hexagonal honeycomb cell of glowing amber; two short terracotta neck guard plates flaring at the sides; a thin
pale straw rope knotted under the helmet.

No frame, no border, no circle behind it, no base, no text, no letters, no labels, no signature, no watermark.
Readable even when shrunk to 32 pixels.
Background: plain flat solid magenta (#FF00FF), no gradient, no shadow on the background.
```

---

## 6. Décor de faction (écran de sélection, initiative, fiche)

Une illustration **en portrait (9:16)**, comme les décors des autres factions : un paysage sans personnage, au
premier plan sombre, avec une grande lumière au centre. Joindre un décor existant (par ex.
`src/assets/factions/devian.webp`) comme référence de style. Enregistrer en `src/assets/factions/hexapoda.webp`
(ou `.jpg` / `.png`) : le jeu le prend tout seul.

```text
Vertical 9:16 background illustration for a fantasy tactics video game, in exactly the same style as the reference
image: digital painting built from large angular faceted shapes, crisp edges, strong light and shadow, atmospheric
depth, cinematic composition.
Scene: the ruins of an ancient sandstone fortress city in a desert canyon, taken over by a giant insect hive. Tall
broken sandstone obelisks and columns carved with beetle and hexagon motifs; the canyon walls are pierced with
hundreds of honeycomb cells and round tunnel mouths, some sealed with amber resin; curved tiled roofs of a ruined
pagoda and a tall wooden gate with two posts and a double lintel half buried in the dunes; thick drips and frozen
falls of amber resin hanging from the cliffs; pale silk cocoons clustered under the arches; stone lanterns with small
amber lights along a sand-covered stairway; in the centre, the low evening sun shines through the great gate and
floods the canyon with warm amber light, dust drifting in the air; at the bottom, a path of cracked sandstone slabs
leads toward the light, with a tiny lone silhouette for scale.
Palette: sandstone beige and warm clay, terracotta, deep umber and dark brown shadows, glowing amber and honey gold
light, a few touches of pale straw.
No characters in the foreground, no creatures, no text, no signature, no watermark, no frame.
```

---

## 7. Icônes des compétences (21 icônes)

Même gabarit que `docs/prompts-icones.md` : joindre la planche d'icônes des Scribs comme **référence de style**.
Les passifs (dont le passif d'armée) ont le fond ardoise et le fin cadre doré.

Fichiers : `akito-1 … akito-4`, `shinzu-1 … shinzu-4`, `jindo-1 … jindo-4`, `wagu-1 … wagu-4`, `sono-1 … sono-4`,
puis le passif d'armée `akito-essaim`, à copier pour les quatre autres héros. Le nom `essaim` est à aligner sur la
clé du trait dans le code, comme `voileNecrotique` chez les Nécro.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/hexapoda akito-1 akito-2 akito-3 akito-4 shinzu-1 shinzu-2 shinzu-3 shinzu-4 jindo-1 jindo-2 jindo-3 jindo-4 wagu-1 wagu-2 wagu-3 wagu-4 sono-1 sono-2 sono-3 sono-4 akito-essaim
for h in shinzu jindo wagu sono; do cp src/assets/icons/hexapoda/akito-essaim.png src/assets/icons/hexapoda/$h-essaim.png; done
```

```text
Game ability icon sheet: exactly 21 square icons arranged in a grid of 5 columns, read left to right and top to bottom,
all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

1) Akito – Mandibules (passive: a critical hit makes the target bleed): two big toothed stag beetle mandibles closing on a single red blood drop; charcoal slate background with a thin gold frame.
2) Akito – Rempart (the next attack on a chosen ally is redirected to him): a domed dark beetle shell standing like a shield in front of a small figure silhouette, an arrow bending away from the figure into the shell; deep indigo background.
3) Akito – Étau (attacks with twice his dice): two heavy pincers clamping shut on two small six-sided dice; deep crimson background.
4) Akito – Yorikiri (sumo push: shoves an enemy back, damage and immobilization): a thick straw rope ring seen from above with a big open palm pushing a small silhouette out of it; burnt orange background.
5) Shinzu – Pattes collantes (passive: follows an enemy that moves away): a fly foot stuck to a boot print by stretched strands of amber resin; charcoal slate background with a thin gold frame.
6) Shinzu – Vol stationnaire (extra movement, flies over heroes and obstacles): two narrow insect wings spread above a curved arrow jumping over a small rock; teal background.
7) Shinzu – Toujours dans les pattes (enemies around her lose movement and energy): a fly circling a pair of legs tangled in a spiral line; deep indigo background.
8) Shinzu – Sasumata (pins an enemy in place): a wide U-shaped fork pinning a small silhouette to the ground, amber resin strands between the prongs; deep crimson background.
9) Jindo – Pas feutré (passive: free step after attacking): a clawed mantis foot in a straw sandal stepping silently, a small curved arrow leading away; charcoal slate background with a thin gold frame.
10) Jindo – Moulinet (her two katanas spin, one more attack die): two katanas spinning in a full circle like a pinwheel; deep crimson background.
11) Jindo – Embuscade (leaps onto a distant enemy, bonus damage): a mantis silhouette leaping down with both spiked forearms raised, a tall arc behind it; olive green background.
12) Jindo – Plein cœur (executes an enemy with 4 life points or less): two katanas crossing through a cracked heart; deep crimson background.
13) Wagu – En boule (passive: ignores movement penalties): a woodlouse rolled into a banded ball rolling over a broken chain; charcoal slate background with a thin gold frame.
14) Wagu – Précision chirurgicale (removes a defense die from an enemy or gives one to an ally): a thin blade point splitting a small shield exactly in two, a small six-sided die beside it; teal background.
15) Wagu – Fumigène (blinds an enemy, then slips away): a round smoke bomb bursting into a cloud with a closed eye in it; dark violet background.
16) Wagu – Nodachi (sweeps a line of three squares): a very long curved sword sweeping across three small squares in a row; deep crimson background.
17) Sono – Poudre d'écailles (passive: may blind an enemy who hits him): a moth wing shedding a puff of golden dust over a closed eye; charcoal slate background with a thin gold frame.
18) Sono – Lanterne (more range and one more spell die): a round paper lantern with a bright amber light and long rays reaching far; teal background.
19) Sono – Poussière dorée (area spell: damage and blindness): a square cloud of golden dust falling on the ground with a few small sparkles; dark violet background.
20) Sono – Danse de la lune (big area spell: damage and exhaustion): a moth silhouette with open wings in front of a large full moon, rings of golden dust around it; deep indigo background.
21) Hexapoda faction passive – Essaim (two Hexapoda on the same enemy both hit harder): three small insect silhouettes closing in on one target from three sides inside an amber hexagon; charcoal slate background with a thin gold frame.
```

---

## 8. Arène : la Ruche d'ambre (`hexapoda`)

Des ruines de grès ensablées, colonisées par la ruche. Sous le plateau, le socle est un **hôtel à insectes**.

Tracé : déploiement **ruche** (propre à cette arène), une **ruche** (2 × 2 cases) dans deux coins opposés, un
**cocon** dans les deux autres coins, quatre **obélisques** brisés en carré autour du centre, soit 14 cases
bloquantes. Deux **bases de drapeau**, chacune contre son camp : bleue en (0,9), rouge en (11,2). Tuile animée : **résine** qui bouillonne dans une
alvéole du sol (6 cases, dont deux au centre).
Ambiance à dessiner par le jeu : grains de sable et poussière d'ambre qui dérivent.

À ajouter à la fin de `ARENAS` dans `src/engine/maps.js` :

```js
  // Ruche d'ambre (14) : une ruche dans deux coins opposés (4 cases chacune), un cocon dans les deux autres,
  // quatre obélisques brisés en carré autour du centre. Bases de drapeau au pied des ruches.
  {
    ...arena('hexapoda', "Ruche d'ambre", 'Hexapoda', 'ruche',
      [[0, 0, 'cocon'], [3, 8, 'obelisque'], [3, 3, 'obelisque']],
      [[0, 10, 'ruche', 2], [10, 0, 'ruche', 2]]),
    bases: [{ x: 0, y: 9, team: 'A' }, { x: 11, y: 2, team: 'B' }],
  },
```

Et dans `src/data/plateaux.json` :

```json
  "hexapoda": {
    "anims": {
      "anim-resine": [[6, 11], [5, 0], [2, 6], [9, 5], [6, 6], [5, 5]]
    }
  }
```

Le déploiement `ruche` est à ajouter dans `DEPLOYMENTS` (même fichier) : c'est le « bord » sans la case (0,9), où se
trouve une base de drapeau.

```js
  ruche: both(plan(
    '.....',
    '.....',
    '.....',
    '###..',
    '###..',
    '##...',
    '##...',
    '##...',
    '##...',
    '.###.',
    '..##.',
    '.....',
  )),
```

Aucun élément bloquant ne tombe sur une case de départ. Il restera à décrire l'habillage dans
`src/ui/arenaThemes.js`.

Pour essayer l'arène une fois ajoutée : `http://localhost:5173/?arene=hexapoda`.

### 8.1 Planche de tuiles

Joindre le décor de faction (étape 6) comme référence de style et de couleurs.

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/hexapoda floor-1 floor-2 floor-3 cocon obelisque ruche decor-mue decor-lanterne
```

```text
Isometric game asset sheet for a fantasy tactics board game, in exactly the same style, palette and mood as the
reference background image: stylized illustration built from faceted shapes with crisp edges, chunky readable shapes,
gentle highlights, soft light from the upper left; consistent scale and camera angle.
Palette: sandstone beige, warm clay and terracotta, deep umber shadows, pale straw, glowing amber resin.
Image format: landscape with a 3:2 aspect ratio. All assets are separate, evenly spaced in a clean grid with generous
empty space between them, nothing overlapping.

Row 1, three floor tiles, each a thin square slab in true 2:1 isometric projection (the top face is a diamond exactly
twice as wide as it is tall; the two front side faces show a thin edge, about one tenth of the tile width), all three
exactly the same size and orientation so they tile seamlessly together:
1) cracked sandstone flagstones with sand filling the joints and a worn carved hexagon in the middle,
2) packed sand with a small patch of sealed honeycomb cells showing through, one cell filled with amber resin,
3) plain smooth wind-swept sand over worn stone.

Row 2, 3 obstacles, each standing on an area the size of one floor tile unless stated otherwise, same
isometric angle, with no floor tile under them:
4) a tall pale silk cocoon bound with straw rope, stuck to the ground by a foot of amber resin, about one and a half
   tiles tall,
5) a broken sandstone obelisk carved with a beetle and hexagon motifs, its top snapped off and lying at its foot,
   amber resin dripping down one side, about two tiles tall,
6) a large hive mound of clay and sandstone, covered in honeycomb cells, some sealed with amber resin, with a small
   curved tiled roof and a straw rope around its top; this one is drawn twice as wide as the others (its base covers
   a square of 2 by 2 tiles) and about three tiles tall.

Row 3, 2 small ground decorations, each much smaller than a floor tile:
7) an empty shed insect shell, pale and split open along the back, lying on the sand,
8) a small squat stone lantern with a tiny amber light.

On a plain flat solid magenta (#FF00FF) background, no ground plane around the assets, no cast shadows on the background,
no text, no labels, no numbers, no signature, no watermark, no frame.
```

### 8.2 Tuile animée : la résine

Joindre la planche de l'étape 8.1.

```bash
python3 scripts/fx-sheet.py --tuiles hexapoda <planche> 5 anim-resine
```

```text
Animation sprite sheet for a fantasy tactics board game: 1 small animated ground detail, five animation frames each, in
exactly the same style and palette as the reference asset sheet: faceted shapes with crisp edges, chunky readable
shapes, gentle highlights, soft light from the upper left.

Layout: a strict grid of 1 row and 5 columns of equal cells. Image format: landscape. The five columns are the five
steps of the same animation, from left to right; it plays in a loop, so frame 5 leads back into frame 1.

Camera: the same 3/4 view from above as an isometric game board. The detail lies on flat ground and is small, about
half as wide as a floor tile; a round shape on the ground is drawn as a flat ellipse twice as wide as it is tall. The
detail is drawn at exactly the same place, the same size and the same angle in the five cells: only what is described
changes from one frame to the next. Do not draw any floor tile under it.

A small hexagonal honeycomb cell set flat in the sand, rimmed with pale clay and filled with thick amber resin:
1) The resin surface flat and calm, one small light facet on it.
2) A small bubble swelling in the middle of the resin.
3) The bubble at its biggest, a tall rounded dome of amber.
4) The bubble burst: a small ring of resin and three tiny amber droplets in the air just above the cell.
5) The droplets fallen back, a faint ripple left on the surface.

Opaque shapes with clean edges: no soft glow, no halo, no blur, no transparency. No character, no scenery, no cast
shadow. Wide empty gaps between the cells; nothing touches or crosses into another cell.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

### 8.3 Plateau peint d'un seul tenant

L'arène est un **grand hexagone** (une alvéole de ruche) qui contient le quadrillage carré : les zones entre la
grille et le bord de l'hexagone sont du décor non jouable. Cela demande l'option `--hexagone` des deux scripts.

Gabarit : `docs/gabarits/plateau-hexapoda.png` (`node scripts/plateau-gabarit.mjs --hexagone hexapoda`, avec le tracé
ci-dessus) · légende : **bleu** = cocons, **vert** = obélisques, **blanc** = ruches (2 × 2), **orange** = résine
animée, **brun-rouge** = dessus de l'hexagone hors quadrillage. Les bases de drapeau ne sont pas peintes : le jeu
les posera comme des décors, pour qu'elles tombent toujours pile sur leur case.

Joindre **deux images, dans cet ordre** : 1) le gabarit, qui donne la géométrie ; 2) le premier plateau généré
(l'hexagonal), qui donne le look à conserver. Sa forme et l'emplacement de ses motifs ne sont pas repris.

```bash
python3 scripts/plateau-sheet.py --coins=625,104,126,389,1127,386 <image> hexapoda
```

Le générateur redessine le contour de l'hexagone à sa façon : la grille se cale donc sur le **carré de sable** peint,
avec `--coins=xh,yh,xg,yg,xd,yd` (coins haut, gauche et droit du sable, en pixels sur l'image d'origine). Les valeurs
ci-dessus sont celles du plateau retenu (1254 × 1254) ; à remesurer si l'image change. Vérifier en jeu que les
plateformes peintes tombent bien sous les deux ruches.

```text
Two images are attached. The FIRST one is a template: use it as an exact layout guide. The SECOND one is a style
reference only: keep exactly its materials, colors, lighting and level of detail (the rippled golden sand, the
sandstone block border carved with hexagons, the amber resin drips, the wooden insect hotel underneath with its straw
rope, white paper strips and paper lantern), but ignore its outline, its camera angle and where its details are placed.
Repaint the template as a finished game board, keeping the template's geometry exactly — same image size, same position and outline of the board, same isometric angle (the template grid only shows
where things go: do not paint it), same thickness edge and the same overall shape of the mass below. Keep the pure
magenta (#FF00FF) background everywhere outside the board and the mass below, flat and untouched, with no shadow, glow,
dust or sparks on it.

Subject: a floating island arena, the sand-covered courtyard of an ancient sandstone ruin taken over by an insect hive,
seen from above at the template's isometric angle.
The flat top surface is one continuous natural ground: NO tiles, NO flagstones, NO bricks, NO square pattern and NO grid
lines at all (the game draws its own grid on top). It is packed pale sand and worn sandstone, rippled by the wind in
places, with a few patches of sealed honeycomb cells showing through, small drops of hardened amber resin, bits of
straw and a few pale shed insect shells half buried. The whole top must stay flat and clearly walkable, evenly lit,
with no tall objects, nothing standing up, no characters on it.

Colored cells of the template are instructions, not colors to keep:
- blue cells: plain sand with a low flat ring of hardened amber resin (a cocoon will be added on top later);
- green cells: plain sand with a low flat square sandstone base, cracked (an obelisk will be added later);
- each group of four white cells: one single low, flat clay platform covering exactly those four cells, with a honeycomb pattern pressed into it, flush with the ground (a hive mound will stand on it); there are two such groups;
- orange cells: a small hexagonal honeycomb cell set flat in the sand, filled with amber resin, centered in the cell;
- grey checker cells: plain ground (the checker only shows where the cells are; do not paint it);
- the brown-red area all around the grid, up to the edge of the hexagon: this is NOT part of the playing field. Paint
  it as a different, clearly non-walkable ground: a floor of large honeycomb cells, most of them sealed with clay, some
  filled with amber resin, with sand drifting over it, a few low broken sandstone blocks and small resin puddles; it
  stays low and flat. The sand of the playing field ends in a clean straight line exactly where the grid ends, so the
  square playing field reads clearly inside the hexagon. The sand field is exactly as large as the template's grid:
  its four corners are the four corners of the grid, it is never drawn smaller, and the brown-red area is never
  wider than on the template. A colored cell on the edge or in a corner of the grid keeps its detail on that exact
  cell, inside the sand field.
No color of the template must remain visible.

All along the outer rim of the hexagon, and only there (never on the grid cells), runs a low wall of sandstone blocks
carved with hexagons; its outline can be slightly jagged and crenellated, with a few blocks missing or pushed out,
as long as it stays on the template's hexagonal outline. Sand and amber resin spill over it in places.
Below it, instead of rock, the mass is a giant insect hotel like the wooden ones built in parks and gardens, shaped as
an inverted wedge that tapers to a point: a frame of weathered wooden planks divided into many compartments, each
packed with a different filling seen end-on: bundles of hollow bamboo canes, round logs drilled with small holes,
stacked pine cones, bricks pierced with holes, rolls of bark, tight bundles of straw and twigs; a few compartments
sealed with clay or amber resin, thick drips of amber resin hanging from the lowest planks, a small straw rope with
white zigzag paper strips, one small paper lantern with an amber light hanging on a cord, a few loose bamboo canes and
wood chips floating around it.

Style: high quality stylized 3D game art like a polished tactics game, low-poly sculpted look with crisp edges,
warm evening sunlight from the upper left and an amber glow from the resin, soft shadows, readable at small size,
no text, no letters, no grid overlay, no frame, no characters.
```

### 8.4 Vue opposée (facultatif)

Gabarit : `docs/gabarits/plateau-hexapoda-180.png` (`node scripts/plateau-gabarit.mjs --180 --hexagone hexapoda`). Joindre **ce
gabarit** puis **le plateau de face** validé (`src/assets/tiles/hexapoda/plateau.png`), dans cet ordre, et coller le
bloc ci-dessous **suivi de la partie « Subject » du prompt 8.3** (de « Subject: » jusqu'à la fin, sans son premier
paragraphe) :

```bash
python3 scripts/plateau-sheet.py --180 --hexagone <image> hexapoda
```

```text
Two images are attached. The FIRST one is a template: use it as an exact layout guide, keeping its geometry exactly —
same image size, same position and outline of the board, same isometric angle (the template grid only shows where
things go: do not paint it), same thickness edge and the same overall shape of the mass below. Keep the pure magenta
(#FF00FF) background everywhere outside the board and the mass below, flat and untouched.
The SECOND image is the SAME floating island arena seen from the front: you are now painting it from the opposite
corner (the camera walked around to the other side). The template gives where each marked cell is from this new point
of view. Keep exactly the same materials, colors, ground texture and style as the second image, so both views clearly
show the same place; light still comes from the upper left of the image.
The two side faces of the thickness and the insect hotel below are the two OTHER sides of the island (not visible on
the second image): paint them in the same style, with new but matching details (other compartments of bamboo canes,
drilled logs, pine cones, pierced bricks, bark and straw, amber resin drips, a straw rope with white paper strips).
```

### 8.5 Socle « hôtel à insectes » (mode tuiles)

Le dessous du plateau quand l'arène est assemblée en dalles. Joindre la planche de tuiles (étape 8.1) comme
référence de style et de couleurs. Le bord du haut doit rester **un V bien droit**.

```bash
python3 scripts/socle-sheet.py <image> hexapoda
```

```text
Game asset for a fantasy tactics board game, in exactly the same style and palette as the reference asset sheet:
stylized illustration built from faceted shapes with crisp edges, chunky readable shapes, gentle highlights, soft
light from the upper left.

Subject: the underside of a floating island, seen from the front in 3/4 view, as if a square game board had been cut
out of the ground and lifted into the air. Only the underside is drawn, nothing on top.
Shape: the top edge is a wide, perfectly straight, shallow V running the full width of the image: a straight line
from the top-left corner down to the bottom of the V at the exact horizontal centre, then a straight line up to the
top-right corner; each side descends with a 1 to 2 slope (it drops one unit for every two units across, about 26.5
degrees). Below this edge the mass forms two big faces, the left face lit, the right face in shadow, meeting at the
central ridge under the bottom of the V. The mass tapers down into an irregular point, about as deep as 60 % of the
image width below the V, with a few smaller hanging pieces.
Theme: a giant insect hotel, like the wooden ones built in parks and gardens. Instead of rock, both faces are a frame
of weathered wooden planks divided into many compartments of different sizes, each packed with a different filling
seen end-on: bundles of hollow bamboo canes, round logs drilled with small holes, stacked pine cones, bricks pierced
with holes, rolls of bark, tight bundles of straw and twigs. Just under the V edge, a thin band of sandstone blocks
and spilling sand. A few compartments are sealed with clay or with amber resin; thick drips of amber resin hang from
the lowest planks; a straw rope with white zigzag paper strips, one small paper lantern with an amber light on a cord;
a few loose bamboo canes, wood chips and resin drops floating below the point.
Palette: weathered wood browns, sandstone beige, pale straw and bamboo, terracotta brick, glowing amber resin.

Image format: landscape with a 4:3 aspect ratio, the mass filling the whole width, its V edge touching the left and
right borders. On a plain flat solid magenta (#FF00FF) background, no ground, no sky, no cast shadow, no text, no
labels, no signature, no watermark, no frame.
```

## 9. Insecti-cycle : illustrations de la fenêtre de fin de tour (5 crans + la roue)

Dans la fenêtre de fin de tour, le joueur Hexapoda voit le cran du tour suivant et, une fois par partie, peut
**reculer** ou **avancer** la roue d'un cran : chaque choix montre l'illustration du cran visé et son effet. La roue
illustre l'en-tête du bloc. Fichiers : `src/assets/tiles/hexapoda/insecti-<cran>.webp` (fond retiré),
`insecti-roue.webp`.

### Prompt : planche des 5 crans (une rangée)

```text
Illustration sheet for a fantasy tactics video game: exactly 5 separate illustrations in one single horizontal row,
read left to right, all the same size, separated by wide gaps, nothing touching or overlapping. Image format: wide
landscape 5:1. Each illustration is a small centered scene seen slightly from above, the whole subject visible,
nothing cropped. Hand-painted fantasy game art, the same style as the game's heroes: large clean shapes, warm amber,
gold and dark brown chitin, soft glows, readable at a small size. Plain flat magenta (#FF00FF) background behind
everything, no shadow on the ground, no text, no frame, no character, no letters or numbers.

1) Couvée (the egg): a clutch of five pale, glossy, slightly translucent insect eggs nestled together in a little
   nest of amber wax, a faint protective golden glow wrapped around the clutch like a dome.
2) Voracité (the larva): a fat, segmented, cream-and-amber larva rearing up with its jagged mandibles wide open,
   lunging forward hungrily, a few crumbs of wax flying from its jaws.
3) Mue (the chrysalis): a jade-green chrysalis hanging from a twig, split open down its back, the old dry brown husk
   peeling off and falling away in flakes, small dark stains and drops falling with it, a clean bright green light
   shining from inside.
4) Envol (the adult): a slender amber insect taking off, four large translucent veined wings spread wide and blurred
   by motion, two curved wind streaks under it, a little dust kicked up below.
5) Essaimage (the swarm): a dense, dark swarm of dozens of small amber-winged insects spiralling together into a
   single tight point, a bright golden star-shaped spark bursting at the tip of the spiral.
```

### Prompt : la roue (en-tête)

```text
A single illustration for a fantasy tactics video game: a round wheel carved from dark amber resin and honeycomb wax,
seen straight from the front, divided into five equal segments by thin gold ribs. Each segment holds one small carved
emblem, clockwise from the top: a cluster of eggs, a curled larva, a chrysalis, a pair of insect wings, a swarm of tiny
dots spiralling to a point. A small glowing amber arrow-shaped pointer sits on the rim at the top. The centre of the
wheel is a single hexagonal honey cell glowing softly. Centered, the whole wheel visible, nothing cropped.
Hand-painted fantasy game art, the same style as the game's heroes: large clean shapes, amber, gold and dark brown,
readable at a small size. Plain flat magenta (#FF00FF) background, no shadow, no text, no frame, no character.
```

Découpe :

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/hexapoda insecti-couvee insecti-voracite insecti-mue insecti-envol insecti-essaimage
```

### Prompt : la roue et son pointeur (planche de 2, remplace `insecti-roue`)

La roue tourne dans le jeu : elle ne doit porter aucun pointeur. Le pointeur, fixe, est une pièce à part posée
au-dessus d'elle (`insecti-pointeur`). Joindre l'ancienne roue comme référence de style.

```text
Game asset sheet for a fantasy tactics video game: exactly 2 separate objects side by side on one wide landscape
image (2:1), the left one large, the right one small, separated by a wide empty gap, nothing touching or overlapping.
Match the attached reference wheel exactly (same rendering, same materials, same colors, same five emblems).

1) Left, large: the same round wheel carved from dark amber resin and honeycomb wax, seen perfectly straight from the
front, a perfect circle, centered in its half of the image. Five equal segments separated by thin gold ribs. Each
segment holds one small carved emblem, clockwise from the top: a cluster of eggs, a curled larva, a chrysalis, a pair
of insect wings, a swarm of tiny dots spiralling to a point; the egg segment is centred exactly at the top. The centre
is a single hexagonal honey cell glowing softly. The rim is a smooth even ring of amber with a few small honey drips
spread evenly all around it. IMPORTANT: no pointer, no arrow, no gem, no marker and nothing sticking out anywhere on
the rim, especially not at the top: the wheel must look the same all the way round so it can spin.
2) Right, small: the fixed pointer that sits above the wheel: a pointed amber-and-gold marker shaped like a short
downward arrow or a faceted gem with a sharp tip pointing straight down, a thin gold frame, a soft warm glow, about
one fifth of the wheel's width.

Hand-painted fantasy game art, the same style as the game's heroes: large clean shapes, amber, gold and dark brown,
readable at a small size. Plain flat magenta (#FF00FF) background, no shadow, no text, no frame, no character.
```

Découpe : `insecti-roue` (la roue) et `insecti-pointeur` (le pointeur), fond retiré, dans `src/assets/tiles/hexapoda/`.

## 10. Redesign de Sono, Jindo et Shinzu (17 décembre)

Trois héros à refaire **un par un**, en gardant le style de la planche et les codes de la faction. Pour chacun,
joindre son image actuelle (`src/assets/heroes/hexapoda/<nom>-se.png`) et une image d'un héros que l'on ne touche pas
(`akito-se.png`) pour tenir le style. Fichier attendu : le même nom, qui remplace l'ancien.

Après validation d'un héros, **ses poses sont à refaire** avec la nouvelle image en référence (section 2 : `prep`,
`strike`, `hurt`, `ko`, et les planches de marche, de course et de sélection si elles existent), sinon le héros
change d'apparence quand il agit.

Le bloc de style est commun aux trois prompts : il est répété dans chacun pour pouvoir les copier tels quels.

### 10.1 Sono : même personnage, plus de détails

```text
Redesign of the attached character (first reference image): keep exactly the same character, the same pose, the same
silhouette, the same proportions and the same colors, and add more detail and finish. Second reference image: another
character of the same game, for the art style only.
One single full-body character, entirely visible from the tips of the antennae to the feet, nothing cropped,
3/4 view seen from slightly above, body and face turned toward the bottom-right of the image. Square image, 1:1.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard
straight edges; no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left; exaggerated chunky cartoon proportions; fur and cloth drawn as jagged triangular shards;
muted earthy palette with amber (#f59e0b) as the only saturated accent.

The character: Sono, the night moth mage, an upright humanoid moth with a feudal Japanese onmyoji look, frail and
slightly hunched under two very large wings worn like a heavy cloak that reaches the ground.
What stays: the golden ochre and deep umber wing-cloak with round eye spots, the thick dark brown fur collar, the
small pale bone-white face with two large round amber eyes, the two long feathery antennae, the string of amber beads,
the tall crooked wooden staff with a round paper lantern, the paper talisman held up in the other hand, the straw
sandals.
What is added, all in flat facets:
- wings: a real moth pattern instead of plain bands. Each wing has one large eye spot made of three concentric rings
  (umber, rust-orange, pale cream centre) and two smaller ones near the hem, a scalloped lower edge cut in pointed
  lobes, a thin cream border line, and a few darker vein facets fanning out from the shoulder; the inner side of the
  cloak is a darker plum-brown so that the body reads clearly in front of it;
- antennae: wider, like two comb-shaped feathers with clearly separated barbs, amber fading to rust at the tips;
- fur collar: three layered rows of shards, the top row lighter, with a few pale cream tufts;
- face: a small dark lacquer mark on the forehead, like a painted moon crescent;
- robe: a layered onmyoji robe under the wings, sandstone-beige over rust, with a wide amber-edged sash tied in a
  flat knot, a row of three paper talismans tucked in the sash, and wide sleeves ending in pointed cuffs;
- staff: gnarled wood with two knots and a wrapped cord grip, a short tassel under the lantern; the lantern is a
  ribbed paper lantern with a dark top and bottom cap and one small painted moth symbol, its light a flat amber shape;
- a small pouch of wing scales hanging at the hip, and a few flat amber scale flakes drifting near the lantern
  (four or five small diamond shapes, no glow).

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line, no cast shadow, no contact
shadow, no scenery, no text, no label, no signature, no watermark, no frame.
```

### 10.2 Jindo : verte comme une mante religieuse, ailes refaites

Le vert reste **éteint** (feuille, sauge, olive) pour ne pas jurer avec l'ambre de la faction ; c'est la seule
Hexapoda verte, ce qui la distingue aussi d'un coup d'œil. Les ailes actuelles sont abîmées (bords crénelés, pixels
roses) : elles sont redessinées en formes nettes et opaques.

```text
Redesign of the attached character (first reference image): same character, same pose, same proportions and same
outfit, with two changes: her body becomes green like a real praying mantis, and her wings are redrawn cleanly.
Second reference image: another character of the same game, for the art style only.
One single full-body character, entirely visible from the tips of the antennae to the feet and to the tips of both
blades, nothing cropped, 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.
Square image, 1:1.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard
straight edges; no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left; exaggerated chunky cartoon proportions; muted earthy palette.

The character: Jindo, the praying mantis assassin, female, tall, lean and angular, in a low wide sword stance, an
upright humanoid mantis with a feudal Japanese look.
What stays: the small triangular head with two large slanted amber eyes and two long thin antennae swept back; the
two katanas, one raised behind her head and one held low in front, pale steel blades with a thin amber edge line; the
string of amber beads at the collar; the pale straw rope belt with a small amber gourd; the wide pleated dark
umber-brown hakama; the straw sandals.
What changes:
- body color: head, neck, arms, spiked forearms, chest and legs are mantis green, in three flat tones: a light sage
  green (#9bb86a) on the lit facets, a leaf green (#5f8f3e) as the mid tone, a deep olive (#33521f) in the shadows.
  A muted natural green, never neon, never emerald. The belly and the inside of the forearms are a paler yellow-green;
- forearms: clear mantis raptorial arms, each with a row of five or six short dark spikes along the inner edge;
- chest: a narrow dark lacquer chest plate with a thin amber trim, so that the green does not cover everything;
- wings, fully redrawn: two long leaf-shaped wing covers hanging from the shoulders down to the knees like an open
  haori jacket, plus the tips of two thinner hind wings showing below them. Wing covers in leaf green with one pale
  midrib and four or five straight side veins drawn as lighter facets, a slightly darker olive border, pointed tips.
  Hind wings in flat pale cream-green. Every wing is an opaque flat shape with clean straight edges: no transparency,
  no ragged or frayed edge, no stray pixels, no pink, no magenta, no speckles;
- two empty dark scabbards crossed at the back of the belt.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line, no cast shadow, no contact
shadow, no scenery, no text, no label, no signature, no watermark, no frame.
```

Si le vert de ses ailes est mangé au détourage, ce n'est pas le fond (magenta) : vérifier plutôt qu'aucun reflet rose
n'est resté sur les bords, et redemander « flat opaque wings, hard clean edges ».

### 10.3 Shinzu : une mouche obèse, et un nouveau sasumata

Elle passe de grande et fine à **ronde et lourde** : sa silhouette ne ressemblera plus à l'actuelle, les poses sont
donc toutes à refaire. Elle reste une guerrière qui colle à l'ennemi (« Pattes collantes », « Toujours dans les
pattes ») : massive, mais plantée et menaçante, pas comique. Sa taille en jeu (`sprites.js`) sera à revoir une fois
l'image installée.

```text
New design of the attached character (first reference image): the same fly warrior, with the same colors, the same
outfit pieces and the same weapon type, but her body is now very fat and heavy, and her polearm is redesigned.
Second reference image: another character of the same game, for the art style only.
One single full-body character, entirely visible from the tips of the antennae to the feet and to both ends of the
polearm, nothing cropped, 3/4 view seen from slightly above, body and face turned toward the bottom-right of the
image. Square image, 1:1.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard
straight edges; no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left; exaggerated chunky cartoon proportions; muted earthy palette with amber (#f59e0b) as
the only saturated accent.

The character: Shinzu, the fly warrior, female, an upright humanoid housefly with a feudal Japanese look, built like
a heavyweight: an enormous round belly and a huge round rear abdomen, a thick short neck, wide sloping shoulders,
thick upper arms and thick thighs, standing firmly with her feet wide apart. A powerful, intimidating bruiser, not a
clown.
- head: small compared with the body, sunk between the shoulders, with two very large round faceted amber eyes that
  take up most of the face, two short antennae, a dark lacquer half-mask over the lower face, and a tuft of long dark
  bristles tied up in a topknot;
- body: dark brown-black chitin; the big belly is a rounded dome of clay-ochre plates with three dark horizontal
  bands, like a fly's striped abdomen, bulging over the belt; short stiff dark bristles drawn as triangular shards on
  the shoulders and along the sides of the belly;
- outfit: a small dark lacquer cuirass with terracotta trim that looks too small for her and only covers the chest;
  a sand-colored wrap with short sleeves; a thick pale straw rope belt tied in a big knot under the belly, with a
  round amber resin gourd hanging from it; wide puffed rust-brown hakama trousers gathered below the knees; cloth
  wraps on the shins; straw sandals on wide two-toed feet;
- wings: four small wings, clearly too small for such a body, spread a little behind her shoulders. Flat opaque pale
  amber-tan shapes with two or three darker veins and clean straight edges: no transparency, no pink, no ragged edge;
- arms: four arms. The thick upper pair holds the polearm upright beside her, its butt planted on the ground, taller
  than she is. The smaller lower pair rests on her belly, hands on the belt;
- weapon, redesigned: a sasumata, a Japanese man-catcher polearm. A thick dark lacquered wooden shaft with three
  amber-edged metal collars and a pointed iron butt cap; near the top, a sleeve of dark iron studded with short
  spikes; the head is a wide U-shaped iron fork, as wide as her shoulders, each prong thick, curving outward and
  ending in a small backward-pointing barb, with a row of short teeth on the inside of the U. A sheet of amber resin
  stretches between the two prongs like a sticky web, drawn as five or six flat amber strands with small drops, no
  glow. A short rust cloth tassel hangs under the fork.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line, no cast shadow, no contact
shadow, no scenery, no text, no label, no signature, no watermark, no frame.
```

### 10.4 Akito : une ceinture noire à la place de la corde

Joindre `src/assets/heroes/hexapoda/akito-se.png` seul. La ceinture du modèle fourni porte des étiquettes et une
broderie de marque : on en garde l'idée (ceinture de judo noire, broderie dorée sur un pan) avec des signes inventés.
Ses poses seront à refaire ensuite, comme pour les trois autres.

```text
Edit of the attached character: keep everything exactly as it is (same character, same pose, same silhouette, same
proportions, same colors, same art style, same framing), and change one thing only: his belt.
Remove the thick pale straw rope belt, its big knot and the white zigzag paper strips. In its place he wears a wide
black martial arts belt, the kind worn in judo: a flat, stiff, thick cotton band wrapped twice around his huge
belly, as wide as his hand, tied at the front in a flat square knot, with the two ends hanging down in front of his
legs, one a little longer than the other, each end cut straight.
The belt is deep black with a slightly lighter charcoal facet on the lit side and a few parallel stitching lines
drawn as thin darker facets along its length. One hanging end carries a vertical column of four small gold-amber
(#f59e0b) embroidered marks, simple invented angular signs that look like brush strokes, not real writing and not
readable; near the tip of the other end, one small plain amber square patch. No brand label, no logo, no real letters
or characters anywhere.
The belt sits where the rope was, bulging slightly under the belly plate, and it does not hide the pincers.

Art style, unchanged: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per
material separated by hard straight edges, no gradients, no texture, no glow, soft light from the upper left.
One single full-body character, entirely visible, nothing cropped, square image, 1:1.
Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line, no cast shadow, no contact
shadow, no scenery, no text, no label, no signature, no watermark, no frame.
```

### 10.5 Planche de poses de Sono, Jindo et Shinzu (3 × 5)

Joindre les trois nouvelles images : `hexapoda/sono-se.png`, `hexapoda/jindo-se.png`, `hexapoda/shinzu-se.png`.
Tant que cette planche n'est pas installée, le plateau montre encore les anciens dessins (les poses), alors que les
portraits et la fiche du héros montrent déjà les nouveaux.

```bash
python3 scripts/pose-sheet.py <planche> hexapoda sono jindo shinzu
```

```text
Animation pose sheet for a fantasy tactics video game: three characters, five poses each, 15 figures in total.
Use the three attached images as the exact character references: Sono (night moth mage wrapped in a large golden
ochre wing-cloak with eye spots, a fur collar, two feathery antennae, a crooked staff with a paper lantern), Jindo
(lean green praying mantis with a triangular head, spiked forearms, two katanas, leaf-shaped green wing covers and a
wide dark brown hakama) and Shinzu (very fat fly warrior with big round amber eyes, a striped ochre belly, four arms,
four small wings, puffed rust-red trousers and a tall forked polearm).

Layout: a strict grid of 3 rows and 5 columns. Image format: landscape with a 3:2 aspect ratio, not a wide banner.
Top row = Sono, middle row = Jindo, bottom row = Shinzu. Each row shows the same character five times. The five
columns are the same five poses for every row, from left to right: 1) idle, 2) attack wind-up, 3) attack release,
4) hurt, 5) knocked out.

TOP ROW, Sono: the wing-cloak with its large three-ring eye spots and scalloped cream-edged hem, the layered fur
collar, the pale bone-white face with a small dark crescent on the forehead and two round amber eyes, the two
comb-shaped feathery antennae, the amber bead necklace, the layered robe with an amber sash, three paper talismans
and a small pouch, the gnarled crooked staff carrying a ribbed paper lantern with a moth symbol and an amber tassel.
1) Idle: exactly the pose of his reference image, the staff upright in one hand, a paper talisman held up in the
   other.
2) Spell wind-up: the staff pulled back and raised over his shoulder, the lantern swinging behind him, the free hand
   held in front of his face with the talisman between two fingers, the wing-cloak lifting and opening a little, the
   antennae raised.
3) Spell release: a step toward the bottom-right, the staff thrust forward at arm's length with the lantern leading,
   the wing-cloak fully spread open on both sides like two great wings, the talisman hand flung forward, open.
4) Hurt: knocked backward toward the upper-left, the body curled in, the wing-cloak wrapped tight around him, the
   head turned aside, the antennae drooping, the staff tilted and held in one hand.
5) Knocked out: lying on his back on the ground, the wing-cloak spread flat under him like an open moth, arms limp,
   the staff lying beside him with the lantern on the ground, the antennae flat.

MIDDLE ROW, Jindo: the green triangular head with two slanted amber eyes and two long thin antennae, the three-tone
mantis green body, the dark chest plate with amber trim and its amber beads, the spiked green forearms each holding
a katana with a thin amber edge line, the straw rope belt with an amber gourd, the two dark scabbards behind the
belt, the wide pleated dark brown hakama, the green leaf-shaped wing covers with pale veins, the straw sandals.
1) Idle: exactly the pose of her reference image, one katana raised behind her head, the other held low in front.
2) Double strike wind-up: both katanas raised high above her head, the blades crossed and pointing upward, the body
   stretched tall on her toes, the hakama flaring, the wing covers lifted.
3) Double strike release: dropped into a deep lunge toward the bottom-right, both katanas driven forward and down
   together, the two points side by side at arm's length, the antennae swept back.
4) Hurt: thrown backward toward the upper-left, the head snapped to the side, one katana held low and trailing, the
   other arm raised in front of the chest, one foot off the ground.
5) Knocked out: collapsed face down on the ground, the long limbs folded at sharp angles, the wing covers spread
   flat, the two katanas lying flat and crossed beside her, the amber eyes dull.

BOTTOM ROW, Shinzu: the small head with two very large round amber eyes, the dark half-mask and the dark topknot of
bristles, the amber bead necklace, the small dark cuirass with red trim, the huge round ochre belly with dark bands,
the bristles on the shoulders and sides, the thick straw rope belt with its amber gourd, the puffed rust-red
trousers, the wrapped shins and straw sandals, the four small pale amber-tan wings, four arms, and the polearm: a
dark shaft with amber collars, a spiked iron sleeve, a red tassel, a wide U-shaped iron fork with barbed tips and
inner teeth, and a web of amber resin strands between the prongs.
1) Idle: exactly the pose of her reference image, the polearm upright beside her with its butt on the ground, the
   two lower hands on her belly.
2) Thrust wind-up: a wide low stance with the weight on the back leg, the belly swung back, the polearm gripped in
   the two upper hands and pulled back along her side, the fork pointing toward the bottom-right, the small wings
   lifted and spread.
3) Thrust release: a heavy stamping step toward the bottom-right, the whole body leaning in behind the weapon, the
   polearm thrust out at full arm's length with the open fork leading, the two lower arms swept back.
4) Hurt: rocking backward toward the upper-left on her heels, the belly pushed up, the head turned aside, the
   polearm held in one hand with its butt on the ground, the three other arms flung out, the wings crumpled.
5) Knocked out: fallen flat on her back, the big round belly up, the four arms and two legs limp and spread, the
   wings flattened under her, the polearm lying flat beside her.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing removed,
and no item borrowed from another row. Jindo stays green and Shinzu stays very fat in every pose. Same art style as
the references: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left. Every wing is a flat
opaque shape with clean edges, never transparent.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure touches
or overlaps another figure, and nothing crosses into another row or column: not the staff, the lantern, the
wing-cloak, a katana, an antenna, a wing or the polearm. Within a row, all five poses are drawn at exactly the same
scale and rest on the same invisible horizontal ground line. The three characters do not need to share the same
scale: size each one so that its standing poses fill most of the height of its row. Every figure entirely visible,
with a margin, nothing cropped by the edges of the image.

Same camera for all 15 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols, no drifting scale flakes (effects are added later by the game
engine). Keep only what is part of the characters: the amber eyes, the amber beads, the flat amber light of the
lantern, the amber resin web of the polearm, the thin amber edge of the blades.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

Si les détails se perdent à quinze figures, générer une planche par héros (1 × 5) : garder un seul paragraphe de
rangée, remplacer « three characters… 15 figures » par « one character, five poses, 5 figures », « 3 rows » par
« 1 row », et lancer `pose-sheet.py` avec un seul nom.

### 10.6 Animations de compétences à refaire ensuite

Elles montrent encore l'ancien dessin (5 images chacune, dans `src/assets/heroes/hexapoda/skills/`). Reprendre leur
prompt d'origine en joignant la nouvelle image du héros :

- Sono : Poudre d'écailles, Lanterne, Poussière dorée, Danse de la lune, Pluie d'écailles ;
- Jindo : Moulinet, Plein cœur ;
- Shinzu : Sasumata, Vol stationnaire (avec ce corps, elle décolle lourdement, portée par quatre petites ailes).

Les animations de sélection sont dans `docs/prompts-animations-selection.md` (Shinzu l. 1884, Jindo l. 1923,
Sono l. 2000) : même principe, nouvelle image en référence.

## 11. Planches de compétences de Sono, Jindo et Shinzu redessinés

Elles remplacent les animations de `src/assets/heroes/hexapoda/skills/`, qui montrent encore les anciens dessins.
Un héros par planche, une compétence par rangée, cinq images par compétence. Chaque bloc est complet.

### 11.1 Sono, planche A (3 rangées)

Joindre `src/assets/heroes/hexapoda/sono-se.png`.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> hexapoda "sono:Poudre d'écailles" "sono:Lanterne" "sono:Poussière dorée"
```

```text
Skill animation sheet for a fantasy tactics video game: one character, 3 skills, one skill per row, five frames per
skill, 15 figures in total. Use the attached image as the exact character reference for every row.

Sono is a night moth mage: a large golden ochre wing-cloak with three-ring eye spots and a scalloped cream-edged hem, a
layered fur collar, a pale bone-white face with a dark crescent on the forehead and two round amber eyes, two
comb-shaped feathery antennae, an amber bead necklace, a layered robe with an amber sash, and a gnarled crooked staff
carrying a ribbed paper lantern with a moth symbol and an amber tassel.

ROW 1, Sono, skill "Scale powder": struck in melee, his wings release blinding golden scale powder.
1) Idle pose of the reference.
2) He flinches, folding the wing-cloak tight around him as if struck.
3) Peak: he snaps the wing-cloak wide open; a thick burst of small golden and cream faceted scale flakes bursts out of
   the wings all around him.
4) The flakes drifting down around him.
5) Idle pose, a few golden flakes on the ground.

ROW 2, Sono, skill "Lantern": he lights his lantern to reach farther and cast stronger.
1) Idle pose of the reference.
2) He lifts the staff, a small amber flame lighting inside the paper lantern.
3) Peak: the lantern held high, shining with a big flat amber and white star, three long straight amber rays pointing
   toward the bottom-right, his antennae raised.
4) The rays shortening, the lantern glowing softly.
5) Idle pose, the lantern lowered.

ROW 3, Sono, skill "Golden dust": he scatters golden dust over an area.
1) Idle pose of the reference.
2) He shakes the wing-cloak; small gold flakes start falling from its hem.
3) Peak: a wide cloud of golden faceted dust bursting from the open wing-cloak toward the bottom-right.
4) Golden dust drifting down in front of him.
5) Idle pose.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as the attached reference image, nothing
added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left. Every wing is a flat opaque shape with clean edges, never transparent.

The skill effects ARE drawn in this sheet, in the same faceted style: every scale, spark, ray, dust cloud or slash arc
is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no transparency,
no gradient. The effects stay attached to the character (weapon, hands, wings, the ground right under the feet) and
never reach into another cell. Never use pink, magenta, violet or purple in the effects.

Layout: a strict grid of 3 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is the same character casting one skill; the five columns are the five moments of the
same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture
and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect
left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, an antenna, a spark or a puff of dust. Within a row, the five
frames are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet
at the same height in all five; a character who leaves the ground comes back down to that line in frame 5. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all frames: 3/4 view seen from slightly above. The character keeps the facing of its reference, turned
toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### 11.2 Sono, planche B (2 rangées)

Joindre `src/assets/heroes/hexapoda/sono-se.png`.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> hexapoda "sono:Danse de la lune" "sono:Pluie d'écailles"
```

```text
Skill animation sheet for a fantasy tactics video game: one character, 2 skills, one skill per row, five frames per
skill, 10 figures in total. Use the attached image as the exact character reference for every row.

Sono is a night moth mage: a large golden ochre wing-cloak with three-ring eye spots and a scalloped cream-edged hem, a
layered fur collar, a pale bone-white face with a dark crescent on the forehead and two round amber eyes, two
comb-shaped feathery antennae, an amber bead necklace, a layered robe with an amber sash, and a gnarled crooked staff
carrying a ribbed paper lantern with a moth symbol and an amber tassel.

ROW 1, Sono, skill "Moon dance": a dance that exhausts enemies.
1) Idle pose of the reference.
2) He raises the lantern staff and opens the wing-cloak.
3) Peak: spinning on one foot, the wing-cloak fully spread like two great wings, a ring of pale gold and cream faceted
   moon scales swirling around him, the lantern a flat amber shape.
4) Slowing down, the scales falling.
5) Idle pose.

ROW 2, Sono, skill "Scale rain": he shakes his wings and sends up a cloud of sharp scales that will rain down on an area.
1) Idle pose of the reference, the staff held upright.
2) Wind-up: he raises the staff high and opens the wing-cloak wide behind him, his antennae trembling; the first amber
   scales lift off the edges of the wings.
3) Peak: he beats the wings in one strong stroke, bending forward toward the bottom-right; a big fan of small sharp
   faceted scales in amber, rust and dark brown bursts up into the air above his head.
4) Release: the wing-cloak folding back; the scales above him starting to fall in slanted lines.
5) Back to calm: idle pose, the cloak closed, three amber scales lying on the ground at his feet.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as the attached reference image, nothing
added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left. Every wing is a flat opaque shape with clean edges, never transparent.

The skill effects ARE drawn in this sheet, in the same faceted style: every scale, spark, ray, dust cloud or slash arc
is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no transparency,
no gradient. The effects stay attached to the character (weapon, hands, wings, the ground right under the feet) and
never reach into another cell. Never use pink, magenta, violet or purple in the effects.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is the same character casting one skill; the five columns are the five moments of the
same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture
and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect
left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, an antenna, a spark or a puff of dust. Within a row, the five
frames are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet
at the same height in all five; a character who leaves the ground comes back down to that line in frame 5. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all frames: 3/4 view seen from slightly above. The character keeps the facing of its reference, turned
toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### 11.3 Jindo (2 rangées)

Joindre `src/assets/heroes/hexapoda/jindo-se.png`.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> hexapoda "jindo:Moulinet" "jindo:Plein cœur"
```

```text
Skill animation sheet for a fantasy tactics video game: one character, 2 skills, one skill per row, five frames per
skill, 10 figures in total. Use the attached image as the exact character reference for every row.

Jindo is a lean green praying mantis swordswoman: a green triangular head with two slanted amber eyes and two long
thin antennae, a three-tone mantis green body, spiked green forearms each holding a katana with a thin amber edge
line, a dark chest plate with amber beads, a straw rope belt with an amber gourd, two dark scabbards behind the belt,
a wide pleated dark brown hakama, green leaf-shaped wing covers with pale veins, straw sandals. She stays green in
every frame.

ROW 1, Jindo, skill "Windmill": her two katanas spin.
1) Idle pose of the reference.
2) Both katanas raised above her head, crossed.
3) Peak: both katanas spinning in front of her as two golden circles of faceted slash arcs, the wing covers lifted.
4) The katanas slowing down, held in front of her.
5) Idle pose.

ROW 2, Jindo, skill "Right through the heart": a single fatal thrust.
1) Idle pose of the reference.
2) She sheathes one katana behind her belt and holds the other low, perfectly still, eyes narrowed.
3) Peak: a lightning-fast lunge toward the bottom-right, the katana fully extended at arm's length, a thin golden
   line along the blade.
4) She stands still in the lunge, the blade extended.
5) Idle pose, both katanas in hand again.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as the attached reference image, nothing
added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left. Every wing is a flat opaque shape with clean edges, never transparent.

The skill effects ARE drawn in this sheet, in the same faceted style: every scale, spark, ray, dust cloud or slash arc
is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no transparency,
no gradient. The effects stay attached to the character (weapon, hands, wings, the ground right under the feet) and
never reach into another cell. Never use pink, magenta, violet or purple in the effects.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is the same character casting one skill; the five columns are the five moments of the
same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture
and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect
left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, an antenna, a spark or a puff of dust. Within a row, the five
frames are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet
at the same height in all five; a character who leaves the ground comes back down to that line in frame 5. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all frames: 3/4 view seen from slightly above. The character keeps the facing of its reference, turned
toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### 11.4 Shinzu (2 rangées)

Joindre `src/assets/heroes/hexapoda/shinzu-se.png`.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> hexapoda "shinzu:Sasumata" "shinzu:Vol stationnaire"
```

```text
Skill animation sheet for a fantasy tactics video game: one character, 2 skills, one skill per row, five frames per
skill, 10 figures in total. Use the attached image as the exact character reference for every row.

Shinzu is a very fat fly warrior: a small head with two very large round amber eyes, a dark half-mask and a dark
topknot of bristles, an amber bead necklace, a small dark cuirass with red trim, a huge round ochre belly with dark
bands, bristles on the shoulders, a thick straw rope belt with an amber gourd, puffed rust-red trousers, wrapped
shins and straw sandals, four small pale amber-tan wings, four arms, and a tall polearm: a dark shaft with amber
collars, a spiked iron sleeve, a red tassel, a wide U-shaped iron fork with barbed tips and inner teeth, and a web of
amber resin strands between the prongs. She stays very fat in every frame.

ROW 1, Shinzu, skill "Sasumata": she pins an enemy to the ground with her fork.
1) Idle pose of the reference, the polearm upright beside her.
2) She lowers the polearm, the two upper hands on the shaft, the belly swung back, the small wings lifted.
3) Peak: a heavy stamping lunge toward the bottom-right, the fork thrust forward at arm's length, a few flat amber
   resin drops flying from the web.
4) The fork pressed down to the ground in front of her, her whole weight leaning on the shaft.
5) Idle pose.

ROW 2, Shinzu, skill "Hovering": she flies over everything, heavily.
1) Idle pose of the reference.
2) Her four small wings start to beat (short curved faceted motion marks at the wings), she rises on her toes, the
   belly lifting.
3) Peak: hovering a little above the ground line, legs dangling, the wings drawn as four wide flat fans, the polearm
   held across her body in the upper hands, the lower hands holding her belly.
4) Coming down, knees bent, a small ring of dust shards under her feet.
5) Idle pose on the ground line.

Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as the attached reference image, nothing
added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left. Every wing is a flat opaque shape with clean edges, never transparent.

The skill effects ARE drawn in this sheet, in the same faceted style: every scale, spark, ray, dust cloud or slash arc
is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no transparency,
no gradient. The effects stay attached to the character (weapon, hands, wings, the ground right under the feet) and
never reach into another cell. Never use pink, magenta, violet or purple in the effects.

Layout: a strict grid of 2 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is the same character casting one skill; the five columns are the five moments of the
same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture
and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect
left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, an antenna, a spark or a puff of dust. Within a row, the five
frames are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet
at the same height in all five; a character who leaves the ground comes back down to that line in frame 5. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all frames: 3/4 view seen from slightly above. The character keeps the facing of its reference, turned
toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 12. Akito à la ceinture noire : poses et compétences

Joindre `src/assets/heroes/hexapoda/akito-se.png` (la nouvelle image, ceinture noire) et **rien d'autre** : la
planche de référence de la faction montre encore la corde de paille, c'est elle qui ramène la corde dans les poses.

### 12.1 Planche de poses d'Akito (1 × 5)

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> hexapoda akito
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, 5 figures in total.
Use the attached image as the exact character reference: Akito, a huge round sumo stag beetle with two big toothed
mandibles rising above a small head, a domed dark lacquer shell with amber studs on the shoulders, a rust-orange
belly plate, two heavy pincer gauntlets, short pale wings behind one shoulder, wrapped shins and straw sandals.
His belt is a wide BLACK martial arts belt, flat and stiff, wrapped around his belly and tied at the front in a flat
square knot, with two black ends hanging down in front of his legs: one end carries a vertical column of small
gold-amber embroidered marks, the other a small amber square patch. He has no rope belt and no white paper strips:
never draw a straw rope, never draw zigzag paper strips. The black belt and its two hanging ends must be clearly
visible in all five poses.

Layout: one single row of 5 figures. Image format: wide landscape with a 2:1 aspect ratio. The same character five
times, from left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of his reference image, a low sumo crouch, pincers held low and open, the two black belt
   ends hanging straight.
2) Pincer wind-up: one leg lifted high to the side like a sumo stomp, both pincers pulled back wide open on each side
   of the body, the head lowered, mandibles pointing toward the bottom-right, the belt ends swinging to the side.
3) Pincer release: the lifted foot slammed down, a heavy step toward the bottom-right, both pincers thrust forward
   and snapping shut in front of him at arm's length, the body leaning forward, the belt ends trailing behind.
4) Hurt: rocking backward toward the upper-left on his heels, the belly plate pushed up, both pincers raised in front
   of the face, the head turned aside, the belt ends flung forward.
5) Knocked out: fallen on his back, the round shell on the ground, belly up, arms and legs folded limply in the air,
   the mandibles resting on the ground, the black belt still tied around the belly, its two ends lying flat on the
   ground.

Rules. Exactly the same character in all five poses: same face, same body proportions, same armor, same colors, same
black belt as the reference, nothing added, nothing removed. Same art style as the reference: flat 2D vector
illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight
edges, no gradients, no texture, soft light from the upper left. The wings are flat opaque shapes with clean edges.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not a mandible, a
pincer or a wing. All five poses at exactly the same scale, resting on the same invisible horizontal ground line,
sized so that the standing poses fill most of the height of the image. Every figure entirely visible, with a margin,
nothing cropped by the edges of the image.

Same camera for all five: 3/4 view seen from slightly above, the character turned toward the right and bottom-right
of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no dust, no motion lines, no impact stars, no floating symbols. Keep only what
is part of the character: the amber eyes, the amber studs, the gold-amber marks of the belt.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### 12.2 Compétences d'Akito

Ses animations de compétences (`skills/akito-*`) montrent aussi la corde. Reprendre ses rangées des planches A et B
de `docs/prompts-animations-competences.md` (« Yorikiri » et « Rampart ») en joignant la nouvelle image seule, et en
ajoutant à la description du personnage la phrase sur la ceinture ci-dessus (« His belt is a wide BLACK martial arts
belt… never draw zigzag paper strips. »).
