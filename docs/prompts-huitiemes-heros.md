# Huitièmes héros : Sobek (Zamba), Félix (Nécro), Wakinya (Kawap), Snaer (Dévian)

Quatre héros de plus, un par faction. Ce document tient leur **fiche** (telle qu'elle est entrée dans le jeu) et les
prompts de leurs **images** : les quatre héros et les trois invocations de Félix. Les poses, l'animation de sélection,
les animations de compétences et les icônes viendront ensuite, héros par héros, sur le modèle de
[prompts-komoh.md](prompts-komoh.md).

Trois noms sont **provisoires** : Sobek (le crocodile), Wakinya (le sorcier du nuage) et Snaer (la panthère des
neiges, « neige » en vieux norrois). Félix est le nom voulu.

Tes images d'inspiration sont l'œuvre d'autres artistes : les prompts décrivent nos propres personnages plutôt que de
les recopier. Si tu en joins une, précise « only a loose inspiration for the outfit and the pose, not for the style, not
to be copied ».

---

## Fiches

### Sobek — Zamba, Guerrier (crocodile du Nil)

Un guerrier qui chasse comme un assassin : il se cache dans l'eau, puis bondit.

| PV | Armure | DEF | MOUV | ATT | TIR | Allonge | Portée | SORT | PE |
|---|---|---|---|---|---|---|---|---|---|
| 14 | 3 | 3 | 4 | 6 | 0 | 1 | 0 | 0 | 3 |

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Point d'eau | I | 2 PE | Creuse une mare de **2 × 2 cases** à 3 cases ou moins. Tant qu'il s'y tient, **aucun état** ne peut lui être infligé. Une seule mare à la fois : la nouvelle remplace l'ancienne. |
| Eaux troubles | I | 2 PE | Il devient **invisible**. |
| Embûche | I | 2 PE | Seulement s'il a **commencé le tour de jeu invisible**. Il bondit sur un ennemi à **3 cases** ou moins et l'attaque à **3 dés** (la moitié de son ATT) : critique sur **4, 5 et 6**, chaque critique vaut **2 dégâts**, et un critique au moins fait **saigner** la cible. |
| Roulade de la mort | II | 3 PE | Au contact : il saisit l'ennemi, roule avec lui et le rejette **dans son dos**, sur la case opposée. **-2 PV**. |

### Félix — Nécro, Mage (nécromancien)

Il ne se bat pas seul : il lève des morts qui marchent avec lui. Il ne court pas.

| PV | Armure | DEF | MOUV | ATT | TIR | Allonge | Portée | SORT | PE |
|---|---|---|---|---|---|---|---|---|---|
| 11 | 0 | 4 | 5 | 1 | 0 | 1 | 5 | 4 | 4 |

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Cortège | Passif | — | Ses invocations **marchent avec lui** : quand il se déplace, elles suivent. Il ne peut pas **courir**. Quand il attaque au corps à corps, ses revenants et sa goule au contact de la cible attaquent aussi. |
| Levée des morts | I | 2 PE | Fait sortir de terre des **revenants** à 2 cases ou moins de lui, jusqu'à en avoir **3** en jeu. |
| Renvoi | I | 1 PE | Une fois par tour de jeu : toutes ses invocations **disparaissent**, sans rien blesser. |
| Goule | II | 3 PE | Invoque une **goule** à 2 cases ou moins de lui. Une seule à la fois. |
| Charnier | III | 5 PE | Invoque le **Charnier**, un colosse de chair, à 2 cases ou moins de lui. Ses autres invocations **éclatent** et disparaissent, sans dégâts. Une seule à la fois. |

| Invocation | PV | ATT | DEF | Allonge | Déplacement | Particularité |
|---|---|---|---|---|---|---|
| Revenant | 1 | 1 à 3 : autant de dés que de revenants en jeu | 0 | 2 | Une fois par tour, sur une case **au contact de Félix** | À sa mort, il éclate : sur **5+**, Félix perd **1 PV**. |
| Goule | 3 | 4 | 0 | 1 | Une fois par tour, sur une case **à 2 cases ou moins de Félix** | |
| Charnier | 8 | 5 | 0 | 1 | **4 cases, librement** : il ne suit pas Félix | **Garde du corps** : à 1 case ou moins de Félix, il prend à sa place les dégâts qui le visent ; Félix subit quand même les états. |

Règles communes des invocations :

- Elles comptent comme des héros sur le plateau : elles occupent leur case, engagent, se font viser et blesser.
- Elles se traversent entre elles et traversent Félix, sans jamais s'arrêter sur une case occupée. Félix, lui, ne peut pas
  s'arrêter sur la leur.
- Chacune a **une attaque par tour de jeu**, gratuite, pendant l'activation de Félix, et **un déplacement** par tour.
- Elles n'ont pas de durée de vie : elles restent tant qu'on ne les tue pas. Elles tombent toutes si Félix tombe.
- Elles ne rapportent ni XP ni point de victoire, ne portent pas la bannière et ne ramassent pas d'orbe.
- Elles s'affichent sous le bloc de faction du joueur, avec leur barre de PV.

### Wakinya — Kawap, Mage (sorcier du nuage d'orage)

Assis en tailleur sur un nuage chargé d'électricité, il ne touche jamais le sol.

| PV | Armure | DEF | MOUV | ATT | TIR | Allonge | Portée | SORT | PE |
|---|---|---|---|---|---|---|---|---|---|
| 13 | 0 | 3 | 10 | 1 | 0 | 1 | 6 | 5 | 5 |

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Nuage d'orage | Passif | — | Il **vole** : il passe par-dessus les héros et tous les décors, et **voit par-dessus tout**. Ses sorts et son attaque magique n'ont pas besoin de ligne de vue. |
| Brume | I | 2 PE | 1D6 : sur **4+**, une brume couvre une zone de **2 × 2 cases** à portée. Lui et ses alliés qui s'y trouvent deviennent **invisibles**. |
| Foudre | II | 3 PE | Vise une zone de **6 × 6 cases** à portée : **trois éclairs** y tombent, chacun sur un carré de **2 × 2 cases**. Tout héros pris sous un éclair, **allié comme ennemi**, perd **1 PV**. Un seul dé par éclair : sur **4+**, tous ceux qu'il a touchés sont **aveuglés**. |
| Grande brume | III | 4 PE | La même brume sur une zone de **4 × 4 cases**, **sans jet**. |

### Snaer — Dévian, Assassin (panthère des neiges)

Il frappe, disparaît dans la neige et se retire avant qu'on ait pu répondre.

| PV | Armure | DEF | MOUV | ATT | TIR | Allonge | Portée | SORT | PE |
|---|---|---|---|---|---|---|---|---|---|
| 14 | 2 | 3 | 5 | 5 | 0 | 1 | 0 | 0 | 3 |

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Patte de velours | Passif | — | Après une attaque au corps à corps où il fait **au moins un critique** : 1D6, sur **4+** il devient **invisible** ; puis il se **désengage** et se déplace gratuitement de sa **MOUV**. Une fois par activation. |
| Crocs de givre | I | 2 PE | Attaque au corps à corps. La cible, prise par le gel, subit **-2 MOUV**, même si le coup est paré. |
| Lames au venin | I | 2 PE | Attaque au corps à corps. Si elle blesse : la cible est **empoisonnée**. |
| Saut des cimes | II | 3 PE | Bondit sur une case libre à **4 cases** ou moins, par-dessus les obstacles. Chaque ennemi au contact de son arrivée : 1D6, sur **4+** il est **immobilisé**, les pattes prises dans la glace. |
| Tempête blanche | III | 4 PE | Une bourrasque de neige à **2 cases** autour de lui : chaque ennemi perd **1 PV** et est **aveuglé** ; Snaer devient **invisible**. |

---

## 1. Sobek — Zamba, Guerrier (crocodile du Nil) <a id="sobek"></a>

Slug des fichiers : `zamba/sobek`. Taille voulue : celle de Kifaru, en plus long et moins large.

À joindre : [kifaru-se.png](../src/assets/heroes/zamba/kifaru-se.png) et
[bogo-se.png](../src/assets/heroes/zamba/bogo-se.png), en précisant « use the attached images as a reference for the
art style and the faction look, not to copy these characters ». Joins aussi la photo du crocodile du Nil : « reference
for the animal's scales, colors and markings (olive and golden yellow, dark blotches, pale belly), not for the style »,
et la photo de l'épée : « reference for the shape of the blade only ».

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/zamba sobek-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached references): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; scales and scutes drawn as rows of angular plates and
triangular shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated
accents: the red checked cloth and the beads.

Faction look (Zamba, beast-folk of the savanna): a savanna animal standing upright on two legs like a human, with
human-like arms and hands but the animal's head, hide, tail and feet; powerful and athletic, a hunter of the
plains; almost no armor, bare feet; the body covered with bold tribal body paint and tattoos in white clay
and red ochre (triangles, zigzags, rows of dots, concentric rings); stacked beaded collars and bracelets in red,
white and blue; red checked savanna cloth, leather, carved wood, bone and brass rings; weapons of African design.

Sobek, the Nile crocodile, the ambusher of the Zamba: a Nile crocodile standing upright like a man, tall, long and
heavy, a thick muscular torso and broad shoulders, strong arms ending in clawed hands with webbing between the
fingers, short powerful bent legs with wide clawed feet, and a very long, thick tail lying on the ground behind him,
edged with a double row of tall pointed scutes. He leans forward, low and coiled, like a predator about to lunge.
His hide is the real hide of a Nile crocodile: olive green and dark bronze on the back, arms and tail, turning to
warm golden yellow on the flanks, crossed by irregular dark brown blotches and bands; a pale cream belly and throat
made of wide flat rectangular plates; rows of raised angular armor plates running down his back and shoulders, which
read as natural armor.
A true Nile crocodile head: a long, broad, flat snout, the jaws slightly open, showing a row of big uneven cream
teeth that stick out even when the mouth is closed, raised nostrils at the tip, bony ridges above two small pale
yellow-green eyes with a thin vertical pupil, a cold patient stare. An old scar across the snout, one tooth broken.
White clay war paint: rows of dots along the snout, rings around the upper arms, zigzags on the tail.
In his right hand, raised and ready, a large African ceremonial sword: a long flat blade of pale grey iron with a
central rib, a wide crescent-shaped tip like a spread fan, and three pairs of thin curved hooks branching out
symmetrically from both edges along the blade, a short dark wooden grip bound with red cord. His left hand is open,
claws spread, reaching forward to grab.
He wears only a red and dark checked cloth around the waist, held by a wide beaded belt with a few crocodile teeth
hanging from it, a stacked collar of red, white and blue beads, brass rings on the upper arms and on the tail, and
leather wraps on the wrists. Drops of water still run down his shoulders.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

---

## 2. Félix — Nécro, Mage (nécromancien) <a id="felix"></a>

Slug des fichiers : `necro/felix`. Taille voulue : celle d'Alfred, plus mince.

À joindre : [alfred-se.png](../src/assets/heroes/necro/alfred-se.png) et
[oktav-se.png](../src/assets/heroes/necro/oktav-se.png), en précisant « use the attached images only as a reference for
the art style and the faction look, not for the character ».

Sa couleur à lui est le **vert fluo** de sa lanterne (`#7CFF3A`), comme le rose l'est pour Amanda : ses compétences et
leurs animations la reprendront. Le fond reste magenta, il ne porte ni rose ni violet vif.

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/necro felix-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached references): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated cartoon proportions, a simple
bold readable silhouette with few large shapes; hair and torn cloth drawn as jagged triangular shards; eyes as tiny
bright flat shapes; muted slightly desaturated palette with cold grey, slate and bone tones, plus one saturated
accent: acid neon green.

