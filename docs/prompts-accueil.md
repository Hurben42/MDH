# Illustrations des cartes de l'accueil

Les grandes cartes de l'accueil (Duel, En ligne, Didacticiel, Campagne) prennent une illustration en bandeau. Même
esprit que la bannière du didacticiel ([prompts-didacticiel.md](prompts-didacticiel.md)) : une petite scène drôle et
chaleureuse plutôt qu'une affiche de combat.

## Entre amis

Aujourd'hui, la carte montre un face-à-face (Virgil contre Bawal, « VS »). Or le mode, c'est **deux amis sur le même
écran**. L'idée : deux héros de factions qui n'ont rien à voir, **Maboa** (Scribs, le chaman vautour au boa) et
**Hotaru** (Hexapoda, la geisha luciole), **bras dessus, bras dessous**, complices, prêts à s'affronter pour rire.

| Point | Attendu |
|---|---|
| Format | **Bandeau large**, environ 2400 × 800 px (3:1), comme la bannière du didacticiel |
| Héros | Maboa à gauche, Hotaru à droite, au centre de l'image, en buste ou à mi-corps, tournés l'un vers l'autre de trois quarts |
| Geste | Le bras de l'un sur l'épaule de l'autre, sourire complice ; le boa de Maboa passe aussi sur l'épaule d'Hotaru |
| Fond | Moitié gauche aux couleurs des Scribs (grès, plumes, ciel), moitié droite aux Hexapoda (ambre, alvéoles), qui se mélangent au milieu ; une touche de bleu à gauche et de rouge à droite (les deux camps) |
| Bas de l'image | Plus calme et plus sombre : le jeu y pose le titre « Entre amis » |
| Fichier | `src/assets/ui/entre-amis.webp` (ou `.png` / `.jpg`) : le jeu la prend toute seule à la place du face-à-face |
| Références à joindre | `src/assets/heroes/scribs/maboa-se.png`, `src/assets/heroes/hexapoda/hotaru-se.png` (les héros) et `src/assets/ui/didacticiel-banniere.webp` (le style) |

### Prompt

```text
Wide 3:1 banner illustration for a fantasy tactics video game, for the "play with a friend on the same screen" mode.
A funny, warm scene: two heroes from two completely different tribes who are best friends, about to play a friendly
match against each other. Use the two attached character sheets as the exact designs of the heroes (same heads,
colors, outfits and props). Use the attached tutorial banner as the style reference.

Left hero: Maboa, a frail, skinny vulture shaman: bare wrinkled pinkish-grey vulture neck and head, a long hooked pale
beak, small patient pale green eyes, a ruff of ragged dark brown and black feathers around the neck, ragged dark
feather sleeves on his thin arms, tattered charcoal cloth, a bone medallion belt with two parchment scrolls; a big
thick olive-green and dark brown boa snake coiled around his neck and shoulders.
Right hero: Hotaru, a tall, slender and graceful firefly geisha: small dark insect head, large round amber eyes,
a pale painted face with small deep red lips, two long thin antennae rising from a tall lacquered geisha hairstyle
with hairpins and small white blossoms; a floor-length night indigo-black kimono covered with a large cherry blossom
pattern, a wide gold and dark red obi; dark lacquered wing covers open behind her shoulders, her round firefly abdomen
glowing soft yellow-green like a paper lantern.

Pose: the two heroes stand side by side in the middle of the banner, seen from the waist up, turned toward each other
in three-quarter view, arm in arm like old friends. Maboa's thin feathered arm rests over Hotaru's shoulder, and his
boa has slid from his shoulders onto hers too, its head resting on top of her hairstyle with a lazy, happy look.
Hotaru leans toward him laughing behind her half-open cherry blossom fan, and with her other hand she raises her round
red-and-cream paper lantern like a toast; Maboa grins with his beak half open, eyes squinting with joy, holding up his
little gourd of pale green venom like a cup to clink with the lantern. A playful, mischievous complicity: friends who
will fight each other for fun in a minute.

Background: split in two halves that blend in the middle behind the heroes. On the left, the Scribs world: warm
sandstone, a floating sanctuary above the clouds, long cream feathers and parchment scrolls drifting in the air, a small
blue banner. On the right, the Hexapoda world: glowing amber honeycomb walls, warm golden resin, a few fireflies and
cherry petals floating, a small red banner. Where the two halves meet, feathers, petals and fireflies swirl together.
The bottom fifth of the banner is darker and simpler (soft shadow) so a title can sit on it; the far left and far right
ends are calmer so they can be cropped.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; warm golden palette with the pale green venom, the
yellow-green firefly glow and the crimson cherry blossoms as accents. Joyful, friendly, slightly cheeky mood.

No text anywhere, no letters, no "VS", no logo, no watermark, no signature, no frame, no border.
```

