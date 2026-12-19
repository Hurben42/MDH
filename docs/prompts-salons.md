# Salons d'attente des factions (duel en ligne)

Dans le duel en ligne, une fois sa faction validée, le joueur attend que l'adversaire choisisse la sienne. Pendant ce
temps, l'écran du choix de faction affiche « En attente de votre adversaire… » sur une grande illustration : le
**salon d'attente** de sa faction. L'idée : le salon d'un aéroport avant le départ, mais dans l'univers de la
faction. **Tous les héros de la faction** y patientent, chacun à sa façon : assis, endormis, en train d'aiguiser une
arme, de jouer, de bavarder ; l'un d'eux est à la « machine à café » de la faction, d'autres regardent le grand
« écran » (miroir, cristal, parchemin… selon la faction) qui montre que l'adversaire se connecte, par des signes
lumineux seulement, jamais par du texte.

| Point | Attendu |
|---|---|
| Format | **16:9**, environ **2400 × 1350 px** (affichée sur toute la largeur de l'écran) |
| Où | Écran du choix de faction, pendant « En attente de votre adversaire… » |
| Héros | Les 8 héros de la faction, répartis sur **toute la largeur**, en petits groupes, chacun reconnaissable |
| Écran d'attente | En haut, au centre : c'est le point de lumière de l'image |
| Zone calme | Le **tiers du bas, au centre**, plus calme et un peu plus sombre : le jeu y pose le message d'attente et le bouton doré. Aucun héros ni objet important à cet endroit |
| Bords | Plus calmes : l'image peut être un peu rognée selon la taille de la fenêtre |
| Fichier | `src/assets/ui/salons/<faction>.webp`, avec le slug exact : `devian`, `drakko`, `elfe`, `gnome`, `hexapoda`, `kawap`, `kosmo`, `nain`, `nalga`, `necro`, `scribs`, `shado`, `zamba` |
| Références à joindre | Les planches des héros de la faction, `src/assets/heroes/<faction>/*-se.png`, et `src/assets/ui/en-ligne.webp` pour le style |

Chaque prompt se suffit à lui-même : le copier tel quel, une faction à la fois. Si l'outil limite le nombre d'images
jointes, joindre en priorité `en-ligne.webp` et les héros les plus particuliers (indiqués dans les variantes).

---

## Dévian

| Point | Attendu |
|---|---|
| Lieu | Une grande maison longue du Nord au bord d'un lac gelé : poutres sculptées, fourrures, feu central |
| Héros présents | Hönur, Virgil, Frigg, Ulf, Stig, Ymir, Grim, Snaer |
| Fichier | `src/assets/ui/salons/devian.webp` |

Planche des héros à joindre (une seule pièce jointe) : `docs/salons/devian.webp`

![Les héros devian](salons/devian.webp)

### Prompt

```text
16:9 illustration for a fantasy tactics video game: the waiting lounge of the Dévian faction, shown while the player
waits for an online opponent to join. Like a cozy airport lounge before a flight, but in the faction's own world. A
funny, warm scene where all eight heroes of the faction wait together, each doing something in character. The attached board shows all eight heroes side by side, each with their name under them (the names are only to tell them apart: never write them in the image): use it as the exact designs of the heroes (same heads, colors, outfits and props). Use the
attached online-duel illustration as the style reference.

Setting: the inside of a great Norse longhouse of the far North, at the edge of a frozen lake. Thick dark carved
wooden pillars and beams with knot patterns, walls of weathered planks hung with white furs and round painted
shields, wooden benches covered with sheepskins, a long central fire pit glowing orange. Through a wide open door on
one side, a glimpse of the frozen lake, blocks of blue ice, dark pines and light snowfall.
The waiting screen: high on the back wall, in the upper center, a large slab of clear pale blue ice set in a frame of
carved standing stones; inside the ice a soft turquoise aurora swirls, and two small glowing turquoise lights slowly
drift toward each other, as if someone far away were on the way. This is the brightest point of the image.
The "coffee machine": a big black iron cauldron of hot spiced mead hanging on chains over the fire pit, steaming,
with a wooden ladle and a row of drinking horns.

The heroes, all eight, full body, clearly separated:
- Hönur, a huge hulking giant covered with thick white and cream shaggy fur, a grey iron helmet with a tall spike and
  a T-shaped visor glowing turquoise, enormous grey stone-like fists, a big banner with a turquoise spiral strapped to
  his back. No bench can hold him: he sits on the floor on the left, holding a tiny drinking horn delicately between
  two huge fingers.
- Ymir, a massive giant made of pale blue faceted ice crystals with glowing turquoise runes, a long ice beard in
  braids and a cream fur mantle on one shoulder. He sits as far as possible from the fire, dozing upright against a
  pillar, snoring a little cloud of frost, a small snowdrift piling up on his shoulder.
- Virgil, a muscular bare-chested man with red hair and beard, glowing blue eyes, a dark grey feather cloak, his big
  stone warhammer with a blue rune leaning nearby. He arm-wrestles Snaer across an upturned barrel, red-faced.
- Snaer, a white spotted snow-leopard warrior with a horned animal skull on his shoulders, glowing blue frost flames
  on his arms and a long ringed tail. He arm-wrestles Virgil with a cocky grin, his tail curling with effort.
- Stig, a tall thin dark armored knight with a narrow helmet with a glowing turquoise slit, big antlers hung with
  icicles, a cream fur mantle and a tattered dark cloak. Seated on a bench, he calmly sharpens the pale icy blade of
  his long scythe with a whetstone, little ice sparks flying.
- Frigg, a sturdy seeress with long blond braids, a blue war-paint band across the eyes, a dark grey feather cloak
  and a twisted staff topped with a bird skull and icicles. She stands right under the ice screen, staff raised,
  reading the signs in the aurora.
- Ulf, a grey wolf-man with a monocle and braids, a bull skull on one shoulder, a teal vest and a big grey tail. He
  stands near Frigg and checks his bronze pocket watch on its chain, impatient, one foot tapping.
- Grim, a huge stout old elder with big antlers on a fur hat, one red eye, a long white braided beard, a massive
  cream fur mantle and a long dark blue robe with turquoise runes. At the cauldron, he ladles hot mead into the
  drinking horns, his beard tucked into his belt.

Composition: a wide interior seen from the front and slightly above. The heroes are spread across the whole width,
in small groups on the left and right and a few in the middle distance, all full body and readable, none cut by the
edges. The ice screen hangs high in the upper center. The center of the bottom third stays calm, uncluttered and a
little darker: an empty stretch of plank floor in soft shadow, with no hero and no important object, because the
game places a message and a button there. The edges and corners are calmer too.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; warm golden firelight against cold ice blue, white snow, dark
weathered wood and turquoise rune light. Joyful, friendly, slightly cheeky mood.

No text anywhere, no letters, no words or icons on the screen, no logo, no watermark, no signature, no frame, no
border.
```

### Variantes utiles

- Si l'outil limite les pièces jointes : joindre Hönur, Ymir, Stig et Grim (les silhouettes les plus particulières).
- Si l'écran de glace montre une interface : « the ice slab only shows an aurora and two drifting lights, nothing
  else ».
- Si le feu écrase tout : « the fire pit glows softly; the ice screen stays the brightest point ».

---

## Drakko

| Point | Attendu |
|---|---|
| Lieu | Une grotte-salon creusée dans un volcan : bancs de basalte, rivières de lave derrière des arches |
| Héros présents | Trakna, Jikh, Brakkar, Kalha, Flink, Mouza, Azrok, Malkhor |
| Fichier | `src/assets/ui/salons/drakko.webp` |

Planche des héros à joindre (une seule pièce jointe) : `docs/salons/drakko.webp`

![Les héros drakko](salons/drakko.webp)

### Prompt

```text
16:9 illustration for a fantasy tactics video game: the waiting lounge of the Drakko faction, shown while the player
waits for an online opponent to join. Like a cozy airport lounge before a flight, but in the faction's own world. A
funny, warm scene where all eight heroes of the faction wait together, each doing something in character. The attached board shows all eight heroes side by side, each with their name under them (the names are only to tell them apart: never write them in the image): use it as the exact designs of the heroes (same heads, colors, outfits and props). Use the
attached online-duel illustration as the style reference.

Setting: a lounge carved inside a volcano. Dark basalt walls and columns, wide arches opening onto slow rivers of
glowing orange lava, long basalt benches with charred red cushions, iron braziers, rusty iron crates used as tables,
dragon skulls on the walls, embers drifting in the warm air.
The waiting screen: high on the back wall, in the upper center, a huge round mirror of polished black obsidian set
in the open jaws of a giant stone dragon skull; inside it a swirl of glowing embers, and a second little flame
slowly approaching from the depths, as if someone far away were on the way. This is the brightest point of the
image.
The "coffee machine": a big brass kettle shaped like a dragon's head, set right on a small lava vent, steam bursting
from its nostrils, with black iron cups on a tray.

The heroes, all eight, full body, clearly separated:
- Kalha, a fat red demon ogre with big curved horns, a wide fanged grin, small red bat wings and a big wooden club
  carved with a dragon head. He sprawls across a whole basalt bench, fast asleep, his club as a pillow, his belly
  rising and falling.
- Trakna, a dragon-woman with a horned dragon head crowned by a mane of yellow and orange flames, big red and orange
  wings with burning edges and a red dress with a ragged flaming skirt. At the dragon kettle, she pours steaming
  black brew into cups and warms the kettle with her own flaming mane.
- Malkhor, a tall red demon with long horns, glowing yellow eyes, dark red bat wings and a long dark brown robe with
  embers at its hem, three round potion flasks at his belt (red, green and orange). Seated cross-legged, he stirs a
  drop of each potion into his cup like sugar and sniffs it with delight.
- Azrok, a big red demon with tall horns and a cigar in his mouth, ragged black wings of smoke and a long dark
  leather coat with embers at its hem, his double-barreled blunderbuss on his shoulder. He plays dice with Brakkar on
  a rusty crate, blowing smoke rings.
- Brakkar, a hulking dragon-kin brute hovering just above the ground on tattered olive-green bat wings, a horned
  dragon head with glowing yellow eyes, a mane of dull purple feathers, studded leather and bronze armor and a big
  curved bone blade at his side. He frowns at the dice, sure that Azrok cheats.
- Jikh, a lean grey dragon-kin with small horns and a sly grin, tattered olive-green bat wings, a red hooded scarf and
  a belt of round black bombs with tiny lit fuses. He juggles three of his lit bombs, very pleased with himself.
- Flink, a dark red armored dragon knight with spiky dark purple armor plates, a horned helmet with a narrow visor,
  big red bat wings and a long tail ending in an arrow tip. He polishes his long red runed sword and admires his
  reflection in the blade.
- Mouza, a small long red and yellow eastern dragon with flaming wings, a mane of flames, long golden whiskers and a
  purple scarf with a golden bell. She floats right in front of the obsidian mirror, her nose pressed against it,
  tail wagging.

Composition: a wide interior seen from the front and slightly above. The heroes are spread across the whole width,
in small groups on the left and right and a few in the middle distance, all full body and readable, none cut by the
edges. The obsidian mirror hangs high in the upper center. The center of the bottom third stays calm, uncluttered
and a little darker: an empty stretch of basalt floor in soft shadow, with no hero and no important object, because
the game places a message and a button there. The edges and corners are calmer too.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; warm palette of glowing orange lava, deep red, charred black
and dusky purple shadows, with brass highlights. Joyful, friendly, slightly cheeky mood.

No text anywhere, no letters, no words or icons on the screen, no logo, no watermark, no signature, no frame, no
border.
```

### Variantes utiles

- Si l'outil limite les pièces jointes : joindre Kalha, Mouza, Brakkar et Azrok.
- Si la lave envahit l'image : « the lava stays behind the arches, in the background; the floor is dark basalt ».
- Si les bombes de Jikh explosent : « the bombs are not exploding, only their tiny fuses are lit ».

---

## Elfe

| Point | Attendu |
|---|---|
| Lieu | Le creux d'un arbre immense dans la clairière des anciens : mousse, champignons, colonnes de marbre envahies de lierre |
| Héros présents | Malfuri, Nerdaël, Galmir, Wyrn, Elowen (et son loup), Vivécorce, Elyth, Lirièn |
| Fichier | `src/assets/ui/salons/elfe.webp` |

Planche des héros à joindre (une seule pièce jointe) : `docs/salons/elfe.webp`

![Les héros elfe](salons/elfe.webp)

### Prompt

```text
16:9 illustration for a fantasy tactics video game: the waiting lounge of the Elf faction, shown while the player
waits for an online opponent to join. Like a cozy airport lounge before a flight, but in the faction's own world. A
funny, warm scene where all eight heroes of the faction wait together, each doing something in character. The attached board shows all eight heroes side by side, each with their name under them (the names are only to tell them apart: never write them in the image): use it as the exact designs of the heroes (same heads, colors, outfits and props). Use the
attached online-duel illustration as the style reference.

Setting: a lounge inside the hollow trunk of a giant ancient tree, open on one side onto a sunny forest glade. Walls
of living wood and roots, broken white marble columns overgrown with ivy and moss, cushions of moss, mushroom
stools, a hammock of woven leaves, wild flowers, little white butterflies and soft golden light falling through the
leaves.
The waiting screen: high in the upper center, a round pool of still water standing upright inside a frame of living
roots and white marble, like a mirror; its surface ripples with a soft turquoise glow, and a small pale light slowly
grows in its depths, as if someone far away were on the way. This is the brightest point of the image.
The "coffee machine": a hollow tree stump with a little wooden spout that drips golden sap tea into acorn cups, a
leaf-covered kettle warming on glowing mushrooms.

The heroes, all eight, full body, clearly separated:
- Malfuri, a huge bear spirit of the forest, brown and cream, covered with moss, leaves and twigs, small leafy
  antler branches, glowing turquoise eyes and turquoise crystal claws. He hibernates on the left, curled up on the
  moss, snoring, a butterfly on his nose.
- Wyrn, a big round owl-like forest spirit with a cream belly marked with green vine swirls, wings of brown feathers
  with green eye spots, a mossy green pointed hood with red leaves, mushrooms and white butterflies, two glowing green
  eyes in the hood. He sits perched on top of the sleeping Malfuri, eyes half closed.
- Vivécorce, a tall thin walking tree of twisted brown wood and roots with green and red leaves, a bark face with
  glowing eyes and a big broken log on his shoulder. He stands perfectly still, and the others use him as a coat
  rack: a cloak and a quiver hang from his branches.
- Galmir, a deer-centaur archer: the upper body of a lean elf with long dark red hair, small antlers and glowing green
  eyes, the lower body of a spotted brown deer. He lies with his deer legs folded under him and waxes the string of
  his living wooden bow wrapped with vines.
- Elowen, a hooded ranger with glowing green eyes in the shadow of her brown hood, two pale green antlers, a long
  cloak of green, red and brown leaves and a wooden crossbow at her back. She throws a pine cone for her grey and
  white wolf with glowing green eyes, who leaps to catch it.
- Elyth, a small fox spirit with orange and red fur, a big white-tipped fluffy tail, a mane of green, yellow and red
  autumn leaves and two curling vines on its back ending in golden leaf blades. It chases a white butterfly that
  escaped from Wyrn's hood.
- Lirièn, a black and white badger sage with a golden halo floating above his head and a long white robe of pale
  leaves. At the sap stump, he serves tea in acorn cups, his tall flowered staff leaning beside him.
- Nerdaël, a slender dryad with pale green skin, a mane of red and orange autumn leaves, glowing turquoise eyes and a
  staff topped with a crescent moon and a turquoise water drop. She sits at the foot of the standing pool, watching
  the light grow, chin on her hand.

Composition: a wide interior seen from the front and slightly above. The heroes are spread across the whole width,
in small groups on the left and right and a few in the middle distance, all full body and readable, none cut by the
edges. The standing pool rises in the upper center. The center of the bottom third stays calm, uncluttered and a
little darker: an empty stretch of mossy ground in soft shadow, with no hero and no important object, because the
game places a message and a button there. The edges and corners are calmer too.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; fresh greens, warm browns, white marble, autumn reds and
oranges, golden light and turquoise glows. Joyful, friendly, slightly cheeky mood.

No text anywhere, no letters, no words or icons on the screen, no logo, no watermark, no signature, no frame, no
border.
```

### Variantes utiles

- Si l'outil limite les pièces jointes : joindre Wyrn, Vivécorce, Galmir et Elowen.
- Si Vivécorce a plus de deux bras : « Vivécorce has exactly TWO arms ».
- Si Elyth apparaît en forme de nuit : « Elyth in its DAY form: orange and red fur, autumn leaves, golden blades ».

---

## Gnome

| Point | Attendu |
|---|---|
| Lieu | Le salon d'embarquement d'un port de dirigeables, au sommet de la tour à vapeur : laiton, engrenages, hublots |
| Héros présents | Muryn, Berim, Duna, Brumin, Groum, Fenka, Zefyn, Ohma |
| Fichier | `src/assets/ui/salons/gnome.webp` |

Planche des héros à joindre (une seule pièce jointe) : `docs/salons/gnome.webp`

![Les héros gnome](salons/gnome.webp)

### Prompt

```text
16:9 illustration for a fantasy tactics video game: the waiting lounge of the Gnome faction, shown while the player
waits for an online opponent to join. Like a cozy airport lounge before a flight, but in the faction's own world. A
funny, warm scene where all eight heroes of the faction wait together, each doing something in character. The attached board shows all eight heroes side by side, each with their name under them (the names are only to tell them apart: never write them in the image): use it as the exact designs of the heroes (same heads, colors, outfits and props). Use the
attached online-duel illustration as the style reference.

Setting: the boarding lounge of an airship port at the top of a steam-powered tower. Brass pipes and big gears along
the walls, riveted iron benches with worn leather cushions, gas lamps with warm amber light, wooden crates and
luggage, a big round porthole window showing patched airships floating among the clouds, puffs of white steam.
The waiting screen: high in the upper center, a big brass-framed glass screen with a soft green glow, surrounded by
pressure gauges and little pipes; on it, a large round gauge needle slowly creeps forward and a small lamp blinks,
as if someone far away were on the way. This is the brightest point of the image.
The "coffee machine": an enormous hissing brass espresso contraption, all gears, pistons, whistles, pressure gauges
and spouts, filling tiny cups that ride on a little conveyor belt.

The heroes, all eight, full body, clearly separated (gnomes are small and stocky):
- Groum, a mad gnome alchemist with spiky white hair, brass goggles on his forehead, a wide grin, a brown leather
  coat and a glass tank of bubbling green acid on his back linked by a hose to a brass sprayer. He "improves" the
  espresso contraption by plugging his hose into it: green bubbles and a puff of steam burst out.
- Berim, a gnome shield-bearer with a purple pointed hat over an iron helmet, a grey beard, heavy iron and brass
  armor and a big wooden kite shield with a golden stag head. He uses his shield as a tray to carry the tiny cups to
  the others, very seriously.
- Duna, an old gnome sage with a purple pointed hat with brass goggles, a white beard down to his knees, a dark purple
  cloak and a tall brass staff with a crescent and a blue crystal. Standing on a little ladder under the screen, he
  taps it with his big wrench because the gauge seems slow.
- Muryn, an old gnome gunner with a purple pointed hat with a brass cog, round blue goggle lenses, a bushy white beard
  and heavy brass armor, his big brass steam cannon with a blue crystal muzzle propped beside him. He dozes in a
  leather armchair, goggles pulled down.
- Zefyn, a gnome aeronaut with a small patched airship balloon with a propeller strapped above his back, a leather
  aviator cap with brass goggles, a white moustache and an orange scarf. At the porthole, he scans the sky with his
  brass spyglass, his balloon bobbing above him.
- Brumin, a small white-bearded gnome pilot inside a stout steam-powered iron mech with brass cogs, chimneys, a
  pressure gauge, a rotary gatling gun on one arm and a huge iron fist with a blue gem. The mech is parked, kneeling,
  and Brumin shovels coal into its boiler with a tiny shovel, its chimneys puffing.
- Ohma, a gnome trickster merchant with a huge mane of white hair, a brass top hat with goggles, dark skin and green
  eyes with gold markings, a brown leather vest and a big satchel with a gold cog. She plays dice with Fenka on a
  crate and is winning, laughing.
- Fenka, a gnome thief with a purple pointed hood, a single brass monocle goggle with a blue lens, glowing white eyes,
  a teal face mask and a long white braid, her big sack of loot beside her. She plays dice with Ohma and slyly slips
  a hand into Ohma's satchel.

Composition: a wide interior seen from the front and slightly above. The heroes are spread across the whole width,
in small groups on the left and right and a few in the middle distance, all full body and readable, none cut by the
edges. The brass screen hangs high in the upper center. The center of the bottom third stays calm, uncluttered and a
little darker: an empty stretch of riveted floor in soft shadow, with no hero and no important object, because the
game places a message and a button there. The edges and corners are calmer too.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; brass and copper, dark iron, warm amber lamplight, white steam,
touches of purple, teal and blue crystal light. Joyful, friendly, slightly cheeky mood.

No text anywhere, no letters, no words or icons on the screen, no logo, no watermark, no signature, no frame, no
border.
```

### Variantes utiles

- Si l'outil limite les pièces jointes : joindre Brumin, Zefyn, Groum et Ohma.
- Si l'écran affiche des chiffres : « the screen shows only a round gauge with a needle and a blinking lamp, no
  numbers ».
- Si les gnomes paraissent trop grands : « the gnomes are small and stocky, about three heads tall ».

---

## Hexapoda

| Point | Attendu |
|---|---|
| Lieu | Un pavillon de thé dans la Ruche d'ambre : tatamis, lanternes de papier, alvéoles, résine d'ambre |
| Héros présents | Akito, Shinzu, Jindo, Wagu, Sono, Hotaru, Kumado, Mitsuki |
| Fichier | `src/assets/ui/salons/hexapoda.webp` |

Planche des héros à joindre (une seule pièce jointe) : `docs/salons/hexapoda.webp`

![Les héros hexapoda](salons/hexapoda.webp)

### Prompt

```text
16:9 illustration for a fantasy tactics video game: the waiting lounge of the Hexapoda faction, insect samurai of
the Amber Hive, shown while the player waits for an online opponent to join. Like a cozy airport lounge before a
flight, but in the faction's own world. A funny, warm scene where all eight heroes of the faction wait together, each
doing something in character. The attached board shows all eight heroes side by side, each with their name under them (the names are only to tell them apart: never write them in the image): use it as the exact designs of the heroes (same heads,
colors, outfits and props). Use the attached online-duel illustration as the style reference.

Setting: a Japanese tea pavilion built inside a giant insect hive carved in sandstone. Tatami mats, low lacquered
tables, sliding paper doors, round paper lanterns with warm light, walls of hexagonal honeycomb cells, some sealed
with glowing amber resin, thick drips of amber hanging from the ceiling beams, silk cushions, a bonsai.
The waiting screen: high in the upper center, a large round paper window lit from behind with warm amber light; on
it, a big glowing hexagon slowly fills up, honeycomb cell by honeycomb cell, as if someone far away were on the way.
This is the brightest point of the image.
The "coffee machine": a tea corner with a cast-iron kettle steaming on a charcoal brazier, and a little wooden tap set
in a slab of amber honeycomb, dripping warm honey into tea bowls.

The heroes, all eight, full body, clearly separated:
- Akito, a huge round sumo beetle with great curved brown horns, orange armored belly plates, a black belt and straw
  sandals. He sits cross-legged on the left and eats from an enormous bowl of rice with chopsticks.
- Shinzu, a fat fly warrior with big orange compound eyes, translucent amber wings, a brown and orange striped belly,
  a straw rope belt, baggy red trousers and a tall sasumata polearm leaning beside her. Sitting next to Akito, she
  sneaks rice out of his bowl.
- Jindo, a lean green praying mantis samurai with a leaf-shaped green cloak, a brown hakama, an amber bead necklace
  and two curved katanas. Kneeling very straight on a cushion, she sharpens one katana on a whetstone, precise and
  calm.
- Wagu, a brown woodlouse ninja with a segmented armored body, a hood of shell plates with a straw topknot, many
  thin arms, an orange sash with kunai, glowing amber eyes. He does six things at once: pours tea, folds a paper
  crane, spins a shuriken, coils a rope.
- Sono, a moth sage with a white mask-like face with orange eyes and a crescent mark, red and orange feathered
  antennae, a thick brown fur collar, wide orange moth-wing robes with eye spots and a paper lantern on his crooked
  staff. He sits right next to a lantern, irresistibly drawn to its light, shuffling blank paper talismans.
- Hotaru, a slender firefly geisha with orange eyes, a tall dark hairstyle with golden pins and cherry blossoms, a
  dark purple kimono with cherry blossoms and a red obi, a folding fan and a glowing yellow-green abdomen. She
  performs the tea ceremony at the tea corner, her glowing abdomen lighting it, a few fireflies around her.
- Kumado, an insect alchemist with a white beak-like mask with orange eyes, long antennae, a black topknot, an olive
  green shell cape, two glass tanks of bright green liquid on his back and a sun fan. He kneels by the brazier and
  fans the coals with his fan to heat the kettle.
- Mitsuki, a hornet samurai guard with turquoise eyes, a golden crest with amber gems, a white fur collar, dark
  lacquered armor with gold studs, a striped yellow and black abdomen, translucent wings, a jade spear and a big
  hexagonal golden shield. She stands guard by the round window, watching the hexagon fill, wings buzzing.

Composition: a wide interior seen from the front and slightly above. The heroes are spread across the whole width,
in small groups on the left and right and a few in the middle distance, all full body and readable, none cut by the
edges. The round window glows high in the upper center. The center of the bottom third stays calm, uncluttered and a
little darker: an empty stretch of tatami in soft shadow, with no hero and no important object, because the game
places a message and a button there. The edges and corners are calmer too.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; sandstone beige, warm clay, dark brown lacquer, straw, with
glowing amber and honey gold light as the main accent. Joyful, friendly, slightly cheeky mood.

No text anywhere, no letters, no words or icons on the screen or on the paper talismans, no logo, no watermark, no
signature, no frame, no border.
```

### Variantes utiles

- Si l'outil limite les pièces jointes : joindre Wagu, Hotaru, Kumado et Mitsuki.
- Si les talismans ou les lanternes portent des idéogrammes : « all paper is blank, no characters, no kanji ».
- Si l'ambre se confond avec du jaune vif : « amber is a deep warm orange-gold, never lemon yellow ».

---

## Kawap

| Point | Attendu |
|---|---|
| Lieu | Un grand auvent de peaux peintes au pied d'une mesa du désert, tapis tissés, totems, orage au loin |
| Héros présents | Gramdah, Kaliana, Bawal, Krimah, Séí, Nahuk, Komoh, Wakinya |
| Fichier | `src/assets/ui/salons/kawap.webp` |

Planche des héros à joindre (une seule pièce jointe) : `docs/salons/kawap.webp`

![Les héros kawap](salons/kawap.webp)

### Prompt

```text
16:9 illustration for a fantasy tactics video game: the waiting lounge of the Kawap faction, lizard and snake
shamans of wind and lightning, shown while the player waits for an online opponent to join. Like a cozy airport
lounge before a flight, but in the faction's own world. A funny, warm scene where all eight heroes of the faction
wait together, each doing something in character. The attached board shows all eight heroes side by side, each with their name under them (the names are only to tell them apart: never write them in the image): use it as the exact designs of the heroes (same heads, colors, outfits and props). Use the attached online-duel illustration as the style reference.

Setting: a wide shaded camp at the foot of a sandstone mesa in an arid desert, at the end of the afternoon. A great
awning of painted hides stretched on long poles, woven rugs with zigzag patterns, low clay benches, carved totem
poles painted turquoise and red, clay pots, bleached bones, dunes and cracked earth beyond, and far away a storm
with small flashes of lightning.
The waiting screen: high in the upper center, a ring of tall carved standing stones holding a spinning disk of sand
and wind; in its middle a turquoise lightning spiral glows, and a second little spark slowly comes closer through
the whirl, as if someone far away were on the way. This is the brightest point of the image.
The "coffee machine": a big terracotta jar on sun-heated stones, filled with cactus tea, with a gourd ladle.

The heroes, all eight, full body, clearly separated:
- Wakinya, a slender golden lizard mystic with a huge white cloud-like hair bun tied with red and turquoise feathers,
  sitting cross-legged in meditation on her floating grey and white storm cloud. Her cloud hovers above the
  terracotta jar and gently rains into it, refilling the tea.
- Nahuk, a lizard hunter with white skin with yellow spots, a large feather war bonnet, a brown fur cloak and a long
  spear with a bone point. He ladles tea into cups for the others, swirling turquoise wind at his feet.
- Komoh, a big monitor lizard with dark grey scales with orange spots, an orange belly, turquoise and white head
  feathers and a big painted drum strapped at his belly. Seated, he taps a slow, patient rhythm on his drum.
- Kaliana, a cobra-woman sorceress with a golden cobra head, a wide hood marked with turquoise chevrons, a brown
  feather collar with turquoise gems and a purple layered skirt with feathers. Coiled on a rug next to Komoh, she
  sways, hypnotized by his drumbeat.
- Gramdah, a hunched old cobra shaman with a green hood, ragged purple and brown rags, a big red sack of skulls and
  bones on his back and a gnarled staff hung with bells. He throws little bones on a rug to read the future, peering
  at them.
- Bawal, a lean golden lizard duelist with a turquoise and white feather crest, a toothy grin, a teal scarf, a red
  sash and baggy purple trousers. He sharpens his two curved silver crescent blades against each other, small
  electric sparks crackling.
- Krimah, a tall lizard warrior with a mane of red feathers under an animal skull helmet, skull pauldrons, a tabard
  with red, turquoise and purple zigzags and a huge serrated sword. He stands right under the stone ring, both hands
  on the pommel of his planted sword, staring at the spiral.
- Séí, a massive sand genie with a golden body of faceted sand, curved horns, glowing turquoise eyes, a big round
  medallion and no legs, only a whirlwind of sand. He hovers at one side and gently fans everyone with his
  whirlwind, like a fan on a hot day, cups and feathers fluttering.

Composition: a wide outdoor scene seen from the front and slightly above. The heroes are spread across the whole
width, in small groups on the left and right and a few in the middle distance, all full body and readable, none cut
by the edges. The stone ring stands high in the upper center. The center of the bottom third stays calm, uncluttered
and a little darker: an empty stretch of sand in the shade of the awning, with no hero and no important object,
because the game places a message and a button there. The edges and corners are calmer too.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; warm sand yellow, ochre and sun-baked orange, bleached bone
white, with turquoise, red and purple paint and feathers as accents. Joyful, friendly, slightly cheeky mood.

No text anywhere, no letters, no words or icons on the screen, no logo, no watermark, no signature, no frame, no
border.
```

### Variantes utiles

- Si l'outil limite les pièces jointes : joindre Séí, Wakinya, Gramdah et Kaliana.
- Si Séí a des jambes : « Séí has NO legs: below the waist he is a whirlwind of sand ».
- Si le nuage de Wakinya ne pleut pas dans la jarre : « a small rain falls from Wakinya's cloud straight into the
  terracotta jar ».

---

## Kosmo

| Point | Attendu |
|---|---|
| Lieu | La terrasse de l'observatoire au-dessus de la mer de nuages, de nuit : sol de verre noir, sphère armillaire d'or |
| Héros présents | Vega, Altaïr, Rigel, Sirius, Mira, Deneb, Algol, Wezen |
| Fichier | `src/assets/ui/salons/kosmo.webp` |

Planche des héros à joindre (une seule pièce jointe) : `docs/salons/kosmo.webp`

![Les héros kosmo](salons/kosmo.webp)

### Prompt

```text
16:9 illustration for a fantasy tactics video game: the waiting lounge of the Kosmo faction, beings of living starry
night, shown while the player waits for an online opponent to join. Like a cozy airport lounge before a flight, but
in the faction's own world. A funny, warm scene where all eight heroes of the faction wait together, each doing
something in character. The attached board shows all eight heroes side by side, each with their name under them (the names are only to tell them apart: never write them in the image): use it as the exact designs of the heroes (same heads, colors,
outfits and props). Use the attached online-duel illustration as the style reference.

All the Kosmo share these traits: a smooth midnight blue and near-black body covered with a thin grid of pale lines
like a star chart; no face, only one glowing symbol in its place; an angular gold headdress; rigid off-white tiled
panels as clothing; no legs: the lower body breaks into falling diamond shards and they float.

Setting: the round terrace of an open-air observatory on a mountain top above a sea of clouds, at night. A floor of
polished black glass engraved with thin gold circles, floating off-white stone slabs used as benches, slender pillars
of off-white tiles topped with gold crescents, brass telescopes on tripods, a few black rocks floating in the air, a
deep midnight blue sky with a pale band of stars and a big white moon.
The waiting screen: high in the upper center, a giant gold armillary sphere framing a round disc of night sky; in it,
a second, unknown constellation slowly lights up star by star and stretches a thin line of light toward the
terrace, as if someone far away were on the way. This is the brightest point of the image.
The "coffee machine": a brass orrery percolator, its little planets turning on gold rings, that drips liquid
starlight into small gold cups.

The heroes, all eight, clearly separated:
- Algol, a huge round figure in a white hooded shell with gold lines, a starry night window of gold lattice on his
  belly, a single blue eye symbol in a gold diamond on his head and big dark hands. He floats right under the
  armillary sphere, his blue eye fixed on it, unblinking.
- Vega, a slender figure with a white four-pointed star for a face, a gold crown with an orbiting gold ring and long
  off-white tiled robe panels. She kneels by a huge star chart unrolled on the floor and plans with her gold compass.
- Rigel, a tall narrow figure under a tall flat-topped gold helmet with two long gold blades, a red target symbol (a
  ring with a dot) for a face, and no arms: two enormous wings of midnight blue square tiles with red grid lines,
  each ending in a great hand of five long off-white claws. At the percolator, he tries very carefully to hold a tiny
  gold cup between the tips of two huge claws.
- Wezen, a black figure with fine gold constellation lines, an orange ring symbol for a face, tall gold horns, little
  black planets orbiting him and a cloak fading from black to deep red and orange flame shapes at the hem. Next to
  Rigel, he drops a sugar cube that a tiny black hole above his cup swallows whole.
- Mira, a figure in a pointed off-white hood with a gold spiked crown, a glowing icy cyan crescent moon for a face,
  a gold crescent collar and long tiled robe bands. She checks the gold moon-phase pendant on its chain like a pocket
  watch.
- Sirius, a very thin figure with a yellow star in a gold ring for a head, a swirl of tiny gold stars in his chest
  and long off-white streamers falling from his shoulders. He juggles small floating gold rings, bored.
- Altaïr, a narrow archer with a gold winged helmet, an emerald green arrow symbol for a face, two wings of
  off-white tiled plates and a long gold bow. Sitting on a floating slab, he restrings his bow with a thread of
  emerald light.
- Deneb, a figure all made of blades, off-white and midnight blue, with a tall swept crest ending in orange, an
  orange comet symbol for a face and arms like bladed wings. Impatient, she zooms in laps around the terrace, leaving
  a thin orange streak behind her.

Composition: a wide outdoor scene seen from the front and slightly above. The heroes are spread across the whole
width, in small groups on the left and right and a few in the middle distance, all fully visible and readable, none
cut by the edges. The armillary sphere stands high in the upper center. The center of the bottom third stays calm,
uncluttered and a little darker: an empty stretch of black glass floor reflecting a few stars, with no hero and no
important object, because the game places a message and a button there. The edges and corners are calmer too.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; midnight blue and near-black, off-white, polished gold and
warm brass, cold white moonlight, with each hero's symbol color as a small accent (white, blue, red, cyan, yellow,
orange, emerald). No pink, no purple, no violet. Joyful, friendly, slightly cheeky mood.

No text anywhere, no letters, no words or icons on the screen, no logo, no watermark, no signature, no frame, no
border.
```

### Variantes utiles

- Si l'outil limite les pièces jointes : joindre Rigel, Algol, Wezen et Deneb.
- Si un Kosmo a des jambes ou un visage : « no Kosmo has legs or a face: only one glowing symbol, and the body ends
  in falling diamond shards ».
- Si Rigel a des mains : « Rigel has NO arms and NO hands: only two huge tiled wings ending in claws ».

---

## Nain

| Point | Attendu |
|---|---|
| Lieu | Une taverne creusée dans la grande salle des mines de mithril : poutres, rails, wagonnets, lanternes |
| Héros présents | Faria, Baldur, Thorak, Frym, Merlo, Bromm, Korso, Brenna |
| Fichier | `src/assets/ui/salons/nain.webp` |

Planche des héros à joindre (une seule pièce jointe) : `docs/salons/nain.webp`

![Les héros nain](salons/nain.webp)

### Prompt

```text
16:9 illustration for a fantasy tactics video game: the waiting lounge of the Dwarf faction, shown while the player
waits for an online opponent to join. Like a cozy airport lounge before a flight, but in the faction's own world. A
funny, warm scene where all eight heroes of the faction wait together, each doing something in character. The attached board shows all eight heroes side by side, each with their name under them (the names are only to tell them apart: never write them in the image): use it as the exact designs of the heroes (same heads, colors, outfits and props). Use the
attached online-duel illustration as the style reference.

Setting: a tavern carved in a vast mine hall of warm brown rock, veins of mithril glowing pale blue-white in the
walls. Heavy wooden beams, mine rails, old mine carts turned into benches, barrels used as tables, hanging lanterns
with warm golden light, piles of gold and gems glinting, a big stone hearth.
The waiting screen: high in the upper center, a large round mirror of polished mithril set in a carved stone gate
with gold knot patterns; it glows pale blue, and a small light slowly approaches down a tunnel inside it, like a
lantern on a mine cart, as if someone far away were on the way. This is the brightest point of the image.
The "coffee machine": a huge oak barrel lying on a stand with three brass taps, next to a little copper still
puffing steam, foaming tankards lined up on top.

The heroes, all eight, full body, clearly separated (dwarves are short and built like boulders):
- Merlo, a burly dwarf brewer with a bare tattooed chest and belly with teal swirls, a long teal-green braided beard
  with gold rings, a teal topknot, an iron hook for one hand and barrels strapped on his back. At the barrel, he
  fills tankards, three of them hanging from his hook.
- Thorak, the widest dwarf, a bare scarred chest with turquoise rune tattoos, a tall spiky crest of fiery orange
  hair, an enormous rusty orange beard and a gigantic double-bladed axe. He sleeps in a mine cart, snoring, his axe
  sticking out of it.
- Frym, a grey-skinned dwarf with a flaming orange crest, a long white beard braided with gold, huge curved horns
  burning at the tips and spiked iron pauldrons. He grills sausages on a skewer held up to the burning tips of his
  horns.
- Baldur, a short round dwarf gunner with a long ash-brown braided beard, a round riveted iron helmet with brass
  goggles, a teal tunic, a leather apron and a bandolier of round black bombs. Sitting on a crate, he cleans his
  short iron hand cannon with a long brush.
- Korso, a stout dwarf pirate captain with a big white beard with gold beads, an eye patch, a black tricorn hat, an
  olive green long coat and a small blue and yellow parrot on his shoulder. He plays cards with Bromm on a barrel,
  and his parrot leans over to peek at Bromm's hand.
- Bromm, a broad dwarf paladin in shining golden plate armor with sun emblems, a golden winged helmet, a long braided
  auburn beard, a white cloak and a thick golden holy book set beside him. He plays cards with an honest, puzzled
  face, unaware of the parrot.
- Faria, the dwarf captain, a stout woman with no beard, platinum-blond braids, a brown bear pelt worn as a hooded
  cloak, ivory-white plate armor with gold trim and a massive square stone warhammer. She stands under the mithril
  mirror, arms crossed, hammer planted, watching the light come.
- Brenna, a cheerful dwarf sorceress with a freckled round face, a huge mane of curly orange-red hair with braids, a
  purple robe and a staff crowned with a flame and a small blue water orb. Next to Faria, she warms her cup over the
  little flame of her staff and chats happily.

Composition: a wide interior seen from the front and slightly above. The heroes are spread across the whole width,
in small groups on the left and right and a few in the middle distance, all full body and readable, none cut by the
edges. The mithril mirror shines high in the upper center. The center of the bottom third stays calm, uncluttered
and a little darker: an empty stretch of rock floor with rails in soft shadow, with no hero and no important object,
because the game places a message and a button there. The edges and corners are calmer too.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; warm brown and grey rock, rich gold, warm lantern light, pale
blue-white mithril glow, teal and turquoise accents. Joyful, friendly, slightly cheeky mood.

No text anywhere, no letters, no words or icons on the screen, no logo, no watermark, no signature, no frame, no
border.
```

### Variantes utiles

- Si l'outil limite les pièces jointes : joindre Merlo, Thorak, Faria et Korso.
- Si les nains sont trop élancés : « chunky dwarf proportions, about three heads tall, built like boulders ».
- Si Faria a une barbe : « Faria has NO beard ».

---

## Nalga

| Point | Attendu |
|---|---|
| Lieu | La cale d'une épave au fond des abysses : fauteuils de coquillages, coraux, varech, bulles, spores lumineuses |
| Héros présents | Aata, Hunapo, Marama, Kraama, Vanatü, Tavaké, Toa, Onu |
| Fichier | `src/assets/ui/salons/nalga.webp` |

Planche des héros à joindre (une seule pièce jointe) : `docs/salons/nalga.webp`

![Les héros nalga](salons/nalga.webp)

### Prompt

```text
16:9 illustration for a fantasy tactics video game: the waiting lounge of the Nalga faction, sea warriors of the
abyss, shown while the player waits for an online opponent to join. Like a cozy airport lounge before a flight, but
in the faction's own world. A funny, warm scene where all eight heroes of the faction wait together, each doing
something in character. The attached board shows all eight heroes side by side, each with their name under them (the names are only to tell them apart: never write them in the image): use it as the exact designs of the heroes (same heads, colors,
outfits and props). Use the attached online-duel illustration as the style reference.

Setting: the hold of an old sunken ship at the bottom of the deep sea, turned into a lounge. Curved dark wooden ribs
of the hull covered with barnacles and shells, giant clam shells used as armchairs, violet and orange corals, tall
swaying kelp, an old anchor and a treasure chest, glowing green spores drifting, rising bubbles, shafts of
greenish light from above.
The waiting screen: high in the upper center, a huge round brass porthole of the wreck, crusted with barnacles,
looking out into the dark abyss; far away in the deep, a small glowing light slowly comes closer, like the lure of a
deep-sea fish, as if someone far away were on the way. This is the brightest point of the image.
The "coffee machine": a little hydrothermal vent bubbling on the floor, with a big iron pot of kelp tea set on top,
steaming bubbles, and shell cups.

The heroes, all eight, clearly separated:
- Aata, the old captain, a massive merman with a barrel chest, aged grey-green skin with barnacles, a long dark
  seaweed beard with two glowing orange eyes, a jagged iron crown streaming white sea-foam and a thick fish tail. He
  dozes in a giant clam shell armchair, his great iron trident upright in his hand.
- Vanatü, a huge hunched reef giant of grey stone overgrown with orange and pink coral, seaweed and shells, coral
  antlers and small glowing eyes. He sits so still that little fish swim in and out of his coral.
- Toa, a cheerful axolotl girl with pale pink skin, frilly pink, orange and blue gills and a long pink tail. Perched
  on Vanatü's shoulder, she plays a tune on her big spiral conch shell.
- Hunapo, a lean hammerhead shark-man with grey-green skin, yellow eyes at the tips of his head, dark iron spiked
  pauldrons and a shark tail instead of legs, his long trident on his shoulder. He swims in circles, unable to stay
  still, like a shark.
- Kraama, a red sea-serpent warrior with a fish-dragon head with a green and red fin crest, a gold hoop earring, a
  cream scallop-shell pauldron and two big curved bone blades on his forearms. Coiled on a rock, he sharpens one
  blade against the other.
- Marama, a slender naga sorceress with grey skin, a mane of dark tentacle-like locks with gold rings, glowing yellow
  eyes and a long deep green spotted serpent tail. Lounging on a coral bench, she braids her tentacle locks and
  gossips with Tavaké.
- Tavaké, a graceful beluga-woman with a smooth white beluga head, a purple fan-shaped scallop shell on her back, a
  pearl necklace and a whale tail, holding a driftwood staff with a big glowing pearl. At the vent, she serves kelp
  tea in shell cups, her pearl lighting the pot.
- Onu, a massive sea-turtle warrior with black and red skin with red markings, a huge dark spiked shell with glowing
  cyan cracks, a cream carved plastron and a heavy red coral club. He watches the porthole, very slowly polishing
  his club.

Composition: a wide interior seen from the front and slightly above. The heroes are spread across the whole width,
in small groups on the left and right and a few in the middle distance, all fully visible and readable, none cut by
the edges. The porthole glows high in the upper center. The center of the bottom third stays calm, uncluttered and a
little darker: an empty stretch of sandy silt in soft shadow, with no hero and no important object, because the game
places a message and a button there. The edges and corners are calmer too.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; murky greens, deep violet and indigo, teal water, dark wood,
with coral orange, pale glowing green spores and the warm porthole light as accents. Joyful, friendly, slightly
cheeky mood.

No text anywhere, no letters, no words or icons on the screen, no logo, no watermark, no signature, no frame, no
border.
```

### Variantes utiles

- Si l'outil limite les pièces jointes : joindre Aata, Vanatü, Onu et Tavaké.
- Si un héros a des jambes : « Aata, Hunapo, Kraama, Marama, Tavaké, Toa and Vanatü have tails instead of legs ».
- Si la scène se passe hors de l'eau : « everything is underwater: bubbles rise everywhere ».

---

## Nécro

| Point | Attendu |
|---|---|
| Lieu | Une crypte gothique : arcades de pierre, cercueils en guise de bancs, chandeliers, orgue, toiles d'araignée |
| Héros présents | Alfred, Herni, Slam, Philipp, Oktav, Ernest, Amanda, Félix |
| Fichier | `src/assets/ui/salons/necro.webp` |

Planche des héros à joindre (une seule pièce jointe) : `docs/salons/necro.webp`

![Les héros necro](salons/necro.webp)

### Prompt

```text
16:9 illustration for a fantasy tactics video game: the waiting lounge of the Necro faction, necromancers and
revenants, shown while the player waits for an online opponent to join. Like a cozy airport lounge before a flight,
but in the faction's own world. A funny, warm scene where all eight heroes of the faction wait together, each doing
something in character. The attached board shows all eight heroes side by side, each with their name under them (the names are only to tell them apart: never write them in the image): use it as the exact designs of the heroes (same heads, colors,
outfits and props). Use the attached online-duel illustration as the style reference.

Setting: a gothic crypt of dark grey stone turned into a lounge. Pointed arches and pillars, coffins used as benches,
tall iron candelabras with many melting candles, cobwebs, a small pipe organ, an old red velvet armchair, skulls in
wall niches, a cold cyan ghostly mist along the floor.
The waiting screen: high in the upper center, a tall cracked gothic mirror in a black iron frame; inside it a cold
cyan ghost light swirls, and a faint second glow slowly approaches from the depths, as if someone far away were on
the way. This is the brightest point of the image.
The "coffee machine": a black iron brewing machine shaped like a coffin standing upright, with a skull-shaped spout
dripping a dark brew into bone cups and puffing cyan steam.

The heroes, all eight, clearly separated:
- Alfred, a four-armed lich priest with a skull face under a deep red hood with two black horns, a glowing cyan star
  sigil above his head, purple skin, a ragged purple and red robe and a ghostly cyan wisp instead of legs. With his
  four hands he holds a cup, a saucer and his black staff, and rings his little iron bell impatiently.
- Philipp, a necromancer with a skull wreathed in cyan ghost flames instead of a head, a high-collared brown leather
  coat and a ragged purple robe. He holds his cup above his own flaming skull to reheat it.
- Oktav, a stocky undead gravedigger with long dark hair and beard, glowing cyan eyes, pale purple skin, a big grey
  cross-shaped gravestone on his back with a small cyan ghost cat sitting on it, and a shovel. At the coffin machine,
  he pours the dark brew into bone cups.
- Herni, a huge bloated ghoul with pale sickly skin, glowing cyan eyes, a drooling mouth, pink worms on his
  shoulders and a big hole in his belly framed by a rusty iron ring. He sits on a creaking coffin, happily munching a
  big drumstick, his belly worms reaching for it too.
- Slam, a skeleton knight with a skull with cyan cracks under a purple hood, a bone shoulder plate and a ragged
  purple cloak. He sharpens his big rusty broadsword with a whetstone, cyan sparks flying.
- Ernest, a skeletal cat-beast with a big feline skull with long fangs, bones held with rusty iron bands, cyan
  ghostly flesh between the bones and a long bony tail. He naps curled on a coffin lid, swatting lazily at a dangling
  spider.
- Félix, a gaunt undead jailer with long pale hair, green glowing eyes, a black top hat with a red band and a key,
  a red vest and a ragged dark red coat, a small lantern with a green flame. Bored, he sorts his huge ring of old
  keys one by one.
- Amanda, a slender vampire huntress with glowing pink eyes, long wavy hair cream at the roots and bright pink at the
  tips, a wide witch hat with a band of golden bullets and a long dark green military coat. She sits in the red
  velvet armchair facing the mirror, her long scoped rifle across her knees with a pink-flamed candle at the end of
  the barrel; funny detail: the mirror shows no reflection of her.

Composition: a wide interior seen from the front and slightly above. The heroes are spread across the whole width,
in small groups on the left and right and a few in the middle distance, all fully visible and readable, none cut by
the edges. The gothic mirror hangs high in the upper center. The center of the bottom third stays calm, uncluttered
and a little darker: an empty stretch of stone floor under a thin cyan mist, with no hero and no important object,
because the game places a message and a button there. The edges and corners are calmer too.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; dark grey stone, deep purple and dark red cloth, warm candle
light, with cold cyan ghost light as the main accent. Pink and magenta only on Amanda (eyes, hair tips, candle
flame). Joyful, friendly, slightly cheeky mood.

No text anywhere, no letters, no words or icons on the screen, no logo, no watermark, no signature, no frame, no
border.
```

### Variantes utiles

- Si l'outil limite les pièces jointes : joindre Alfred, Herni, Oktav et Amanda.
- Si Alfred n'a que deux bras : « Alfred has FOUR arms ».
- Si le rose déborde sur la crypte : « pink only on Amanda; all other lights are cyan, green or warm candle
  yellow ».

---

## Scribs

| Point | Attendu |
|---|---|
| Lieu | L'aire des augures au sommet d'une montagne sacrée, au-dessus de la mer de nuages : perchoirs, nids, parchemins qui sèchent |
| Héros présents | Sukel, Kujom, Koav, Blac, Oka, Maboa, Skara, Kuntur |
| Fichier | `src/assets/ui/salons/scribs.webp` |

Planche des héros à joindre (une seule pièce jointe) : `docs/salons/scribs.webp`

![Les héros scribs](salons/scribs.webp)

### Prompt

```text
16:9 illustration for a fantasy tactics video game: the waiting lounge of the Scribs faction, voodoo scribe
sorcerers with bird skulls, shown while the player waits for an online opponent to join. Like a cozy airport lounge
before a flight, but in the faction's own world. A funny, warm scene where all eight heroes of the faction wait
together, each doing something in character. The attached board shows all eight heroes side by side, each with their name under them (the names are only to tell them apart: never write them in the image): use it as the exact designs of the heroes
(same heads, colors, outfits and props). Use the attached online-duel illustration as the style reference.

Setting: the aerie of the augurs at the top of a sacred mountain, high above a sea of clouds, in warm daylight. A
wide wooden platform on ochre rock, carved wooden perches and railings, big woven nests as seats, rope bridges
leading to other peaks, carved bird totems, strings of feathers and little voodoo dolls of twine, and long strips of
parchment hung on lines to dry, covered only with green ink swirls. Birds circle far below in the clouds.
The waiting screen: high in the upper center, a great parchment stretched on a wooden frame between two carved bird
totems; on it, green ink draws itself in glowing swirls and bird tracks (abstract signs, never letters), and a small
flight of ink birds slowly gathers toward the center, as if someone far away were on the way. This is the brightest
point of the image.
The "coffee machine": a big hollow gourd hanging over embers in a stone ring, with a bone spout dripping a dark,
ink-black brew into little gourd cups.

The heroes, all eight, full body, clearly separated:
- Sukel, an undead bird shaman with a horned bird skull with glowing yellow eyes, a huge white feather headdress tied
  with red bands, a thin skeletal body and a long twisted staff. Standing at the edge of the platform, staff raised,
  he reads the flight of the birds in the clouds.
- Kujom, an undead bird hunter with a bird skull with a brown and orange feather crest, a quiver, a leather falconry
  glove and a pale bone bow. He feeds a scrap to his white-headed eagle perched on his glove.
- Oka, a tall undead bird swordsman with a cream bird skull with glowing green eyes, a long cream feather cloak like
  folded wings and feathered legs with dark claws. Seated on a perch, he sharpens his long thin curved sword.
- Maboa, an undead vulture alchemist with a bare pink vulture head, a cream feather crest, a ragged brown feather
  cloak and an olive-green snake coiled around his shoulders. At the gourd, he adds a drop of green potion to the
  brew, and his snake tastes it with its tongue.
- Koav, a crouched undead bird assassin with a toothy bird skull, glowing yellow eyes, a dark grey feather crest,
  thin limbs with long claws and a black snake on one arm. Squatting on a railing, he carves a little voodoo doll of
  twine and feathers with his bone dagger, grinning.
- Blac, a hunched crow scribe with dark grey-blue feathers, a hooded feather cloak, glowing green eyes and a huge
  wooden backpack stacked with scrolls. Sitting in a nest, he writes frantically in his open book with a black
  quill, scrolls piling up around him.
- Skara, an undead bird chieftain with a bone bird mask with gold ornaments, a huge headdress of red, yellow and blue
  macaw feathers and a long red feather cape. Seated on a carved throne-perch facing the parchment screen, she
  watches the ink birds gather.
- Kuntur, a big undead condor warrior with huge black and white wings, a white feather ruff, a bare red condor head
  under a bone skull mask and strong grey legs with talons. He sleeps standing on one leg, his head tucked under his
  wing.

Composition: a wide outdoor scene seen from the front and slightly above. The heroes are spread across the whole
width, in small groups on the left and right and a few in the middle distance, all full body and readable, none cut
by the edges. The parchment screen stands high in the upper center. The center of the bottom third stays calm,
uncluttered and a little darker: an empty stretch of wooden platform in soft shadow, with no hero and no important
object, because the game places a message and a button there. The edges and corners are calmer too.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; warm ochre rock, weathered wood, cream parchment and bone,
red cloth and feathers, with glowing green ink as the main accent and a pale blue sky above the clouds. Joyful,
friendly, slightly cheeky mood. No swamp, no marsh: a dry, sunny mountain top.

No text anywhere, no letters, no words or icons on the screen or on the parchments, no logo, no watermark, no
signature, no frame, no border.
```

### Variantes utiles

- Si l'outil limite les pièces jointes : joindre Blac, Kuntur, Skara et Maboa.
- Si le parchemin montre de l'écriture : « the green ink only draws swirls, spirals and bird tracks, never letters ».
- Si le décor tourne au marécage : « a dry, sunny mountain top above the clouds: no swamp, no water, no mud ».

---

## Shado

| Point | Attendu |
|---|---|
| Lieu | La cour intérieure d'un palais perse, la nuit : coupoles, arcades, bassin, lanternes de laiton ajourées |
| Héros présents | Fanous, Pashmak, Nakhoun, Shabnam, Arash, Shararé, Palang, Sayeh |
| Fichier | `src/assets/ui/salons/shado.webp` |
| État | **Installé** |

Planche des héros à joindre (une seule pièce jointe) : `docs/salons/shado.webp`

![Les héros shado](salons/shado.webp)

### Prompt

```text
16:9 illustration for a fantasy tactics video game: the waiting lounge of the Shado faction, shadow cats standing on
their hind legs in an ancient Persian world, shown while the player waits for an online opponent to join. Like a cozy
airport lounge before a flight, but in the faction's own world. A funny, warm scene where all eight heroes of the
faction wait together, each doing something in character. The attached board shows all eight heroes side by side,
each with their name under them (the names are only to tell them apart: never write them in the image): use it as the
exact designs of the heroes (same heads, fur colors, outfits and props). Use the attached online-duel illustration as
the style reference.

Setting: the inner courtyard of a Persian palace at night. Pointed arcades with blue and turquoise tile work, a low
onion dome against a deep indigo starry sky with a thin crescent moon, a long rectangular reflecting pool with a small
fountain, potted cypress trees and orange trees, thick patterned carpets thrown on the stone floor, low cushions and
bolsters, brass trays, many pierced brass lanterns hanging from the arches and throwing little star-shaped spots of
warm light, and deep pools of soft black shadow in every corner.
The waiting screen: high in the upper center, inside the tallest pointed arch, a large round brass astrolabe mirror;
on its dark surface a ring of small neon yellow stars lights up one by one, slowly closing into a circle, as if
someone far away were on the way. This is the brightest point of the image.
The "coffee machine": a tall brass samovar on a low carved table, with small tulip-shaped tea glasses on a tray, a
bowl of sugar cubes and a plate of dates.

The heroes, all eight, full body, clearly separated:
- Fanous, a small black cat in a big embroidered hood, with a star-pierced lantern hanging from the end of his staff.
  He hangs his lantern on a hook above the others to give them light, standing on tiptoe on a cushion.
- Pashmak, a huge long-haired grey cat in a saffron and indigo robe with a big prayer bead necklace. He sits
  cross-legged in meditation on a carpet, eyes half closed, paws joined, two tiny yellow flames floating around his
  paws; a small cat dozes curled up against his belly fur.
- Nakhoun, a lean charcoal cat with a blade-shaped tuft of fur, a gold ring in one ear and three long steel claws on
  each forearm. He sharpens his claws one by one on a whetstone, sparks flying, with a bored look.
- Shabnam, a long-haired grey she-cat with an embroidered veil over her muzzle, a big bushy tail and two scimitars.
  She practises a slow dance step near the pool, a scimitar balanced flat on her head.
- Arash, a tortoiseshell cat with a torn red cape, a spiked shoulder pad, a carved crossbow, a coiled rope with a
  grappling anchor at his belt and a blue nazar eye amulet at his neck. At the samovar, he pours tea from very high
  into a tulip glass, proud of himself.
- Shararé, a thin black cat with a striped tail, copper goggles pushed up on his forehead and a long saffron coat. He
  hangs upside down by his tail from an arch, holding his hooked staff, playfully batting at a hanging lantern.
- Palang, a tall black leopard-cat with barely visible rosettes, yellow ribbons on his ears, a skirt with gold
  diamonds and a long Persian spear. He stands guard by a column, very serious, while a moth lands on the tip of his
  spear.
- Sayeh, an ink-black she-cat with a cream turban, brown baggy trousers and a saffron sash; behind her floats a large
  translucent grey cat spirit with one yellow eye, her shadow. She reads an old book on a cushion while her shadow,
  behind her, reads over her shoulder and turns the page before her.

Composition: a wide courtyard scene seen from the front and slightly above. The heroes are spread across the whole
width, in small groups on the left and right and a few in the middle distance, all full body and readable, none cut
by the edges. The astrolabe mirror stands high in the upper center. The center of the bottom third stays calm,
uncluttered and a little darker: an empty stretch of patterned stone floor in the shadow of the arcades, with no hero
and no important object, because the game places a message and a button there. The edges and corners are calmer too.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; deep indigo and night blue, black and charcoal shadows, warm
brass and saffron lantern light, turquoise tiles, with fluorescent neon yellow (like #E8FF1A) as the only vivid accent,
on the cats' eyes, the embroidery, the little flames and the stars of the mirror. No pink. Calm, cosy, slightly
mischievous mood.

No text anywhere, no letters, no words or icons on the mirror, no logo, no watermark, no signature, no frame, no
border.
```

### Variantes utiles

- Si l'outil limite les pièces jointes : joindre Sayeh, Pashmak, Arash et Shararé.
- Si Sayeh a deux corps solides : « her shadow is a pale translucent grey spirit floating behind her, not a second
  solid cat ».
- Si tous les chats se ressemblent : « each cat keeps the exact fur color and outfit of the attached sheet ».

## Zamba

| Point | Attendu |
|---|---|
| Lieu | Le camp de guerre de la savane au coucher du soleil, à l'ombre d'un grand acacia : nattes, tambours, totems |
| Héros présents | Bogo, Kifaru, Takouba, Dzata, Kito, Bok, Drill, Sobek |
| Fichier | `src/assets/ui/salons/zamba.webp` |

Planche des héros à joindre (une seule pièce jointe) : `docs/salons/zamba.webp`

![Les héros zamba](salons/zamba.webp)

### Prompt

```text
16:9 illustration for a fantasy tactics video game: the waiting lounge of the Zamba faction, savanna beast warriors
in a Maasai-inspired world, shown while the player waits for an online opponent to join. Like a cozy airport lounge
before a flight, but in the faction's own world. A funny, warm scene where all eight heroes of the faction wait
together, each doing something in character. The attached board shows all eight heroes side by side, each with their name under them (the names are only to tell them apart: never write them in the image): use it as the exact designs of the heroes
(same heads, colors, outfits and props). Use the attached online-duel illustration as the style reference.

Setting: a war camp of the savanna tribes at sunset, in the wide shade of a giant flat-topped acacia tree. Red ochre
earth, woven mats, log benches, large goblet drums of stretched hide with zigzag paint, oval painted shields and long
spears planted upright, carved totem posts with white, red and black patterns and strings of beads, round huts of
mud and thatch, a small muddy waterhole, golden grass and a huge low orange sun on the horizon.
The waiting screen: high in the upper center, a great round stretched hide hung in a frame between two tall totem
posts; painted on it, a glowing ochre and gold spiral, and a trail of little glowing dots slowly comes closer
along the spiral, like footprints, as if someone far away were on the way. This is the brightest point of the image.
The "coffee machine": a blackened clay pot of spiced milk tea simmering on embers, with a tall long-spouted metal
kettle and calabash cups.

The heroes, all eight, full body, clearly separated:
- Drill, a wild mandrill shaman with a red and blue face, a big shaggy cream mane, beaded necklaces, wooden masks at
  his belt, a red plaid cloth and a carved staff topped with a little head and feathers. At the clay pot, he pours
  tea theatrically from very high into a calabash cup without spilling a drop.
- Bogo, a big cape buffalo with wide curved horns, white paint on dark brown fur, a red, white and blue beaded
  collar, a red plaid cloth and a big red painted oval shield, two little yellow birds on his horns. Seated calmly on
  a log, he sips his tea while the birds pick at his horns.
- Kifaru, a massive grey rhinoceros with a big horn, tribal patterns carved on his skin, beaded bracelets and a cream
  and red zigzag loincloth. Impatient, he warms up by shadow-boxing near a hanging sack.
- Takouba, a spotted hyena warrior with a cream turban, gold earrings, a purple robe with cream zigzags, a red sash
  and a straight sword in its red sheath. She laughs her hyena laugh at her own joke, slapping her knee.
- Kito, a small serval with big spotted ears, a lean spotted body, a red bead necklace, a green zigzag skirt and a
  long spear. Perched in the acacia, ears pricked, he watches the hide screen intently.
- Dzata, an albino white lioness with red war paint stripes, a wide red, yellow and blue beaded collar, a red cloth
  and a long spear with a red blade. She naps stretched out on a flat rock in the last sunlight, tail flicking.
- Bok, an antelope archer with long ridged horns, red and white body paint, a beaded collar, a quiver of
  blue-feathered arrows and a long bow. Seated cross-legged, he fletches new arrows with blue feathers.
- Sobek, a crocodile warrior with olive green scales, white dot paint, gold rings, a red and blue beaded collar, a
  red plaid cloth and a hooked sickle sword. He lounges in the muddy waterhole to cool off, only his snout and eyes
  above the mud, his sword resting on the bank.

Composition: a wide outdoor scene seen from the front and slightly above. The heroes are spread across the whole
width, in small groups on the left and right and a few in the middle distance, all full body and readable (except
Sobek half in the mud), none cut by the edges. The hide screen stands high in the upper center. The center of the
bottom third stays calm, uncluttered and a little darker: an empty stretch of red earth in the shade of the acacia,
with no hero and no important object, because the game places a message and a button there. The edges and corners
are calmer too.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; burnt orange and red ochre earth, glowing gold sunset light,
deep umber shadows, straw yellow grass, with Maasai red, indigo blue and white on the beads, cloths and paint. No
pink. Joyful, friendly, slightly cheeky mood.

No text anywhere, no letters, no words or icons on the screen, no logo, no watermark, no signature, no frame, no
border.
```

### Variantes utiles

- Si l'outil limite les pièces jointes : joindre Drill, Bogo, Kifaru et Sobek.
- Si Sobek n'est pas reconnaissable dans la boue : « Sobek sits on the edge of the waterhole, feet in the mud, fully
  visible ».
- Si Drill ressemble à un personnage de film connu : « our own mandrill shaman, as in the attached sheet, not a
  famous film character ».