Faction look (Necro, necromancers and undead revenants): pale, sickly, cold skin tones (ashen blue-grey, pale teal,
bone white); dark charcoal iron and dark cloth, everything a bit rusty, tattered and old. This character's own accent
is a vivid acid neon green (#7CFF3A), drawn as solid flat shapes, never as a blurry glow: it replaces the usual
spectral teal of the faction on him.

Felix, the gravekeeper necromancer, dressed like a stage magician dressed to the nines who has been dead for a
century: a very tall, very thin, long-limbed man, slightly stooped, a living corpse and NOT a skeleton: he has skin
and flesh, ashen grey-green and drawn tight over sharp cheekbones, a long hooked nose, hollow cheeks, a thin lipless
smile showing long teeth, deep dark eye sockets with two small neon green eyes burning inside. Long, straight, lank
pale blond hair falling over his shoulders and half across his face.
On his head, a tall, slightly crooked black top hat with a dented crown and a band of dull dark red silk, a rusty
key tucked into the band. He wears a black tailcoat, once elegant, now worn and torn: two long swallow tails hanging
behind him in ragged strips, frayed cuffs, a split shoulder seam, a high collar; underneath, a dark burgundy
waistcoat with tarnished brass buttons, a yellowed shirt with a crooked black bow tie, and a tattered white pocket
square; narrow black trousers torn at the knees, long pointed black shoes with dull spats. Fingerless white gloves
gone grey, long bony fingers. A collar of ragged black crow feathers over one shoulder.
Around his neck, a heavy iron chain holding a large hexagonal iron padlock on his chest. In his right hand, held
low, a big iron ring loaded with long old cemetery keys; more keys hang from his belt. In his left hand, raised
high in front of him, an ornate dark iron lantern with a pointed base and a small pagoda roof, its panes filled with
solid flat acid neon green light; a short curl of neon green smoke, drawn as flat angular shapes, rises from it.
An iron shackle on one ankle drags a few broken chain links. He stands with theatrical poise, like a conjurer about
to open his act.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

Si le générateur le dessine en squelette, ajouter en tête de sa description : « He has a full face of skin and flesh,
with a nose, lips and eyelids. No bare skull, no exposed bones. »

---

## 3. Les invocations de Félix (1 planche, 3 créatures) <a id="invocations"></a>

De gauche à droite : le **revenant**, la **goule**, le **Charnier**. Tailles voulues : le revenant a la taille d'un
héros ordinaire, en plus frêle ; la goule est plus large et voûtée ; le Charnier est un colosse, à peine plus petit
que Herni.

À joindre : [herni-se.png](../src/assets/heroes/necro/herni-se.png) et
[slam-se.png](../src/assets/heroes/necro/slam-se.png), « only as a reference for the art style and the faction look ».

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/necro felix-revenant-se felix-goule-se felix-charnier-se
```

```text
Character lineup sheet for a fantasy tactics video game: exactly three full-body undead creatures, standing side by
side in a single row, evenly spaced with wide empty gaps between them so that nothing touches or overlaps, same
ground line, each creature entirely visible from head to feet, nothing cropped, every creature in a 3/4 view seen
from slightly above, body and face turned toward the bottom-right of the image. Their sizes are very different, and
this difference must be kept: the first is of ordinary human height and thin, the second is a little taller and
much broader, the third is a giant, twice as tall and three times as wide as the first.

Art style, to follow exactly (same as the attached references): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated cartoon proportions, simple
bold readable silhouettes with few large shapes; hair, fur and torn cloth drawn as jagged triangular shards, stitches
and scars as short straight marks; eyes as tiny bright flat shapes; muted slightly desaturated palette with cold
grey, slate and bone tones, plus one saturated accent shared by the three: acid neon green (#7CFF3A).

Faction look (Necro, necromancers and undead revenants): pale, sickly, cold skin tones (ashen blue-grey, pale grey
green, bone white); dark charcoal iron and dark cloth, everything rusty, tattered and old. These three are raised by
the same necromancer: each has small solid flat acid neon green eyes and a few neon green cracks or drips, drawn as
flat shapes, never as a blurry glow.

From left to right:
1) The revenant, a freshly risen dead man of ordinary human height, frail and bony: thin arms hanging too long, a
   sunken chest with ribs showing under grey-green skin, a narrow head tilted to one side, a slack open jaw with a
   few crooked teeth, wisps of dark hair, round blank neon green eyes; he shuffles forward, one arm reaching out, the
   other dangling; the rags of brown burial trousers held by a rope, bare feet, a broken arrow stuck in one shoulder,
   clods of grave earth still on his shoulders.
2) The ghoul, a hunched predator walking on its knuckles like an ape: pale blue-grey skin, a huge rounded back and
   shoulders, very long thick arms ending in enormous hands with long yellowed claws, short bent legs with dark
   clawed feet; a small eyeless-looking head sunk between the shoulders, a wide mouth full of long uneven fangs with
   two tusks, a thread of neon green drool, long thin white hair hanging to one side; a ragged dark hide vest pinned
   with crossed bones, thick old ropes wound around the forearms, torn dark wrappings on the thighs.
3) The Charnel, a giant abomination of stitched flesh, far bigger than the two others: an enormous barrel torso of
   pale blue-white skin crossed by thick black stitches and large raw dull red patches, colossal arms hanging to the
   ground, each forearm locked in a wide dark iron shackle, hands ending in heavy bone claws; short thick legs; a
   small head lost in a great mane and beard of dark indigo shaggy fur, a wide jaw of big square bone teeth, two
   small neon green eyes; rusty swords and a broken wooden grave sign stuck in its back like pins in a cushion; a
   torn checked rag around the waist held by brass rings.

Never any pink or magenta on the creatures.
Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

---

## 4. Wakinya — Kawap, Mage (sorcier du nuage d'orage) <a id="wakinya"></a>

Slug des fichiers : `kawap/wakinya`. Taille voulue : celle de Gramdah, nuage compris ; le personnage lui-même est le
plus frêle des Kawap.

À joindre : [bawal-se.png](../src/assets/heroes/kawap/bawal-se.png) (tête et peau, électricité) et
[gramdah-se.png](../src/assets/heroes/kawap/gramdah-se.png), en précisant « use the attached images as a reference for
the art style and the faction look, not to copy these characters ».

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/kawap wakinya-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible,
nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.
Image format: square 1:1.

Art style, to follow exactly (same as the attached references): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated cartoon proportions, a simple
bold readable silhouette with few large shapes; clouds drawn as stacked rounded-angular faceted lumps, lightning as
sharp flat zigzag shards; eyes as bright flat shapes; muted slightly desaturated palette for the body, with a few
saturated accents: turquoise beads, red wrappings, pale electric blue lightning.

Faction look (Kawap, reptilian shamans of wind and lightning, in a Native American plains style): reptile people
with a lizard head, scaly skin, a long tail and clawed hands and feet; their clothes and gear use sandy yellow and
cream white, deep indigo blue cloth, dark brown leather, brass and gold, blood-red wrappings and pale bone; clothes
decorated with bold geometric tribal patterns (rows of triangles, zigzags, diamonds) in red, turquoise and yellow;
feathers, beads, fringes and bone charms; turquoise gems as the saturated accent. No pink, magenta or purple
anywhere.

Wakinya, the storm-cloud sorcerer of the tribe: an old male Kawap, the frailest of his people, thin and wiry, with
narrow shoulders, long thin arms and a long thin tail. He does not stand: he sits cross-legged in a calm yoga
lotus pose, back straight, floating in the air on a small thundercloud, and never touches the ground. His hands rest
on his knees, palms up, thumb and finger joined; a small spark of pale electric blue lightning jumps between the
fingers of each hand.
A reptile head like the other Kawap: a narrow lizard snout, sandy yellow scales with a paler throat, heavy-lidded
eyes closed in meditation, with a thin line of electric blue light showing under the lids, a serene faint smile.
His hair and his beard are made of cloud: on top of his head, a tall topknot of white and pale blue-grey cloud lumps
tied with a red cord, and from his chin and jaw a very long, full beard of the same cloud, flowing down over his
chest and merging with the cloud he sits on; two long thin cloud whiskers drift from the sides of his snout.
He wears very little: an indigo blue loincloth with a fringed edge and a geometric border, a wide beaded belt, a
long necklace of turquoise and bone beads with one large turquoise stone, brass rings on his thin upper arms, red
cloth wrappings on the wrists and ankles, and two white and turquoise feathers tied in the cloud topknot. No weapon
at all. White clay paint: a zigzag lightning mark on each shoulder, a row of dots across the snout.
The thundercloud under him is wide and flat-bottomed, a little wider than he is, dark slate blue-grey underneath and
pale on top, built from stacked faceted lumps; three or four short forked bolts of pale electric blue lightning
shoot out of its underside and sides. The end of his tail hangs over the edge of the cloud.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

---

## 5. Snaer — Dévian, Assassin (panthère des neiges) <a id="snaer"></a>

Slug des fichiers : `devian/snaer`. Taille voulue : celle de Stig, en plus élancé.

À joindre : [stig-se.png](../src/assets/heroes/devian/stig-se.png) et
[grim-se.png](../src/assets/heroes/devian/grim-se.png), en précisant « use the attached images as a reference for the
art style and the faction look, not to copy these characters ».

Arme proposée : **deux seax**, les longs couteaux à un seul tranchant des Vikings, un dans chaque main, la lame
gravée de runes. C'est l'arme d'un tueur discret, et elle laisse voir les mains et leur lueur bleue.

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/devian snaer-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached references): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur drawn as big jagged triangular shards, the spots of the
coat as flat angular dark rings; eyes as bright flat shapes; muted slightly desaturated palette for the body, with one
saturated accent: icy cyan.

Faction look (Devian, frozen north): big northern people, huge fur mantles drawn as big jagged shards, brown leather,
dark teal and slate blue cloth; pale blue ice shards and a little white snow; icy cyan runes as the saturated accent.

Snaer, the snow leopard assassin of the frozen north: a snow leopard standing upright on two legs like a man, lean,
long-limbed and supple, broad in the shoulders and narrow at the waist, slightly crouched and leaning forward, ready
to pounce. Thick pale fur, white and very light smoke grey, covered with the true markings of a snow leopard: large
open dark charcoal rosettes on the shoulders, arms, back and thighs, small solid spots on the head and legs, a pale
unspotted chest and belly; a very long, very thick spotted tail with dark rings, curling behind him; big padded
feline feet with dark claws, bare.
A snow leopard head: a short broad muzzle, a pale grey-blue nose, small rounded ears edged in black, pale ice-blue
eyes narrowed in a sly, dangerous, patient look, one corner of the mouth lifted to show a fang; a long pale scar
running across the left eye, from brow to cheek. From under his jaw and behind his ears hang three long, thin,
tightly braided plaits of pale grey fur, tied with small leather cords and bone beads.
On his shoulders, two very large, aggressive pauldrons, each one the skull of a horned beast in pale bone: a long
jaw, two big curved horns sweeping forward, a row of bone spikes along the top; inside the eye sockets of each
skull, solid flat icy cyan light, with a short flame-like wisp of cyan rising from each eye, drawn as flat angular
shapes. A thick ruff of white and grey fur under the pauldrons, and a short tattered cloak of dark slate blue and
deep indigo hanging behind him in jagged strips.
Thick fur-trimmed dark brown leather bracers on both forearms, laced with cord; pale bandage wraps on the upper
arms; dark slate blue trousers tied at the waist with a faded blue sash, a wide leather belt with a round bronze
buckle; fur and leather wraps around the shins. Both hands are wreathed in a small flame of solid flat icy cyan,
drawn as angular shards, running along the claws.
In each hand, a Viking seax: a long, heavy single-edged knife with a straight back that breaks to a sharp angled
point, a pale steel blade etched with a row of small icy cyan runes, a short grip of carved antler with a bronze
pommel. One seax held forward, point down in a reverse grip, the other held low behind his back.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

---

## 6. Icônes des compétences (20 icônes, une seule planche) <a id="icones"></a>

Joindre [icones-style-scribs.png](references-icones/icones-style-scribs.png) comme **référence de style**. Fond noir
habituel. La planche fait **4 rangées de 5 icônes** : une rangée par héros, dans l'ordre des compétences du jeu.
Sobek et Wakinya n'ont que quatre compétences : la cinquième case de leur rangée sert aux deux boutons des
invocations de Félix (attaquer, replacer).

- **Sobek** : Point d'eau, Eaux troubles, Embûche, Roulade de la mort, puis *attaque d'une invocation*
- **Félix** : Cortège, Levée des morts, Renvoi, Goule, Charnier
- **Wakinya** : Nuage d'orage, Brume, Foudre, Grande brume, puis *replacer une invocation*
- **Snaer** : Patte de velours, Crocs de givre, Lames au venin, Saut des cimes, Tempête blanche

Les icônes vont dans quatre dossiers (`zamba`, `necro`, `kawap`, `devian`) : envoie-moi la planche, je la découpe et
je range chaque rangée à sa place.

Si le générateur se perd sur 20 icônes, génère une rangée à la fois : garde le premier bloc et le bloc de style,
remplace « exactly 20 square icons arranged in a grid of 4 rows and 5 columns » par « exactly 5 square icons in a
single row », et ne colle que la rangée voulue.