### Variantes utiles

- Si les deux héros se tournent le dos : « they face each other, shoulder to shoulder, clearly friends ».
- Si le boa disparaît : « the big boa snake drapes over BOTH heroes' shoulders, linking them ».
- Si le générateur ajoute un « VS » ou du texte : ajouter en tête « No text, no letters, no versus sign. ».

## En ligne

La carte « En ligne » (duel à deux, **chacun sur son écran**) a pris la place d'Entre amis, à droite du Duel. Sans
illustration, elle montre un face-à-face (Virgil contre Bawal). L'idée : une **partie en réseau local**, comme une
LAN entre copains. **Rigel** (Kosmo) n'a pas de mains, seulement ses grandes ailes à griffes : pour se connecter, il
pose son étoile sur son ordinateur, qui s'illumine. En face, à son propre écran, **Amanda** (Nécro) est prête à jouer.

| Point | Attendu |
|---|---|
| Format | **3:2**, environ 2400 × 1600 px : depuis que la Campagne est masquée, la carte est plus haute qu'un bandeau |
| Héros | Rigel à gauche, Amanda à droite, chacun derrière **son** ordinateur, face à face de part et d'autre d'une table ; à mi-corps, bien au centre |
| Geste | Rigel pose délicatement son étoile rouge sur le haut de son écran, du bout de ses griffes ; Amanda, penchée sur son clavier, lui jette un regard en coin par-dessus son écran, sourire aux canines |
| Lien | Un gros câble relie les deux ordinateurs à travers la table : la lumière de l'étoile y court jusqu'à l'écran d'Amanda |
| Fond | Moitié gauche aux Kosmo (nuit étoilée, quadrillage de carte du ciel, bleu nuit), moitié droite aux Nécro (crypte, bougies, pierres) ; une touche de bleu à gauche et de rouge à droite (les deux camps) |
| Zone utile | Tout ce qui compte au centre : la carte est coupée en biais, les bords et les coins peuvent disparaître |
| Bas de l'image | Le cinquième du bas plus sombre et plus calme : le jeu y pose le titre « En ligne » |
| Fichier | `src/assets/ui/en-ligne.webp` (ou `.png` / `.jpg`) : le jeu la prend toute seule à la place du face-à-face |
| Références à joindre | `src/assets/heroes/kosmo/rigel-se.png`, `src/assets/heroes/necro/amanda-se.png` (les héros) et `src/assets/ui/didacticiel-banniere.webp` (le style) |

### Prompt

```text
3:2 illustration for a fantasy tactics video game, for the "online duel" mode, where two friends each play on their
own screen. A funny, warm scene: a LAN party between two heroes from two completely different tribes. Use the two
attached character sheets as the exact designs of the heroes (same heads, colors, outfits and props). Use the
attached tutorial banner as the style reference.

Left hero: Rigel, a Kosmo, a being made of living starry night. A tall, narrow figure, smooth midnight blue and
near-black body covered with a thin regular grid of pale straight lines like a star chart, with small pale dots
where the lines cross. No face at all: his head is a smooth dark wedge under a tall flat-topped gold helmet with two
long straight gold blades rising on each side like antennas, and in place of his face one bright red symbol, a ring
with a dot in its center like a target. A gold angular collar, a gold V-shaped belt, a small red dot on his chest.
He has no arms: two enormous curved wings hang from his shoulders, each a wide panel of midnight blue square tiles
separated by thin red grid lines, with a stepped edge like a staircase of squares, each wing ending in a great hand
of five long curved off-white claws. No legs: below the belt his body breaks up into falling midnight blue diamond
shards and he floats.
Right hero: Amanda, a slender vampire sniper. A huge pointed witch hat with a belt of machine-gun cartridges wrapped
around it hides the top of her face: only two bright pink glints for eyes and a smile showing vampire fangs. Very
long wavy hair, white at the roots and bright pink at the tips. A long, belted, double-breasted dark grey-green
trench coat. Her long scoped rifle leans against her chair, with a dripping wax candle tied under the end of the
barrel, its flame and smoke bright pink.

Scene: a long, heavy wooden table across the middle of the image. On each side stands a chunky, old-fashioned
computer, as if built by a fantasy craftsman: a big boxy monitor in dark wood and brass with a glowing screen, a
clunky keyboard, a round mouse. A thick braided cable runs across the table from one computer to the other, linking
them. Rigel, on the left, cannot type with his claws, so he does the only thing he can: with the tips of his long
claws he carefully sets down his star, a small bright red five-pointed star of light, on top of his monitor, like
plugging in an antenna. His screen lights up in red and blue, and the star's light runs along the braided cable all
the way to Amanda's computer. Amanda, on the right, sits at her own computer, leaning over her keyboard, one hand on
the mouse, her candle stuck in a little holder on top of her monitor; she glances at Rigel over the top of her
screen with a cheeky, confident fang smile, ready to beat him. The two monitors face away from the viewer, toward
each hero, so no screen content is visible. Both heroes are seen from the waist up, in three-quarter view, turned
toward each other, close to the center of the image.

Background: split in two halves that blend in the middle behind the heroes. On the left, the Kosmo world: a deep
midnight blue starry night with a faint star-chart grid, a few gold constellations, a small blue banner. On the
right, the Necro world: a gothic crypt of dark grey stone, arches, many melting candles with pink flames, a small red
banner. Where the two halves meet, above the cable, little sparks of red starlight and pink candle smoke swirl
together. The bottom fifth of the image is darker and simpler (soft shadow under the table) so a title can sit on it;
the edges and corners are calmer and less important so they can be cropped diagonally.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; warm golden palette with the red starlight, the midnight blue
night and Amanda's bright pink as accents. Pink and magenta only on Amanda (her eyes, hair tips, candle flame and
smoke), never on Rigel. Joyful, friendly, slightly cheeky mood.

No text anywhere, no letters, no words or icons on the screens, no "VS", no logo, no watermark, no signature, no
frame, no border.
```