```text
Game ability icon sheet: exactly 20 square icons arranged in a grid of 4 rows and 5 columns, read left to right and
top to bottom, all the same size, perfectly aligned, separated by wide pure black (#000000) gutters, nothing touching
or overlapping. Image format: landscape 5:4.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

Each row has its own palette:
Row 1, a crocodile warrior of the African savanna: olive green scales, river water blue-green, red ochre, white clay paint, brass.
Row 2, a gravekeeper necromancer: neon acid green (#7CFF3A) glow, rusty iron, bone white, dusty black and dark wine red.
Row 3, a lizard storm shaman sitting on a cloud: soft grey-white clouds, electric cyan lightning, turquoise, sand gold, red cloth.
Row 4, a snow leopard viking assassin: ice blue glow, pale spotted fur, bone, dark leather, steel with glowing blue runes.

Row 1 (Sobek):
1) Sobek – Point d'eau (he creates a small pond where no ailment can touch him): a round pool of blue-green water seen from above with two concentric ripples and three reeds on its edge, a small white shield shape reflected in the middle; deep river teal background.
2) Sobek – Eaux troubles (he becomes invisible): murky dark green water filling the lower half, with only two yellow crocodile eyes and the bumps of a snout showing just above the surface; dark swamp green background.
3) Sobek – Embûche (he bursts out of hiding onto an enemy: critical hits are easier and make the target bleed): a crocodile head exploding upward out of the water, jaws wide open full of white teeth, splashes flying and two red drops; deep brick red background.
4) Sobek – Roulade de la mort (he grabs an enemy, rolls and throws him behind): a crocodile body twisted into a tight spinning spiral with a bold circular arrow around it and a small dark silhouette flung out of the loop; burnt orange background.
5) Summon attack (button: a summoned undead strikes): a bony grey zombie hand with long claws slashing diagonally, leaving three neon acid green claw marks; dark wine red background.

Row 2 (Félix):
6) Félix – Cortège (passive: his summoned undead walk with him and strike with him): a black top hat with a red band seen from the front, with three small pale zombie hands rising in a row behind it; dark moss green background with a thin gold frame.
7) Félix – Levée des morts (he raises up to three frail zombies from the ground): three thin pale grey arms bursting out of dark cracked earth, fingers spread, neon acid green light pouring from the cracks; dark earth brown background.
8) Félix – Renvoi (he dismisses all his summons): a big rusty iron key turning inside a heavy padlock, with a thin wisp of neon acid green smoke being sucked into the keyhole; dark slate grey background.
9) Félix – Goule (he summons a ghoul): a hunched grey ghoul head from the front with long white hair, a huge mouth of fangs and neon acid green drool, two glowing green eyes; deep purple background.
10) Félix – Charnier (he summons a huge patchwork flesh giant that protects him): a massive pale stitched-up torso and shoulders seen from the front, crossed red stitches on its belly, a tiny skull head with green eyes, two huge clawed hands held out like a wall; dark blood red background.

Row 3 (Wakinya):
11) Wakinya – Nuage d'orage (passive: he flies on his cloud, over everything, and sees over everything): a puffy grey-white cloud seen from the side with a small golden lizard silhouette sitting cross-legged on top, two small cyan lightning bolts under it; deep sky blue background with a thin gold frame.
12) Wakinya – Brume (a small fog that makes him and his allies invisible): a small round patch of soft white mist with one faint half-erased standing silhouette inside it; muted blue-grey background.
13) Wakinya – Foudre (three lightning bolts fall in a wide area, hurting and blinding everyone under them): three bright cyan lightning bolts striking down side by side from a dark cloud, each ending in a small white flash on the ground; dark storm indigo background.
14) Wakinya – Grande brume (a wide fog, same effect, larger): a wide rolling bank of thick white fog covering the whole lower half, with three faint half-erased silhouettes inside it; dark teal background.
15) Summon move (button: move a summoned undead to another cell): two pale zombie footprints with a neon acid green curved arrow jumping from one square floor tile to the next; dark moss green background.

Row 4 (Snaer):
16) Snaer – Patte de velours (passive: after a critical hit he may vanish and slip away): a big soft spotted snow leopard paw seen from below with dark pads, claws hidden, and a fading trail of two paw prints behind it; dark ice blue background with a thin gold frame.
17) Snaer – Crocs de givre (a strike that slows the target with frost): two long feline fangs made of clear blue ice biting down, small ice crystals and a snowflake between them; deep glacier blue background.
18) Snaer – Lames au venin (a strike that poisons): two short single-edged viking seax knives crossed, glowing blue runes on the blades, a bright green drop hanging from each tip; dark emerald green background.
19) Snaer – Saut des cimes (he leaps far over obstacles; enemies where he lands may be frozen in place): a spotted snow leopard silhouette in mid-leap between two sharp snowy mountain peaks, a dotted arc under it and ice shards at the landing point; dusk violet-blue background.
20) Snaer – Tempête blanche (a blizzard around him: enemies are hurt and blinded, and he vanishes): a spiral of white snow and wind streaks with a crossed-out white eye in its center and two narrow glowing blue eyes just above it; dark navy background.
```

---

## 7. Onu — Nalga, Soutien (tortue des courants) <a id="onu"></a>

Un soutien qui se bat. Lent (3 de mouvement), il ne court pas après l'ennemi : il pose des bulles d'air devant lui,
autour de lui ou près de ses alliés, puis lance des courants qui aspirent les ennemis dedans. Costaud, mais loin de
Vanatü.

| PV | Armure | DEF | MOUV | ATT | TIR | Allonge | Portée | SORT |
|---|---|---|---|---|---|---|---|---|
| 15 | 4 | 4 | 3 | 4 | 0 | 2 | 4 | 0 |

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| À contre-courant | Passif | – | Aucun ennemi ne peut le **repousser**, l'**attirer** ni le déplacer. |
| Bulle d'air | I | 2 PE | Pose une bulle sur une case à 4 cases ou moins : elle couvre **3 × 3 cases**. Elle n'a pas de PV et ne donne aucun bonus : c'est un piège, qui reste jusqu'à ce qu'il se referme. **Deux bulles** au plus : avec deux bulles en jeu, il choisit d'abord laquelle disparaît (ou les deux), sans éclater ni blesser. |
| Ressac | I | 2 PE | Une de ses bulles aspire **tous les ennemis** à 4 cases ou moins d'elle : chacun est tiré de **3 cases** vers elle. Ceux qui finissent dedans perdent **1 PV** et, sur **4+**, sont **immobilisés** ; la bulle éclate. |
| Marteau de corail | II | 3 PE | Attaque au corps à corps. Si elle blesse, la cible est **repoussée de 2 cases**. Repoussée dans une bulle, elle la fait éclater : **-1 PV** et, sur **4+**, **immobilisée**, comme avec le Ressac. |
| Maelström | III | 4 PE | Sans portée : toutes ses bulles aspirent en même temps. Chaque ennemi à 3 cases ou moins d'une bulle est tiré de **2 cases** vers elle, et pris comme avec le Ressac s'il finit dedans. Chaque allié dans une bulle regagne **1 PV**. |

Ce qui le sépare de Toa : les coraux de Toa sont des murs qui éclatent, les bulles d'Onu sont des pièges où il
jette l'ennemi : tout son jeu est de le déplacer.

Slug des fichiers : `nalga/onu`. Taille voulue : entre Aata et Vanatü, plus large que haut.

À joindre : [toa-se.png](../src/assets/heroes/nalga/toa-se.png) et
[aata-se.png](../src/assets/heroes/nalga/aata-se.png), en précisant « use the attached images as a reference for the
art style and the faction look, not to copy these characters ; the coral of the hammer has the same orange-red color
as the coral staff of the axolotl ». Tes trois images d'inspiration, si tu les joins : « only a loose inspiration, not
for the style, not to be copied : the first for the color scheme (black, off-white, red, glowing cyan lines), the
second for the build and the stance, the third for the idea of a hammer made of coral ».

La plupart des Nalga tiennent debout sur une queue ou une nageoire ; Onu, lui, tient sur **deux pattes** : c'est une
tortue.

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/nalga onu-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached references): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork;
soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions, a simple bold
readable silhouette with few large shapes; shell plates drawn as big angular polygons; eyes as bright flat shapes.
The only glow allowed: thin bright cyan lines on the shell and in the tattoos, flat and crisp, with no halo.

Faction look (Nalga, warriors of the abyss): sea-dwelling creatures of the deep, powerful and tribal, with a
Polynesian and Maori feeling: carved bone, shark teeth, pearls, woven cord, and living coral; a few small white water
bubbles and sea-foam splashes as bright accents.

Onu, the turtle of the currents, a guardian of the Nalga: a massive sea turtle standing upright on two short, very
thick legs, like a heavy brawler; a huge barrel chest, enormous rounded shoulders and thick forearms, big hands with
three blunt black claws, wide flat feet with black claws, and a short pointed tail. He stands firmly planted,
leaning slightly forward, chin raised, calm and menacing, sure of his strength.
His colors, bold and unusual: the skin of his head, arms and legs is deep matte black with large angular blood-red
patches on the forearms, the shins and the top of the head; his throat, his jaw and his chest are off-white, almost
bone white. A turtle head with a strong hooked beak, a heavy brow, and two narrow red eyes with a hard, proud stare.
A very thick, heavy shell on his back, much wider than his shoulders, deep black, made of big hexagonal plates;
the seams between the plates are thin lines of bright glowing cyan, like light running in cracks, and a few plates
are solid blood red. Out of the back of the shell rise several enormous jagged spikes, like shards of dark rock,
the tallest ones higher than his head, leaning backward. On his front, a broad off-white chest plate (the turtle's
plastron) divided into large flat panels, with a small red hexagonal plate in the center.
Maori-style tattoos: bold curved spirals and hooked wave patterns carved into the off-white skin of his jaw, chin and
chest, and in thin glowing cyan lines on his black shoulders and upper arms.
His weapon, held in one hand only, his right hand, the arm hanging low and the huge head of the hammer resting on
the ground beside him, as if it weighed nothing to him: a gigantic war hammer made of living coral, as tall as he is: a thick trunk of branching coral as the handle, opening at the top into a huge
heavy mass of stubby coral branches used as the hammer head; the coral is a warm orange-red, exactly the color of the
coral staff in the attached reference, with lighter salmon facets and small pale dots; the grip is wrapped in dark
woven cord with two shark teeth hanging from it.
He wears very little: a wide belt of woven dark cord with a carved white bone hook pendant, a short skirt of dark
seaweed strips, a necklace of shark teeth and one large pearl, and a band of cord around each upper arm.
His other arm, the left one, is raised to mid-height in front of him, elbow bent, the big hand wide open with the
palm turned up toward the sky; a stream of round, transparent air bubbles escapes from this open palm and rises
above it: five or six bubbles of different sizes, the small ones near the hand, the biggest one highest, each with a
small white highlight and a thin pale cyan rim.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

---

## 8. Icônes d'Onu (5 icônes, une rangée) <a id="icones-onu"></a>

Joindre [icones-style-scribs.png](references-icones/icones-style-scribs.png) comme **référence de style**. Fond noir
habituel. Une seule rangée de **5 icônes**, dans l'ordre des compétences du jeu : À contre-courant, Bulle d'air,
Ressac, Marteau de corail, Maelström. Envoie-moi la planche, je la découpe et je la range dans `icons/nalga`.

```text
Game ability icon sheet: exactly 5 square icons in a single row, read left to right, all the same size, perfectly
aligned, separated by wide pure black (#000000) gutters, nothing touching or overlapping. Image format: landscape 5:1.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

Palette of the row, a sea turtle warrior of the abyss with Maori tattoos: matte black shell plates with thin glowing
cyan seams, bone white, blood red, warm orange-red coral, pale transparent blue air bubbles with a white highlight,
white sea foam.

1) Onu – À contre-courant (passive: no enemy can push him, pull him or move him): a heavy black spiked turtle shell seen from the front, planted firmly like a rock, with thin glowing cyan seams between its plates, and white water current lines splitting in two and flowing around it on both sides; deep sea teal background with a thin gold frame.
2) Onu – Bulle d'air (he places a big air bubble on the ground, a trap): one large round transparent pale blue air bubble resting on the sea floor, with a bright white highlight and a thin cyan rim, two tiny bubbles rising beside it; dark navy blue background.
3) Onu – Ressac (a bubble sucks in all the enemies around it; those caught are hurt and may be stuck): a large pale blue air bubble in the center with three bold white curved current arrows spiraling into it from the edges, and a small dark standing silhouette half swallowed by the bubble; deep indigo background.
4) Onu – Marteau de corail (a melee blow that knocks the target back): a huge war hammer whose head is a thick mass of stubby orange-red coral branches with small pale dots, its handle wrapped in dark cord, swung diagonally with a white impact burst and three short speed lines at the point of impact; dark blood red background.
5) Onu – Maelström (all his bubbles suck in at once, and allies inside them are healed): a great white and cyan whirlpool spiral seen from above, with two pale blue air bubbles caught in its arms and a small bright green cross glowing in its center; dark abyss blue-green background.
```

---

## 9. Deux autres revenants (1 planche, 2 créatures) <a id="revenants"></a>

Pour que les trois revenants de la Levée des morts ne soient pas trois fois le même. De gauche à droite : la
**revenante au linceul**, puis le **revenant fossoyé** (un ancien soldat). Même taille et même maigreur que le
premier revenant.

À joindre : [revenant-se.png](../src/assets/heroes/necro/revenant-se.png), « the first revenant: the two new ones
belong to the same group, same height, same thinness, same art style, same grey-green skin and neon green eyes, but
they are two different dead people, not copies of him », et [herni-se.png](../src/assets/heroes/necro/herni-se.png)
pour le style.

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/necro revenant-2-se revenant-3-se
```

```text
Character lineup sheet for a fantasy tactics video game: exactly two full-body undead creatures, standing side by
side in a single row, with a wide empty gap between them so that nothing touches or overlaps, same ground line, each
creature entirely visible from head to feet, nothing cropped, both in a 3/4 view seen from slightly above, body and
face turned toward the bottom-right of the image. Both are of ordinary human height, thin and frail, the same height
and the same build as the revenant in the attached reference.

Art style, to follow exactly (same as the attached references): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated cartoon proportions, simple
bold readable silhouettes with few large shapes; hair and torn cloth drawn as jagged triangular shards, stitches
and scars as short straight marks; eyes as tiny bright flat shapes; muted slightly desaturated palette with cold
grey, slate and bone tones, plus one saturated accent shared by both: acid neon green (#7CFF3A).

Faction look (Necro, necromancers and undead revenants): pale, sickly, cold skin tones (ashen blue-grey, pale grey
green, bone white); dark cloth, everything rusty, tattered and old. Both are freshly risen dead, raised by the same
necromancer as the revenant in the reference: grey-green skin, round blank solid flat acid neon green eyes, clods of
grave earth still on their shoulders, bare feet.

From left to right:
1) The shrouded revenant, a dead woman of ordinary human height, frail and bony: a long thin neck, a narrow face
   with hollow cheeks, the lower jaw hanging crooked to one side, long thin strands of pale grey hair falling over
   half the face; she is still wrapped in her burial shroud, a dirty off-white sheet torn into long jagged strips,
   tied at the chest with a knotted cord, one bony shoulder and both forearms bare, ribs showing through a tear; she
   leans forward, both thin arms stretched out in front of her, fingers long and spread, one leg dragging behind;
   a small rusty iron funeral lantern, unlit, hangs from the cord at her waist.
2) The gravedigger's revenant, a dead soldier of ordinary human height, just as thin: a bald head with a deep
   straight scar across the scalp, one eye socket empty and dark, the other eye round and neon green, a slack open
   mouth with a few crooked teeth; he stands twisted, one shoulder much lower than the other, one arm hanging very
   long almost to the knee, the other arm ending at the elbow in a stump wrapped in dark rags; the rusted remains of
   a dented iron breastplate hang from one strap over his sunken chest, torn dark grey trousers held by a rope, a
   length of broken rusty chain trailing from one ankle, a broken wooden grave cross still stuck in his back.

Never any pink or magenta on the creatures.
Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

---

## 10. Éléments posés au sol et effets de zone (2 planches) <a id="zones"></a>

Même principe que [prompts-zones.md](prompts-zones.md) : une planche de **boucles** pour ce qui reste posé sur le
plateau, une planche d'**effets joués une fois** pour ce qui se résout sur le coup. Chaque planche a son **gabarit** :
un losange quadrillé par image, au nombre de cases de la zone dans le jeu (relevé dans `src/engine/skillDefs.js`).

| Planche | Fichier | Compétence | Zone dans le jeu | Où | Ce qu'on voit |
| --- | --- | --- | --- | --- | --- |
| A1 | `bulle-air` | Bulle d'air (Onu) | **3 × 3** | sous les héros | un remous au sol couvert de bulles d'air qui montent |
| A2 | `mare` | Point d'eau (Sobek) | **2 × 2** | sous les héros | une mare d'eau verte, roseaux et rides |
| B1 | `bulle-eclat` | la bulle se referme (Ressac, Marteau de corail, Maelström) | **3 × 3** | par-dessus | la bulle enfle en dôme, se referme et éclate |
| B2 | `courant` | Ressac, Maelström (Onu) | **3 × 3** (la bulle qui aspire) | sous les héros | des bras d'eau en spirale tirés vers le centre |
| B3 | `brume` | Brume (Wakinya) | **2 × 2** | par-dessus | un banc de brume qui se lève et retombe |
| B4 | `grande-brume` | Grande brume (Wakinya) | **4 × 4** | par-dessus | le même, large : quatre cases de côté |
| B5 | `surgissement` | Levée des morts, Goule, Charnier (Félix) | **1 case** | sous les héros | la terre se fend, lueur verte, mottes projetées |

Rien à générer pour la **Foudre** de Wakinya (2 × 2 par éclair) ni la **Tempête blanche** de Snaer (rayon 2 autour
de lui) : le jeu a déjà `foudre` et `blizzard`, ils sont reliés.

**À joindre, pour chaque planche :** son gabarit, et une illustration de héros pour le style (par ex.
[onu-se.png](../src/assets/heroes/nalga/onu-se.png)).

- Planche A : [zones-huitiemes-a.png](gabarits/zones-huitiemes-a.png) (2 rangées × 4 images)
- Planche B : [zones-huitiemes-b.png](gabarits/zones-huitiemes-b.png) (5 rangées × 5 images)

```bash
python3 scripts/fx-sheet.py <planche A> 4 bulle-air mare
```

```bash
python3 scripts/fx-sheet.py <planche B> 5 bulle-eclat courant brume grande-brume surgissement
```

### Planche A : boucles des zones posées

```text
Visual effects sprite sheet for a fantasy tactics video game: two looping ground zones, four animation frames each,
8 images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 2 rows and 4 columns of equal cells. Image format: landscape with a 2:1 aspect ratio, highest
resolution available. Each row is one zone. In every row the four columns are four frames of a seamless loop that
plays forever: frame 4 must lead smoothly back into frame 1. There is no start and no end: all four frames have the
same size and the same intensity, only the shapes move a little from one frame to the next.

Template: the attached magenta image with grey gridded diamonds is the layout template. Each grey diamond is the
exact patch of ground of one frame, already seen from the game camera, and its grid shows the game tiles it covers.
Keep the same image size, and draw each frame exactly over its diamond: same position, same size, same four points,
the ground part of the effect covering the diamond up to its edges and never spilling outside it (only what rises
goes above it). The grid is a guide only: do not draw the grey fill, the grid lines or the outline in the result.

Camera and ground: every zone is seen from the same 3/4 view from above as an isometric game board. The zone covers a
square patch of flat ground, seen as a flat diamond (rhombus) about twice as wide as it is tall, with its four points
left, right, top and bottom; never a circle, never seen from the top, never from the side. The effect fills the whole
diamond up to its four points. In each cell the diamond is centred horizontally and sits in the lower part of the
cell, exactly at the same place and the same size in the four cells of a row, so that the frames line up when played
one after the other. The diamond is about 80% of the width of its cell. Both zones stay low: nothing rises higher
than a third of the width of the diamond.

No painted ground: the game board is already drawn under the effect. Never paint a ground tile, a floor, a slab, a
puddle or a colored sheet filling the diamond, unless a row asks for it: the effect is made of separate pieces placed
over the tiles, and the magenta background stays visible between them, inside the diamond too.
Row 2, the pond, is the exception: it is a pond, so it does fill its diamond.

ROW 1, air bubble trap of a sea turtle warrior, covering 3 by 3 game tiles (the template grid). No water sheet and no
ground at all: only air bubbles floating just above the tiles, with nothing under them, the magenta background
visible between them. One bubble floats over each of the nine tiles: a big one over the centre tile, four medium
ones over the tiles next to it, four small ones over the corner tiles, plus a few tiny ones in between. Every bubble
is a pale sky-blue faceted ball with a lighter pale cyan rim and one small white highlight facet, opaque. Under each
bubble, a very thin short white foam arc, like a ripple, marks the tile it floats over.
1) The nine bubbles in place, the big one lowest.
2) Every bubble bobbing: the big one risen slightly, the corner ones slightly lower, two tiny new bubbles appearing.
3) The big bubble at its highest (still low), the medium ones wobbling out of round, one tiny bubble popping into
   four tiny white drops.
4) The bubbles sinking back toward their places in frame 1.

ROW 2, watering hole of a crocodile warrior of the savanna, covering 2 by 2 game tiles (the template grid): a shallow
pond of calm water filling the diamond, with an
irregular muddy bank all around it, a few tufts of reeds and two round water lily leaves at the edges. Water is
blue-green and olive green with pale green ripple lines; mud is red ochre and brown; reeds are olive and straw yellow.
1) The pond, two concentric ripples spreading from its centre, the reeds upright.
2) The ripples wider, a new small ripple at the centre, the reeds leaning slightly to the right, one small bubble on
   the surface.
3) The first ripples reaching the bank and fading, the bubble bursting into a tiny ring, a lily leaf drifted a little.
4) The reeds back upright, a new ripple starting at the centre, leading back into frame 1.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze: water, bubbles, mist and light are drawn as solid opaque faceted shapes with sharp
edges. Light from the upper left.

Do not use any pink, magenta, violet or purple color in the effects. No character, no creature, no weapon, no ground
tiles, no floor texture, no scenery and no cast shadow: only the effect itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; nothing touches or crosses into another
cell, not even a drop, a bubble or a spark; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

### Planche B : effets joués une fois

```text
Visual effects sprite sheet for a fantasy tactics video game: five area effects, five animation frames each, 25 images
in total. Use the attached image only as a reference for the art style; do not draw that character or any character.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 6:5 aspect ratio, highest
resolution available. Each row is one effect. In every row the five columns are the five steps of the same animation,
from left to right: 1) the very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost
gone.

Template: the attached magenta image with grey gridded diamonds is the layout template. Each grey diamond is the
exact patch of ground of one frame, already seen from the game camera, and its grid shows the game tiles it covers.
Keep the same image size, and draw each frame exactly over its diamond: same position, same size, same four points,
the ground part of the effect covering the diamond up to its edges and never spilling outside it (only what rises
goes above it). The grid is a guide only: do not draw the grey fill, the grid lines or the outline in the result.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect is
centred on a patch of flat ground seen as a flat diamond twice as wide as it is tall; what rises (water, mist, earth)
goes straight up. In each cell the effect is centred horizontally and its ground centre sits at the same place in the
five cells of a row. On the ground the effect never grows wider than its diamond in the template.

No painted ground: the game board is already drawn under the effect. Never paint a ground tile, a floor, a slab, a
puddle or a colored sheet filling the diamond, unless a row asks for it: the effect is made of separate pieces placed
over the tiles, and the magenta background stays visible between them, inside the diamond too.

ROW 1, the air bubble trap snaps shut, on 3 by 3 game tiles: the small bubbles gather into one giant air bubble that
closes over the nine tiles and bursts. No water and no ground under it. The bubble is a pale sky-blue faceted ball
with a pale cyan rim and big white highlight facets, opaque; drops and foam are white.
1) Nine small bubbles over the nine tiles, drifting toward the centre.
2) The bubbles merged into one low dome over the centre, already covering most of the diamond, a few small bubbles
   still joining it.
3) Peak: a huge closed round bubble as tall as the diamond is wide, resting on the whole diamond, with big white
   highlight facets and a bright cyan rim.
4) The bubble bursting: its shell broken into large pale blue shards flying outward and upward, a ring of white drops
   flung all around.
5) A few small pale blue shards and white drops still falling, almost gone.

ROW 2, undertow current, on 3 by 3 game tiles: separate ribbons of water gliding just above the ground, spiralling
inward toward the centre of the diamond. Only the ribbons are drawn, with magenta between them: no filled sheet of
water. Ribbons are sea green and teal with white foam crests and thin pale cyan streaks.
1) Four short curved ribbons at the four points of the diamond, pointing inward.
2) The ribbons longer, curling toward the centre, white foam crests on their inner edge, small bubbles carried along.
3) Peak: long spiral ribbons sweeping over the nine tiles and meeting at the centre in a tight white foam knot,
   bubbles rushing inward along them.
4) The ribbons thinning and shortening toward the centre, foam breaking up.
5) A small ring of foam and three bubbles at the centre, almost gone.

ROW 3, storm fog, on 2 by 2 game tiles: a bank of fog floating over the four tiles to hide whoever stands there, then
thinning out. Only fog: nothing on the ground under it. The fog is tall: at its peak it is as tall as the diamond is
wide. It is drawn as large rounded but faceted solid puffs in white, pale grey and light blue-grey, opaque; two tiny
cyan sparks inside it.
1) Four small wisps of fog, one over each tile, floating low.
2) The wisps grown into puffs that touch each other, swelling upward.
3) Peak: a tall solid billowing bank of fog over the four tiles, rising high above them, nothing seen through it, two
   tiny cyan sparks.
4) The bank breaking into separate puffs, thinner, drifting slightly outward.
5) A few small thin puffs over the tiles, almost gone.

ROW 4, great storm fog, on 4 by 4 game tiles: the same fog as row 3 but over a much larger patch, so it is made of
many more puffs of the same size, not of bigger puffs: about sixteen puffs, one per tile. Only fog: nothing on the
ground under it. Same colors as row 3, with four tiny cyan sparks.
1) Sixteen small wisps of fog, one over each tile, floating low.
2) The wisps grown into puffs that touch each other, swelling upward everywhere.
3) Peak: a wide solid billowing bank of fog over the sixteen tiles, as tall as half the width of the diamond, nothing
   seen through it, four tiny cyan sparks.
4) The bank breaking into separate puffs, thinner, drifting slightly outward.
5) A few small thin puffs over the tiles, almost gone.

ROW 5, the dead rise from the ground, on a single game tile: the earth of this one tile splits open and something
bursts out of it (the creature itself is not drawn). No ground tile is painted: only the cracks, the light and the
flying earth. Clods are dark brown and grey-brown; the light in the cracks is acid neon green (#7CFF3A) drawn as flat
sharp shapes; a few small bone-white splinters.
1) Three thin dark cracks at the centre of the tile, a thin line of neon green inside them.
2) The cracks wider, in a star shape, neon green light filling them, small clods lifting off around them.
3) Peak: a crown of dark earth clods and stones thrown high, flat neon green shards of light shooting straight up from
   the centre, a few bone splinters flying.
4) The clods falling back, the green shards short and thin, the cracks closing.
5) A few scattered clods and one last thin green line, almost gone.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze: water, bubbles, mist and light are drawn as solid opaque faceted shapes with sharp
edges. Light from the upper left.

Do not use any pink, magenta, violet or purple color in the effects. No character, no creature, no weapon, no ground
tiles, no floor texture, no scenery and no cast shadow: only the effect itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; nothing touches or crosses into another
cell, not even a drop, a bubble or a spark; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

---

## 11. Poses de combat et animation de sélection (10 planches) <a id="poses"></a>