### Variantes utiles

- Si Rigel a des bras ou des mains : « Rigel has NO arms and NO hands: only two huge tiled wings ending in claws ».
- Si l'étoile ne se voit pas : « the red star on top of Rigel's monitor is the brightest point of the image ».
- Si les écrans montrent du texte ou une interface : « the monitors are seen from behind or from the side, their
  screens only glow ».
- Si Amanda montre ses yeux : « her witch hat hides the top of her face, only two pink glints show ».

## Écran En ligne : créer et rejoindre une partie

L'écran « Duel en ligne » montre deux encarts côte à côte : **Créer une partie** et **Rejoindre une partie**. Chacun
peut porter une illustration en bandeau, au-dessus de son titre et de son bouton doré. Les deux images racontent une
seule petite histoire, d'un encart à l'autre : **Rigel envoie l'invitation, Amanda la reçoit**. Le fond de l'écran
reste l'image de la carte « En ligne », passée en sépia par le jeu (rien à générer pour lui). L'encart « compte
nécessaire » montre Merlo sans compte (prompt plus bas) ; en attendant, il prend `accueil-compte.webp`.

| Point | Attendu |
|---|---|
| Format | **2:1**, environ 2000 × 1000 px, pour chacune des deux images |
| Zone utile | Le sujet dans les **deux tiers du haut**, bien au centre : le tiers du bas se fond dans le cuir de l'encart, sous le titre |
| Fichiers | `src/assets/ui/en-ligne-creer.webp` et `src/assets/ui/en-ligne-rejoindre.webp` : le jeu les prend tout seul dès qu'elles existent |
| Références à joindre | `src/assets/ui/en-ligne.webp` (le style et les deux héros, déjà dessinés ensemble), `src/assets/heroes/kosmo/rigel-se.png`, `src/assets/heroes/necro/amanda-se.png` |
| Accord | Même lumière et même palette pour les deux, qu'elles aillent bien côte à côte ; le parchemin, son sceau étoilé et le messager sont **les mêmes** dans les deux images |

### Prompt : Créer une partie