Deux planches par héros, cinq figures chacune, sur une seule ligne. Joindre à chaque fois l'image installée du héros
(le lien est donné dans chaque sous-partie) : c'est elle qui fixe le personnage.

### 11.1 Sobek — Zamba, Guerrier <a id="poses-sobek"></a>

**Poses de combat.** Joindre [sobek-se.png](../src/assets/heroes/zamba/sobek-se.png).

```bash
python3 scripts/pose-sheet.py <planche> zamba sobek
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Sobek, a Nile crocodile standing upright like a man, tall, long and heavy, olive green and golden yellow hide with dark blotches and a pale cream belly, rows of angular armor plates down his back, a very long thick tail lying on the ground behind him, a long flat snout with big uneven teeth and a scar, white clay war paint, a red checked cloth at the waist with a beaded belt and crocodile teeth, a stacked bead collar, brass rings, and in his right hand a large African ceremonial sword with a crescent tip and thin curved hooks along the blade. His left hand is open, claws spread.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: he coils even lower on his bent legs, twists his torso back and draws the hooked sword far behind his shoulder, the open left hand stretched forward, jaws opening, the tail curled on the ground like a spring.
3) Strike release: he lunges toward the bottom-right, the sword swept across in front of him at arm's length, jaws wide open, body stretched low, the tail straight behind him as a counterweight.
4) Hurt: thrown backward toward the upper-left, snout turned up and jaws clenched, eyes shut, sword arm flung wide, the tail lifted off the ground.
5) Knocked out: lying flat on his belly, limbs spread, the long tail stretched out limp, snout on the ground with the jaws closed, eyes closed, the sword lying beside his open hand.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
```

**Animation de sélection.** Joindre [sobek-se.png](../src/assets/heroes/zamba/sobek-se.png).

```bash
node scripts/signature-sheet.mjs <planche> zamba sobek --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Sobek, a Nile crocodile standing upright like a man, tall, long and heavy, olive green and golden yellow hide with dark blotches and a pale cream belly, rows of angular armor plates down his back, a very long thick tail lying on the ground behind him, a long flat snout with big uneven teeth and a scar, white clay war paint, a red checked cloth at the waist with a beaded belt and crocodile teeth, a stacked bead collar, brass rings, and in his right hand a large African ceremonial sword with a crescent tip and thin curved hooks along the blade. His left hand is open, claws spread. Draw this same character five times, as the five keyframes of a short "jaws of the ambusher" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He sinks very low, almost on all fours, the free hand touching the ground, the sword held back along his side, jaws shut, eyes fixed ahead.
3) Climax: he rears up to his full height, head thrown toward the upper-right, jaws snapped wide open showing every tooth, the sword raised high above his head, the tail lifted and curled off the ground.
4) He comes back down, jaws half closed, the sword lowering, the tail dropping back to the ground.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot (it
does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, a tail, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
Image format 3:1, highest resolution available.
```

### 11.2 Félix — Nécro, Mage <a id="poses-felix"></a>

**Poses de combat.** Joindre [felix-se.png](../src/assets/heroes/necro/felix-se.png).

```bash
python3 scripts/pose-sheet.py <planche> necro felix
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Felix, a very tall, very thin, stooped living corpse dressed like a ragged stage magician, with ashen grey-green skin (a full face of skin and flesh, not a skull), a long hooked nose, a thin smile showing long teeth, two small neon green eyes, long lank pale blond hair, a tall crooked black top hat with a dark red band and a rusty key, a torn black tailcoat with two long ragged tails, a burgundy waistcoat, a crooked bow tie, torn black trousers, pointed shoes with spats, a collar of black crow feathers on one shoulder, a heavy chain with a large iron padlock on his chest, a big iron ring of cemetery keys in his right hand, an ornate iron lantern filled with flat acid neon green light in his raised left hand, and an iron shackle with broken chain links on one ankle.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) cast wind-up, 3) cast release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Cast wind-up: he draws himself up straight and pulls the lantern back against his chest, elbow bent, the ring of keys raised high above his head, chin lifted, the coat tails swinging behind him.
3) Cast release: he thrusts the lantern forward at arm's length toward the bottom-right, leaning into the gesture on one long bent leg, the key ring swept down behind him, the hair and the coat tails thrown back.
4) Hurt: bent backward toward the upper-left, one hand pressing the top hat onto his head, the lantern swinging wildly at the end of his arm, teeth bared, the keys scattered on their ring.
5) Knocked out: collapsed on his back in a heap of long limbs and torn coat tails, the top hat rolled beside his head, the lantern lying on its side with its green light reduced to a small flat shape, the key ring on the ground.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
```

**Animation de sélection.** Joindre [felix-se.png](../src/assets/heroes/necro/felix-se.png).

```bash
node scripts/signature-sheet.mjs <planche> necro felix --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Felix, a very tall, very thin, stooped living corpse dressed like a ragged stage magician, with ashen grey-green skin (a full face of skin and flesh, not a skull), a long hooked nose, a thin smile showing long teeth, two small neon green eyes, long lank pale blond hair, a tall crooked black top hat with a dark red band and a rusty key, a torn black tailcoat with two long ragged tails, a burgundy waistcoat, a crooked bow tie, torn black trousers, pointed shoes with spats, a collar of black crow feathers on one shoulder, a heavy chain with a large iron padlock on his chest, a big iron ring of cemetery keys in his right hand, an ornate iron lantern filled with flat acid neon green light in his raised left hand, and an iron shackle with broken chain links on one ankle. Draw this same character five times, as the five keyframes of a short "the conjurer opens his act" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He takes off his top hat with the key hand and sweeps it low in front of him in a deep theatrical bow, one leg stepped back, the lantern held out to the side, hair hanging forward.
3) Climax: he straightens up to his full height, hat back on his head, the lantern raised as high as his arm can reach toward the upper-right, the ring of keys held out wide on the other side, head tilted back with a wide toothy grin, the coat tails spread.
4) He lowers the lantern to shoulder height and brings the keys back down, the grin settling into his thin smile.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot (it
does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, a tail, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
Image format 3:1, highest resolution available.
```

### 11.3 Wakinya — Kawap, Mage <a id="poses-wakinya"></a>

**Poses de combat.** Joindre [wakinya-se.png](../src/assets/heroes/kawap/wakinya-se.png).

```bash
python3 scripts/pose-sheet.py <planche> kawap wakinya
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Wakinya, an old, thin, frail reptile shaman with sandy yellow scales, a narrow lizard snout, eyes closed with a thin line of electric blue light under the lids, a tall topknot and a very long beard both made of white and pale blue-grey cloud lumps, two cloud whiskers, an indigo loincloth, a beaded belt, a long turquoise and bone necklace, brass arm rings, red wrappings on the wrists and ankles and two white and turquoise feathers in the topknot. He has no weapon. He never stands and never touches the ground: he sits cross-legged in a lotus pose on a small flat-bottomed thundercloud, dark slate underneath and pale on top, with a few short forked bolts of pale electric blue lightning under it, his thin tail hanging over its edge. In every pose the cloud is under him, at the same height above the invisible ground line.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) cast wind-up, 3) cast release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Cast wind-up: still seated on the cloud, he raises both thin arms above his head, hands open and fingers spread toward the sky, back arched, the beard lifting, eyes opening to two bright electric blue slits.
3) Cast release: he throws both arms forward and down toward the bottom-right, fingers pointed, leaning out over the front edge of the cloud, mouth open in a shout, the cloud tilted forward under him.
4) Hurt: knocked backward toward the upper-left, legs coming out of the lotus, arms flailing, eyes wide open, the cloud squashed and tilted under him, the topknot blown sideways.
5) Knocked out: lying on his back across the cloud, arms and tail hanging limp over its edges, eyes closed, the cloud flattened, thin and pale, sunk down almost to the ground line, with no lightning under it.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
```

**Animation de sélection.** Joindre [wakinya-se.png](../src/assets/heroes/kawap/wakinya-se.png).

```bash
node scripts/signature-sheet.mjs <planche> kawap wakinya --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Wakinya, an old, thin, frail reptile shaman with sandy yellow scales, a narrow lizard snout, eyes closed with a thin line of electric blue light under the lids, a tall topknot and a very long beard both made of white and pale blue-grey cloud lumps, two cloud whiskers, an indigo loincloth, a beaded belt, a long turquoise and bone necklace, brass arm rings, red wrappings on the wrists and ankles and two white and turquoise feathers in the topknot. He has no weapon. He never stands and never touches the ground: he sits cross-legged in a lotus pose on a small flat-bottomed thundercloud, dark slate underneath and pale on top, with a few short forked bolts of pale electric blue lightning under it, his thin tail hanging over its edge. In every pose the cloud is under him, at the same height above the invisible ground line. Draw this same character five times, as the five keyframes of a short "the storm gathers" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) Still in the lotus, he brings his two hands together in front of his chest, palm against palm, head bowed, the cloud under him swelling a little taller and darker.
3) Climax: he spreads both arms wide open at shoulder height, palms up, head lifted, eyes open and filled with flat electric blue, the cloud puffed up to its biggest and darkest, the beard and topknot lifted, the forked bolts under the cloud longer.
4) He lowers his hands back toward his knees, eyes closing again, the cloud settling back to its size.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot (it
does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, a tail, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
Image format 3:1, highest resolution available.
```

### 11.4 Snaer — Dévian, Assassin <a id="poses-snaer"></a>

**Poses de combat.** Joindre [snaer-se.png](../src/assets/heroes/devian/snaer-se.png).

```bash
python3 scripts/pose-sheet.py <planche> devian snaer
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Snaer, a snow leopard standing upright on two legs, lean, long-limbed and supple, with thick white and pale grey fur covered in dark charcoal rosettes, a pale unspotted chest, a very long thick ringed tail, bare padded feet, pale ice-blue eyes, a long scar across the left eye, three thin braided plaits of fur with bone beads, two huge pauldrons made of horned beast skulls with solid icy cyan light in their eye sockets, a ruff of white fur, a short tattered slate blue cloak, fur-trimmed leather bracers, slate blue trousers with a faded blue sash and a bronze buckle, both hands wreathed in a small flame of flat icy cyan, and a Viking seax in each hand: a long single-edged knife with a pale steel blade etched with cyan runes and an antler grip.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: crouched very low on bent legs, weight on the back foot, both seaxes drawn back behind his hip, shoulders hunched under the skull pauldrons, ears flat, tail coiled, eyes locked ahead.
3) Strike release: he pounces toward the bottom-right, body stretched almost horizontal, the front seax thrust forward at arm's length, the other one swept out behind him, the tail straight out as a counterweight, fangs bared.
4) Hurt: thrown backward toward the upper-left, back arched, one arm across his chest, ears flat, eyes shut, mouth open in a snarl, the tail whipped up.
5) Knocked out: lying on his side, limbs loose, the tail curled limp on the ground, eyes closed, the two seaxes fallen beside his open hands, the cyan flames on his hands gone and the cyan light in the skull pauldrons dimmed to a thin flat line.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
```

**Animation de sélection.** Joindre [snaer-se.png](../src/assets/heroes/devian/snaer-se.png).

```bash
node scripts/signature-sheet.mjs <planche> devian snaer --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Snaer, a snow leopard standing upright on two legs, lean, long-limbed and supple, with thick white and pale grey fur covered in dark charcoal rosettes, a pale unspotted chest, a very long thick ringed tail, bare padded feet, pale ice-blue eyes, a long scar across the left eye, three thin braided plaits of fur with bone beads, two huge pauldrons made of horned beast skulls with solid icy cyan light in their eye sockets, a ruff of white fur, a short tattered slate blue cloak, fur-trimmed leather bracers, slate blue trousers with a faded blue sash and a bronze buckle, both hands wreathed in a small flame of flat icy cyan, and a Viking seax in each hand: a long single-edged knife with a pale steel blade etched with cyan runes and an antler grip. Draw this same character five times, as the five keyframes of a short "the blades of the north" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He rises out of his crouch and crosses the two seaxes in front of his chest, blade against blade, head lowered, eyes looking up from under his brow, tail swaying.
3) Climax: he snaps both arms wide open, a seax pointing out on each side, chest out and head thrown back in a silent roar toward the upper-right, fangs bared, the cloak and the three plaits flung back, the cyan flames on his hands at their tallest, the tail raised in a high curve.
4) He spins one seax back into a reverse grip and sinks toward his crouch, the tail coming down.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot (it
does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, a tail, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
Image format 3:1, highest resolution available.
```

### 11.5 Onu — Nalga, Soutien <a id="poses-onu"></a>

**Poses de combat.** Joindre [onu-se.png](../src/assets/heroes/nalga/onu-se.png).

```bash
python3 scripts/pose-sheet.py <planche> nalga onu
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Onu, a massive sea turtle standing upright on two short, very thick legs, with a huge barrel chest and enormous shoulders, deep matte black skin with large blood-red patches on the forearms, shins and head, an off-white throat, jaw and chest plate, a hooked beak and two narrow red eyes, a very thick black shell of hexagonal plates with thin glowing cyan seams, a few blood-red plates and enormous jagged rock spikes rising from its back, Maori-style spiral tattoos, a woven cord belt with a bone hook pendant, a short skirt of dark seaweed strips, a necklace of shark teeth and one pearl, and a gigantic war hammer of orange-red living coral, as tall as he is, held in his right hand only. His left hand is open, palm up, with a few round pale blue air bubbles rising from it.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: he plants his feet wide and heaves the coral hammer up and back over his right shoulder with one arm, the left hand closing into a fist in front of him, beak clenched, the shell tilting back.
3) Strike release: he brings the hammer down in front of him toward the bottom-right, the coral head just above the ground, his whole heavy body bent forward behind the blow, the left arm thrown back.
4) Hurt: rocked backward toward the upper-left, one foot off the ground, head pulled halfway back into the shell, eyes shut, the hammer dragged behind him, no bubbles in his hand.
5) Knocked out: fallen on his back, lying on his shell with its spikes on the ground, short legs and arms hanging loose in the air, head lolling to the side, eyes closed, the coral hammer lying on the ground beside him.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
```

**Animation de sélection.** Joindre [onu-se.png](../src/assets/heroes/nalga/onu-se.png).

```bash
node scripts/signature-sheet.mjs <planche> nalga onu --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Onu, a massive sea turtle standing upright on two short, very thick legs, with a huge barrel chest and enormous shoulders, deep matte black skin with large blood-red patches on the forearms, shins and head, an off-white throat, jaw and chest plate, a hooked beak and two narrow red eyes, a very thick black shell of hexagonal plates with thin glowing cyan seams, a few blood-red plates and enormous jagged rock spikes rising from its back, Maori-style spiral tattoos, a woven cord belt with a bone hook pendant, a short skirt of dark seaweed strips, a necklace of shark teeth and one pearl, and a gigantic war hammer of orange-red living coral, as tall as he is, held in his right hand only. His left hand is open, palm up, with a few round pale blue air bubbles rising from it. Draw this same character five times, as the five keyframes of a short "breath of the deep" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He lowers his head and brings the open left hand down in front of his chest, palm up, the hammer still resting on the ground; the bubbles gather close above the palm.
3) Climax: he raises the left arm high toward the upper-right, hand wide open, chin lifted and beak open, and a tall column of round air bubbles rises from his palm, the biggest one above his head; the cyan seams of his shell at their brightest.
4) He lowers the arm back to mid-height, only three small bubbles left above the palm.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot (it
does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, a tail, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
Image format 3:1, highest resolution available.
```

## 12. Mitsuki — Hexapoda, Tank (reine abeille au miroir de bronze) <a id="mitsuki"></a>

Fiche validée, **pas encore entrée dans le jeu**. Une tank qui ne protège personne directement : elle tient le
terrain. Son miel ralentit, son alvéole fige, son miroir aveugle. Elle vole, donc elle va où elle veut ; son armure
est mince, mais le miel la répare. « Mitsu » : le miel, en japonais.

Son style : la **reine-chamane du soleil**, le Japon d'avant les samouraïs (époques Yayoi et Kofun) : miroir de
bronze sacré, armure de plaques rivetées comme celles des statuettes haniwa, perles courbes magatama, couronne
solaire. Aucun autre Hexapoda n'y touche (sumo, garde, assassin, samouraï, danse lunaire, kabuki, geisha).

| PV | Armure | DEF | MOUV | ATT | TIR | Allonge | Portée | SORT |
|---|---|---|---|---|---|---|---|---|
| 13 | 5 | 4 | 5 | 5 | 0 | 1 | 3 | 0 |

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Vol de la reine | Passif | – | Elle **vole** : elle passe par-dessus les héros et les obstacles, et son propre miel ne la ralentit pas. |
| Gelée royale | Passif | – | Si elle commence son activation sur une case de **miel**, elle regagne **1 armure** (sans dépasser son maximum). |
| Miel | I | 2 PE | Couvre de miel une zone de **2 × 2 cases** à portée, jusqu'à la fin du tour de jeu suivant. Tout ennemi qui y entre ou y commence son activation subit **-2 MOUV**. **Deux nappes** au plus : la plus ancienne disparaît. |
| Reflet | I | 2 PE | Braque son miroir de bronze sur un ennemi à portée, en ligne de vue. 1D6 : sur **3+**, il est **aveuglé**. |
| Alvéole | II | 3 PE | Scelle dans la cire un ennemi à portée. 1D6 : sur **4+**, il est **immobilisé** ; sur **2+** s'il se trouve dans le miel. |
| Soleil levant | III | 4 PE | Elle lève le miroir au-dessus de sa couronne : chaque ennemi à **3 cases** ou moins, en ligne de vue, est **aveuglé** et perd **1 PV**. |

Ce qui la sépare d'Akito : il est le rempart, il prend les coups d'un allié et repousse l'ennemi hors du cercle.
Elle choisit où l'adversaire peut encore marcher et qui peut encore viser.

Slug des fichiers : `hexapoda/mitsuki`. Taille voulue : celle de Shinzu, en plus large (le bouclier compris).

À joindre : [shinzu-se.png](../src/assets/heroes/hexapoda/shinzu-se.png) et
[akito-se.png](../src/assets/heroes/hexapoda/akito-se.png), en précisant « use the attached images as a reference for
the art style and the faction look, not to copy these characters ». Ton image d'inspiration, si tu la joins : « only
a loose inspiration for the idea of a queen bee with a fur collar, a crown and a large hexagon shield ; not for the
style, not to be copied ».

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/hexapoda mitsuki-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached references): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; fur drawn as big jagged triangular shards, wings as flat
pale panes divided by a few straight veins; eyes as bright flat shapes.

Color balance, very important: a warm, rich palette of honey gold, bronze, very dark brown-black and ivory, which
must NOT be monochrome: three accent colors break it in small but clearly visible areas, deep jade green, dark
lacquer red and turquoise-cyan. The accents are muted and elegant, never loud: no pure bright red, no pure white,
no pure black. About two thirds of the figure are gold, bronze, dark lacquer and ivory; one third carries the accents.

Faction look (Hexapoda, insect warriors with an ancient Japanese look): an upright humanoid insect, chitin shell
shaped like lacquered plates, very dark brown-black lacquer; two antennae; amber (#f59e0b) is the faction accent (small amber
resin beads).

Mitsuki, the queen bee, shaman-queen of the sun, a heavy guardian who holds the ground. She is an INSECT, not a
human in a costume: a real queen bee standing upright, tall, broad and regal, with a wide chest, a narrow waist and
a long, heavy, pointed abdomen hanging behind her, with wide bands of honey gold and very dark brown-black. Nothing human about
her: no human face, no skin, no nose, no lips, no hair.
Her head is a true bee head in very dark brown-black chitin: a short triangular face, two large almond-shaped eyes of
solid flat turquoise-cyan (the only cyan on the figure), small mandibles, two long segmented antennae banded in gold and black, bent forward. On her head, a golden sun
crown in the style of ancient Japanese gilt-bronze crowns: a low band carrying tall thin upright plates cut like
rays of the rising sun, the tallest in the middle, with small round jade-green beads hanging from them and one large
amber stone at the center of the brow.
Around her neck and shoulders, a huge thick collar of ivory-white bee fur with pale cream shadow facets, drawn as big jagged
shards, the widest part of her silhouette. Over it, three long necklaces of curved comma-shaped jade-green beads
(magatama, deep green jade with a lighter green facet) mixed with small round gold and amber beads, hanging down to her chest.
Her armor is an ancient Japanese cuirass of the kind worn by haniwa clay warriors: wide horizontal bands of very
dark brown-black lacquer, each band edged with a thin gold line and laced to the next with thin cords of dark
lacquer red, with rows of large round gilt-bronze rivets, covering her chest and waist like a
barrel, with a flared skirt of the same riveted bands over her hips and two rounded riveted shoulder guards showing
under the fur. Under the riveted skirt, a longer underskirt of deep jade-green cloth with a thin gold geometric border shows a
little at the hips and behind the legs. A thick twisted rope of ivory white tied around the waist, with one large amber bead.
Four arms and two legs, thin and jointed, in very dark brown-black chitin with honey-gold bands; the two lower arms are small and
folded against her waist. Short sturdy legs ending in small clawed insect feet, a tuft of ivory fur at the knee.
On her back, two pairs of long, narrow, upright bee wings, pale ivory with a faint cool tint, drawn as flat opaque panes with a few straight veins and a thin honey-gold edge, spread wide behind her like a halo.
Her shield, held in front of her on her left upper arm, is the main object of the picture and almost as tall as
her torso: a great sacred mirror of polished bronze, entirely made of bronze, hexagonal like a honeycomb cell, with
a wide raised rim. Its face is a smooth warm gold-bronze surface made of a few large flat facets, the brightest
facet a pale yellow, as if it caught the sun; around the rim, a ring of small hexagonal cells in relief and a row of
round rivets, with a little jade-green patina in the hollows of the rim; at each of the six corners, a small amber
stone. Two long tassels of dark lacquer red cord hang from its lower edge. No red plates on the shield.
In her right upper hand, raised, a short ritual bronze spearhead blade of ancient Japanese design: a broad
leaf-shaped bronze blade with a bright gold edge and central rib and a little jade-green patina near the grip, on a
short dark lacquered grip wrapped in dark red cord. A thick slow
drop of amber honey, drawn as a solid faceted shape, hangs from the tip of the blade, and two more hang from the
lower rim of the mirror.
She hovers just above the ground, her feet hanging a little, upright and calm, chin high, the mirror turned toward
the viewer's right: a queen who does not step aside.
Colors: mostly honey gold, bronze, very dark brown-black lacquer and ivory fur. Accents: deep jade green (the
necklaces, the underskirt, the crown beads, the patina), dark lacquer red (the armor cords, the grip, the two
tassels), turquoise-cyan only for the eyes.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

Si le générateur la dessine en femme déguisée, ajouter en tête de sa description : « A real insect: a bee head with
compound eyes and mandibles, a hard chitin body, no human anatomy at all. »

---

## 13. Mitsuki : icônes, poses et animation de sélection <a id="mitsuki-suite"></a>

### 13.1 Icônes (6 icônes, une rangée)

Joindre [icones-style-scribs.png](references-icones/icones-style-scribs.png) comme **référence de style**. Fond noir
habituel. Une seule rangée de **6 icônes**, dans l'ordre des compétences du jeu : Vol de la reine, Gelée royale, Miel,
Reflet, Alvéole, Soleil levant. Envoie-moi la planche, je la découpe et je la range dans `icons/hexapoda`.

```text
Game ability icon sheet: exactly 6 square icons in a single row, read left to right, all the same size, perfectly
aligned, separated by wide pure black (#000000) gutters, nothing touching or overlapping. Image format: landscape 6:1.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

Palette of the row, a queen bee shaman-queen of the sun with a sacred bronze mirror: honey gold and amber, polished
bronze, very dark brown-black lacquer, ivory white fur, deep jade green, dark lacquer red, a little turquoise-cyan.

1) Mitsuki – Vol de la reine (passive: she flies over heroes and obstacles): two pairs of long pale ivory bee wings with a gold edge, spread wide and seen from the front, with a small golden sun crown floating between them and two short white lift lines under them; deep jade green background with a thin gold frame.
2) Mitsuki – Gelée royale (passive: standing on her honey, she regains armor): a single golden hexagonal honeycomb cell filled with thick pearly ivory royal jelly, with a small bright shield shape glowing in its center and one drop rising from it; warm dark amber-brown background with a thin gold frame.
3) Mitsuki – Miel (a pool of honey on the ground that slows the enemies who step in it): a thick puddle of glossy amber honey seen from above at an angle, with a dark clawed foot stuck in it, two long sticky honey strands stretching up from the foot; dark brown-black background.
4) Mitsuki – Reflet (she turns her bronze mirror on one enemy to blind him): a round polished bronze mirror tilted to one side, a single sharp white beam of light shooting from it diagonally to a small dark eye shape that is closed and struck by the beam; deep indigo blue background.
5) Mitsuki – Alvéole (she seals an enemy in wax, who can no longer move): a small dark standing silhouette locked inside one big hexagonal cell of pale golden wax, the cell closed by a flat wax cap, with a thin drip of honey running down its side; deep dark lacquer red background.
6) Mitsuki – Soleil levant (she raises the mirror above her crown: every enemy around her is blinded and hurt): a hexagonal bronze mirror held up at the top of the icon, blazing like a rising sun, with wide flat white and gold rays fanning out from it in all directions, and three tiny dark silhouettes at the bottom shielding their eyes; rich vermilion red-orange background.
```

### 13.2 Poses de combat (une ligne de 5)

Joindre [mitsuki-se.png](../src/assets/heroes/hexapoda/mitsuki-se.png).