```text
2:1 illustration for a fantasy tactics video game, for the button "create an online match": a hero sends an
invitation to a friend far away. A full scene, not just a portrait. Use the attached "online" illustration as the
exact style reference, and the attached character sheet as the exact design of the hero.

The hero is Rigel, a Kosmo, a being made of living starry night: a tall, narrow figure, smooth midnight blue body
covered with a thin regular grid of pale straight lines like a star chart, with small pale dots where the lines
cross. No face: a smooth dark wedge under a tall flat-topped gold helmet with two long straight gold blades rising
like antennas, and in place of the face one bright red ring with a dot in its center, like a target. A gold angular
collar and a gold V-shaped belt. He has no arms: two enormous wings of midnight blue square tiles with thin red grid
lines, with a stepped edge like a staircase of squares, each ending in a great hand of five long curved off-white
claws. No legs: below the belt his body breaks into falling midnight blue diamond shards and he floats.

Scene: the top of a Kosmo observatory tower at night, a round stone balcony open on a huge starry sky with gold
constellations, a big brass telescope and an armillary sphere beside him. Rigel holds a rolled parchment scroll
between the tips of two claws and presses his small bright red five-pointed star on it like a wax seal: the seal
glows red. A little messenger is ready to take it: a small dark blue owl with gold-tipped feathers and star-shaped
white spots, perched on the balcony rail, one foot raised to grab the scroll, wings half open. Far away on the
horizon, beyond dark hills, one small pink light glows in the window of a distant gothic tower: that is where the
invitation will go. A faint trail of red stardust already points from the seal toward that pink light.

Composition: Rigel and the owl in the center of the upper two thirds; the lower third is calmer and darker (the
stone floor of the balcony in shadow) because the game fades it under a title. Edges calm and less important.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; deep midnight blue night with warm gold, and the red
starlight as the brightest accent. Warm, hopeful, slightly playful mood.

No text anywhere, no letters or writing on the scroll, no logo, no watermark, no signature, no frame, no border.
```

### Prompt : Rejoindre une partie

```text
2:1 illustration for a fantasy tactics video game, for the button "join an online match": a hero receives an
invitation and opens the way to the match. A full scene, not just a portrait. Use the attached "online" illustration
as the exact style reference, and the attached character sheet as the exact design of the hero.

The hero is Amanda, a slender vampire sniper. A huge pointed purple witch hat with a belt of machine-gun cartridges
wrapped around it hides the top of her face: only two bright pink glints for eyes and a smile showing vampire fangs.
Very long wavy hair, white at the roots and bright pink at the tips. A long, belted, double-breasted dark grey-green
trench coat. Her long scoped rifle hangs on her back, with a dripping wax candle tied under the end of the barrel,
its flame and smoke bright pink.

Scene: inside a gothic crypt tower at night, dark grey stone arches, many melting candles with pink flames, a small
red banner. Through a tall arched window, a small dark blue owl with gold-tipped feathers and star-shaped white spots
has just landed on the sill, wings still open, starry night behind it. Amanda, in the center, has just broken the
glowing red star-shaped seal of the parchment scroll it brought: she holds the open scroll in one hand, the broken
red seal sparkling. In front of her, on the stone wall, an old arched stone door is opening, its frame set with six
square stone tiles that light up one after the other in gold, each with a simple abstract rune; through the opening
door spills warm golden light, and we glimpse the sunny sand of a fighting arena with banners beyond it. Amanda
smiles with her fangs, confident, ready to step in.

Composition: Amanda, the scroll and the glowing door in the center of the upper two thirds; the lower third is
calmer and darker (the crypt floor in shadow) because the game fades it under a title. Edges calm and less important.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; dark crypt stone with warm gold light from the door, Amanda's
bright pink and the red seal as accents. Mischievous, exciting mood.

No text anywhere, no letters or writing on the scroll or the tiles, no logo, no watermark, no signature, no frame,
no border.
```

### Prompt : pas encore de compte (Merlo)

Encart « Un compte pour jouer en ligne », affiché à qui n'est pas connecté, au-dessus du bouton « Se connecter ».
L'idée : **Merlo** arrive à l'entrée de la salle des duels en ligne, mais il n'a pas de compte ; le gardien de la
porte lui tend le grand registre, et Merlo doit y écrire son nom avant d'entrer.

| Point | Attendu |
|---|---|
| Format | **3:1**, environ 2400 × 800 px (le bandeau de l'encart) |
| Zone utile | Merlo et le registre au centre ; le quart du bas se fond dans le cuir de l'encart, sous le titre |
| Fichier | `src/assets/ui/en-ligne-compte.webp` : le jeu la prend toute seule à la place du bureau au profil |
| Références à joindre | `src/assets/heroes/nain/merlo-se.png` (le héros) et `src/assets/ui/en-ligne.webp` (le style) |

```text
3:1 wide banner illustration for a fantasy tactics video game, shown to players who do not have an account yet,
above a "sign in" button. A funny full scene, not just a portrait. Use the attached character sheet as the exact
design of the hero, and the attached "online" illustration as the style reference.

The hero is Merlo, a stocky, muscular dwarf wine-maker: bald on top with a teal topknot, huge curled teal moustache
and a long teal beard split into three braids held by gold rings, bare chest and arms with grey spiral tattoos, a
belt with a big round steel buckle showing a bunch of grapes, a teal loincloth with a white wave pattern, steel
greaves and fur-trimmed steel bracers. His left hand is a big steel hook, its tip stained with red wine. On his back,
tied with a thick rope, he carries three wooden wine barrels with steel hoops; the biggest one has a brass tap that
drips red wine.

Scene: the entrance of the online duel hall, a heavy arched wooden door with iron studs, half open: through the gap
spills warm golden light and we glimpse, far inside, two glowing old-fashioned wood-and-brass computers face to face
on a long table, one with a small red star of light on top, linked by a braided cable. Merlo has just arrived,
barrels on his back, ready to play, but a lectern blocks the way: on it lies a huge open register book with thick
cream pages, a long list of names written as illegible golden scribbles, and one empty line glowing softly, waiting
for his name. A small floating golden quill hovers above the empty line. Merlo looks at the book with a puzzled,
comical frown, scratching his head with his hook, one eyebrow raised: he has no name in the book yet. A key ring with
no key hangs empty on a nail by the door. Wine drips from his barrel tap onto the floor.

Composition: Merlo slightly left of center, the register on its lectern in the center, the half-open glowing door
right of center. The lower quarter of the image is calmer and darker (stone floor in shadow) because the game fades
it under a title. Edges calm and less important.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; warm golden palette, Merlo's teal and the wine red as
accents. Funny, welcoming mood.

No readable text anywhere: the names in the book are only illegible golden scribbles; no letters, no logo, no
watermark, no signature, no frame, no border.
```

- Si les noms du registre deviennent lisibles : « the book shows only wavy golden scribbles, no letters ».
- Si Merlo a deux mains : « his LEFT hand is a big steel hook, no fingers ».

### Prompt : partie annulée (Jindo déconnecté)

Encart d'alerte « Partie annulée », montré à l'invité quand l'hôte a annulé la partie. L'idée : **Jindo**, la mante
samouraï, était prêt pour le duel, mais la connexion a sauté : il reste en garde, deux sabres levés, devant un écran
éteint et un câble arraché.

| Point | Attendu |
|---|---|
| Format | **2.4:1**, environ 2400 × 1000 px (le bandeau de l'encart) |
| Zone utile | Jindo et l'écran éteint au centre ; le tiers du bas se fond dans l'encart, sous l'icône d'alerte et le titre |
| Ambiance | Plus sombre et plus froide que les autres images : la lumière s'est éteinte, une seule lueur rouge d'alerte |
| Fichier | `src/assets/ui/en-ligne-annulee.webp` : le jeu la prend toute seule |
| Références à joindre | `src/assets/heroes/hexapoda/jindo-se.png` (le héros) et `src/assets/ui/en-ligne.webp` (le style, les ordinateurs) |

```text
2.4:1 wide banner illustration for a fantasy tactics video game, shown when an online match has been cancelled:
the opponent disconnected. A funny, slightly sad full scene, not just a portrait. Use the attached character sheet as
the exact design of the hero, and the attached "online" illustration as the style reference (same old-fashioned
wood-and-brass computers).

The hero is Jindo, a praying mantis samurai: a slender bright leaf-green insect with a triangular head, two big
amber eyes, two long thin antennas, an amber bead necklace; his folded wings are long green leaves with pale veins,
over a dark brown samurai robe and very wide brown hakama trousers, with a pale straw rope belt tied in a big knot
and an amber gourd hanging from it; wooden sandals; spiky green forearms like mantis claws. He holds two curved
katanas with gold guards, and carries a third one on his back.

Scene: a small dark room at night. Jindo stands in a perfect combat stance, both katanas raised, ready for the duel,
in front of one chunky wood-and-brass computer on a low table. But the monitor has just gone dark: its screen is
black with a thin fading line in the middle, like an old screen switching off. The thick braided cable that should
link it to the other player lies on the floor, cut clean in two, its broken end giving off a last tiny spark. Jindo
turns his head toward the viewer with a blank, offended stare, one antenna drooping, as if to say "really?". A small
cup of tea on the table has gone cold, no steam. A single red warning light glows on the computer case, the only
warm light in the scene; everything else is cool dark green and deep blue shadow.

Composition: Jindo slightly left of center, the dark computer and the cut cable right of center; the lower third of
the image is calm and dark (floor in shadow) because the game puts an alert icon and a title there. Edges calm and
less important.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; darker and cooler palette than usual, Jindo's leaf green and
amber and the red warning light as accents. Deadpan comedy mood.

No text anywhere, nothing written on the screen, no letters, no logo, no watermark, no signature, no frame, no
border.
```

- Si l'écran affiche quelque chose : « the monitor is completely black and switched off ».
- Si Jindo a l'air menaçant plutôt que vexé : « his pose is ready to fight but his face is deadpan and offended,
  comedic ».

### Variantes utiles

- Si l'oiseau change d'une image à l'autre : joindre la première image obtenue à la seconde et ajouter « the same
  owl, the same scroll and the same red star seal as in the attached image ».
- Si le sceau ne se voit pas : « the red star seal is the brightest point of the image ».
- Si des lettres apparaissent sur les dalles de la porte : « the six tiles show only simple abstract runes, no
  letters, no numbers ».
- Si Rigel a des mains : « Rigel has NO arms and NO hands: he holds the scroll between two wing claws ».

## Duel

Aujourd'hui, la grande carte montre un héros seul (Alfred). L'idée : un **tête-à-tête**, front contre front, entre
**Thorak** (Nains, le berserker) et **Aata** (Nalga, le capitaine des abysses). Agressif, mais drôle, dans l'esprit du
jeu : deux costauds qui se défient avant la bagarre.

| Point | Attendu |
|---|---|
| Format | **Portrait**, environ 1600 × 2400 px (2:3) : la carte Duel est haute et étroite |
| Héros | Thorak à gauche, Aata à droite, de profil, front contre front, en buste ; Thorak, plus petit, est grimpé sur un tonneau pour être à la hauteur d'Aata |
| Zone utile | Les deux têtes dans la **moitié haute**, au centre ; rien d'important sur les bords ni dans les coins (la carte est coupée en biais) |
| Bas de l'image | Le quart du bas plus sombre et plus calme : le jeu y pose les niveaux de l'IA et le titre « Duel » |
| Fond | Arène au crépuscule ; lueur chaude de forge derrière Thorak (rouge), lueur froide des abysses derrière Aata (bleu) |
| Fichier | `src/assets/ui/duel.webp` (ou `.png` / `.jpg`) : le jeu la prend toute seule à la place du héros seul |
| Références à joindre | `src/assets/heroes/nain/thorak-se.png`, `src/assets/heroes/nalga/aata-se.png` (les héros) et `src/assets/ui/entre-amis.webp` (le style) |

### Prompt

```text
Tall 2:3 portrait illustration for a fantasy tactics video game, for the "Duel" mode: a fierce but funny face-off
between two heavyweight heroes just before the fight. Use the two attached character sheets as the exact designs of
the heroes (same heads, colors, outfits and weapons). Use the attached banner as the style reference.

Left hero: Thorak, a dwarf berserker, extremely broad and muscular, bare chest with old scars, bald head with a spiky
crest of rusty orange hair and a huge braided rusty orange beard tied with iron rings, grim squinting glare, spiked
iron bracers and a spiked shoulder strap, a gigantic double-bladed cleaver axe resting on his shoulder.
Right hero: Aata, a massive old merman captain, huge barrel chest and enormous arms, wrinkled grey-green skin with
faded pale spots and small barnacles, a ridge of bone spikes along his back, his face hidden by a long dark
seaweed-like beard with two glowing orange eyes, a jagged dark iron crown from which white sea-foam streams upward
like flowing hair, holding upright a massive dark iron trident whose central prong is a broad cleaver blade.

Pose: the two heroes are seen in profile from the chest up, facing each other, forehead pressed against forehead,
noses almost touching, staring each other down like two boxers at a weigh-in. Thorak is much shorter, so he stands on
top of a wooden beer barrel to reach Aata's height, up on his toes, chest puffed out, teeth clenched in a fierce grin,
his big orange beard bristling and pushed against Aata's seaweed beard. Aata leans down over him, shoulders hunched,
orange eyes narrowed, sea-foam hair flaring up, a few drops of water splashing onto the dwarf's bald head. Small
comic sparks crackle where the two foreheads meet. Aggressive and tense, but clearly cartoonish and fun, no blood, no
wounds.

Composition: the two heads meet in the center of the upper half of the image; the axe rises on the far left, the
trident on the far right, framing the scene. The barrel and the bodies fill the lower middle. The bottom quarter of
the image fades into darker, simpler shapes (shadow, dust) so buttons and a title can sit on it; nothing important in
the four corners or on the far left and right edges.

Background: a stone arena at dusk, blurred crowd and banners far behind. Behind Thorak, a warm red-orange forge glow
with drifting embers and a small red banner; behind Aata, a cold deep blue-teal underwater glow with rising bubbles
and a small blue banner. The two lights clash in the middle, right where the foreheads meet.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; strong warm-versus-cold contrast, rusty orange beard and
glowing orange eyes as accents. Tense, cheeky, heroic mood.

No text anywhere, no letters, no "VS", no logo, no watermark, no signature, no frame, no border.
```

### Variantes utiles

- Si les héros sont trop éloignés : « their foreheads are pressed hard against each other, faces a few centimeters apart ».
- Si Thorak est aussi grand qu'Aata : « Thorak is a short dwarf, half the height of Aata, standing on a barrel ».
- Si c'est trop violent : « playful rivalry, comic tension, like two wrestlers posing before a match ».
- Si l'image sort en paysage : redire en tête « Vertical portrait image, 2:3, taller than wide. ».

## Campagne, Héros, Règles, Compte

Les quatre dernières cartes, dans le même style. Toutes en **bandeau large 3:1** (environ 2400 × 800 px) : le sujet au
centre, le cinquième du bas plus sombre (le jeu y pose le titre), les bords gauche et droit calmes (ils sont coupés).
Référence de style à joindre à chaque fois : `src/assets/ui/didacticiel-banniere.webp`.

| Carte | Fichier à enregistrer | Références des héros à joindre |
|---|---|---|
| Campagne | `src/assets/ui/accueil-campagne.webp` | `kawap/gramdah-se.png`, `necro/slam-se.png`, `nain/thorak-se.png`, et la capture du choix des héros |
| Héros | `src/assets/ui/accueil-heros.webp` | `gnome/groum-se.png`, `drakko/kalha-se.png`, `elfe/wyrn-se.png`, `necro/slam-se.png` |
| Règles | `src/assets/ui/accueil-regles.webp` | `devian/ulf-se.png` |
| Compte | `src/assets/ui/accueil-compte.webp` | aucune (une capture de la page Compte, **pseudo et e-mail masqués**) |

Les fichiers de héros sont dans `src/assets/heroes/`. Le jeu prend chaque image toute seule dès qu'elle existe.

Le bloc de style ci-dessous se colle **à la fin de chacun des quatre prompts** :

```text
Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material separated
by hard edges; exaggerated chunky cartoon proportions; warm golden palette. Use the attached banner as the style
reference. Wide 3:1 banner: the subject in the center, the bottom fifth darker and simpler so a title can sit on it,
the far left and far right ends calm so they can be cropped.

No readable text anywhere, no letters, no numbers, no logo, no watermark, no signature, no frame, no border.
```

### Campagne

On choisit une faction et on la suit de quête en quête. L'image montre l'écran du choix, dessiné : un héros éclairé au
centre, les autres en silhouettes sombres de part et d'autre, comme la capture.

```text
Wide 3:1 banner illustration for a fantasy tactics video game, for the "Campaign" mode, where the player picks one
tribe and follows it through a long series of quests. The image is a painted version of a "choose your champion"
screen, inspired by the attached screenshot: a line-up of heroes on a misty stage, one chosen, the others waiting.

In the center, fully lit and in full color, standing on a low stone pedestal: the hero from the first attached
character sheet, a hunched lizard shaman with a green hooded cloak, a big bundle topped with skulls and horns on his
back, a twisted wooden staff with small golden bells and a wisp of cyan magic. A soft violet spotlight falls on him
from above and a ring of golden light glows on the ground under his feet.

On each side, two or three other heroes stand on their own pedestals, further back and smaller, shown as dark
desaturated silhouettes half lost in the mist, as if not selected yet: a tall skeleton knight with a huge sword on
his shoulder, a broad dwarf berserker with a giant axe, a hulking stone golem, a slender winged figure. Each
silhouette has only a faint colored rim light of its own (teal, orange, green, blue), hinting at a different tribe.

Above the line-up, a row of small round emblem medallions hangs in the air like a selection bar, one of them glowing
gold; two big golden arrow shapes, one on the far left and one on the far right, suggest that the player can turn the
carousel. Behind, a long road winds away toward distant mountains and a rising sun: the journey to come.

Epic, inviting mood: "pick your side, the adventure begins".
```

### Héros

Quatre héros de quatre factions, bras dessus, bras dessous, comme une photo d'équipe.

```text
Wide 3:1 banner illustration for a fantasy tactics video game, for the "Heroes" gallery. A funny, warm team photo:
four heroes from four completely different tribes standing in a row, arms around each other's shoulders, posing
proudly for a group portrait. Use the four attached character sheets as the exact designs (same heads, colors,
outfits and props).

From left to right:
1) Groum, a small skinny gnome tinkerer with a long pointed nose, spiky white hair, brass goggles with blue lenses,
a big glass tank of bubbling green slime on his back and a brass sprayer gun; he stands on tiptoe on a wooden crate
to reach the others' shoulders, grinning with all his teeth.
2) Kalha, a fat bright red demon with curled horns, small bat wings, a huge fanged grin with his tongue out, a
spiked belt with a skull buckle, holding up a heavy club topped with a carved dragon head; he squeezes his two
neighbours a little too hard.
3) Wyrn, a round forest spirit shaped like a big owl made of leaves and feathers, with a pointed mossy hood with
mushrooms, a dark face with two glowing green eyes, a swirl of green vines on its pale belly and a few white
butterflies around it; shy, squeezed in the middle, one leafy wing lifted in a timid wave.
4) Slam, a tall thin skeleton knight in a tattered purple hood and rusty plate armor, an enormous chipped greatsword
resting on his shoulder; stiff and dignified, but with one bony arm around Wyrn and a tiny butterfly sitting on his
skull.

They are seen from the knees up, side by side, filling the width of the banner, all facing the viewer. Background:
the stands of a sunny stone arena with colorful banners, blurred, confetti and a few petals in the air.
Joyful, proud, slightly silly mood.
```

### Règles

Ulf dans le même décor que Bawal sur la bannière du didacticiel, mais plongé dans un énorme livre de règles.

```text
Wide 3:1 banner illustration for a fantasy tactics video game, for the "Rulebook" section. Same place as the attached
banner: the inside of a warm cloth tent at the edge of an arena, a wooden desk, a wooden chair, the sunny arena and a
training dummy visible through the opening on the left. Use the attached character sheet as the exact design of the
hero.

The hero is Ulf, a big muscular grey werewolf brawler with a braided mane, a wolf skull worn on one shoulder, bandaged
forearms, fists crusted with ice shards, a teal loincloth, a leather belt with a brass pocket watch. He sits on the
chair in three-quarter view, a little too big for it, hunched over an absolutely enormous, thick, ancient rulebook
lying open on the desk: heavy leather cover with brass corners, a ribbon bookmark, hundreds of pages. The open pages
show small drawn diagrams instead of text: a little isometric board with squares, dice showing pips, arrows, a
sword and a shield icon. Ulf is deeply focused and a bit puzzled: ears pricked forward, tongue slightly out, one icy
clawed finger following a line on the page, the other hand scratching his head. A thin film of frost spreads on the
page under his finger. On the desk: a pair of small round reading glasses he has pushed aside, a pile of other
scrolls, a few dice, a steaming mug. His pocket watch hangs open from his belt.

Cozy, studious, funny mood: the tough guy doing his homework.
```

### Compte

Pas de héros : le même bureau, avec la page « Mon compte » dessinée sur l'écran.

```text
Wide 3:1 banner illustration for a fantasy tactics video game, for the "My account" section. Same place as the
attached banner: the wooden desk inside a warm cloth tent at the edge of an arena, with the same fantasy computer
(a screen in a heavy wooden frame with golden metal corners, a keyboard and a mouse). This time there is nobody: the
chair is empty and slightly pushed back, as if the player had just stepped away.

The camera is closer to the screen, which fills the center of the banner, seen in slight three-quarter view. On the
glowing screen, a drawn, simplified version of a player profile page on a dark brown and gold interface: on the left,
a tall profile card with a round portrait framed in gold showing only a plain hooded silhouette (no specific
character), a small level badge under it, a golden progress ring and three small icons (a trophy, a skull, a medal)
with little bars next to them; on the right, three stacked panels made of simple horizontal lines and small buttons,
one of them red. Everything on the screen is made of shapes, icons and plain bars standing for text.

Around the screen, the player's belongings: a golden trophy cup, a few medals hanging from ribbons on the screen
frame, a small faction pennant, a rolled parchment with a wax seal, a brass key, a mug, and a helmet resting on the
empty chair. Through the tent opening on the left, the sunny arena.

Calm, personal, proud mood: "this is your corner".
```

### Variantes utiles

- Si du texte apparaît sur l'écran ou le livre : « replace every piece of writing with plain bars and small icons ».
- Campagne, si tous les héros sont éclairés : « only the central hero is in color, all the others are dark silhouettes ».
- Héros, si les quatre ne se touchent pas : « their arms are linked over each other's shoulders, like a team photo ».
- Compte, si un personnage apparaît : « nobody in the image, the chair is empty ».