```bash
python3 scripts/pose-sheet.py <planche> hexapoda mitsuki
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Mitsuki, a queen bee standing upright and hovering just above the ground, never walking, with a very dark brown-black chitin body, a bee head with two large turquoise-cyan eyes and two banded antennae, a golden sun crown of upright ray plates with jade-green beads and an amber brow stone, a huge collar of ivory-white fur, long necklaces of jade-green comma-shaped beads and gold beads, a cuirass of dark lacquered bands with gold rivets and thin dark red cords, a thick ivory rope belt with an amber bead, a jade-green underskirt, a long heavy abdomen banded in honey gold and dark brown, four arms (the two lower ones small, hands on her hips), two pairs of long pale ivory wings with a gold edge spread behind her, a large hexagonal shield that is a sacred mirror of polished bronze with amber stones at its corners and two dark red tassels on her left arm, and a short leaf-shaped bronze blade in her raised right hand, with thick drops of amber honey hanging from the blade and from the shield. In every pose she hovers at the same small height above the invisible ground line, except the last one.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: she pulls the bronze mirror shield in tight against her chest, leans back in the air and draws the bronze blade far back behind her shoulder, wings swept back and up, abdomen curled forward under her.
3) Strike release: she darts forward toward the bottom-right and thrusts the bronze blade out at arm's length, the shield swung aside on her left to open the way, wings flat out behind her, the abdomen stretched back, honey drops flung from the blade.
4) Hurt: knocked backward toward the upper-left, curled up behind the mirror shield held in front of her face and chest, head turned away, antennae flattened, wings crumpled and bent, legs pulled up.
5) Knocked out: fallen on the ground, lying on her side on her folded wings, the abdomen limp, the four arms loose, eyes dimmed to a dull dark teal, the crown tilted, the mirror shield lying flat on the ground beside her and the blade fallen from her hand.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
```

### 13.3 Animation de sélection

Joindre [mitsuki-se.png](../src/assets/heroes/hexapoda/mitsuki-se.png).

```bash
node scripts/signature-sheet.mjs <planche> hexapoda mitsuki --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Mitsuki, a queen bee standing upright and hovering just above the ground, never walking, with a very dark brown-black chitin body, a bee head with two large turquoise-cyan eyes and two banded antennae, a golden sun crown of upright ray plates with jade-green beads and an amber brow stone, a huge collar of ivory-white fur, long necklaces of jade-green comma-shaped beads and gold beads, a cuirass of dark lacquered bands with gold rivets and thin dark red cords, a thick ivory rope belt with an amber bead, a jade-green underskirt, a long heavy abdomen banded in honey gold and dark brown, four arms (the two lower ones small, hands on her hips), two pairs of long pale ivory wings with a gold edge spread behind her, a large hexagonal shield that is a sacred mirror of polished bronze with amber stones at its corners and two dark red tassels on her left arm, and a short leaf-shaped bronze blade in her raised right hand, with thick drops of amber honey hanging from the blade and from the shield. Draw this same character five times, as the five keyframes of a short "rising sun" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She lowers the blade to her side and brings the mirror shield up in front of her chest with both upper arms, head bowed over it, wings half folded.
3) Climax: she lifts the mirror shield high above her crown with both upper arms, its bright face turned toward the viewer's right, head thrown back, wings spread to their widest and highest, the abdomen stretched down, the two small lower arms opened wide.
4) She brings the shield back down to her left side and raises the blade again, wings settling.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot,
hovering at the same height in the five poses.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, a tail, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
Image format 3:1, highest resolution available.
```

---

## 14. Brenna — Nains, Mage (naine du feu et de l'eau) <a id="brenna"></a>

Fiche proposée, **pas encore entrée dans le jeu** ; le nom est provisoire. Huitième héros des nains et leur première
mage : le feu de la forge pour blesser, l'eau de la trempe pour soigner, les marteaux pour réparer les armures.

| PV | Armure | DEF | MOUV | ATT | TIR | Allonge | Portée | SORT |
|---|---|---|---|---|---|---|---|---|
| 15 | 0 | 4 | 5 | 2 | 0 | 1 | 5 | 5 |

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Fille de la forge | Passif | – | Elle **ignore l'aveuglement et l'immobilisation**. |
| Rosée | I | 2 PE | Des gouttelettes s'accrochent à un **allié** à portée (ou à elle-même), jusqu'à la fin du tour de jeu. Chaque **critique** qu'il réussit en attaquant lui rend **1 PV**. Une seule Rosée à la fois. |
| Souffle de braise | I | 2 PE | Elle souffle le feu sur une **ligne de 3 cases** devant elle : **-2 PV** à chaque héros touché, **alliés compris**. 1D6 par héros touché : sur **3+**, il est **brûlé**. |
| Danse des enclumes | II | 3 PE | Marteaux et enclumes dansent autour d'elle : chaque **allié à 2 cases** ou moins regagne **1 armure** (sans dépasser son maximum). |
| Trempe | III | 4 PE | Le feu puis l'eau, sur un héros à portée. **Ennemi** : **-2 PV**, et **-2 PV de plus s'il brûle** (la brûlure s'éteint). **Allié** : **+2 PV** et ses états sont retirés. |

Rosée, Souffle de braise et Danse des enclumes viennent de ta demande ; les coûts, les -2 PV du souffle, le rayon et le
montant de la danse, le SORT à 5 et la Trempe (une quatrième compétence, de rang III) sont mes propositions.

Slug des fichiers : `nain/brenna`. Taille voulue : celle de Faria.

À joindre : [faria-se.png](../src/assets/heroes/nain/faria-se.png) et
[bromm-se.png](../src/assets/heroes/nain/bromm-se.png), en précisant « use the attached images as a reference for
the art style and the faction look, not to copy these characters ». Tes deux images d'inspiration, si tu les joins :
« only a loose inspiration for the idea (the cheerful round face and the forked staff of the first, the robe and the
fire-colored hair of the second) ; not for the style, not to be copied ».

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/nain brenna-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached references): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; hair drawn as big chunky triangular shards; eyes as bright
flat shapes.

Faction look (Dwarves, mountain clans): short and extremely wide, about three heads tall, built like a boulder,
big strong forearms and hands, tiny stubby legs; face visible with a big round nose and thick eyebrows; oversized
gear almost as big as its owner; glowing runes as the saturated accent.

Brenna, the dwarf mage of fire and water, a woman: a short, very wide, round and sturdy dwarf woman, cheerful and
warm. No beard, no glasses. A round full face with big rosy cheeks, freckles, a big round nose, a wide open smile
and bright amber eyes.
Her hair is the main feature of the picture and looks like living fire without being real flames: an enormous mane
of thick wavy locks and two heavy braids falling in front of her shoulders, far wider than her head and reaching
down to her waist. Its color changes in clear flat steps, never blended: deep copper red at the roots and on top of
the head, bright orange in the middle, yellow-gold at the tips, and the tips of the locks curl upward and split into
pointed flame-shaped shards. Two small gold rings hold the braids.
Her clothes: a long, heavy mage robe of deep indigo-violet falling to her feet, with wide sleeves. Over it, a broad
stole crossed over the chest and hanging down the front, in dark red with a wide border of orange and gold geometric
dwarf patterns (squares, chevrons, knot work). A necklace of large white fangs on a cord. A wide brown leather belt
with a round bronze buckle, a leather pouch with a red stone, a small corked flask of water and a tiny forge hammer
hanging from it. Thick bronze bracers on both forearms, engraved with one glowing rune each: an orange rune on the
right arm, a blue rune on the left arm. Sturdy leather sandals showing under the robe.
In her right hand, planted on the ground, a tall staff of dark knotted wood, taller than she is, wrapped with a
leather cord, whose top splits into two short thick prongs like a fork. Each prong carries one element: on the
right prong, a flame drawn as a solid faceted shape in orange and yellow; on the left prong, a ball of water drawn
as a solid faceted shape in deep blue and pale cyan, with two drops falling from it. The two never mix.
Her left hand is raised, palm up, and holds a small swirl of blue water above it, with a few faceted drops.
Pose: standing firmly on both feet, chest out, staff planted, smiling at the viewer's right, sure of herself.
Colors: deep indigo-violet robe, dark red and gold stole, brown leather and bronze; fire colors (copper red, orange,
yellow) for the hair and the flame; blue and cyan only for the water, the left rune and nothing else.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

---

## 15. Brenna : icônes, poses et animation de sélection <a id="brenna-suite"></a>

### 15.1 Icônes (5 icônes, une rangée)

Joindre [icones-style-scribs.png](references-icones/icones-style-scribs.png) comme **référence de style**. Fond noir
habituel. Une seule rangée de **5 icônes**, dans l'ordre des compétences du jeu : Fille de la forge, Rosée, Souffle de
braise, Danse des enclumes, Trempe. Envoie-moi la planche, je la découpe et je la range dans `icons/nain`.

```text
Game ability icon sheet: exactly 5 square icons in a single row, read left to right, all the same size, perfectly
aligned, separated by wide pure black (#000000) gutters, nothing touching or overlapping. Image format: landscape 5:1.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

Palette of the row, a dwarf mage of fire and water, daughter of the forge: fire colors (copper red, bright orange,
yellow-gold), water colors (deep blue, pale cyan, white highlights), forge steel grey and dark iron, bronze, deep
indigo-violet.

1) Brenna – Fille de la forge (passive: she cannot be blinded or immobilized): a woman's face in profile made of a few flat shapes, with a huge mane of hair drawn as flames (copper red, orange, yellow tips), one bright wide-open amber eye, and a broken iron shackle falling beside her; deep indigo-violet background with a thin gold frame.
2) Brenna – Rosée (water drops cling to an ally; each critical hit he lands heals him): three large pale cyan water drops clinging to a bright steel sword blade held upright, the biggest drop holding a small bright green cross inside it; deep blue background.
3) Brenna – Souffle de braise (she breathes fire in a straight line of three squares; it burns): a straight, narrow jet of orange and yellow fire shooting from the lower-left corner to the upper-right corner, passing over three small dark floor squares in a row, with a few bright embers; dark red-brown background.
4) Brenna – Danse des enclumes (hammers and anvils dance around her allies and repair their armor): a small dark iron anvil in the center with two forge hammers circling around it on a curved white motion ring, three orange sparks, and a bright steel shield shape glowing behind the anvil; warm dark bronze-brown background.
5) Brenna – Trempe (fire then water: it hurts a burning enemy, or heals an ally): a glowing orange-yellow sword blade plunged point down into a wave of blue water, the lower half of the blade turned cool steel grey, with a big burst of white steam rising on both sides; background split diagonally, dark red on the upper left and deep blue on the lower right.
```

### 15.2 Poses de combat (une ligne de 5)

Joindre [brenna-se.png](../src/assets/heroes/nain/brenna-se.png).

```bash
python3 scripts/pose-sheet.py <planche> nain brenna
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Brenna, a short, very wide, cheerful dwarf woman with a round freckled face, no beard, an enormous mane of fire-colored hair (copper red at the roots, orange, yellow flame-shaped tips) with two heavy braids held by gold rings, a long deep indigo-violet mage robe with wide sleeves and a gold and orange patterned hem, a dark red stole with gold and orange geometric patterns hanging down the front, a necklace of white fangs, a brown leather belt with a round bronze buckle, a pouch, a small water flask and a tiny forge hammer, bronze bracers with one glowing orange rune (right arm) and one glowing blue rune (left arm), leather sandals, and a tall staff of dark knotted wood whose forked top carries a flame on one prong and a ball of blue water on the other.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: she leans back and takes a huge breath, cheeks puffed, chest out, the staff pulled back against her shoulder with both hands, the flame on its prong grown taller, her hair lifted behind her.
3) Strike release: she lunges forward toward the bottom-right on her front foot and thrusts the forked head of the staff straight out at arm's length with both hands, mouth wide open as if blowing, the flame prong leading, her braids and hair thrown back.
4) Hurt: knocked backward toward the upper-left, head turned away, eyes shut, one forearm with its bracer raised in front of her face, the staff held low in the other hand, hair flung forward, one foot off the ground.
5) Knocked out: fallen flat on her back on the ground, arms spread, eyes closed, mouth open, her hair spread around her head like a dying fire (duller, darker red and orange), the staff lying on the ground beside her, its flame out and its water ball gone.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
```

### 15.3 Animation de sélection

Joindre [brenna-se.png](../src/assets/heroes/nain/brenna-se.png).

```bash
node scripts/signature-sheet.mjs <planche> nain brenna --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Brenna, a short, very wide, cheerful dwarf woman with a round freckled face, no beard, an enormous mane of fire-colored hair (copper red at the roots, orange, yellow flame-shaped tips) with two heavy braids held by gold rings, a long deep indigo-violet mage robe with wide sleeves and a gold and orange patterned hem, a dark red stole with gold and orange geometric patterns hanging down the front, a necklace of white fangs, a brown leather belt with a round bronze buckle, a pouch, a small water flask and a tiny forge hammer, bronze bracers with one glowing orange rune (right arm) and one glowing blue rune (left arm), leather sandals, and a tall staff of dark knotted wood whose forked top carries a flame on one prong and a ball of blue water on the other. Draw this same character five times, as the five keyframes of a short "fire and water" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She brings her open left hand, with its swirl of water, close to the forked head of the staff, looking at it, knees slightly bent.
3) Climax: she lifts the staff high above her head with her right hand, the two prongs up, head thrown back in a big laugh, her free left hand raised and open on the other side, her hair lifted and spread wide like a blaze.
4) She brings the staff back down and plants it on the ground, her left hand coming back palm up.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The character stays on the same spot (it
does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, a tail, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
Image format 3:1, highest resolution available.
```

---

## 16. Invocations de Félix : poses de combat (5 planches) <a id="invocations-poses"></a>

Une planche de 5 poses par invocation, comme pour les héros : repos, élan, frappe, touché, puis la **dislocation**, qui sert
quand l'invocation est détruite, renvoyée (Renvoi) ou éclate à l'arrivée du Charnier. Leur sortie de terre a déjà son
effet (`surgissement`). Une fois les planches reçues, je branche les poses des invocations dans le jeu.

### 16.0 Les trois revenants sur une seule planche

Les trois revenants d'un coup : 3 lignes de 5 poses. Joindre, **dans cet ordre**,
[revenant-se.png](../src/assets/heroes/necro/revenant-se.png),
[revenant-2-se.png](../src/assets/heroes/necro/revenant-2-se.png) et
[revenant-3-se.png](../src/assets/heroes/necro/revenant-3-se.png). Envoie-moi la planche, je découpe les trois lignes.
Les prompts 16.1 à 16.3, un par revenant, restent en secours si le générateur mélange les personnages.

```text
Animation pose sheet for a fantasy tactics video game: three undead creatures, five poses each, 15 figures in total.
The three attached images are the exact references of the three creatures: image 1 for row 1, image 2 for row 2,
image 3 for row 3. They are three different dead people: never mix their faces, clothes or accessories.

Layout: a strict grid of 3 rows and 5 columns of equal cells. Image format: landscape with a 5:3 aspect ratio, highest
resolution available. Each row is one creature. In every row the five columns are, from left to right:
1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) destroyed.

ROW 1, the creature of attached image 1: the revenant, a freshly risen dead man of ordinary human height, frail and bony, with grey-green skin, round blank neon green eyes, a slack open jaw with a few crooked teeth, wisps of dark hair, thin arms hanging too long, ragged brown burial trousers held by a rope, bare feet, a broken arrow stuck in one shoulder and clods of grave earth on his shoulders.
1) Idle: exactly the pose of its reference image.
2) Strike wind-up: he rears back, both thin arms raised above his head, fingers spread like claws, jaw wide open, head thrown back.
3) Strike release: he lunges forward toward the bottom-right and rakes downward with both clawed hands at arm's length, body bent almost in half, one leg dragging behind.
4) Hurt: knocked backward toward the upper-left, the chest caved in, the head snapped to the side, arms flung out loosely, one foot off the ground, a few clods of earth flying off him.
5) Destroyed: he falls apart: the body collapsed into a low heap on the ground, the ribcage open, the head rolled beside it, one arm and the broken arrow lying apart, loose clods of earth around, the neon green eyes gone dark. No blood, no gore: dry bones, cloth and earth only.

ROW 2, the creature of attached image 2: the shrouded revenant, a dead woman of ordinary human height, frail and bony, with grey-green skin, round blank neon green eyes, a long thin neck, a crooked hanging jaw, long thin strands of pale grey hair over half the face, wrapped in a dirty off-white burial shroud torn into long jagged strips and tied with a knotted cord, bare bony arms, a small unlit rusty iron lantern hanging at her waist.
1) Idle: exactly the pose of its reference image.
2) Strike wind-up: she pulls both long arms back behind her, bent like a spring, neck stretched forward, jaw open, the strips of her shroud lifted behind her.
3) Strike release: she throws herself forward toward the bottom-right, both long arms shot straight out, fingers spread to grab, the shroud strips streaming back, the lantern swinging.
4) Hurt: knocked backward toward the upper-left, folded at the waist, arms thrown up, hair and shroud strips whipped forward, the lantern flying on its cord.
5) Destroyed: she falls apart: an empty heap of crumpled shroud on the ground with a few bones showing through the tears, the skull lying on top with its hair spread, the lantern fallen on its side, the neon green eyes gone dark. No blood, no gore: dry bones, cloth and earth only.

ROW 3, the creature of attached image 3: the gravedigger's revenant, a dead soldier of ordinary human height, very thin, with grey-green skin, a bald scarred head, one empty dark eye socket and one round neon green eye, a slack mouth with crooked teeth, one very long arm hanging to the knee, the other arm ending in a ragged stump, the rusted remains of a dented iron breastplate hanging from one strap, torn dark grey trousers held by a rope, a broken rusty chain on one ankle and a broken wooden grave cross stuck in his back.
1) Idle: exactly the pose of its reference image.
2) Strike wind-up: he twists his whole body back, the one long arm swung far behind him like a flail, the stump raised in front, head lowered.
3) Strike release: he swings the long arm forward in a wide sweeping blow toward the bottom-right, the body twisted the other way, the chain on his ankle whipping behind him.
4) Hurt: knocked backward toward the upper-left, the breastplate swinging loose on its strap, the head thrown back, the long arm flailing, the stump raised, one foot off the ground.
5) Destroyed: he falls apart: a heap of bones and limbs on the ground under the dented breastplate, the wooden grave cross fallen beside it, the chain lying loose, the bald skull on its side, the neon green eye gone dark. No blood, no gore: dry bones, cloth and earth only.

No blood, no gore in the destroyed poses: dry bones, cloth and earth only.

Rules for the whole sheet. In each row it must be exactly the same creature in all five poses: same face, same body
proportions, same clothes, same colors, same accessories as its reference, nothing added, nothing removed. Same art
style as the references: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per
material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and between the rows; no figure touches or overlaps another,
nothing crosses into another cell. All 15 figures drawn at exactly the same scale: the three creatures have the same
height. In each row the five poses rest on the same invisible horizontal ground line. Every figure entirely visible,
with a margin, nothing cropped by the edges of the image.
Same camera for all: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image, never
mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark. Never any pink or
magenta on the creatures.
```

### 16.1 Revenant

Joindre [revenant-se.png](../src/assets/heroes/necro/revenant-se.png).

```bash
python3 scripts/pose-sheet.py <planche> necro revenant
```

```text
Animation pose sheet for a fantasy tactics video game: one creature, five poses, a single row.
Use the attached image as the exact creature reference: the revenant, a freshly risen dead man of ordinary human height, frail and bony, with grey-green skin, round blank neon green eyes, a slack open jaw with a few crooked teeth, wisps of dark hair, thin arms hanging too long, ragged brown burial trousers held by a rope, bare feet, a broken arrow stuck in one shoulder and clods of grave earth on his shoulders.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) destroyed.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: he rears back, both thin arms raised above his head, fingers spread like claws, jaw wide open, head thrown back.
3) Strike release: he lunges forward toward the bottom-right and rakes downward with both clawed hands at arm's length, body bent almost in half, one leg dragging behind.
4) Hurt: knocked backward toward the upper-left, the chest caved in, the head snapped to the side, arms flung out loosely, one foot off the ground, a few clods of earth flying off him.
5) Destroyed: he falls apart: the body collapsed into a low heap on the ground, the ribcage open, the head rolled beside it, one arm and the broken arrow lying apart, loose clods of earth around, the neon green eyes gone dark. No blood, no gore: dry bones, cloth and earth only.

Rules for the whole sheet. It must be exactly the same creature in all five poses: same face, same body proportions,
same outfit, same colors, same accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
```

### 16.2 Revenante au linceul

Joindre [revenant-2-se.png](../src/assets/heroes/necro/revenant-2-se.png).

```bash
python3 scripts/pose-sheet.py <planche> necro revenant-2
```

```text
Animation pose sheet for a fantasy tactics video game: one creature, five poses, a single row.
Use the attached image as the exact creature reference: the shrouded revenant, a dead woman of ordinary human height, frail and bony, with grey-green skin, round blank neon green eyes, a long thin neck, a crooked hanging jaw, long thin strands of pale grey hair over half the face, wrapped in a dirty off-white burial shroud torn into long jagged strips and tied with a knotted cord, bare bony arms, a small unlit rusty iron lantern hanging at her waist.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) destroyed.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: she pulls both long arms back behind her, bent like a spring, neck stretched forward, jaw open, the strips of her shroud lifted behind her.
3) Strike release: she throws herself forward toward the bottom-right, both long arms shot straight out, fingers spread to grab, the shroud strips streaming back, the lantern swinging.
4) Hurt: knocked backward toward the upper-left, folded at the waist, arms thrown up, hair and shroud strips whipped forward, the lantern flying on its cord.
5) Destroyed: she falls apart: an empty heap of crumpled shroud on the ground with a few bones showing through the tears, the skull lying on top with its hair spread, the lantern fallen on its side, the neon green eyes gone dark. No blood, no gore: dry bones, cloth and earth only.

Rules for the whole sheet. It must be exactly the same creature in all five poses: same face, same body proportions,
same outfit, same colors, same accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
```

### 16.3 Revenant fossoyé

Joindre [revenant-3-se.png](../src/assets/heroes/necro/revenant-3-se.png).

```bash
python3 scripts/pose-sheet.py <planche> necro revenant-3
```

```text
Animation pose sheet for a fantasy tactics video game: one creature, five poses, a single row.
Use the attached image as the exact creature reference: the gravedigger's revenant, a dead soldier of ordinary human height, very thin, with grey-green skin, a bald scarred head, one empty dark eye socket and one round neon green eye, a slack mouth with crooked teeth, one very long arm hanging to the knee, the other arm ending in a ragged stump, the rusted remains of a dented iron breastplate hanging from one strap, torn dark grey trousers held by a rope, a broken rusty chain on one ankle and a broken wooden grave cross stuck in his back.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) destroyed.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: he twists his whole body back, the one long arm swung far behind him like a flail, the stump raised in front, head lowered.
3) Strike release: he swings the long arm forward in a wide sweeping blow toward the bottom-right, the body twisted the other way, the chain on his ankle whipping behind him.
4) Hurt: knocked backward toward the upper-left, the breastplate swinging loose on its strap, the head thrown back, the long arm flailing, the stump raised, one foot off the ground.
5) Destroyed: he falls apart: a heap of bones and limbs on the ground under the dented breastplate, the wooden grave cross fallen beside it, the chain lying loose, the bald skull on its side, the neon green eye gone dark. No blood, no gore: dry bones, cloth and earth only.

Rules for the whole sheet. It must be exactly the same creature in all five poses: same face, same body proportions,
same outfit, same colors, same accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
```

### 16.4 Goule

Joindre [goule-se.png](../src/assets/heroes/necro/goule-se.png).

```bash
python3 scripts/pose-sheet.py <planche> necro goule
```

```text
Animation pose sheet for a fantasy tactics video game: one creature, five poses, a single row.
Use the attached image as the exact creature reference: the ghoul, a hunched predator walking on its knuckles like an ape, with pale blue-grey skin, a huge rounded back and shoulders, very long thick arms ending in enormous hands with long yellowed claws, short bent legs, a small eyeless-looking head sunk between the shoulders, a wide mouth of long uneven fangs with two tusks and a thread of neon green drool, long thin white hair, a ragged dark hide vest pinned with crossed bones and old ropes around the forearms.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) destroyed.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: it crouches very low on its hind legs, back arched, both huge clawed hands pulled back beside its head, mouth wide open, ready to pounce.
3) Strike release: it pounces forward toward the bottom-right, both hind feet off the ground, the two huge clawed hands slashing down and forward together, fangs bared, hair thrown back.
4) Hurt: knocked backward toward the upper-left, rolled onto one shoulder, one long arm thrown up to cover its head, the other clawing at the ground, mouth open in a howl.
5) Destroyed: it collapses and bursts: the big body slumped flat on its belly and split open along the back, both long arms spread on the ground, the head turned aside, tongue out, the crossed bones of its vest scattered around. No blood, no gore: dry bones, cloth and earth only.

Rules for the whole sheet. It must be exactly the same creature in all five poses: same face, same body proportions,
same outfit, same colors, same accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
```

### 16.5 Charnier

Joindre [charnier-se.png](../src/assets/heroes/necro/charnier-se.png).

```bash
python3 scripts/pose-sheet.py <planche> necro charnier
```

```text
Animation pose sheet for a fantasy tactics video game: one creature, five poses, a single row.
Use the attached image as the exact creature reference: the Charnel, a giant abomination of stitched flesh, with an enormous barrel torso of pale blue-white skin crossed by thick black stitches and dull red raw patches, colossal arms hanging to the ground with a wide dark iron shackle on each forearm, hands ending in heavy bone claws, short thick legs, a small head lost in a great mane and beard of dark indigo shaggy fur, a wide jaw of big square bone teeth, two small neon green eyes, rusty swords and a broken wooden grave sign stuck in its back.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) destroyed.
1) Idle: exactly the pose of the reference image.
2) Strike wind-up: it raises both colossal fists high above its head, joined together, the whole torso leaning back, the stitches stretched, jaw open in a roar.
3) Strike release: it slams both joined fists down in front of it toward the bottom-right, the torso thrown forward, the mane flung forward, the knees bent under the weight.
4) Hurt: staggered backward toward the upper-left, one huge arm thrown across its chest, the other dragging on the ground, a few stitches snapped, one rusty sword knocked loose from its back.
5) Destroyed: it comes apart at the seams: the giant torso slumped on the ground and split along its stitches into three big slabs, both shackled arms fallen apart on each side, the furry head rolled in front, the swords and the grave sign scattered, the neon green eyes gone dark. No blood, no gore: dry bones, cloth and earth only.

Rules for the whole sheet. It must be exactly the same creature in all five poses: same face, same body proportions,
same outfit, same colors, same accessories as the reference, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no floating symbols (effects are added later by the game engine). Keep only the
glows and the small effects that are part of the character in the reference.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark. Never any pink or magenta on the character.
```

---

## À faire ensuite

Les animations de compétences de chaque héros, une fois ses poses installées.
